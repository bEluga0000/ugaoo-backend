/**
 * Land Verification Service
 *
 * Four sections: Land Verification (plot data), Land Assessment,
 * Land Mapping, Land Assessment Result.
 *
 * Key patterns (same as baseline):
 * - reuses linkedEntity helpers from landVerificationModel
 * - refDataCodes ↔ IDs converted in batches (no N+1)
 * - otherText reused from baseline otherTextModel
 * - state-based ref data filtering via masterDataStateConfig
 */

import { and, eq, inArray, sql } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { AppError, ErrorCodes } from '@/types/domain';
import { toTitleCase } from '@/utils/toTitleCase';
import { upsertOtherText } from '@/models/baseline/otherTextModel';
import { batchEntityIdToRefDataCode, batchRefDataCodeToEntityId } from '@/utils/masterDataUtils';

import {
  masterDataInIndustreeDb,
  userMasterInIndustreeDb,
  plotMasterInIndustreeDb,
  landAssessmentInIndustreeDb,
  landMappingInIndustreeDb,
  landAssessmentResultInIndustreeDb,
  landVerificationLinkedEntityInIndustreeDb,
} from '@/models/schema';

import {
  getLvRefDataByGroups,
  resolveStateCode,
  getCandidateStateAndProject,
  shouldAutoAssignBamboo,
  BAMBOO_SUITABLE_ENTITY_ID,
  IRRIGATION_SOURCE_ENTITY_TYPE,
} from '@/models/landVerification/lvRefDataModel';

import { getLandVerificationData, upsertLandVerificationPlot } from '@/models/landVerification/landVerificationPlotModel';
import { getLandAssessmentData, upsertLandAssessment } from '@/models/landVerification/landAssessmentModel';
import { getLandMappingData, upsertLandMapping } from '@/models/landVerification/landMappingModel';
import { getLandAssessmentResultData, upsertLandAssessmentResult } from '@/models/landVerification/landAssessmentResultModel';
import {
  getLvLinkedEntitiesByTypeAndPlot,
  insertLvLinkedEntities,
  deactivateLvLinkedEntities,
  activateLvLinkedEntities,
} from '@/models/landVerification/landVerificationLinkedEntityModel';

import type {
  CreateLandVerificationInput,
  CreateLandAssessmentInput,
  CreateLandMappingInput,
  CreateLandAssessmentResultInput,
  SyncLandVerificationInput,
  LvBulkUpdateInput,
  LvBulkRow,
} from '@/types/schemas/landVerification/landVerificationSchema';

// ── Ref data group codes ────────────────────────────────────────────────────

const LAND_ASSESSMENT_GROUPS = [
  'GEO_TOPOGRAPHY',
  'GEO_LANDFORM',
  'GEO_SOIL_TYPE',
  'GEO_SOIL_COLOR',
  'GEO_SOIL_CONDITION',
  'IRRIGATION_SOURCE',
  'IRRIGATION_FACILITY_AVAILABILITY',
  'VILLAGE_ORG',
  'LANDVER_OWNERSHIP_TYPE',
  'PLANTATION_LAND_TYPE',
  'LV_LAND_UNIT',
];
const LAND_VERIFICATION_GROUPS = [
  'BASELINE_DISTANCE_PLANTATION_TO_HOME_KM',
  'BASELINE_FARMER_LANDHOLDER_RELATIONSHIP',
];
const LAND_RESULT_GROUPS = ['BAMBOO_LAND_SUITABILITY'];

// ── Ref data endpoints ──────────────────────────────────────────────────────

