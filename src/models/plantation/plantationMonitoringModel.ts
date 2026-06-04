/**
 * Plantation monitoring model.
 * Handles CRUD for plantationFollowUpDetailsInIndustreeDb.
 *
 * 6 fields stored as refDataCodes (convert both ways):
 *   newShootsAppeared, saplingMortality, receivedReplacementSaplings,
 *   plantationCondition, farmerInterested, performanceRating
 *
 * 4 fields stored as entity IDs directly:
 *   irrigationSupport, intercropAvailable, plantProtectionAction, farmerStatus
 *
 * Linked entities (13 entity types) live in plantationLinkedEntityInIndustreeDb
 * keyed by monitoringId.  A single batch query replaces 13 per-record queries.
 *
 * Transliteration for farmerDropoutReason comes from
 * monitoringTransliteratedEntityInIndustreeDb.
 */

import { aliasedTable, and, asc, eq, inArray, sql } from 'drizzle-orm';
import { randomUUID } from 'crypto';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import {
  plantationDetailsInIndustreeDb,
  plantationFollowUpDetailsInIndustreeDb,
  plantationLinkedEntityInIndustreeDb,
  monitoringTransliteratedEntityInIndustreeDb,
  masterDataInIndustreeDb,
  userMasterInIndustreeDb,
} from '@/models/schema';
import {
  batchRefDataCodeToIdAndDescription,
  batchEntityIdToDescription,
  batchEntityIdToRefDataCode,
} from '@/utils/masterDataUtils';
import { dataClassInIndustreeDb } from '@/models/schema';
import { getPresignedUrl } from '@/utils/s3Utils';

// Question ID for transliterated dropout reason
const Q_DROPOUT_EVAL = '28722718-6dbd-4b0c-ba83-2963ada6c951';

// Entity types for linked multiselect
const MONITORING_ENTITY_TYPES = {
  mortalityReasons: '6030859',
  irrigationMode: '6200',
  whichCrops: '6202',
  cerealsOrGrains: '6207',
  pulsesOrLegumes: '6208',
  millets: '6209',
  oilseeds: '6210',
  fruits: '6211',
  vegetables: '6212',
  cashCrops: '6213',
  spices: '6214',
  plantationCrops: '6215',
  plantProtection: '6205',
} as const;

type EntityKey = keyof typeof MONITORING_ENTITY_TYPES;

// Farmer dropout status in monitoring
const FARMER_DROPOUT_STATUS = '10136';

// ── Read helpers ──────────────────────────────────────────────────────────────

type LinkedRow = {
  monitoringId: string | null;
  entityType: string;
  entityValue: string;
  label: string | null;
  status: boolean | null;
};

function groupMonitoringEntities(rows: LinkedRow[]) {
  const map = new Map<string, Map<string, Array<{ value: string; label: string | null; status: boolean | null }>>>();
  for (const r of rows) {
    if (!r.monitoringId) continue;
    if (!map.has(r.monitoringId)) map.set(r.monitoringId, new Map());
    const byType = map.get(r.monitoringId)!;
    if (!byType.has(r.entityType)) byType.set(r.entityType, []);
    byType.get(r.entityType)!.push({ value: r.entityValue, label: r.label, status: r.status });
  }
  return map;
}

function buildMonitoringLinkedFields(
  byType: Map<string, Array<{ value: string; label: string | null; status: boolean | null }>> | undefined,
) {
  const get = (key: EntityKey) => (byType?.get(MONITORING_ENTITY_TYPES[key]) ?? []).map((e) => ({ ...e, entityType: MONITORING_ENTITY_TYPES[key] }));
  return {
    mortalityReasons: get('mortalityReasons'),
    irrigationMode: get('irrigationMode'),
    whichCrops: get('whichCrops'),
    cerealsOrGrains: get('cerealsOrGrains'),
    pulsesOrLegumes: get('pulsesOrLegumes'),
    millets: get('millets'),
    oilseeds: get('oilseeds'),
    fruits: get('fruits'),
    vegetables: get('vegetables'),
    cashCrops: get('cashCrops'),
    spices: get('spices'),
    plantationCrops: get('plantationCrops'),
    plantProtection: get('plantProtection'),
  };
}

// ── Get plantation year (for year tabs in UI) ─────────────────────────────────

