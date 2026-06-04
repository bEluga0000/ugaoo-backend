/**
 * Farmer Diary model — all DB operations for:
 *   FarmerDiaryPlantationDetails, PlantationManagement,
 *   ComplianceVerification, FarmerLandMapping, FarmerDocumentation.
 *
 * Optimisations over the NestJS original:
 *  - One shared `getStateFilteredRefData` helper (4 copies → 1)
 *  - `batchEntityIdToDescription` replaces N+1 `getMasterDataLabel` calls
 *  - Per-plantation batch entity fetch (grouped in memory) instead of
 *    one query per entityType per record
 *  - `manageFarmerDairyEntities` inlined (no NestJS service injection needed)
 */

import { and, eq, inArray } from 'drizzle-orm';
import { randomUUID } from 'crypto';
import { sql } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import {
  farmerDairyLinkedEntityInIndustreeDb,
  farmerDiaryPlantationDetailsInIndustreeDb,
  farmerDocumentationInIndustreeDb,
  farmerLandMappingInIndustreeDb,
  complianceVerificationInIndustreeDb,
  plantationManagementInIndustreeDb,
  plantationDetailsInIndustreeDb,
  plantationLinkedEntityInIndustreeDb,
  masterDataInIndustreeDb,
  dataClassInIndustreeDb,
  masterDataStateConfigInIndustreeDb,
  locationCodesInIndustreeDb,
  userMasterInIndustreeDb,
} from '@/models/schema';
import { batchEntityIdToDescription } from '@/utils/masterDataUtils';
import { getPresignedUrl } from '@/utils/s3Utils';
import { AppError, ErrorCodes } from '@/types/domain';

// ── Shared entity-type constants ─────────────────────────────────────────────
// These are the dataClass IDs used in farmerDairyLinkedEntity rows.
const ENTITY_TYPES = {
  FARMER_DIARY_SPECIES: '6030855',
  BAMBOO_FERTILIZER: '6030865',
  PLANT_PROTECTION: '6030866',
  FIRE_INCIDENT_TYPE: '6030870',
  FOREST_TYPE: '6030874',
  WATER_BODY_TYPE: '6030876',
} as const;

// ── Shared ref-data helper ────────────────────────────────────────────────────

/**
 * Fetch masterData for a list of dataClass codes, optionally state-filtered.
 * Returns raw rows ready to be transformed by the caller.
 * `entityType` is the dataClass ID — used by multiselect items when building POST payloads.
 */
async function getStateFilteredRefData(
  db: DbOrTx,
  groupCodes: string[],
  stateCode: string | null,
): Promise<
  Array<{
    id: string;
    description: string | null;
    groupCode: string | null;
    refDataCode: string | null;
    entityType: string | null; // dataClass ID
  }>
> {
  // 1. Resolve dataClass IDs for the given codes
  const classes = await db
    .select({ id: dataClassInIndustreeDb.id, code: dataClassInIndustreeDb.code })
    .from(dataClassInIndustreeDb)
    .where(inArray(dataClassInIndustreeDb.code, groupCodes));

  if (classes.length === 0) return [];
  const classIds = classes.map((c) => c.id);
  const codeById = new Map(classes.map((c) => [c.id, c.code]));

  // 2. Fetch masterData rows
  const rows = await db
    .select({
      id: masterDataInIndustreeDb.id,
      description: masterDataInIndustreeDb.description,
      refclass: masterDataInIndustreeDb.refclass,
      refDataCode: masterDataInIndustreeDb.refDataCode,
    })
    .from(masterDataInIndustreeDb)
    .where(
      and(eq(masterDataInIndustreeDb.isactive, true), inArray(masterDataInIndustreeDb.refclass, classIds)),
    );

  // 3. Optionally filter by state visibility
  if (stateCode) {
    const configs = await db
      .select({ masterdatacode: masterDataStateConfigInIndustreeDb.masterdatacode })
      .from(masterDataStateConfigInIndustreeDb)
      .where(
        and(
          eq(masterDataStateConfigInIndustreeDb.statecode, stateCode),
          eq(masterDataStateConfigInIndustreeDb.isvisible, true),
          eq(masterDataStateConfigInIndustreeDb.isactive, true),
        ),
      );
    const visible = new Set(configs.map((c) => c.masterdatacode));
    return rows
      .filter((r) => r.refDataCode && visible.has(r.refDataCode))
      .map((r) => ({ ...r, groupCode: codeById.get(r.refclass ?? '') ?? null, entityType: r.refclass ?? null }));
  }

  return rows.map((r) => ({ ...r, groupCode: codeById.get(r.refclass ?? '') ?? null, entityType: r.refclass ?? null }));
}

/** Transform raw rows into a { value, label, entityType } array for a single group. */
function toRefItems(
  rows: Array<{ id: string; description: string | null; groupCode: string | null; entityType: string | null }>,
  code: string,
) {
  return rows
    .filter((r) => r.groupCode === code)
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((r) => ({ value: r.id, label: r.description ?? '', entityType: r.entityType ?? '' }));
}

/** Resolve a state name → state code (e.g. "Karnataka" → "KA"). */
async function resolveStateCode(db: DbOrTx, state: string | null): Promise<string | null> {
  if (!state) return null;
  const [row] = await db
    .select({ statecode: locationCodesInIndustreeDb.statecode })
    .from(locationCodesInIndustreeDb)
    .where(eq(locationCodesInIndustreeDb.state, state))
    .limit(1);
  return row?.statecode ?? null;
}

// ── Ref-data endpoints ────────────────────────────────────────────────────────

export async function getPlantationDetailsRefData(db: DbOrTx, userInfo: UserInfo) {
  const stateCode = await resolveStateCode(db, userInfo.state ?? null);
  const rows = await getStateFilteredRefData(db, ['SPECIES_PLANTED', 'BAMBOO_FERTILIZER_TYPE'], stateCode);
  return {
    farmerDiarySpecies: toRefItems(rows, 'SPECIES_PLANTED'),
    bambooFertilizerType: toRefItems(rows, 'BAMBOO_FERTILIZER_TYPE'),
  };
}