export async function getLandAssessmentRefData(db: DbOrTx, userInfo: UserInfo) {
  const stateCode = await resolveStateCode(db, userInfo.state);
  const map = await getLvRefDataByGroups(db, LAND_ASSESSMENT_GROUPS, stateCode);

  return {
    topography: map.get('GEO_TOPOGRAPHY') ?? [],
    landform: map.get('GEO_LANDFORM') ?? [],
    soilType: map.get('GEO_SOIL_TYPE') ?? [],
    soilColor: map.get('GEO_SOIL_COLOR') ?? [],
    soilCondition: map.get('GEO_SOIL_CONDITION') ?? [],
    irrigationSource: map.get('IRRIGATION_SOURCE') ?? [],
    irrigationAvailable: map.get('IRRIGATION_FACILITY_AVAILABILITY') ?? [],
    villageOrg: map.get('VILLAGE_ORG') ?? [],
    landOwnershipType: map.get('LANDVER_OWNERSHIP_TYPE') ?? [],
    plantationLandType: map.get('PLANTATION_LAND_TYPE') ?? [],
    landUnit: map.get('LV_LAND_UNIT') ?? [],
  };
}

export async function getLandVerificationRefData(db: DbOrTx, userInfo: UserInfo) {
  const stateCode = await resolveStateCode(db, userInfo.state);
  const map = await getLvRefDataByGroups(db, LAND_VERIFICATION_GROUPS, stateCode);

  return {
    distanceToHome: map.get('BASELINE_DISTANCE_PLANTATION_TO_HOME_KM') ?? [],
    farmerLandholderRelationship: map.get('BASELINE_FARMER_LANDHOLDER_RELATIONSHIP') ?? [],
  };
}

export async function getLandMappingRefData(_db: DbOrTx, _userInfo: UserInfo) {
  return {};
}

export async function getLandAssessmentResultRefData(db: DbOrTx, userInfo: UserInfo) {
  const stateCode = await resolveStateCode(db, userInfo.state);
  const map = await getLvRefDataByGroups(db, LAND_RESULT_GROUPS, stateCode);
  return { suitableForBamboo: map.get('BAMBOO_LAND_SUITABILITY') ?? [] };
}

/** All ref data in one call — optimised, single query batch. */
export async function getAllLvStructuredRefData(db: DbOrTx, userInfo: UserInfo) {
  const stateCode = await resolveStateCode(db, userInfo.state);
  const allCodes = [...LAND_ASSESSMENT_GROUPS, ...LAND_VERIFICATION_GROUPS, ...LAND_RESULT_GROUPS];
  const map = await getLvRefDataByGroups(db, allCodes, stateCode);

  return {
    'Land Assessment': {
      topography: map.get('GEO_TOPOGRAPHY') ?? [],
      landform: map.get('GEO_LANDFORM') ?? [],
      soilType: map.get('GEO_SOIL_TYPE') ?? [],
      soilColor: map.get('GEO_SOIL_COLOR') ?? [],
      soilCondition: map.get('GEO_SOIL_CONDITION') ?? [],
      irrigationAvailable: map.get('IRRIGATION_FACILITY_AVAILABILITY') ?? [],
      irrigationSource: map.get('IRRIGATION_SOURCE') ?? [],
      villageOrg: map.get('VILLAGE_ORG') ?? [],
      landOwnershipType: map.get('LANDVER_OWNERSHIP_TYPE') ?? [],
      plantationLandType: map.get('PLANTATION_LAND_TYPE') ?? [],
      landUnit: map.get('LV_LAND_UNIT') ?? [],
    },
    LandVerification: {
      distanceToHome: map.get('BASELINE_DISTANCE_PLANTATION_TO_HOME_KM') ?? [],
      farmerLandholderRelationship: map.get('BASELINE_FARMER_LANDHOLDER_RELATIONSHIP') ?? [],
    },
    LandMapping: {},
    LandAssessmentResult: {
      suitableForBamboo: map.get('BAMBOO_LAND_SUITABILITY') ?? [],
    },
  };
}

// ── GET: per-section ────────────────────────────────────────────────────────

export async function getLandVerification(
  db: DbOrTx,
  candidateId: string,
  plotId?: string,
) {
  return getLandVerificationData(db, candidateId, plotId);
}