export async function getPlantationYear(db: DbOrTx, candidateId: string, plotId: string) {
  const rows = await db
    .select({
      id: plantationDetailsInIndustreeDb.id,
      userId: plantationDetailsInIndustreeDb.userId,
      plantationDate: plantationDetailsInIndustreeDb.plantationDate,
    })
    .from(plantationDetailsInIndustreeDb)
    .where(
      and(
        eq(plantationDetailsInIndustreeDb.userId, candidateId),
        eq(plantationDetailsInIndustreeDb.plotid, plotId as any),
        eq(plantationDetailsInIndustreeDb.isactive, true),
      ),
    );

  return rows.map((r) => ({
    candidateId: r.userId,
    yearOfPlantation: r.plantationDate ? new Date(r.plantationDate).getFullYear() : null,
    plantationDate: r.plantationDate ?? null,
    plantationId: r.id,
  }));
}

// ── Get monitoring details (list for a plantation) ────────────────────────────

export async function getPlantationMonitoringDetails(
  db: DbOrTx,
  candidateId: string,
  plantationId: string,
) {
  const translitDropout = aliasedTable(monitoringTransliteratedEntityInIndustreeDb, 'pmTranslitDropout');

  const rows = await db
    .select({
      id: plantationFollowUpDetailsInIndustreeDb.id,
      plantationid: plantationFollowUpDetailsInIndustreeDb.plantationid,
      userId: plantationFollowUpDetailsInIndustreeDb.userId,
      plotId: plantationDetailsInIndustreeDb.plotid,
      yearOfPlantation: plantationFollowUpDetailsInIndustreeDb.yearOfPlantation,
      visitDate: plantationFollowUpDetailsInIndustreeDb.visitDate,
      avgSaplingHeight: plantationFollowUpDetailsInIndustreeDb.avgSaplingHeight,
      newShootsAppeared: plantationFollowUpDetailsInIndustreeDb.newShootsAppeared,
      avgNewShootsCount: plantationFollowUpDetailsInIndustreeDb.avgNewShootsCount,
      plantsSurvived: plantationFollowUpDetailsInIndustreeDb.plantsSurvived,
      saplingMortality: plantationFollowUpDetailsInIndustreeDb.saplingMortality,
      mortalityCount: plantationFollowUpDetailsInIndustreeDb.mortalityCount,
      receivedReplacementSaplings: plantationFollowUpDetailsInIndustreeDb.receivedReplacementSaplings,
      replacementSaplingsCount: plantationFollowUpDetailsInIndustreeDb.replacementSaplingsCount,
      plantationCondition: plantationFollowUpDetailsInIndustreeDb.plantationCondition,
      plantationFollowupPhoto: plantationFollowUpDetailsInIndustreeDb.plantationFollowupPhoto,
      farmerInterested: plantationFollowUpDetailsInIndustreeDb.farmerInterested,
      performanceRating: plantationFollowUpDetailsInIndustreeDb.performanceRating,
      irrigationSupport: plantationFollowUpDetailsInIndustreeDb.irrigationSupport,
      intercropAvailable: plantationFollowUpDetailsInIndustreeDb.intercropAvailable,
      plantProtectionAction: plantationFollowUpDetailsInIndustreeDb.plantProtectionAction,
      farmerStatus: plantationFollowUpDetailsInIndustreeDb.farmerStatus,
      location: plantationFollowUpDetailsInIndustreeDb.monitoringLocation,
      farmerDropoutReason: plantationFollowUpDetailsInIndustreeDb.farmerDropoutReason,
      transliteratedDropoutReason: translitDropout.transliteratedvalue,
    })
    .from(plantationFollowUpDetailsInIndustreeDb)
    .leftJoin(
      plantationDetailsInIndustreeDb,
      eq(plantationDetailsInIndustreeDb.id, plantationFollowUpDetailsInIndustreeDb.plantationid),
    )
    .leftJoin(
      translitDropout,
      and(
        eq(translitDropout.userId, plantationFollowUpDetailsInIndustreeDb.userId),
        eq(translitDropout.plantationid, plantationFollowUpDetailsInIndustreeDb.plantationid as any),
        eq(translitDropout.questionid, Q_DROPOUT_EVAL as any),
        eq(translitDropout.isactive, true),
      ),
    )
    .where(
      and(
        eq(plantationFollowUpDetailsInIndustreeDb.userId, candidateId),
        eq(plantationFollowUpDetailsInIndustreeDb.plantationid, plantationId as any),
        eq(plantationFollowUpDetailsInIndustreeDb.isactive, true),
      ),
    )
    .orderBy(asc(plantationFollowUpDetailsInIndustreeDb.createddatetime));

  if (rows.length === 0) return [];

  const monitoringIds = rows.map((r) => r.id);

  // Batch 1: convert 6 refDataCode fields → { entityId, label } in one query
  const allRefCodes = rows.flatMap((r) =>
    [r.newShootsAppeared, r.saplingMortality, r.receivedReplacementSaplings,
      r.plantationCondition, r.farmerInterested, r.performanceRating].filter(Boolean) as string[],
  );
  const refCodeMap = await batchRefDataCodeToIdAndDescription(db, allRefCodes);

  // Batch 2: labels for 4 entity ID columns
  const allEntityIds = rows.flatMap((r) =>
    [r.irrigationSupport, r.intercropAvailable, r.plantProtectionAction, r.farmerStatus].filter(
      Boolean,
    ) as string[],
  );
  const entityLabelMap = await batchEntityIdToDescription(db, allEntityIds);

  // Batch 3: all linked entities in one query
  const linkedRows = await db
    .select({
      monitoringId: plantationLinkedEntityInIndustreeDb.monitoringId,
      entityType: plantationLinkedEntityInIndustreeDb.entityType,
      entityValue: plantationLinkedEntityInIndustreeDb.entityValue,
      label: masterDataInIndustreeDb.description,
      status: plantationLinkedEntityInIndustreeDb.isactive,
    })
    .from(plantationLinkedEntityInIndustreeDb)
    .leftJoin(
      masterDataInIndustreeDb,
      eq(masterDataInIndustreeDb.id, plantationLinkedEntityInIndustreeDb.entityValue),
    )
    .where(
      and(
        inArray(plantationLinkedEntityInIndustreeDb.monitoringId, monitoringIds as any),
        eq(plantationLinkedEntityInIndustreeDb.isactive, true),
      ),
    );

  const linkedMap = groupMonitoringEntities(
    linkedRows.map((r) => ({
      monitoringId: r.monitoringId as string | null,
      entityType: r.entityType,
      entityValue: r.entityValue,
      label: r.label,
      status: r.status,
    })),
  );

  // Generate presigned URLs in parallel
  return Promise.all(
    rows.map(async (r) => {
      const resolve = (refCode: string | null) =>
        refCode ? (refCodeMap.get(refCode) ?? { id: null, description: '' }) : { id: null, description: '' };

      const newShoots = resolve(r.newShootsAppeared);
      const saplingMort = resolve(r.saplingMortality);
      const replacement = resolve(r.receivedReplacementSaplings);
      const condition = resolve(r.plantationCondition);
      const interested = resolve(r.farmerInterested);
      const perfRating = resolve(r.performanceRating);

      return {
        id: r.id,
        plantationid: r.plantationid,
        candidateId: r.userId,
        yearOfPlantation: r.yearOfPlantation ?? null,
        visitDate: r.visitDate,
        avgSaplingHeight: r.avgSaplingHeight ? Number(r.avgSaplingHeight) : null,
        newShootsAppeared: newShoots.id,
        newShootsAppearedLabel: newShoots.description,
        avgNewShootsCount: r.avgNewShootsCount ? Number(r.avgNewShootsCount) : null,
        plantsSurvived: r.plantsSurvived ?? null,
        saplingMortality: saplingMort.id,
        saplingMortalityLabel: saplingMort.description,
        mortalityCount: r.mortalityCount ?? null,
        receivedReplacementSaplings: replacement.id,
        receivedReplacementSaplingsLabel: replacement.description,
        replacementSaplingsCount: r.replacementSaplingsCount ?? null,
        plantationCondition: condition.id,
        plantationConditionLabel: condition.description,
        farmerInterested: interested.id,
        farmerInterestedLabel: interested.description,
        performanceRating: perfRating.id,
        performanceRatingLabel: perfRating.description,
        irrigationSupport: r.irrigationSupport,
        irrigationSupportLabel: r.irrigationSupport ? (entityLabelMap.get(r.irrigationSupport) ?? '') : '',
        intercropAvailable: r.intercropAvailable,
        intercropAvailableLabel: r.intercropAvailable ? (entityLabelMap.get(r.intercropAvailable) ?? '') : '',
        plantProtectionAction: r.plantProtectionAction,
        plantProtectionActionLabel: r.plantProtectionAction ? (entityLabelMap.get(r.plantProtectionAction) ?? '') : '',
        farmerStatus: r.farmerStatus,
        farmerStatusLabel: r.farmerStatus ? (entityLabelMap.get(r.farmerStatus) ?? '') : '',
        location: r.location,
        farmerDropoutReason: r.transliteratedDropoutReason ?? r.farmerDropoutReason,
        plantationFollowupPhoto: r.plantationFollowupPhoto,
        plantationFollowupPreSignedPhoto: r.plantationFollowupPhoto
          ? await getPresignedUrl(r.plantationFollowupPhoto)
          : '',
        ...buildMonitoringLinkedFields(linkedMap.get(r.id)),
      };
    }),
  );
}