export async function getPlantationManagementRefData(db: DbOrTx, userInfo: UserInfo) {
  const stateCode = await resolveStateCode(db, userInfo.state ?? null);
  const rows = await getStateFilteredRefData(
    db,
    ['PLANT_PROTECTION_TYPE', 'WATER_DRAINAGE_FACILITY', 'DISEASE_OBSERVED', 'FIRE_INCIDENT_OCCURRED', 'FIRE_INCIDENT_TYPE'],
    stateCode,
  );
  return {
    plantProtectionType: toRefItems(rows, 'PLANT_PROTECTION_TYPE'),
    waterDrainageFacility: toRefItems(rows, 'WATER_DRAINAGE_FACILITY'),
    areDiseasesObserved: toRefItems(rows, 'DISEASE_OBSERVED'),
    fireIncidentOccured: toRefItems(rows, 'FIRE_INCIDENT_OCCURRED'),
    fireIncidentType: toRefItems(rows, 'FIRE_INCIDENT_TYPE'),
  };
}

export async function getComplianceVerificationRefData(db: DbOrTx, userInfo: UserInfo) {
  const stateCode = await resolveStateCode(db, userInfo.state ?? null);
  const rows = await getStateFilteredRefData(
    db,
    [
      'FOREST_PROTECTED_AREA_STATUS',
      'HERITAGE_SITE_NEARBY',
      'HERITAGE_SITE_DISTANCE',
      'ADJOINING_FOREST_AREA',
      'FOREST_TYPE',
      'FOREST_DISTANCE',
      'ADJOINING_WATER_BODY',
      'WATER_BODY_TYPE',
      'WATER_BODY_DISTANCE',
      'THREATENED_ECOSYSTEM_NEARBY',
      'RET_SPECIES_PRESENCE',
    ],
    stateCode,
  );
  return {
    forestLegalStatus: toRefItems(rows, 'FOREST_PROTECTED_AREA_STATUS'),
    heritageSiteNearby: toRefItems(rows, 'HERITAGE_SITE_NEARBY'),
    heritageSiteDistance: toRefItems(rows, 'HERITAGE_SITE_DISTANCE'),
    adjacentForestArea: toRefItems(rows, 'ADJOINING_FOREST_AREA'),
    forestType: toRefItems(rows, 'FOREST_TYPE'),
    distanceFromForest: toRefItems(rows, 'FOREST_DISTANCE'),
    adjacentWaterBody: toRefItems(rows, 'ADJOINING_WATER_BODY'),
    waterBodyType: toRefItems(rows, 'WATER_BODY_TYPE'),
    waterBodyDistance: toRefItems(rows, 'WATER_BODY_DISTANCE'),
    threatenedEcosystemNearby: toRefItems(rows, 'THREATENED_ECOSYSTEM_NEARBY'),
    retSpeciesPresence: toRefItems(rows, 'RET_SPECIES_PRESENCE'),
  };
}

export async function getDocumentationRefData(db: DbOrTx, userInfo: UserInfo) {
  const stateCode = await resolveStateCode(db, userInfo.state ?? null);
  const rows = await getStateFilteredRefData(
    db,
    ['FSC_DECLARATION_SUBMITTED', 'MBT_CERTIFICATE_RECEIVED'],
    stateCode,
  );
  return {
    hasSubmittedFscDeclaration: toRefItems(rows, 'FSC_DECLARATION_SUBMITTED'),
    hasMbtMembershipCertificate: toRefItems(rows, 'MBT_CERTIFICATE_RECEIVED'),
  };
}

export async function getAllStructuredRefData(db: DbOrTx, userInfo: UserInfo) {
  const [plantationDetailsRefData, plantationManagementRefData, complianceVerificationRefData, documentationRefData] =
    await Promise.all([
      getPlantationDetailsRefData(db, userInfo),
      getPlantationManagementRefData(db, userInfo),
      getComplianceVerificationRefData(db, userInfo),
      getDocumentationRefData(db, userInfo),
    ]);
  return {
    'Plantation Details': plantationDetailsRefData,
    plantationManagementRefData,
    complianceVerificationRefData,
    documentationRefData,
  };
}

// ── Helper: batch-fetch farmerDiary linked entities for a plantation ──────────

async function batchFetchLinkedEntities(
  db: DbOrTx,
  candidateId: string,
  plotId: string,
  plantationEvaluationId: string,
): Promise<
  Map<
    string,
    Array<{ entityType: string; value: string; label: string | null; entityId: string; status: boolean | null }>
  >
> {
  const rows = await db
    .select({
      entityType: farmerDairyLinkedEntityInIndustreeDb.entityType,
      value: farmerDairyLinkedEntityInIndustreeDb.entityValue,
      label: masterDataInIndustreeDb.description,
      entityId: farmerDairyLinkedEntityInIndustreeDb.id,
      status: farmerDairyLinkedEntityInIndustreeDb.isactive,
    })
    .from(farmerDairyLinkedEntityInIndustreeDb)
    .leftJoin(
      masterDataInIndustreeDb,
      eq(masterDataInIndustreeDb.id, farmerDairyLinkedEntityInIndustreeDb.entityValue),
    )
    .where(
      and(
        eq(farmerDairyLinkedEntityInIndustreeDb.userId, candidateId),
        eq(farmerDairyLinkedEntityInIndustreeDb.plotid, plotId),
        eq(farmerDairyLinkedEntityInIndustreeDb.plantationid, plantationEvaluationId),
      ),
    );

  // Group by entityType
  const map = new Map<
    string,
    Array<{ entityType: string; value: string; label: string | null; entityId: string; status: boolean | null }>
  >();
  for (const r of rows) {
    if (!r.entityType) continue;
    if (!map.has(r.entityType)) map.set(r.entityType, []);
    map.get(r.entityType)!.push({
      entityType: r.entityType,
      value: r.value ?? '',
      label: r.label,
      entityId: r.entityId,
      status: r.status,
    });
  }
  return map;
}

// ── GET: FarmerDiaryPlantationDetails ─────────────────────────────────────────

