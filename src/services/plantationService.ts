/**
 * Plantation service.
 * Orchestrates land preparation + plantation details + plantation monitoring.
 *
 * Land-verification guard lives here (write operations check that
 * landAssessmentResult.suitableForBamboo = 'BAMBOO_LAND_SUITABILITY.YES').
 *
 * Bulk operations iterate rows and capture per-row errors without aborting.
 */

import { and, eq } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import {
  landAssessmentResultInIndustreeDb,
  plotMasterInIndustreeDb,
  plantationDetailsInIndustreeDb,
  userMasterInIndustreeDb,
} from '@/models/schema';
import { AppError, ErrorCodes } from '@/types/domain';

import {
  getLandPreparation,
  getLandPreparationById,
  insertLandPreparation,
  updateLandPreparation,
} from '@/models/plantation/landPreparationModel';

import {
  getPlantationDetails,
  getPlantationDetailsById,
  insertPlantationDetails,
  updatePlantationDetails,
  checkPlantationDuplicate,
  getPlantationRefData,
} from '@/models/plantation/plantationDetailsModel';

import {
  getPlantationYear,
  getPlantationMonitoringDetails,
  getPlantationMonitoringById,
  insertPlantationMonitoring,
  updatePlantationMonitoring,
  getMonitoringRefData,
} from '@/models/plantation/plantationMonitoringModel';

import type {
  AddLandPreparationInput,
  UpdateLandPreparationInput,
  AddPlantationDetailsInput,
  UpdatePlantationDetailsInput,
  SyncPlantationInput,
  PrePlantationBulkRowInput,
  PlantationEvalBulkRowInput,
  AddMonitoringInput,
  UpdateMonitoringInput,
  MonitoringBulkRowInput,
} from '@/types/schemas/plantation/plantationSchema';

// ── Land verification guard ───────────────────────────────────────────────────

async function checkLandVerification(db: DbOrTx, candidateId: string, plotId: string) {
  const rows = await db
    .select({ id: landAssessmentResultInIndustreeDb.id })
    .from(landAssessmentResultInIndustreeDb)
    .where(
      and(
        eq(landAssessmentResultInIndustreeDb.userId, candidateId),
        eq(landAssessmentResultInIndustreeDb.plotid, plotId as any),
        eq(landAssessmentResultInIndustreeDb.suitableForBamboo, 'BAMBOO_LAND_SUITABILITY.YES'),
        eq(landAssessmentResultInIndustreeDb.isactive, true),
      ),
    )
    .limit(1);

  if (rows.length === 0) {
    throw new AppError(
      ErrorCodes.NOT_FOUND,
      400,
      `Land verification is not completed for plot ID '${plotId}'. Please complete land verification first.`,
    );
  }
}

// ── Ref data ──────────────────────────────────────────────────────────────────

export async function getRequiredPlantationRefdatas(db: DbOrTx) {
  return getPlantationRefData(db);
}

export async function getRequiredMonitoringRefdatas(db: DbOrTx) {
  return getMonitoringRefData(db);
}

// ── Land Preparation ─────────────────────────────────────────────────────────

export async function getLandPreparationService(db: DbOrTx, candidateId: string, plotId: string) {
  await checkLandVerification(db, candidateId, plotId);
  return getLandPreparation(db, candidateId, plotId);
}

export async function getLandPreparationByIdService(
  db: DbOrTx,
  id: string,
  candidateId: string,
  plotId: string,
) {
  await checkLandVerification(db, candidateId, plotId);
  return getLandPreparationById(db, id);
}

export async function addLandPreparation(
  db: DbOrTx,
  input: AddLandPreparationInput,
  userInfo: UserInfo,
) {
  await checkLandVerification(db, input.candidateId, input.plotId);
  const id = await insertLandPreparation(db, input, userInfo);
  return { landPreparationId: id, candidateId: input.candidateId };
}

export async function editLandPreparation(
  db: DbOrTx,
  input: UpdateLandPreparationInput,
  userInfo: UserInfo,
) {
  await checkLandVerification(db, input.candidateId, input.plotId);
  const id = await updateLandPreparation(db, input, userInfo);
  return { landPreparationId: id, candidateId: input.candidateId };
}

// ── Plantation Details ────────────────────────────────────────────────────────

export async function getPlantationDetailsService(db: DbOrTx, candidateId: string, plotId: string) {
  await checkLandVerification(db, candidateId, plotId);
  return getPlantationDetails(db, candidateId, plotId);
}

export async function getPlantationDetailsByIdService(
  db: DbOrTx,
  id: string,
  candidateId: string,
  plotId: string,
) {
  await checkLandVerification(db, candidateId, plotId);
  return getPlantationDetailsById(db, id);
}