// ── Get monitoring by ID ──────────────────────────────────────────────────────

export async function getPlantationMonitoringById(db: DbOrTx, id: string) {
  const [row] = await db
    .select({
      id: plantationFollowUpDetailsInIndustreeDb.id,
      plantationid: plantationFollowUpDetailsInIndustreeDb.plantationid,
      userId: plantationFollowUpDetailsInIndustreeDb.userId,
      plotId: plantationDetailsInIndustreeDb.plotid,
      yearOfPlantation: plantationFollowUpDetailsInIndustreeDb.yearOfPlantation,
      visitDate: plantationFollowUpDetailsInIndustreeDb.visitDate,
      avgSaplingHeight: plantationFollowUpDetailsInIndustreeDb.avgSaplingHeight,
      newShootsAppeared: plantationFollowUpDetailsInIndustreeDb.newShootsAppeared,
      avgNewShootsCount: plantationFollowUpDetailsInIndustreeDb.avgNewShootsCount,
      plantsSurvived: plantationFollowUpDetailsInIndustreeDb.plantsSurvived,
      saplingMortality: plantationFollowUpDetailsInIndustreeDb.saplingMortality,
      mortalityCount: plantationFollowUpDetailsInIndustreeDb.mortalityCount,
      receivedReplacementSaplings: plantationFollowUpDetailsInIndustreeDb.receivedReplacementSaplings,
      replacementSaplingsCount: plantationFollowUpDetailsInIndustreeDb.replacementSaplingsCount,
      plantationCondition: plantationFollowUpDetailsInIndustreeDb.plantationCondition,
      plantationFollowupPhoto: plantationFollowUpDetailsInIndustreeDb.plantationFollowupPhoto,
      farmerInterested: plantationFollowUpDetailsInIndustreeDb.farmerInterested,
      performanceRating: plantationFollowUpDetailsInIndustreeDb.performanceRating,
      irrigationSupport: plantationFollowUpDetailsInIndustreeDb.irrigationSupport,
      intercropAvailable: plantationFollowUpDetailsInIndustreeDb.intercropAvailable,
      plantProtectionAction: plantationFollowUpDetailsInIndustreeDb.plantProtectionAction,
      farmerStatus: plantationFollowUpDetailsInIndustreeDb.farmerStatus,
      location: plantationFollowUpDetailsInIndustreeDb.monitoringLocation,
      farmerDropoutReason: plantationFollowUpDetailsInIndustreeDb.farmerDropoutReason,
    })
    .from(plantationFollowUpDetailsInIndustreeDb)
    .leftJoin(
      plantationDetailsInIndustreeDb,
      eq(plantationDetailsInIndustreeDb.id, plantationFollowUpDetailsInIndustreeDb.plantationid),
    )
    .where(
      and(
        eq(plantationFollowUpDetailsInIndustreeDb.id, id as any),
        eq(plantationFollowUpDetailsInIndustreeDb.isactive, true),
      ),
    )
    .limit(1);

  if (!row) return null;

  const allRefCodes = [
    row.newShootsAppeared, row.saplingMortality, row.receivedReplacementSaplings,
    row.plantationCondition, row.farmerInterested, row.performanceRating,
  ].filter(Boolean) as string[];

  const [refCodeMap, entityLabelMap] = await Promise.all([
    batchRefDataCodeToIdAndDescription(db, allRefCodes),
    batchEntityIdToDescription(db, [
      row.irrigationSupport, row.intercropAvailable, row.plantProtectionAction, row.farmerStatus,
    ].filter(Boolean) as string[]),
  ]);

  const linkedRows = await db
    .select({
      entityType: plantationLinkedEntityInIndustreeDb.entityType,
      entityValue: plantationLinkedEntityInIndustreeDb.entityValue,
      label: masterDataInIndustreeDb.description,
      status: plantationLinkedEntityInIndustreeDb.isactive,
    })
    .from(plantationLinkedEntityInIndustreeDb)
    .leftJoin(
      masterDataInIndustreeDb,
      eq(masterDataInIndustreeDb.id, plantationLinkedEntityInIndustreeDb.entityValue),
    )
    .where(
      and(
        eq(plantationLinkedEntityInIndustreeDb.monitoringId, id as any),
        eq(plantationLinkedEntityInIndustreeDb.isactive, true),
      ),
    );

  const byType = new Map<string, Array<{ value: string; label: string | null; status: boolean | null }>>();
  for (const r of linkedRows) {
    if (!byType.has(r.entityType)) byType.set(r.entityType, []);
    byType.get(r.entityType)!.push({ value: r.entityValue, label: r.label, status: r.status });
  }

  const resolve = (refCode: string | null) =>
    refCode ? (refCodeMap.get(refCode) ?? { id: null, description: '' }) : { id: null, description: '' };

  return {
    id: row.id,
    plantationid: row.plantationid,
    candidateId: row.userId,
    plotId: row.plotId,
    yearOfPlantation: row.yearOfPlantation ?? null,
    visitDate: row.visitDate,
    avgSaplingHeight: row.avgSaplingHeight ? Number(row.avgSaplingHeight) : null,
    newShootsAppeared: resolve(row.newShootsAppeared).id,
    newShootsAppearedLabel: resolve(row.newShootsAppeared).description,
    avgNewShootsCount: row.avgNewShootsCount ? Number(row.avgNewShootsCount) : null,
    plantsSurvived: row.plantsSurvived ?? null,
    saplingMortality: resolve(row.saplingMortality).id,
    saplingMortalityLabel: resolve(row.saplingMortality).description,
    mortalityCount: row.mortalityCount ?? null,
    receivedReplacementSaplings: resolve(row.receivedReplacementSaplings).id,
    receivedReplacementSaplingsLabel: resolve(row.receivedReplacementSaplings).description,
    replacementSaplingsCount: row.replacementSaplingsCount ?? null,
    plantationCondition: resolve(row.plantationCondition).id,
    plantationConditionLabel: resolve(row.plantationCondition).description,
    farmerInterested: resolve(row.farmerInterested).id,
    farmerInterestedLabel: resolve(row.farmerInterested).description,
    performanceRating: resolve(row.performanceRating).id,
    performanceRatingLabel: resolve(row.performanceRating).description,
    irrigationSupport: row.irrigationSupport,
    irrigationSupportLabel: row.irrigationSupport ? (entityLabelMap.get(row.irrigationSupport) ?? '') : '',
    intercropAvailable: row.intercropAvailable,
    intercropAvailableLabel: row.intercropAvailable ? (entityLabelMap.get(row.intercropAvailable) ?? '') : '',
    plantProtectionAction: row.plantProtectionAction,
    plantProtectionActionLabel: row.plantProtectionAction ? (entityLabelMap.get(row.plantProtectionAction) ?? '') : '',
    farmerStatus: row.farmerStatus,
    farmerStatusLabel: row.farmerStatus ? (entityLabelMap.get(row.farmerStatus) ?? '') : '',
    location: row.location,
    farmerDropoutReason: row.farmerDropoutReason,
    plantationFollowupPhoto: row.plantationFollowupPhoto,
    plantationFollowupPreSignedPhoto: row.plantationFollowupPhoto ? await getPresignedUrl(row.plantationFollowupPhoto) : '',
    ...buildMonitoringLinkedFields(byType),
  };
}