export async function getFarmerDiaryPlantationDetails(
  db: DbOrTx,
  candidateId: string,
  plotId: string,
  plantationEvaluationId: string,
) {
  const [details, entityMap] = await Promise.all([
    db
      .select({
        id: farmerDiaryPlantationDetailsInIndustreeDb.id,
        userId: farmerDiaryPlantationDetailsInIndustreeDb.userId,
        plotId: farmerDiaryPlantationDetailsInIndustreeDb.plotid,
        yearOfPlantation: farmerDiaryPlantationDetailsInIndustreeDb.yearOfPlantation,
        alivePlantCount: farmerDiaryPlantationDetailsInIndustreeDb.alivePlantCount,
        plantSpacing: farmerDiaryPlantationDetailsInIndustreeDb.plantSpacing,
        avgCulmCount: farmerDiaryPlantationDetailsInIndustreeDb.avgCulmCount,
        avgCulmHeight: farmerDiaryPlantationDetailsInIndustreeDb.avgCulmHeight,
        otherFertilizerName: farmerDiaryPlantationDetailsInIndustreeDb.otherFertilizerName,
      })
      .from(farmerDiaryPlantationDetailsInIndustreeDb)
      .where(
        and(
          eq(farmerDiaryPlantationDetailsInIndustreeDb.userId, candidateId),
          eq(farmerDiaryPlantationDetailsInIndustreeDb.plantationid, plantationEvaluationId),
          eq(farmerDiaryPlantationDetailsInIndustreeDb.plotid, plotId),
        ),
      )
      .limit(1),
    batchFetchLinkedEntities(db, candidateId, plotId, plantationEvaluationId),
  ]);

  if (details.length === 0) return null;
  const d = details[0];

  return {
    id: d.id,
    userId: d.userId,
    plotId: d.plotId,
    yearOfPlantation: d.yearOfPlantation,
    farmerDiarySpecies: entityMap.get(ENTITY_TYPES.FARMER_DIARY_SPECIES) ?? [],
    alivePlantCount: d.alivePlantCount,
    plantSpacing: d.plantSpacing,
    avgCulmCount: d.avgCulmCount,
    avgCulmHeight: d.avgCulmHeight,
    fertilizerUsed: entityMap.get(ENTITY_TYPES.BAMBOO_FERTILIZER) ?? [],
    otherFertilizerName: d.otherFertilizerName,
  };
}

// ── GET: PlantationManagement ─────────────────────────────────────────────────

export async function getPlantationManagementData(
  db: DbOrTx,
  candidateId: string,
  plotId: string,
  plantationEvaluationId: string,
) {
  const [rows, entityMap] = await Promise.all([
    db
      .select({
        id: plantationManagementInIndustreeDb.id,
        userId: plantationManagementInIndustreeDb.userId,
        plotId: plantationManagementInIndustreeDb.plotid,
        waterDrainageAvailable: plantationManagementInIndustreeDb.waterDrainageAvailable,
        diseaseObserved: plantationManagementInIndustreeDb.diseasesObserved,
        diseaseControlMeasures: plantationManagementInIndustreeDb.diseaseControlMeasures,
        fireIncidentOccured: plantationManagementInIndustreeDb.fireIncidentOccurred,
        fireControlMeasures: plantationManagementInIndustreeDb.fireControlMeasures,
      })
      .from(plantationManagementInIndustreeDb)
      .where(
        and(
          eq(plantationManagementInIndustreeDb.userId, candidateId),
          eq(plantationManagementInIndustreeDb.plotid, plotId),
          eq(plantationManagementInIndustreeDb.plantationid, plantationEvaluationId),
        ),
      )
      .limit(1),
    batchFetchLinkedEntities(db, candidateId, plotId, plantationEvaluationId),
  ]);

  if (rows.length === 0) return null;
  const d = rows[0];

  // Batch-resolve entity IDs → labels
  const entityIds = [d.waterDrainageAvailable, d.diseaseObserved, d.fireIncidentOccured].filter(
    Boolean,
  ) as string[];
  const labelMap = await batchEntityIdToDescription(db, entityIds);

  return {
    id: d.id,
    userId: d.userId,
    plotId: d.plotId,
    waterDrainageAvailable: d.waterDrainageAvailable,
    waterDrainageAvailableLabel: d.waterDrainageAvailable ? (labelMap.get(d.waterDrainageAvailable) ?? '') : '',
    diseaseObserved: d.diseaseObserved,
    diseaseObservedLabel: d.diseaseObserved ? (labelMap.get(d.diseaseObserved) ?? '') : '',
    diseaseControlMeasures: d.diseaseControlMeasures,
    fireIncidentOccured: d.fireIncidentOccured,
    fireIncidentOccuredLabel: d.fireIncidentOccured ? (labelMap.get(d.fireIncidentOccured) ?? '') : '',
    plantProtection: entityMap.get(ENTITY_TYPES.PLANT_PROTECTION) ?? [],
    fireIncidentType: entityMap.get(ENTITY_TYPES.FIRE_INCIDENT_TYPE) ?? [],
    fireControlMeasures: d.fireControlMeasures,
  };
}

// ── GET: ComplianceVerification ───────────────────────────────────────────────