export async function addPlantationDetails(
  db: DbOrTx,
  input: AddPlantationDetailsInput,
  userInfo: UserInfo,
) {
  await checkLandVerification(db, input.candidateId, input.plotId);

  // Duplicate check: same plot + same date
  if (input.plantationDate) {
    const isDuplicate = await checkPlantationDuplicate(db, input.plotId, input.plantationDate);
    if (isDuplicate) {
      throw new AppError(
        ErrorCodes.DUPLICATE_ENTRY,
        409,
        `Plantation data already exists for plot '${input.plotId}' on date '${input.plantationDate}'`,
      );
    }
  }

  const id = await insertPlantationDetails(
    db,
    {
      ...input,
      speciesPlanted: input.speciesPlanted ?? undefined,
      fertilizerType: input.fertilizerType ?? undefined,
    },
    userInfo,
  );
  return { plantationId: id, candidateId: input.candidateId, plotid: input.plotId };
}

export async function editPlantationDetails(
  db: DbOrTx,
  input: UpdatePlantationDetailsInput,
  userInfo: UserInfo,
) {
  await checkLandVerification(db, input.candidateId, input.plotId);
  const id = await updatePlantationDetails(
    db,
    {
      ...input,
      speciesPlanted: input.speciesPlanted ?? undefined,
      fertilizerType: input.fertilizerType ?? undefined,
    },
    userInfo,
  );
  return { plantationId: id, candidateId: input.candidateId, plotid: input.plotId };
}

// ── Sync ──────────────────────────────────────────────────────────────────────

export async function syncPlantations(
  db: DbOrTx,
  input: SyncPlantationInput,
  userInfo: UserInfo,
) {
  const results: { landPreparationId?: string; plantationId?: string } = {};
  const ops: Promise<void>[] = [];

  if (input.landPreparation) {
    const lp = input.landPreparation;
    ops.push(
      addLandPreparation(db, lp, userInfo).then((r) => {
        results.landPreparationId = r.landPreparationId;
      }),
    );
  }

  if (input.plantationDetails) {
    const pd = input.plantationDetails;
    ops.push(
      addPlantationDetails(db, pd, userInfo).then((r) => {
        results.plantationId = r.plantationId;
      }),
    );
  }

  await Promise.all(ops);
  return results;
}

// ── Bulk: Pre-plantation ──────────────────────────────────────────────────────

async function singlePrePlantationBulkUpdate(
  db: DbOrTx,
  input: PrePlantationBulkRowInput,
  userInfo: UserInfo,
) {
  const [farmerRows, plotRows] = await Promise.all([
    db
      .select({ id: userMasterInIndustreeDb.id })
      .from(userMasterInIndustreeDb)
      .where(eq(userMasterInIndustreeDb.usersystemid, input.farmerId))
      .limit(1),
    input.plotName
      ? db
          .select({ id: plotMasterInIndustreeDb.id })
          .from(plotMasterInIndustreeDb)
          .where(eq(plotMasterInIndustreeDb.plotName, input.plotName))
          .limit(1)
      : Promise.resolve([]),
  ]);

  if (!farmerRows.length) throw new Error(`Farmer '${input.farmerId}' not found`);
  const farmerId = farmerRows[0].id;
  const plotRow = (plotRows as Array<{ id: string }>)[0];
  if (input.plotName && !plotRow) throw new Error(`Plot '${input.plotName}' not found`);
  const plotId = plotRow?.id;

  await checkLandVerification(db, farmerId, plotId!);

  const existing = await db
    .select({ id: landAssessmentResultInIndustreeDb.id })
    .from(landAssessmentResultInIndustreeDb)
    .where(
      and(
        eq(landAssessmentResultInIndustreeDb.userId, farmerId),
        ...(plotId ? [eq(landAssessmentResultInIndustreeDb.plotid, plotId as any)] : []),
      ),
    )
    .limit(1);

  if (existing.length > 0) {
    // Update existing land preparation
    const existingLp = await getLandPreparation(db, farmerId, plotId!);
    if (existingLp && existingLp.length > 0) {
      await updateLandPreparation(
        db,
        {
          id: existingLp[0].id,
          candidateId: farmerId,
          plotId: plotId!,
          landCleaned: input.landCleaned ?? null,
          landLevelledOrTerraced: input.landLevelledOrTerraced ?? null,
          pitSpacingAsPerGuidelines: input.pitSpacingAsPerGuidelines ?? null,
          pitDiggingMethod: input.pitDiggingMethod ?? null,
          pitDiggingMonth: input.pitDiggingMonth ?? null,
          pitSpacingDistance: input.pitSpacingDistance ?? null,
          preparedLandPhoto: input.preparedLandPhoto ?? null,
        },
        userInfo,
      );
    }
  } else {
    await insertLandPreparation(
      db,
      {
        candidateId: farmerId,
        plotId: plotId!,
        landCleaned: input.landCleaned ?? null,
        landLevelledOrTerraced: input.landLevelledOrTerraced ?? null,
        pitSpacingAsPerGuidelines: input.pitSpacingAsPerGuidelines ?? null,
        pitDiggingMethod: input.pitDiggingMethod ?? null,
        pitDiggingMonth: input.pitDiggingMonth ?? null,
        pitSpacingDistance: input.pitSpacingDistance ?? null,
        preparedLandPhoto: input.preparedLandPhoto ?? null,
      },
      userInfo,
    );
  }

  return farmerId;
}