// ── Write ─────────────────────────────────────────────────────────────────────

export interface PlantationMonitoringInput {
  candidateId: string;
  plantationId: string;
  plotId?: string | null;
  visitDate?: string | null;
  avgSaplingHeight?: string | number | null;
  newShootsAppeared?: string | null;           // entity ID → refDataCode
  avgNewShootsCount?: string | number | null;
  plantsSurvived?: number | null;
  saplingMortality?: string | null;             // entity ID → refDataCode
  mortalityCount?: number | null;
  receivedReplacementSaplings?: string | null;  // entity ID → refDataCode
  replacementSaplingsCount?: number | null;
  plantationCondition?: string | null;          // entity ID → refDataCode
  plantationFollowupPhoto?: string | null;
  farmerInterested?: string | null;             // entity ID → refDataCode
  performanceRating?: string | null;            // entity ID → refDataCode
  hasIrrigationSupport?: string | null;         // entity ID (stored directly)
  havePlotInterCrop?: string | null;            // entity ID (stored directly)
  plantProtectionAction?: string | null;        // entity ID (stored directly)
  farmerStatus?: string | null;                 // entity ID (stored directly)
  location?: string | null;
  dropoutReason?: string | null;
  multiselect?: Array<{ entityType: string; entityValue: string }>;
}