export async function getComplianceVerificationData(
  db: DbOrTx,
  candidateId: string,
  plotId: string,
  plantationEvaluationId: string,
) {
  const [rows, entityMap] = await Promise.all([
    db
      .select({
        id: complianceVerificationInIndustreeDb.id,
        userId: complianceVerificationInIndustreeDb.userId,
        plotId: complianceVerificationInIndustreeDb.plotid,
        isProtectedForestArea: complianceVerificationInIndustreeDb.fallsUnderProtectedArea,
        protectedAreaName: complianceVerificationInIndustreeDb.protectedAreaName,
        isHeritageSiteNearby: complianceVerificationInIndustreeDb.heritageSiteNearby,
        heritageSiteName: complianceVerificationInIndustreeDb.heritageSiteNames,
        heritageSiteDistanceKm: complianceVerificationInIndustreeDb.heritageSiteDistance,
        isForestAdjoining: complianceVerificationInIndustreeDb.adjoiningForestArea,
        isWaterBodyAdjoining: complianceVerificationInIndustreeDb.adjoiningWaterBody,
        isThreatenedEcosystemNearby: complianceVerificationInIndustreeDb.adjoiningThreatenedEcosystem,
        threatenedEcosystemName: complianceVerificationInIndustreeDb.threatenedEcosystemNames,
        hasRETSpecies: complianceVerificationInIndustreeDb.retSpeciesFound,
        retPlantSpecies: complianceVerificationInIndustreeDb.retSpeciesPlants,
        retAnimalSpecies: complianceVerificationInIndustreeDb.retSpeciesAnimals,
        retBirdSpecies: complianceVerificationInIndustreeDb.retSpeciesBirds,
        forestDistance: complianceVerificationInIndustreeDb.forestDistance,
        waterBodyDistance: complianceVerificationInIndustreeDb.waterBodyDistance,
      })
      .from(complianceVerificationInIndustreeDb)
      .where(
        and(
          eq(complianceVerificationInIndustreeDb.userId, candidateId),
          eq(complianceVerificationInIndustreeDb.plotid, plotId),
          eq(complianceVerificationInIndustreeDb.plantationid, plantationEvaluationId),
        ),
      )
      .limit(1),
    batchFetchLinkedEntities(db, candidateId, plotId, plantationEvaluationId),
  ]);

  if (rows.length === 0) return null;
  const d = rows[0];

  const entityIds = [
    d.isProtectedForestArea, d.isHeritageSiteNearby, d.isForestAdjoining,
    d.isWaterBodyAdjoining, d.isThreatenedEcosystemNearby, d.hasRETSpecies,
    d.heritageSiteDistanceKm, d.forestDistance, d.waterBodyDistance,
  ].filter(Boolean) as string[];
  const labelMap = await batchEntityIdToDescription(db, entityIds);

  const label = (v: string | null | undefined) => (v ? (labelMap.get(v) ?? '') : '');

  return {
    id: d.id,
    userId: d.userId,
    plotId: d.plotId,
    isProtectedForestArea: d.isProtectedForestArea,
    isProtectedForestAreaLabel: label(d.isProtectedForestArea),
    protectedAreaName: d.protectedAreaName,
    isHeritageSiteNearby: d.isHeritageSiteNearby,
    isHeritageSiteNearbyLabel: label(d.isHeritageSiteNearby),
    heritageSiteName: d.heritageSiteName,
    heritageSiteDistanceKm: d.heritageSiteDistanceKm,
    heritageSiteDistanceKmLabel: label(d.heritageSiteDistanceKm),
    isForestAdjoining: d.isForestAdjoining,
    isForestAdjoiningLabel: label(d.isForestAdjoining),
    forestType: entityMap.get(ENTITY_TYPES.FOREST_TYPE) ?? [],
    isWaterBodyAdjoining: d.isWaterBodyAdjoining,
    isWaterBodyAdjoiningLabel: label(d.isWaterBodyAdjoining),
    waterBodyType: entityMap.get(ENTITY_TYPES.WATER_BODY_TYPE) ?? [],
    isThreatenedEcosystemNearby: d.isThreatenedEcosystemNearby,
    isThreatenedEcosystemNearbyLabel: label(d.isThreatenedEcosystemNearby),
    threatenedEcosystemName: d.threatenedEcosystemName,
    hasRETSpecies: d.hasRETSpecies,
    hasRETSpeciesLabel: label(d.hasRETSpecies),
    retPlantSpecies: d.retPlantSpecies,
    retAnimalSpecies: d.retAnimalSpecies,
    retBirdSpecies: d.retBirdSpecies,
    forestDistance: d.forestDistance,
    forestDistanceLabel: label(d.forestDistance),
    waterBodyDistance: d.waterBodyDistance,
    waterBodyDistanceLabel: label(d.waterBodyDistance),
  };
}

// ── GET: FarmerLandMapping ────────────────────────────────────────────────────

export async function getFarmerLandMappingData(
  db: DbOrTx,
  candidateId: string,
  _plotId: string,
  plantationEvaluationId: string,
) {
  const rows = await db
    .select({
      id: farmerLandMappingInIndustreeDb.id,
      userId: farmerLandMappingInIndustreeDb.userId,
      plotId: farmerLandMappingInIndustreeDb.plotid,
      landAreaAcres: farmerLandMappingInIndustreeDb.landAreaAcres,
      location: farmerLandMappingInIndustreeDb.location,
      altitude: farmerLandMappingInIndustreeDb.altitude,
      landPhoto: farmerLandMappingInIndustreeDb.landPhoto,
    })
    .from(farmerLandMappingInIndustreeDb)
    .where(
      and(
        eq(farmerLandMappingInIndustreeDb.userId, candidateId),
        eq(farmerLandMappingInIndustreeDb.plantationid, plantationEvaluationId),
        eq(farmerLandMappingInIndustreeDb.isactive, true),
      ),
    )
    .limit(1);

  if (rows.length === 0) {
    return {
      id: undefined,
      userId: candidateId,
      plotId: _plotId,
      landAreaAcres: '',
      location: '',
      altitude: '',
      landPhoto: '',
      landPhotoPreSignedUrl: '',
    };
  }

  const d = rows[0];
  const presignedUrl = d.landPhoto ? await getPresignedUrl(d.landPhoto) : '';

  return {
    id: d.id,
    userId: d.userId,
    plotId: d.plotId,
    landAreaAcres: d.landAreaAcres?.toString() ?? '',
    location: d.location ?? '',
    altitude: d.altitude?.toString() ?? '',
    landPhoto: d.landPhoto ?? '',
    landPhotoPreSignedUrl: presignedUrl,
  };
}

// ── GET: FarmerDocumentation ──────────────────────────────────────────────────

export async function getFarmerDocumentationData(
  db: DbOrTx,
  candidateId: string,
  plotId: string,
  plantationEvaluationId: string,
) {
  const rows = await db
    .select({
      id: farmerDocumentationInIndustreeDb.id,
      userId: farmerDocumentationInIndustreeDb.userId,
      plotId: farmerDocumentationInIndustreeDb.plotid,
      isFSCDeclarationSubmitted: farmerDocumentationInIndustreeDb.fscDeclarationFormSubmitted,
      hasMBTMembershipCertificate: farmerDocumentationInIndustreeDb.mbtMembershipCertificateReceived,
    })
    .from(farmerDocumentationInIndustreeDb)
    .where(
      and(
        eq(farmerDocumentationInIndustreeDb.userId, candidateId),
        eq(farmerDocumentationInIndustreeDb.plantationid, plantationEvaluationId),
        eq(farmerDocumentationInIndustreeDb.plotid, plotId),
      ),
    )
    .limit(1);

  if (rows.length === 0) return null;
  const d = rows[0];

  const entityIds = [d.isFSCDeclarationSubmitted, d.hasMBTMembershipCertificate].filter(
    Boolean,
  ) as string[];
  const labelMap = await batchEntityIdToDescription(db, entityIds);

  return {
    id: d.id,
    userId: d.userId,
    plotId: d.plotId,
    isFSCDeclarationSubmitted: d.isFSCDeclarationSubmitted,
    isFSCDeclarationSubmittedLabel: d.isFSCDeclarationSubmitted
      ? (labelMap.get(d.isFSCDeclarationSubmitted) ?? '')
      : '',
    hasMBTMembershipCertificate: d.hasMBTMembershipCertificate,
    hasMBTMembershipCertificateLabel: d.hasMBTMembershipCertificate
      ? (labelMap.get(d.hasMBTMembershipCertificate) ?? '')
      : '',
  };
}