export async function getLandMapping(
  db: DbOrTx,
  candidateId: string,
  plotId?: string,
) {
  return getLandMappingData(db, candidateId, plotId);
}

export async function getLandAssessment(
  db: DbOrTx,
  candidateId: string,
  plotId?: string,
) {
  const row = await getLandAssessmentData(db, candidateId, plotId);

  if (!row) {
    return {
      id: null,
      userId: candidateId,
      plotId: null,
      topography: '',        topographyLabel: '',
      landform: '',          landformLabel: '',
      soilType: '',          soilTypeLabel: '',
      soilColor: '',         soilColorLabel: '',
      soilCondition: '',     soilConditionLabel: '',
      irrigationAvailable: '', irrigationAvailableLabel: '',
      villageOrginizationStatus: '', villageOrginizationStatusLabel: '',
      landOwnershipType: '',  landOwnershipTypeLabel: '',
      plantationLandType: '', plantationLandTypeLabel: '',
      villageOrganisationName: '',
      plantationLandSelected: '', plantationLandSelectedLabel: '',
      howMuchPlantationLandSelected: '',
      irrigationSource: [],
    };
  }

  // Batch-convert refDataCodes → entity IDs (topography/landform/soilType/soilColor/soilCondition/irrigationAvailable)
  const refCodes = [
    row.topography,
    row.landform,
    row.soilType,
    row.soilColor,
    row.soilCondition,
    row.irrigationAvailable,
  ].filter(Boolean) as string[];

  const [codeToId, irrigationSourceRaw] = await Promise.all([
    batchRefDataCodeToEntityId(db, refCodes),
    getLvLinkedEntitiesByTypeAndPlot(db, IRRIGATION_SOURCE_ENTITY_TYPE, candidateId, plotId),
  ]);

  // Batch-fetch labels for refDataCode fields AND irrigation source entity IDs in parallel
  const irrigationEntityIds = irrigationSourceRaw.map((r) => r.entityValue).filter(Boolean) as string[];

  const [refCodeItems, irrigationLabelRows] = await Promise.all([
    refCodes.length > 0
      ? db
          .select({ refDataCode: masterDataInIndustreeDb.refDataCode, description: masterDataInIndustreeDb.description })
          .from(masterDataInIndustreeDb)
          .where(inArray(masterDataInIndustreeDb.refDataCode, refCodes))
      : Promise.resolve([]),
    irrigationEntityIds.length > 0
      ? db
          .select({ id: masterDataInIndustreeDb.id, description: masterDataInIndustreeDb.description })
          .from(masterDataInIndustreeDb)
          .where(inArray(masterDataInIndustreeDb.id, irrigationEntityIds))
      : Promise.resolve([]),
  ]);

  const codeToLabel = new Map(refCodeItems.map((r) => [r.refDataCode!, r.description ?? '']));
  const idToLabel = new Map(irrigationLabelRows.map((r) => [r.id, r.description ?? '']));

  const toId = (code: string | null) => (code ? codeToId.get(code) ?? '' : '');
  const toLabel = (code: string | null) => (code ? codeToLabel.get(code) ?? '' : '');

  // Shape irrigation source items so the frontend can display them as { value, label }
  const irrigationSource = irrigationSourceRaw.map((r) => ({
    id: r.id,
    value: r.entityValue,
    label: idToLabel.get(r.entityValue) ?? r.entityValue,
    entityType: r.entityType,
    section: r.section,
    plotId: r.plotId,
  }));

  return {
    id: row.id,
    userId: row.userId,
    plotId: row.plotId,
    topography: toId(row.topography),
    topographyLabel: toLabel(row.topography),
    landform: toId(row.landform),
    landformLabel: toLabel(row.landform),
    soilType: toId(row.soilType),
    soilTypeLabel: toLabel(row.soilType),
    soilColor: toId(row.soilColor),
    soilColorLabel: toLabel(row.soilColor),
    soilCondition: toId(row.soilCondition),
    soilConditionLabel: toLabel(row.soilCondition),
    irrigationAvailable: toId(row.irrigationAvailable),
    irrigationAvailableLabel: toLabel(row.irrigationAvailable),
    villageOrginizationStatus: row.villageOrginizationStatus ?? '',
    villageOrginizationStatusLabel: row.villageOrginizationStatusLabel ?? '',
    landOwnershipType: row.landOwnershipType ?? '',
    landOwnershipTypeLabel: row.landOwnershipTypeLabel ?? '',
    plantationLandType: row.plantationLandType ?? '',
    plantationLandTypeLabel: row.plantationLandTypeLabel ?? '',
    villageOrganisationName: row.villageOrganisationName ?? '',
    plantationLandSelected: row.plantationLandSelected ?? '',
    plantationLandSelectedLabel: row.plantationLandSelectedLabel ?? '',
    howMuchPlantationLandSelected: row.howMuchPlantationLandSelected ?? '',
    irrigationSource,
  };
}