export async function prePlantationBulkUpdate(
  db: DbOrTx,
  rows: PrePlantationBulkRowInput[],
  userInfo: UserInfo,
) {
  const results = [];
  for (const row of rows) {
    if (row.__uiStatus === 'INVALID') {
      results.push({ __rowNumber: row.__rowNumber, __status: 'INVALID', __error: row.__uiError ?? 'Validation failed' });
      continue;
    }
    try {
      const farmerId = await singlePrePlantationBulkUpdate(db, row, userInfo);
      results.push({ __rowNumber: row.__rowNumber, __status: 'UPLOADED', __error: '', farmerId });
    } catch (err: any) {
      results.push({ __rowNumber: row.__rowNumber, __status: 'INVALID', __error: err?.message ?? 'Error' });
    }
  }
  const success = results.filter((r) => r.__status === 'UPLOADED').length;
  return { rows: results, summary: { total: rows.length, success, failed: rows.length - success } };
}

// ── Bulk: Plantation evaluation ───────────────────────────────────────────────

async function singlePlantationEvalBulkUpdate(
  db: DbOrTx,
  input: PlantationEvalBulkRowInput,
  userInfo: UserInfo,
) {
  const [farmerRows, plotRows] = await Promise.all([
    db
      .select({ id: userMasterInIndustreeDb.id, isActive: userMasterInIndustreeDb.isActive })
      .from(userMasterInIndustreeDb)
      .where(eq(userMasterInIndustreeDb.usersystemid, input.farmerId))
      .limit(1),
    input.plotName
      ? db
          .select({ id: plotMasterInIndustreeDb.id })
          .from(plotMasterInIndustreeDb)
          .where(eq(plotMasterInIndustreeDb.plotName, input.plotName))
          .limit(1)
      : Promise.resolve([]),
  ]);

  if (!farmerRows.length) throw new Error(`Farmer '${input.farmerId}' not found`);
  const farmer = farmerRows[0];
  const plotRow = (plotRows as Array<{ id: string }>)[0];
  if (input.plotName && !plotRow) throw new Error(`Plot '${input.plotName}' not found`);
  const plotId = plotRow?.id;

  await checkLandVerification(db, farmer.id, plotId!);

  const existingRows = await db
    .select({ id: userMasterInIndustreeDb.id })
    .from(userMasterInIndustreeDb)
    .where(eq(userMasterInIndustreeDb.id, farmer.id))
    .limit(1);

  if (!existingRows.length) throw new Error(`Plantation data not found for farmer '${input.farmerId}'`);

  const multiselect = [
    ...(input.speciesPlanted ?? []).map((s) => ({ entityType: s.entityType, entityValue: s.entityValue })),
    ...(input.landFertilizerType ?? []).map((f) => ({ entityType: f.entityType, entityValue: f.entityValue })),
  ];

  await insertPlantationDetails(
    db,
    {
      candidateId: farmer.id,
      plotId: plotId!,
      saplingsReceived: input.saplingsReceived ?? null,
      plantationCompleted: input.plantationCompleted ?? null,
      plantationNotCompletedReason: input.plantationNotCompletedReason ?? null,
      numberOfSaplingsPlanted: input.numberOfSaplingsPlanted ?? null,
      saplingsAlive: input.saplingsAlive ?? null,
      fertilizerApplied: input.fertilizerApplied ?? null,
      chemicalName: input.chemicalName ?? null,
      vermicompostQuantityKg: input.vermicompostQuantityKg ?? null,
      cowDungManureQuantityKg: input.cowDungManureQuantityKg ?? null,
      jeevamrutamQuantityKg: input.jeevamrutamQuantityKg ?? null,
      chemicalQuantityKg: input.chemicalQuantityKg ?? null,
      fertilizerPerSapling: input.fertilizerPerSapling ?? null,
      bambooPlantationType: input.bambooPlantationType ?? null,
      plantSpacing: input.plantSpacing ?? null,
      plantationStartDate: input.plantationStartDate ?? null,
      plantationEndDate: input.plantationEndDate ?? null,
      plantationDate: input.plantationDate ?? null,
      plantationRating: input.plantationRating ?? null,
      farmerStatus: input.plantationFarmerStatus ?? null,
      farmerDropoutReason: input.farmerDropoutReason ?? null,
      speciesPlanted: multiselect.filter((m) => (input.speciesPlanted ?? []).some((s) => s.entityValue === m.entityValue)),
      fertilizerType: multiselect.filter((m) => (input.landFertilizerType ?? []).some((f) => f.entityValue === m.entityValue)),
    },
    userInfo,
  );

  return farmer.id;
}