// ── GET: all data combined ────────────────────────────────────────────────────

export async function getAllFarmerDiaryData(
  db: DbOrTx,
  candidateId: string,
  plotId: string,
  plantationEvaluationId: string,
) {
  const [plantationDetails, plantationManagement, complianceVerification, farmerLandMapping, farmerDocumentation] =
    await Promise.all([
      getFarmerDiaryPlantationDetails(db, candidateId, plotId, plantationEvaluationId),
      getPlantationManagementData(db, candidateId, plotId, plantationEvaluationId),
      getComplianceVerificationData(db, candidateId, plotId, plantationEvaluationId),
      getFarmerLandMappingData(db, candidateId, plotId, plantationEvaluationId),
      getFarmerDocumentationData(db, candidateId, plotId, plantationEvaluationId),
    ]);
  return { plantationDetails, plantationManagement, complianceVerification, farmerLandMapping, farmerDocumentation };
}

// ── GET: plantation details (for year/species summary) ────────────────────────

export async function getPlantationDetailsForDiary(db: DbOrTx, candidateId: string, plotId: string) {
  const plantations = await db
    .select({
      id: plantationDetailsInIndustreeDb.id,
      userId: plantationDetailsInIndustreeDb.userId,
      plotId: plantationDetailsInIndustreeDb.plotid,
      plantationDate: plantationDetailsInIndustreeDb.plantationDate,
    })
    .from(plantationDetailsInIndustreeDb)
    .where(
      and(
        eq(plantationDetailsInIndustreeDb.userId, candidateId),
        eq(plantationDetailsInIndustreeDb.plotid, plotId),
      ),
    );

  if (plantations.length === 0) return [];

  // Batch-fetch species for all plantations
  const speciesRows = await db
    .select({
      plantationdetailsid: plantationLinkedEntityInIndustreeDb.plantationdetailsid,
      entityType: plantationLinkedEntityInIndustreeDb.entityType,
      value: plantationLinkedEntityInIndustreeDb.entityValue,
      label: masterDataInIndustreeDb.description,
      entityId: plantationLinkedEntityInIndustreeDb.id,
      status: plantationLinkedEntityInIndustreeDb.isactive,
    })
    .from(plantationLinkedEntityInIndustreeDb)
    .leftJoin(
      masterDataInIndustreeDb,
      eq(masterDataInIndustreeDb.id, plantationLinkedEntityInIndustreeDb.entityValue),
    )
    .where(
      and(
        eq(plantationLinkedEntityInIndustreeDb.entityType, ENTITY_TYPES.FARMER_DIARY_SPECIES),
        eq(plantationLinkedEntityInIndustreeDb.userId, candidateId),
        eq(plantationLinkedEntityInIndustreeDb.plotid, plotId),
        inArray(
          plantationLinkedEntityInIndustreeDb.plantationdetailsid,
          plantations.map((p) => p.id),
        ),
      ),
    );

  const speciesByPlantation = new Map<
    string,
    Array<{ entityType: string; value: string; label: string | null; entityId: string; status: boolean | null }>
  >();
  for (const r of speciesRows) {
    if (!r.plantationdetailsid) continue;
    if (!speciesByPlantation.has(r.plantationdetailsid)) speciesByPlantation.set(r.plantationdetailsid, []);
    speciesByPlantation.get(r.plantationdetailsid)!.push({
      entityType: r.entityType ?? '',
      value: r.value ?? '',
      label: r.label,
      entityId: r.entityId,
      status: r.status,
    });
  }

  return plantations.map((p) => ({
    id: p.id,
    userId: p.userId,
    plotId: p.plotId,
    plantationDate: p.plantationDate,
    speciesPlanted: speciesByPlantation.get(p.id) ?? [],
  }));
}

export async function getPlantationYearAndSpeciesSummary(db: DbOrTx, candidateId: string, plotId: string) {
  const plantations = await getPlantationDetailsForDiary(db, candidateId, plotId);
  return plantations.map((p) => ({
    plantationId: p.id,
    plantationYear: p.plantationDate ? new Date(p.plantationDate).getFullYear().toString() : null,
    speciesPlanted: p.speciesPlanted,
  }));
}

// ── Helper: verify plantation exists ─────────────────────────────────────────

async function checkPlantationExists(
  db: DbOrTx,
  candidateId: string,
  plotId: string,
  plantationEvaluationId: string,
): Promise<void> {
  const rows = await db
    .select({ id: plantationDetailsInIndustreeDb.id })
    .from(plantationDetailsInIndustreeDb)
    .where(
      and(
        eq(plantationDetailsInIndustreeDb.userId, candidateId),
        eq(plantationDetailsInIndustreeDb.plotid, plotId),
        eq(plantationDetailsInIndustreeDb.id, plantationEvaluationId),
        eq(plantationDetailsInIndustreeDb.isactive, true),
      ),
    )
    .limit(1);

  if (rows.length === 0) {
    throw new AppError(
      ErrorCodes.NOT_FOUND,
      400,
      `Plantation data not found for plantation ID '${plantationEvaluationId}', candidate '${candidateId}', plot '${plotId}'. Create plantation details first.`,
    );
  }
}

// ── Helper: manage multiselect linked entities ────────────────────────────────