export async function getLandAssessmentResult(
  db: DbOrTx,
  candidateId: string,
  plotId?: string,
) {
  const row = await getLandAssessmentResultData(db, candidateId, plotId);

  if (!row) {
    return {
      id: null,
      userId: candidateId,
      plotId: null,
      suitableForBamboo: '',
      suitableForBambooLabel: '',
      totalScore: '',
      remarks: '',
    };
  }

  // Convert suitableForBamboo refDataCode → entity ID + label in one query
  let suitableId = '';
  let suitableLabel = '';
  if (row.suitableForBamboo) {
    const [matched] = await db
      .select({ id: masterDataInIndustreeDb.id, description: masterDataInIndustreeDb.description })
      .from(masterDataInIndustreeDb)
      .where(eq(masterDataInIndustreeDb.refDataCode, row.suitableForBamboo))
      .limit(1);
    suitableId = matched?.id ?? '';
    suitableLabel = matched?.description ?? '';
  }

  return {
    id: row.id,
    userId: row.userId,
    plotId: row.plotId,
    suitableForBamboo: suitableId,
    suitableForBambooLabel: suitableLabel,
    totalScore: row.totalScore ?? '',
    remarks: row.remarks ?? '',
  };
}

// ── CREATE / UPSERT ─────────────────────────────────────────────────────────

export async function createLandVerificationService(
  db: DbOrTx,
  input: CreateLandVerificationInput,
  userInfo: UserInfo,
) {
  if (!input.plotId && !input.candidateId) {
    throw new AppError(ErrorCodes.VALIDATION_ERROR, 400, 'plotId and candidateId are required');
  }

  const plotId = await db.transaction(async (tsx) => {
    const pid = await upsertLandVerificationPlot(tsx, {
      candidateId: input.candidateId,
      plotId: input.plotId,
      distanceToHome: input.distanceToHome,
      landholderName: input.landholderName,
      farmerLandholderRelationship: input.farmerLandholderRelationship,
      landSurveyNumber: input.landSurveyNumber,
    }, userInfo);

    const ops: Promise<unknown>[] = [];

    // Other texts
    if (input.otherTexts?.length) {
      ops.push(
        upsertOtherText(
          tsx,
          input.otherTexts.map((ot) => ({
            id: ot.id,
            questionId: ot.questionId,
            response: ot.response,
            plotid: pid,
          })),
          input.candidateId,
          userInfo,
          pid,
        ),
      );
    }

    // Multiselect
    if (input.addNewMultiSelect?.length) {
      ops.push(insertLvLinkedEntities(tsx, input.candidateId, pid, 'landVerification', input.addNewMultiSelect, userInfo));
    }
    if (input.inactiveMultiSelect?.length) {
      ops.push(deactivateLvLinkedEntities(tsx, input.inactiveMultiSelect, userInfo));
    }
    if (input.activeMultiSelect?.length) {
      ops.push(activateLvLinkedEntities(tsx, input.activeMultiSelect, userInfo));
    }

    await Promise.all(ops);
    return pid;
  });

  return { candidateId: input.candidateId, landVerificationId: plotId, plotId };
}