async function convertMonitoringRefCodes(db: DbOrTx, input: PlantationMonitoringInput) {
  const entityIds = [
    input.newShootsAppeared,
    input.saplingMortality,
    input.receivedReplacementSaplings,
    input.plantationCondition,
    input.farmerInterested,
    input.performanceRating,
  ].filter((id): id is string => !!id);

  const map = await batchEntityIdToRefDataCode(db, entityIds);
  return {
    newShootsAppeared: input.newShootsAppeared ? (map.get(input.newShootsAppeared) ?? null) : null,
    saplingMortality: input.saplingMortality ? (map.get(input.saplingMortality) ?? null) : null,
    receivedReplacementSaplings: input.receivedReplacementSaplings ? (map.get(input.receivedReplacementSaplings) ?? null) : null,
    plantationCondition: input.plantationCondition ? (map.get(input.plantationCondition) ?? null) : null,
    farmerInterested: input.farmerInterested ? (map.get(input.farmerInterested) ?? null) : null,
    performanceRating: input.performanceRating ? (map.get(input.performanceRating) ?? null) : null,
  };
}

export async function insertPlantationMonitoring(
  db: DbOrTx,
  input: PlantationMonitoringInput,
  userInfo: UserInfo,
): Promise<string> {
  const refCodes = await convertMonitoringRefCodes(db, input);

  const result = await db.transaction(async (tsx) => {
    // Get yearOfPlantation from the plantation details record
    const [plantationData] = await tsx
      .select({
        yearOfPlantation: sql<number>`EXTRACT(YEAR FROM ${plantationDetailsInIndustreeDb.plantationDate})`,
      })
      .from(plantationDetailsInIndustreeDb)
      .where(
        and(
          eq(plantationDetailsInIndustreeDb.userId, input.candidateId),
          eq(plantationDetailsInIndustreeDb.id, input.plantationId as any),
          eq(plantationDetailsInIndustreeDb.isactive, true),
        ),
      )
      .limit(1);

    const yearOfPlantation = plantationData ? Number(plantationData.yearOfPlantation) : null;
    const monitoringId = randomUUID();

    await tsx.insert(plantationFollowUpDetailsInIndustreeDb).values({
      id: monitoringId,
      userId: input.candidateId,
      plantationid: input.plantationId as any,
      yearOfPlantation,
      visitDate: input.visitDate ?? null,
      avgSaplingHeight: input.avgSaplingHeight != null ? String(input.avgSaplingHeight) : null,
      newShootsAppeared: refCodes.newShootsAppeared,
      avgNewShootsCount: input.avgNewShootsCount != null ? String(input.avgNewShootsCount) : null,
      plantsSurvived: input.plantsSurvived ?? null,
      saplingMortality: refCodes.saplingMortality,
      mortalityCount: input.mortalityCount ?? null,
      receivedReplacementSaplings: refCodes.receivedReplacementSaplings,
      replacementSaplingsCount: input.replacementSaplingsCount ?? null,
      plantationCondition: refCodes.plantationCondition,
      plantationFollowupPhoto: input.plantationFollowupPhoto ?? null,
      farmerInterested: refCodes.farmerInterested,
      performanceRating: refCodes.performanceRating,
      irrigationSupport: input.hasIrrigationSupport ?? null,
      intercropAvailable: input.havePlotInterCrop ?? null,
      plantProtectionAction: input.plantProtectionAction ?? null,
      farmerStatus: input.farmerStatus ?? null,
      monitoringLocation: input.location ?? null,
      farmerDropoutReason: input.dropoutReason ?? null,
      isactive: true,
      createduser: userInfo.userId,
      createdtenant: userInfo.admin.tenantId!,
      createddatetime: sql`now()`,
    } as any);

    // Farmer dropout → deactivate farmer
    if (input.farmerStatus === FARMER_DROPOUT_STATUS) {
      await tsx
        .update(userMasterInIndustreeDb)
        .set({ isActive: false, updatedUser: userInfo.userId, updatedDateTime: sql`now()` } as any)
        .where(eq(userMasterInIndustreeDb.id, input.candidateId));
    }

    // Insert linked entities
    if (input.multiselect && input.multiselect.length > 0) {
      await tsx.insert(plantationLinkedEntityInIndustreeDb).values(
        input.multiselect.map((d) => ({
          id: randomUUID(),
          userId: input.candidateId,
          plotid: input.plotId as any,
          monitoringId: monitoringId as any,
          section: 'plantation_details',
          entityType: d.entityType,
          entityValue: d.entityValue,
          isactive: true,
          createduser: userInfo.userId,
          createdtenant: userInfo.admin.tenantId!,
          createddatetime: sql`now()`,
        })),
      );
    }

    return monitoringId;
  });

  return result;
}