async function manageFarmerDairyEntities(
  db: DbOrTx,
  candidateId: string,
  plotId: string,
  plantationEvaluationId: string,
  section: string,
  newSelections: Array<{ entityType: string; entityValue: string }>,
  userInfo: UserInfo,
): Promise<void> {
  const existing = await db
    .select({
      id: farmerDairyLinkedEntityInIndustreeDb.id,
      entityType: farmerDairyLinkedEntityInIndustreeDb.entityType,
      entityValue: farmerDairyLinkedEntityInIndustreeDb.entityValue,
    })
    .from(farmerDairyLinkedEntityInIndustreeDb)
    .where(
      and(
        eq(farmerDairyLinkedEntityInIndustreeDb.userId, candidateId),
        eq(farmerDairyLinkedEntityInIndustreeDb.plotid, plotId),
        eq(farmerDairyLinkedEntityInIndustreeDb.plantationid, plantationEvaluationId),
        eq(farmerDairyLinkedEntityInIndustreeDb.section, section),
      ),
    );

  const existingMap = new Map(
    existing.map((r) => [`${r.entityType}-${r.entityValue}`, r.id]),
  );
  const newSet = new Set(newSelections.map((s) => `${s.entityType}-${s.entityValue}`));

  const toReactivate: string[] = [];
  const toAdd: Array<Record<string, unknown>> = [];
  const toDeactivate: string[] = [];

  for (const sel of newSelections) {
    const key = `${sel.entityType}-${sel.entityValue}`;
    const existingId = existingMap.get(key);
    if (existingId) {
      toReactivate.push(existingId);
    } else {
      toAdd.push({
        id: randomUUID(),
        userId: candidateId,
        plotid: plotId,
        plantationid: plantationEvaluationId,
        section,
        entityType: sel.entityType,
        entityValue: sel.entityValue,
        createduser: userInfo.userId,
        createdtenant: userInfo.admin!.tenantId,
        createddatetime: sql`now()`,
        isactive: true,
      });
    }
  }

  for (const [key, id] of existingMap) {
    if (!newSet.has(key)) toDeactivate.push(id);
  }

  if (toAdd.length > 0) {
    await db.insert(farmerDairyLinkedEntityInIndustreeDb).values(toAdd as any);
  }
  if (toReactivate.length > 0) {
    await db
      .update(farmerDairyLinkedEntityInIndustreeDb)
      .set({
        isactive: true,
        updateddatetime: sql`now()`,
        updateduser: userInfo.userId,
        updatedtenant: userInfo.admin!.tenantId,
      } as any)
      .where(inArray(farmerDairyLinkedEntityInIndustreeDb.id, toReactivate));
  }
  if (toDeactivate.length > 0) {
    await db
      .update(farmerDairyLinkedEntityInIndustreeDb)
      .set({
        isactive: false,
        updateddatetime: sql`now()`,
        updateduser: userInfo.userId,
        updatedtenant: userInfo.admin!.tenantId,
      } as any)
      .where(inArray(farmerDairyLinkedEntityInIndustreeDb.id, toDeactivate));
  }
}

// ── CREATE: FarmerDiaryPlantationDetails ─────────────────────────────────────

export async function upsertFarmerDiaryPlantationDetails(
  db: DbOrTx,
  input: {
    candidateId: string;
    plotId: string;
    plantationEvaluationId: string;
    yearOfPlantation?: number | null;
    alivePlantCount?: number | null;
    plantSpacing?: string | null;
    avgCulmCount?: number | null;
    avgCulmHeight?: number | null;
    otherFertilizerName?: string | null;
    addNewMultiSelect?: Array<{ entityType: string; entityValue: string }> | null;
  },
  userInfo: UserInfo,
): Promise<string> {
  await checkPlantationExists(db, input.candidateId, input.plotId, input.plantationEvaluationId);

  const [existing] = await db
    .select({ id: farmerDiaryPlantationDetailsInIndustreeDb.id })
    .from(farmerDiaryPlantationDetailsInIndustreeDb)
    .where(
      and(
        eq(farmerDiaryPlantationDetailsInIndustreeDb.userId, input.candidateId),
        eq(farmerDiaryPlantationDetailsInIndustreeDb.plotid, input.plotId),
        eq(farmerDiaryPlantationDetailsInIndustreeDb.plantationid, input.plantationEvaluationId),
        eq(farmerDiaryPlantationDetailsInIndustreeDb.isactive, true),
      ),
    )
    .limit(1);

  return db.transaction(async (tsx) => {
    // Verify user exists
    const [user] = await tsx
      .select({ id: userMasterInIndustreeDb.id })
      .from(userMasterInIndustreeDb)
      .where(eq(userMasterInIndustreeDb.id, input.candidateId))
      .limit(1);
    if (!user) throw new AppError(ErrorCodes.NOT_FOUND, 404, `User '${input.candidateId}' not found`);

    let recordId: string;

    if (existing) {
      await tsx
        .update(farmerDiaryPlantationDetailsInIndustreeDb)
        .set({
          yearOfPlantation: input.yearOfPlantation,
          alivePlantCount: input.alivePlantCount,
          plantSpacing: input.plantSpacing,
          avgCulmCount: input.avgCulmCount,
          avgCulmHeight: input.avgCulmHeight,
          otherFertilizerName: input.otherFertilizerName,
          updateduser: userInfo.userId,
          updatedtenant: userInfo.admin!.tenantId,
          updateddatetime: sql`now()`,
        } as any)
        .where(eq(farmerDiaryPlantationDetailsInIndustreeDb.id, existing.id));
      recordId = existing.id;
    } else {
      recordId = randomUUID();
      await tsx.insert(farmerDiaryPlantationDetailsInIndustreeDb).values({
        id: recordId,
        userId: input.candidateId,
        plotid: input.plotId,
        plantationid: input.plantationEvaluationId,
        yearOfPlantation: input.yearOfPlantation,
        alivePlantCount: input.alivePlantCount,
        plantSpacing: input.plantSpacing,
        avgCulmCount: input.avgCulmCount,
        avgCulmHeight: input.avgCulmHeight,
        otherFertilizerName: input.otherFertilizerName,
        createduser: userInfo.userId,
        createdtenant: userInfo.admin!.tenantId,
        createddatetime: sql`now()`,
        isactive: true,
      } as any);
    }

    await manageFarmerDairyEntities(
      tsx, input.candidateId, input.plotId, input.plantationEvaluationId,
      'FarmerDiaryPlantationDetails', input.addNewMultiSelect ?? [], userInfo,
    );

    return recordId;
  });
}