export async function createLandAssessmentService(
  db: DbOrTx,
  input: CreateLandAssessmentInput,
  userInfo: UserInfo,
) {
  // Convert entity IDs → refDataCodes in one batch (before transaction)
  const entityIds = [
    input.topography,
    input.landform,
    input.soilType,
    input.soilColor,
    input.soilCondition,
    input.irrigationAvailable,
  ].filter(Boolean) as string[];

  // Determine auto-bamboo eligibility (parallel with ID conversion)
  const [idToCode, candidateInfo] = await Promise.all([
    batchEntityIdToRefDataCode(db, entityIds),
    input.candidateId ? getCandidateStateAndProject(db, input.candidateId) : Promise.resolve(null),
  ]);

  const toCode = (id: string | null | undefined) => (id ? idToCode.get(id) ?? null : null);

  const shouldAutoCreate =
    candidateInfo && shouldAutoAssignBamboo(candidateInfo.state, candidateInfo.projectName);

  const landAssessmentId = await db.transaction(async (tsx) => {
    const aid = await upsertLandAssessment(tsx, {
      candidateId: input.candidateId,
      plotId: input.plotId,
      topography: toCode(input.topography),
      landform: toCode(input.landform),
      soilType: toCode(input.soilType),
      soilColor: toCode(input.soilColor),
      soilCondition: toCode(input.soilCondition),
      irrigationAvailable: toCode(input.irrigationAvailable),
      villageOrganisationStatus: input.villageOrginizationStatus,
      villageOrganisationName: input.villageOrginizationName,
      landOwnershipType: input.landOwnershipType,
      plantationLandUnit: input.selectedBambooPlantationLand,
      howMuchPlantationLandSelected: input.howMuchPlantationLandSelected,
      plantationLandType: input.plantationLandType,
    }, userInfo);

    const ops: Promise<unknown>[] = [];
    // Irrigation source multiselect (section = landAssessment)
    if (input.addNewMultiSelect?.length) {
      ops.push(insertLvLinkedEntities(tsx, input.candidateId, input.plotId ?? undefined, 'landAssessment', input.addNewMultiSelect, userInfo));
    }
    if (input.inactiveMultiSelect?.length) {
      ops.push(deactivateLvLinkedEntities(tsx, input.inactiveMultiSelect, userInfo));
    }
    if (input.activeMultiSelect?.length) {
      ops.push(activateLvLinkedEntities(tsx, input.activeMultiSelect, userInfo));
    }
    await Promise.all(ops);
    return aid;
  });

  // Auto-create bamboo suitability result for non-KA/MH or non-Industree Foundation farmers
  if (shouldAutoCreate && input.plotId) {
    try {
      const [existing] = await db
        .select({ id: landAssessmentResultInIndustreeDb.id })
        .from(landAssessmentResultInIndustreeDb)
        .where(
          and(
            eq(landAssessmentResultInIndustreeDb.userId, input.candidateId),
            eq(landAssessmentResultInIndustreeDb.plotid, input.plotId),
            eq(landAssessmentResultInIndustreeDb.isactive, true),
          ),
        )
        .limit(1);

      if (!existing) {
        // Convert the "Yes" entity ID to refDataCode
        const autoCodeMap = await batchEntityIdToRefDataCode(db, [BAMBOO_SUITABLE_ENTITY_ID]);
        const autoCode = autoCodeMap.get(BAMBOO_SUITABLE_ENTITY_ID) ?? null;
        await upsertLandAssessmentResult(db, {
          candidateId: input.candidateId,
          plotId: input.plotId,
          suitableForBamboo: autoCode,
        }, userInfo);
      }
    } catch {
      // non-fatal — land assessment creation already succeeded
    }
  }

  return { candidateId: input.candidateId, landAssessmentId, plotId: input.plotId };
}