export async function plantationEvalBulkUpdate(
  db: DbOrTx,
  rows: PlantationEvalBulkRowInput[],
  userInfo: UserInfo,
) {
  const results = [];
  for (const row of rows) {
    if (row.__uiStatus === 'INVALID') {
      results.push({ __rowNumber: row.__rowNumber, __status: 'INVALID', __error: row.__uiError ?? 'Validation failed' });
      continue;
    }
    try {
      const farmerId = await singlePlantationEvalBulkUpdate(db, row, userInfo);
      results.push({ __rowNumber: row.__rowNumber, __status: 'UPLOADED', __error: '', farmerId });
    } catch (err: any) {
      results.push({ __rowNumber: row.__rowNumber, __status: 'INVALID', __error: err?.message ?? 'Error' });
    }
  }
  const success = results.filter((r) => r.__status === 'UPLOADED').length;
  return { rows: results, summary: { total: rows.length, success, failed: rows.length - success } };
}

// ── Plantation Monitoring ─────────────────────────────────────────────────────

export async function getPlantationYearService(db: DbOrTx, candidateId: string, plotId: string) {
  return getPlantationYear(db, candidateId, plotId);
}

export async function getMonitoringDetailsService(
  db: DbOrTx,
  candidateId: string,
  plantationId: string,
) {
  return getPlantationMonitoringDetails(db, candidateId, plantationId);
}

export async function getMonitoringByIdService(db: DbOrTx, id: string) {
  return getPlantationMonitoringById(db, id);
}

export async function addMonitoringRecord(
  db: DbOrTx,
  input: AddMonitoringInput,
  userInfo: UserInfo,
) {
  const id = await insertPlantationMonitoring(
    db,
    {
      candidateId: input.candidateId,
      plantationId: input.plantationid,
      plotId: input.plotid,
      visitDate: input.visitDate,
      avgSaplingHeight: input.avgSaplingHeight,
      newShootsAppeared: input.newShootsAppeared,
      avgNewShootsCount: input.avgNewShootsCount,
      plantsSurvived: input.plantsSurvived,
      saplingMortality: input.saplingMortality,
      mortalityCount: input.mortalityCount,
      receivedReplacementSaplings: input.receivedReplacementSaplings,
      replacementSaplingsCount: input.replacementSaplingsCount,
      plantationCondition: input.plantationCondition,
      plantationFollowupPhoto: input.plantationFollowupPhoto,
      farmerInterested: input.farmerInterested,
      performanceRating: input.performanceRating,
      hasIrrigationSupport: input.hasIrrigationSupport,
      havePlotInterCrop: input.havePlotInterCrop,
      plantProtectionAction: input.plantProtectionAction,
      farmerStatus: input.farmerStatus,
      location: input.location,
      dropoutReason: input.dropoutReason,
      multiselect: input.addNewMultiSelect ?? [],
    },
    userInfo,
  );
  return { id, candidateId: input.candidateId, message: 'Plantation monitoring record created successfully' };
}