// ── CREATE: PlantationManagement ──────────────────────────────────────────────

export async function upsertPlantationManagement(
  db: DbOrTx,
  input: {
    candidateId: string;
    plotId: string;
    plantationEvaluationId: string;
    waterDrainageAvailable?: string | null;
    diseaseObserved?: string | null;
    diseaseControlMeasures?: string | null;
    fireIncidentOccured?: string | null;
    fireControlMeasures?: string | null;
    addNewMultiSelect?: Array<{ entityType: string; entityValue: string }> | null;
  },
  userInfo: UserInfo,
): Promise<string> {
  await checkPlantationExists(db, input.candidateId, input.plotId, input.plantationEvaluationId);

  const [existing] = await db
    .select({ id: plantationManagementInIndustreeDb.id })
    .from(plantationManagementInIndustreeDb)
    .where(
      and(
        eq(plantationManagementInIndustreeDb.userId, input.candidateId),
        eq(plantationManagementInIndustreeDb.plotid, input.plotId),
        eq(plantationManagementInIndustreeDb.plantationid, input.plantationEvaluationId),
        eq(plantationManagementInIndustreeDb.isactive, true),
      ),
    )
    .limit(1);

  return db.transaction(async (tsx) => {
    const [user] = await tsx
      .select({ id: userMasterInIndustreeDb.id })
      .from(userMasterInIndustreeDb)
      .where(eq(userMasterInIndustreeDb.id, input.candidateId))
      .limit(1);
    if (!user) throw new AppError(ErrorCodes.NOT_FOUND, 404, `User '${input.candidateId}' not found`);

    let recordId: string;

    if (existing) {
      await tsx
        .update(plantationManagementInIndustreeDb)
        .set({
          waterDrainageAvailable: input.waterDrainageAvailable,
          diseasesObserved: input.diseaseObserved,
          diseaseControlMeasures: input.diseaseControlMeasures,
          fireIncidentOccurred: input.fireIncidentOccured,
          fireControlMeasures: input.fireControlMeasures,
          updateduser: userInfo.userId,
          updatedtenant: userInfo.admin!.tenantId,
          updateddatetime: sql`now()`,
        } as any)
        .where(eq(plantationManagementInIndustreeDb.id, existing.id));
      recordId = existing.id;
    } else {
      recordId = randomUUID();
      await tsx.insert(plantationManagementInIndustreeDb).values({
        id: recordId,
        userId: input.candidateId,
        plotid: input.plotId,
        plantationid: input.plantationEvaluationId,
        waterDrainageAvailable: input.waterDrainageAvailable,
        diseasesObserved: input.diseaseObserved,
        diseaseControlMeasures: input.diseaseControlMeasures,
        fireIncidentOccurred: input.fireIncidentOccured,
        fireControlMeasures: input.fireControlMeasures,
        createduser: userInfo.userId,
        createdtenant: userInfo.admin!.tenantId,
        createddatetime: sql`now()`,
        isactive: true,
      } as any);
    }

    await manageFarmerDairyEntities(
      tsx, input.candidateId, input.plotId, input.plantationEvaluationId,
      'PlantationManagement', input.addNewMultiSelect ?? [], userInfo,
    );

    return recordId;
  });
}

// ── CREATE: ComplianceVerification ────────────────────────────────────────────

export async function upsertComplianceVerification(
  db: DbOrTx,
  input: {
    candidateId: string;
    plotId: string;
    plantationEvaluationId: string;
    isProtectedForestArea?: string | null;
    protectedAreaName?: string | null;
    isHeritageSiteNearby?: string | null;
    heritageSiteNames?: string | null;
    heritageSiteDistanceKm?: string | null;
    isForestAdjoining?: string | null;
    forestDistance?: string | null;
    isWaterBodyAdjoining?: string | null;
    waterBodyDistance?: string | null;
    isThreatenedEcosystemNearby?: string | null;
    threatenedEcosystemName?: string | null;
    hasRETSpecies?: string | null;
    retPlantSpecies?: string | null;
    retAnimalSpecies?: string | null;
    retBirdSpecies?: string | null;
    addNewMultiSelect?: Array<{ entityType: string; entityValue: string }> | null;
  },
  userInfo: UserInfo,
): Promise<string> {
  await checkPlantationExists(db, input.candidateId, input.plotId, input.plantationEvaluationId);

  const [existing] = await db
    .select({ id: complianceVerificationInIndustreeDb.id })
    .from(complianceVerificationInIndustreeDb)
    .where(
      and(
        eq(complianceVerificationInIndustreeDb.userId, input.candidateId),
        eq(complianceVerificationInIndustreeDb.plotid, input.plotId),
        eq(complianceVerificationInIndustreeDb.plantationid, input.plantationEvaluationId),
        eq(complianceVerificationInIndustreeDb.isactive, true),
      ),
    )
    .limit(1);

  return db.transaction(async (tsx) => {
    const [user] = await tsx
      .select({ id: userMasterInIndustreeDb.id })
      .from(userMasterInIndustreeDb)
      .where(eq(userMasterInIndustreeDb.id, input.candidateId))
      .limit(1);
    if (!user) throw new AppError(ErrorCodes.NOT_FOUND, 404, `User '${input.candidateId}' not found`);

    const fields = {
      fallsUnderProtectedArea: input.isProtectedForestArea,
      protectedAreaName: input.protectedAreaName,
      heritageSiteNearby: input.isHeritageSiteNearby,
      heritageSiteNames: input.heritageSiteNames,
      heritageSiteDistance: input.heritageSiteDistanceKm,
      adjoiningForestArea: input.isForestAdjoining,
      forestDistance: input.forestDistance,
      adjoiningWaterBody: input.isWaterBodyAdjoining,
      waterBodyDistance: input.waterBodyDistance,
      adjoiningThreatenedEcosystem: input.isThreatenedEcosystemNearby,
      threatenedEcosystemNames: input.threatenedEcosystemName,
      retSpeciesFound: input.hasRETSpecies,
      retSpeciesPlants: input.retPlantSpecies,
      retSpeciesAnimals: input.retAnimalSpecies,
      retSpeciesBirds: input.retBirdSpecies,
    };

    let recordId: string;

    if (existing) {
      await tsx
        .update(complianceVerificationInIndustreeDb)
        .set({
          ...fields,
          updateduser: userInfo.userId,
          updatedtenant: userInfo.admin!.tenantId,
          updateddatetime: sql`now()`,
        } as any)
        .where(eq(complianceVerificationInIndustreeDb.id, existing.id));
      recordId = existing.id;
    } else {
      recordId = randomUUID();
      await tsx.insert(complianceVerificationInIndustreeDb).values({
        id: recordId,
        userId: input.candidateId,
        plotid: input.plotId,
        plantationid: input.plantationEvaluationId,
        ...fields,
        createduser: userInfo.userId,
        createdtenant: userInfo.admin!.tenantId,
        createddatetime: sql`now()`,
        isactive: true,
      } as any);
    }

    await manageFarmerDairyEntities(
      tsx, input.candidateId, input.plotId, input.plantationEvaluationId,
      'ComplianceVerification', input.addNewMultiSelect ?? [], userInfo,
    );

    return recordId;
  });
}