export async function createLandMappingService(
  db: DbOrTx,
  input: CreateLandMappingInput,
  userInfo: UserInfo,
) {
  const landMappingId = await upsertLandMapping(db, {
    candidateId: input.candidateId,
    plotId: input.plotId,
    landAreaAcres: input.landAreaAcres,
    geoFence: input.geoFence,
    location: input.location,
    altitude: input.altitude,
    landPhotoUrl: input.landPhoto ?? input.landPhotoUrl,
  }, userInfo);

  return { candidateId: input.candidateId, landMappingId, plotId: input.plotId };
}

export async function createLandAssessmentResultService(
  db: DbOrTx,
  input: CreateLandAssessmentResultInput,
  userInfo: UserInfo,
) {
  let suitableEntityId = input.suitableForBamboo;

  // Determine if we should auto-assign
  const candidateInfo = await getCandidateStateAndProject(db, input.candidateId);
  const autoAssign = !candidateInfo || shouldAutoAssignBamboo(candidateInfo.state, candidateInfo.projectName);
  if (autoAssign && !suitableEntityId) {
    suitableEntityId = BAMBOO_SUITABLE_ENTITY_ID;
  }

  // Convert entity ID → refDataCode
  let suitableRefCode: string | null = null;
  if (suitableEntityId) {
    const codeMap = await batchEntityIdToRefDataCode(db, [suitableEntityId]);
    suitableRefCode = codeMap.get(suitableEntityId) ?? null;
    if (!suitableRefCode) {
      throw new AppError(ErrorCodes.NOT_FOUND, 404, `Bamboo suitability entity ${suitableEntityId} not found`);
    }
  }

  const landAssessmentResultId = await upsertLandAssessmentResult(db, {
    candidateId: input.candidateId,
    plotId: input.plotId,
    totalScore: input.totalScore,
    suitableForBamboo: suitableRefCode,
    remarks: input.remarks,
  }, userInfo);

  return { candidateId: input.candidateId, landAssessmentResultId, plotId: input.plotId };
}

// ── SYNC (all four at once) ─────────────────────────────────────────────────

export async function syncLandVerificationForms(
  db: DbOrTx,
  input: SyncLandVerificationInput,
  userInfo: UserInfo,
) {
  // Determine eligibility once for the result form (if provided)
  const resultCandidateId =
    input.landAssessmentResult?.candidateId ||
    input.landAssessment?.candidateId ||
    input.landVerification?.candidateId ||
    input.landMapping?.candidateId;

  let shouldProcessResult = true;
  if (resultCandidateId) {
    const info = await getCandidateStateAndProject(db, resultCandidateId);
    if (info) {
      const autoAssign = shouldAutoAssignBamboo(info.state, info.projectName);
      shouldProcessResult = !autoAssign; // process only if KA/MH + Industree Foundation
    }
  }

  const promises: Promise<unknown>[] = [];
  const keys: string[] = [];

  if (input.landVerification) {
    promises.push(createLandVerificationService(db, input.landVerification, userInfo));
    keys.push('landVerification');
  }
  if (input.landAssessment) {
    promises.push(createLandAssessmentService(db, input.landAssessment, userInfo));
    keys.push('landAssessment');
  }
  if (input.landMapping) {
    promises.push(createLandMappingService(db, input.landMapping, userInfo));
    keys.push('landMapping');
  }
  if (input.landAssessmentResult) {
    const resultInput = shouldProcessResult
      ? input.landAssessmentResult
      : { ...input.landAssessmentResult, suitableForBamboo: BAMBOO_SUITABLE_ENTITY_ID };
    promises.push(createLandAssessmentResultService(db, resultInput, userInfo));
    keys.push('landAssessmentResult');
  }

  const results = await Promise.all(promises);
  const data: Record<string, string> = {};
  results.forEach((r: any, i) => {
    const key = keys[i];
    if (r.landVerificationId) data.landVerificationId = r.landVerificationId;
    if (r.landAssessmentId) data.landAssessmentId = r.landAssessmentId;
    if (r.landMappingId) data.landMappingId = r.landMappingId;
    if (r.landAssessmentResultId) data.landAssessmentResultId = r.landAssessmentResultId;
    data[`${key}Id`] = r.candidateId ?? key;
  });

  return {
    candidateId: resultCandidateId ?? 'N/A',
    message: 'Land verification forms synced successfully',
    data,
  };
}