export async function updatePlantationMonitoring(
  db: DbOrTx,
  input: PlantationMonitoringInput & { id: string },
  userInfo: UserInfo,
): Promise<string> {
  const refCodes = await convertMonitoringRefCodes(db, input);

  const result = await db.transaction(async (tsx) => {
    // Get yearOfPlantation from the plantation details record
    const existing = await tsx
      .select({
        plantationid: plantationFollowUpDetailsInIndustreeDb.plantationid,
        userId: plantationFollowUpDetailsInIndustreeDb.userId,
      })
      .from(plantationFollowUpDetailsInIndustreeDb)
      .where(
        and(
          eq(plantationFollowUpDetailsInIndustreeDb.id, input.id as any),
          eq(plantationFollowUpDetailsInIndustreeDb.isactive, true),
        ),
      )
      .limit(1);

    if (existing.length === 0) throw new Error(`Monitoring record ${input.id} not found`);

    const [plantationData] = await tsx
      .select({
        yearOfPlantation: sql<number>`EXTRACT(YEAR FROM ${plantationDetailsInIndustreeDb.plantationDate})`,
      })
      .from(plantationDetailsInIndustreeDb)
      .where(
        and(
          eq(plantationDetailsInIndustreeDb.userId, existing[0].userId),
          eq(plantationDetailsInIndustreeDb.id, existing[0].plantationid as any),
          eq(plantationDetailsInIndustreeDb.isactive, true),
        ),
      )
      .limit(1);

    const yearOfPlantation = plantationData ? Number(plantationData.yearOfPlantation) : null;

    await tsx
      .update(plantationFollowUpDetailsInIndustreeDb)
      .set({
        yearOfPlantation,
        visitDate: input.visitDate ?? null,
        avgSaplingHeight: input.avgSaplingHeight != null ? String(input.avgSaplingHeight) : null,
        newShootsAppeared: refCodes.newShootsAppeared,
        avgNewShootsCount: input.avgNewShootsCount != null ? String(input.avgNewShootsCount) : null,
        plantsSurvived: input.plantsSurvived ?? null,
        saplingMortality: refCodes.saplingMortality,
        mortalityCount: input.mortalityCount ?? null,
        receivedReplacementSaplings: refCodes.receivedReplacementSaplings,
        replacementSaplingsCount: input.replacementSaplingsCount ?? null,
        plantationCondition: refCodes.plantationCondition,
        plantationFollowupPhoto: input.plantationFollowupPhoto ?? null,
        farmerInterested: refCodes.farmerInterested,
        performanceRating: refCodes.performanceRating,
        irrigationSupport: input.hasIrrigationSupport ?? null,
        intercropAvailable: input.havePlotInterCrop ?? null,
        plantProtectionAction: input.plantProtectionAction ?? null,
        farmerStatus: input.farmerStatus ?? null,
        monitoringLocation: input.location ?? null,
        farmerDropoutReason: input.dropoutReason ?? null,
        updateduser: userInfo.userId,
        updatedtenant: userInfo.admin.tenantId!,
        updateddatetime: sql`now()`,
      } as any)
      .where(eq(plantationFollowUpDetailsInIndustreeDb.id, input.id as any));

    // Farmer dropout → deactivate farmer
    if (input.farmerStatus === FARMER_DROPOUT_STATUS) {
      await tsx
        .update(userMasterInIndustreeDb)
        .set({ isActive: false, updatedUser: userInfo.userId, updatedDateTime: sql`now()` } as any)
        .where(eq(userMasterInIndustreeDb.id, input.candidateId));
    }

    // Handle linked entities if provided
    if (input.multiselect !== undefined) {
      if (input.plotId && input.multiselect.length > 0) {
        // Deactivate existing for changed entity types, then insert new
        const entityTypes = [...new Set(input.multiselect.map((m) => m.entityType))];
        await tsx
          .update(plantationLinkedEntityInIndustreeDb)
          .set({ isactive: false, updateduser: userInfo.userId, updateddatetime: sql`now()` } as any)
          .where(
            and(
              inArray(plantationLinkedEntityInIndustreeDb.entityType, entityTypes),
              eq(plantationLinkedEntityInIndustreeDb.monitoringId, input.id as any),
            ),
          );

        await tsx.insert(plantationLinkedEntityInIndustreeDb).values(
          input.multiselect.map((d) => ({
            id: randomUUID(),
            userId: input.candidateId,
            plotid: input.plotId as any,
            monitoringId: input.id as any,
            section: 'plantation_details',
            entityType: d.entityType,
            entityValue: d.entityValue,
            isactive: true,
            createduser: userInfo.userId,
            createdtenant: userInfo.admin.tenantId!,
            createddatetime: sql`now()`,
          })),
        );
      }
    }

    return input.id;
  });

  return result;
}