export async function editMonitoringRecord(
  db: DbOrTx,
  input: UpdateMonitoringInput,
  userInfo: UserInfo,
) {
  const id = await updatePlantationMonitoring(
    db,
    {
      id: input.id,
      candidateId: input.candidateId,
      plantationId: input.plantationid,
      plotId: input.plotid,
      visitDate: input.visitDate,
      avgSaplingHeight: input.avgSaplingHeight,
      newShootsAppeared: input.newShootsAppeared,
      avgNewShootsCount: input.avgNewShootsCount,
      plantsSurvived: input.plantsSurvived,
      saplingMortality: input.saplingMortality,
      mortalityCount: input.mortalityCount,
      receivedReplacementSaplings: input.receivedReplacementSaplings,
      replacementSaplingsCount: input.replacementSaplingsCount,
      plantationCondition: input.plantationCondition,
      plantationFollowupPhoto: input.plantationFollowupPhoto,
      farmerInterested: input.farmerInterested,
      performanceRating: input.performanceRating,
      hasIrrigationSupport: input.hasIrrigationSupport,
      havePlotInterCrop: input.havePlotInterCrop,
      plantProtectionAction: input.plantProtectionAction,
      farmerStatus: input.farmerStatus,
      location: input.location,
      dropoutReason: input.dropoutReason,
      multiselect: input.addNewMultiSelect ?? [],
    },
    userInfo,
  );
  return { id, candidateId: input.candidateId, message: 'Plantation monitoring record updated successfully' };
}

// Bulk monitoring
async function singleMonitoringBulkUpdate(
  db: DbOrTx,
  input: MonitoringBulkRowInput,
  userInfo: UserInfo,
) {
  const [farmerRows, plotRows] = await Promise.all([
    db
      .select({ id: userMasterInIndustreeDb.id })
      .from(userMasterInIndustreeDb)
      .where(eq(userMasterInIndustreeDb.usersystemid, input.farmerId))
      .limit(1),
    input.plotName
      ? db
          .select({ id: plotMasterInIndustreeDb.id })
          .from(plotMasterInIndustreeDb)
          .where(eq(plotMasterInIndustreeDb.plotName, input.plotName))
          .limit(1)
      : Promise.resolve([]),
  ]);

  if (!farmerRows.length) throw new Error(`Farmer '${input.farmerId}' not found`);
  const farmerId = farmerRows[0].id;
  const plotRow = (plotRows as Array<{ id: string }>)[0];
  if (input.plotName && !plotRow) throw new Error(`Plot '${input.plotName}' not found`);
  const plotId = plotRow?.id;

  // Get the plantation id for this farmer+plot
  const [pdRow] = await db
    .select({ id: plantationDetailsInIndustreeDb.id })
    .from(plantationDetailsInIndustreeDb)
    .where(and(eq(plantationDetailsInIndustreeDb.userId, farmerId), ...(plotId ? [eq(plantationDetailsInIndustreeDb.plotid, plotId as any)] : [])))
    .limit(1);

  if (!pdRow) throw new Error(`Plantation data not found for farmer '${input.farmerId}'`);

  await insertPlantationMonitoring(
    db,
    {
      candidateId: farmerId,
      plantationId: pdRow.id,
      plotId,
      visitDate: input.visitDate ?? null,
      avgSaplingHeight: input.avgSaplingHeight ?? null,
      newShootsAppeared: input.newShootsAppeared ?? null,
      avgNewShootsCount: input.avgNewShootsCount ?? null,
      plantsSurvived: input.plantsSurvived ?? null,
      saplingMortality: input.saplingMortality ?? null,
      mortalityCount: input.mortalityCount ?? null,
      receivedReplacementSaplings: input.receivedReplacementSaplings ?? null,
      replacementSaplingsCount: input.replacementSaplingsCount ?? null,
      plantationCondition: input.plantationCondition ?? null,
      farmerInterested: input.farmerInterested ?? null,
      performanceRating: input.performanceRating ?? null,
      hasIrrigationSupport: input.hasIrrigationSupport ?? null,
      havePlotInterCrop: input.havePlotInterCrop ?? null,
      plantProtectionAction: input.plantProtectionAction ?? null,
      farmerStatus: input.farmerStatus ?? null,
      location: input.location ?? null,
      dropoutReason: input.dropoutReason ?? null,
    },
    userInfo,
  );

  return farmerId;
}

export async function monitoringBulkUpdate(
  db: DbOrTx,
  rows: MonitoringBulkRowInput[],
  userInfo: UserInfo,
) {
  const results = [];
  for (const row of rows) {
    if (row.__uiStatus === 'INVALID') {
      results.push({ __rowNumber: row.__rowNumber, __status: 'INVALID', __error: row.__uiError ?? 'Validation failed' });
      continue;
    }
    try {
      const farmerId = await singleMonitoringBulkUpdate(db, row, userInfo);
      results.push({ __rowNumber: row.__rowNumber, __status: 'UPLOADED', __error: '', farmerId });
    } catch (err: any) {
      results.push({ __rowNumber: row.__rowNumber, __status: 'INVALID', __error: err?.message ?? 'Error' });
    }
  }
  const success = results.filter((r) => r.__status === 'UPLOADED').length;
  return { rows: results, summary: { total: rows.length, success, failed: rows.length - success } };
}