// ── BULK UPDATE ─────────────────────────────────────────────────────────────

export async function lvBulkUpdate(
  db: DbOrTx,
  input: LvBulkUpdateInput,
  userInfo: UserInfo,
) {
  const results = [];
  for (const row of input.rows) {
    if (row.__uiStatus === 'INVALID') {
      results.push({ __rowNumber: row.__rowNumber, __status: 'INVALID', __error: row.__uiError ?? 'Frontend validation failed' });
      continue;
    }
    try {
      const farmerId = await singleLvBulkUpdate(db, row, userInfo);
      results.push({ __rowNumber: row.__rowNumber, __status: 'UPLOADED', __error: '', farmerId });
    } catch (err: any) {
      results.push({ __rowNumber: row.__rowNumber, __status: 'INVALID', __error: err?.message ?? 'Backend validation failed' });
    }
  }
  const success = results.filter((r) => r.__status === 'UPLOADED').length;
  return { rows: results, summary: { total: input.rows.length, success, failed: input.rows.length - success } };
}

async function singleLvBulkUpdate(
  db: DbOrTx,
  input: LvBulkRow,
  userInfo: UserInfo,
) {
  // 1. Resolve farmer + plot in parallel
  const [farmerRows, plotRows] = await Promise.all([
    db
      .select({ id: userMasterInIndustreeDb.id })
      .from(userMasterInIndustreeDb)
      .where(eq(userMasterInIndustreeDb.usersystemid, input.farmerId)),
    input.plotName
      ? db
          .select({ id: plotMasterInIndustreeDb.id })
          .from(plotMasterInIndustreeDb)
          .where(eq(plotMasterInIndustreeDb.plotName, input.plotName))
      : Promise.resolve([]),
  ]);

  if (!farmerRows.length) {
    throw new Error(`Farmer with id (${input.farmerId}) not found`);
  }
  if (input.plotName && !plotRows.length) {
    throw new Error(`Plot (${input.plotName}) not found for farmer (${input.farmerId})`);
  }

  const farmerId = farmerRows[0].id;
  const plotId = (plotRows as any[])[0]?.id as string | undefined;

  // 2. Batch-convert entity IDs → refDataCodes
  const idsToConvert = [
    input.topography,
    input.landform,
    input.soilType,
    input.soilColor,
    input.soilCondition,
    input.irrigationAvailable,
    input.distanceBetweenPlantationLandAndHomeLand,
    input.farmerLandholderRelationship,
    input.bambooLandSuitability,
  ].filter(Boolean) as string[];

  const idToCode = await batchEntityIdToRefDataCode(db, idsToConvert);
  const toCode = (id: string | null | undefined) => (id ? idToCode.get(id) ?? null : null);

  const submittedBy = userInfo.userId;

  // 3. Build payloads
  const landAssessmentPayload: Record<string, unknown> = {
    updateddatetime: sql`now()`,
    updateduser: submittedBy,
  };
  if (input.villageOrganisation) landAssessmentPayload.villageOrganisationStatus = input.villageOrganisation;
  if (input.nameOfVillageOrganisation) landAssessmentPayload.villageOrganisationName = toTitleCase(input.nameOfVillageOrganisation);
  if (input.topography) landAssessmentPayload.topography = toCode(input.topography);
  if (input.landform) landAssessmentPayload.landform = toCode(input.landform);
  if (input.soilType) landAssessmentPayload.soilType = toCode(input.soilType);
  if (input.soilColor) landAssessmentPayload.soilColor = toCode(input.soilColor);
  if (input.soilCondition) landAssessmentPayload.soilCondition = toCode(input.soilCondition);
  if (input.irrigationAvailable) landAssessmentPayload.irrigationAvailable = toCode(input.irrigationAvailable);
  if (input.landOwnershipType) landAssessmentPayload.landOwnershipType = input.landOwnershipType;
  if (input.howMuchLand) landAssessmentPayload.howMuchPlantationLandSelected = input.howMuchLand;
  if (input.plantationLandSelected) landAssessmentPayload.plantationLandType = input.plantationLandSelected;

  const landMappingPayload: Record<string, unknown> = {
    updateddatetime: sql`now()`,
    updateduser: submittedBy,
  };
  if (input.landArea) landMappingPayload.landAreaAcres = parseFloat(input.landArea);

  const landResultPayload: Record<string, unknown> = {
    updateddatetime: sql`now()`,
    updateduser: submittedBy,
  };
  if (input.totalScore) landResultPayload.totalScore = parseFloat(input.totalScore).toString();
  if (input.bambooLandSuitability) landResultPayload.suitableForBamboo = toCode(input.bambooLandSuitability);
  if (input.remarks) landResultPayload.remarks = toTitleCase(input.remarks);

  // 4. Transaction
  await db.transaction(async (tsx) => {
    const updates: Promise<unknown>[] = [];

    if (Object.keys(landAssessmentPayload).length > 2) {
      updates.push(
        tsx.update(landAssessmentInIndustreeDb)
          .set(landAssessmentPayload as any)
          .where(
            and(
              eq(landAssessmentInIndustreeDb.userId, farmerId),
              plotId ? eq(landAssessmentInIndustreeDb.plotid, plotId) : sql`true`,
            ),
          ),
      );
    }

    if (Object.keys(landMappingPayload).length > 2) {
      updates.push(
        tsx.update(landMappingInIndustreeDb)
          .set(landMappingPayload as any)
          .where(
            and(
              eq(landMappingInIndustreeDb.userId, farmerId),
              plotId ? eq(landMappingInIndustreeDb.plotid, plotId) : sql`true`,
            ),
          ),
      );
    }

    if (Object.keys(landResultPayload).length > 2) {
      updates.push(
        tsx.update(landAssessmentResultInIndustreeDb)
          .set(landResultPayload as any)
          .where(
            and(
              eq(landAssessmentResultInIndustreeDb.userId, farmerId),
              plotId ? eq(landAssessmentResultInIndustreeDb.plotid, plotId) : sql`true`,
            ),
          ),
      );
    }

    // Irrigation source multiselect
    if (input.irrigationSource?.length) {
      const entityTypes = input.irrigationSource.map((d) => d.entityType);
      updates.push(
        tsx.update(landVerificationLinkedEntityInIndustreeDb)
          .set({ isactive: false, updateddatetime: sql`now()`, updateduser: submittedBy } as any)
          .where(
            and(
              inArray(landVerificationLinkedEntityInIndustreeDb.entityType, entityTypes),
              eq(landVerificationLinkedEntityInIndustreeDb.userId, farmerId),
              plotId ? eq(landVerificationLinkedEntityInIndustreeDb.plotid, plotId) : sql`true`,
            ),
          ),
      );
      await Promise.all(updates);
      await insertLvLinkedEntities(tsx, farmerId, plotId, 'landAssessment', input.irrigationSource, userInfo);
    } else {
      await Promise.all(updates);
    }
  });

  return farmerId;
}