// ── CREATE: FarmerLandMapping ─────────────────────────────────────────────────

export async function upsertFarmerLandMapping(
  db: DbOrTx,
  input: {
    candidateId: string;
    plotId: string;
    plantationEvaluationId: string;
    landAreaAcres?: number | null;
    location?: string | null;
    altitude?: number | null;
    landPhoto?: string | null;
  },
  userInfo: UserInfo,
): Promise<string> {
  await checkPlantationExists(db, input.candidateId, input.plotId, input.plantationEvaluationId);

  const [existing] = await db
    .select({ id: farmerLandMappingInIndustreeDb.id })
    .from(farmerLandMappingInIndustreeDb)
    .where(
      and(
        eq(farmerLandMappingInIndustreeDb.userId, input.candidateId),
        eq(farmerLandMappingInIndustreeDb.plotid, input.plotId),
        eq(farmerLandMappingInIndustreeDb.plantationid, input.plantationEvaluationId),
        eq(farmerLandMappingInIndustreeDb.isactive, true),
      ),
    )
    .limit(1);

  return db.transaction(async (tsx) => {
    const [user] = await tsx
      .select({ id: userMasterInIndustreeDb.id })
      .from(userMasterInIndustreeDb)
      .where(eq(userMasterInIndustreeDb.id, input.candidateId))
      .limit(1);
    if (!user) throw new AppError(ErrorCodes.NOT_FOUND, 404, `User '${input.candidateId}' not found`);

    let recordId: string;

    if (existing) {
      await tsx
        .update(farmerLandMappingInIndustreeDb)
        .set({
          landAreaAcres: input.landAreaAcres,
          location: input.location,
          altitude: input.altitude,
          landPhoto: input.landPhoto,
          updateduser: userInfo.userId,
          updatedtenant: userInfo.admin!.tenantId,
          updateddatetime: sql`now()`,
        } as any)
        .where(eq(farmerLandMappingInIndustreeDb.id, existing.id));
      recordId = existing.id;
    } else {
      recordId = randomUUID();
      await tsx.insert(farmerLandMappingInIndustreeDb).values({
        id: recordId,
        userId: input.candidateId,
        plotid: input.plotId,
        plantationid: input.plantationEvaluationId,
        landAreaAcres: input.landAreaAcres,
        location: input.location,
        altitude: input.altitude,
        landPhoto: input.landPhoto,
        createduser: userInfo.userId,
        createdtenant: userInfo.admin!.tenantId,
        createddatetime: sql`now()`,
        isactive: true,
      } as any);
    }

    return recordId;
  });
}

// ── CREATE: FarmerDocumentation ───────────────────────────────────────────────

export async function upsertFarmerDocumentation(
  db: DbOrTx,
  input: {
    candidateId: string;
    plotId: string;
    plantationEvaluationId: string;
    isFSCDeclarationSubmitted?: string | null;
    hasMBTMembershipCertificate?: string | null;
  },
  userInfo: UserInfo,
): Promise<string> {
  await checkPlantationExists(db, input.candidateId, input.plotId, input.plantationEvaluationId);

  const [existing] = await db
    .select({ id: farmerDocumentationInIndustreeDb.id })
    .from(farmerDocumentationInIndustreeDb)
    .where(
      and(
        eq(farmerDocumentationInIndustreeDb.userId, input.candidateId),
        eq(farmerDocumentationInIndustreeDb.plotid, input.plotId),
        eq(farmerDocumentationInIndustreeDb.plantationid, input.plantationEvaluationId),
        eq(farmerDocumentationInIndustreeDb.isactive, true),
      ),
    )
    .limit(1);

  return db.transaction(async (tsx) => {
    const [user] = await tsx
      .select({ id: userMasterInIndustreeDb.id })
      .from(userMasterInIndustreeDb)
      .where(eq(userMasterInIndustreeDb.id, input.candidateId))
      .limit(1);
    if (!user) throw new AppError(ErrorCodes.NOT_FOUND, 404, `User '${input.candidateId}' not found`);

    let recordId: string;

    if (existing) {
      await tsx
        .update(farmerDocumentationInIndustreeDb)
        .set({
          fscDeclarationFormSubmitted: input.isFSCDeclarationSubmitted,
          mbtMembershipCertificateReceived: input.hasMBTMembershipCertificate,
          updateduser: userInfo.userId,
          updatedtenant: userInfo.admin!.tenantId,
          updateddatetime: sql`now()`,
        } as any)
        .where(eq(farmerDocumentationInIndustreeDb.id, existing.id));
      recordId = existing.id;
    } else {
      recordId = randomUUID();
      await tsx.insert(farmerDocumentationInIndustreeDb).values({
        id: recordId,
        userId: input.candidateId,
        plotid: input.plotId,
        plantationid: input.plantationEvaluationId,
        fscDeclarationFormSubmitted: input.isFSCDeclarationSubmitted,
        mbtMembershipCertificateReceived: input.hasMBTMembershipCertificate,
        createduser: userInfo.userId,
        createdtenant: userInfo.admin!.tenantId,
        createddatetime: sql`now()`,
        isactive: true,
      } as any);
    }

    return recordId;
  });
}