// ── Ref data for monitoring ───────────────────────────────────────────────────

export async function getMonitoringRefData(db: DbOrTx) {
  const codes = [
    'NEW_SHOOTS_APPEARED',
    'SAPLING_MORTALITY',
    'SAPLING_MORTALITY_REASONS',
    'SAPLING_REPLACEMENT_RECEIVED',
    'PLANTATION_CONDITION',
    'FARMER_INTEREST_LEVEL',
    'FARMER_PERFORMANCE_RATING',
    'MONITORING_FARMER_STATUS',
    'MONITORING_IRRIGATION_SUPPORT',
    'MONITORING_IRRIGATION_MODE',
    'MONITORING_INTERCROP_AVAILABLE',
    'MONITORING_INTERCROP_CATEGORY',
    'MONITORING_CEREALS_GRAINS',
    'MONITORING_PULSES_LEGUMES',
    'MONITORING_MILLETS',
    'MONITORING_OILSEEDS',
    'MONITORING_FRUITS',
    'MONITORING_VEGETABLES',
    'MONITORING_CASH_CROPS',
    'MONITORING_SPICES',
    'MONITORING_PLANTATION_CROPS',
    'MONITORING_PLANT_PROTECTION_ACTION',
    'MONITORING_PLANT_PROTECTION_TYPE',
  ];

  const groups = await db
    .select({ id: dataClassInIndustreeDb.id, code: dataClassInIndustreeDb.code })
    .from(dataClassInIndustreeDb)
    .where(inArray(dataClassInIndustreeDb.code, codes));

  const groupIdMap = new Map(groups.map((g) => [g.code, g.id]));
  const groupIds = groups.map((g) => g.id);
  if (groupIds.length === 0) return {};

  const rows = await (db as any).query.masterDataInIndustreeDb.findMany({
    where: (m: any, { eq: eqFn, and: andFn, inArray: inArrFn }: any) =>
      andFn(eqFn(m.isactive, true), inArrFn(m.refclass, groupIds)),
    with: {
      masterDataTranslationInIndustreeDbs_masterdataId: {
        where: (t: any, { eq: eqFn }: any) => eqFn(t.isactive, true),
      },
      dataClassInIndustreeDb: true,
    },
  });

  const toOption = (d: any) => ({
    value: d.id,
    label: d.description,
    ...Object.assign(
      {},
      ...(d.masterDataTranslationInIndustreeDbs_masterdataId ?? []).map((t: any) => ({
        [`label${t.languageCode.split('.')[1]?.substring(0, 2)}`]: t.description,
      })),
    ),
  });

  const toLinkedOption = (d: any) => ({ ...toOption(d), entityType: d.dataClassInIndustreeDb?.id });

  const filter = (code: string) => rows.filter((r: any) => r.dataClassInIndustreeDb?.id === groupIdMap.get(code));
  const sort = (arr: any[]) => arr.sort((a: any, b: any) => Number(a.value) - Number(b.value));

  return {
    newShootsAppeared: sort(filter('NEW_SHOOTS_APPEARED').map(toOption)),
    saplingMortality: sort(filter('SAPLING_MORTALITY').map(toOption)),
    mortalityReasons: sort(filter('SAPLING_MORTALITY_REASONS').map(toLinkedOption)),
    receivedReplacementSaplings: sort(filter('SAPLING_REPLACEMENT_RECEIVED').map(toOption)),
    plantationCondition: sort(filter('PLANTATION_CONDITION').map(toOption)),
    farmerInterested: sort(filter('FARMER_INTEREST_LEVEL').map(toOption)),
    performanceRating: sort(filter('FARMER_PERFORMANCE_RATING').map(toOption)),
    farmerMonitoringStatus: sort(filter('MONITORING_FARMER_STATUS').map(toOption)),
    irrigationSupport: sort(filter('MONITORING_IRRIGATION_SUPPORT').map(toOption)),
    irrigationMode: sort(filter('MONITORING_IRRIGATION_MODE').map(toLinkedOption)),
    isInterCropAvailable: sort(filter('MONITORING_INTERCROP_AVAILABLE').map(toOption)),
    interCropCategory: sort(filter('MONITORING_INTERCROP_CATEGORY').map(toLinkedOption)),
    cerealsOrGrains: sort(filter('MONITORING_CEREALS_GRAINS').map(toLinkedOption)),
    pulsesOrLegumes: sort(filter('MONITORING_PULSES_LEGUMES').map(toLinkedOption)),
    millets: sort(filter('MONITORING_MILLETS').map(toLinkedOption)),
    oilseeds: sort(filter('MONITORING_OILSEEDS').map(toLinkedOption)),
    fruits: sort(filter('MONITORING_FRUITS').map(toLinkedOption)),
    vegetables: sort(filter('MONITORING_VEGETABLES').map(toLinkedOption)),
    cashCrops: sort(filter('MONITORING_CASH_CROPS').map(toLinkedOption)),
    spices: sort(filter('MONITORING_SPICES').map(toLinkedOption)),
    plantationCrops: sort(filter('MONITORING_PLANTATION_CROPS').map(toLinkedOption)),
    plantProtectionAction: sort(filter('MONITORING_PLANT_PROTECTION_ACTION').map(toOption)),
    plantProtection: sort(filter('MONITORING_PLANT_PROTECTION_TYPE').map(toLinkedOption)),
  };
}
