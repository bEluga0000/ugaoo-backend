/**
 * Soil samples service.
 * Orchestrates soilSampleCollection + soilTestReport operations.
 *
 * Key rules:
 *  - soilColor and hasCropLastSeason arrive as entity IDs → batch-convert to
 *    refDataCodes before hitting the DB (one query for both).
 *  - Numeric test-report fields are passed as strings (the DB column is
 *    `numeric` type; Drizzle/Postgres coerces strings automatically).
 *  - Bulk updates run sequentially per row (same as NestJS) so each row gets
 *    its own error captured without aborting the rest.
 *  - Entity ID "6031059" = "Yes" for cropGrownLastSeason — requires cropName.
 */

import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { AppError, ErrorCodes } from '@/types/domain';
import { batchEntityIdToRefDataCode } from '@/utils/masterDataUtils';
import { toTitleCase } from '@/utils/toTitleCase';
import {
  getSoilSampleRefData,
} from '@/models/soilSamples/soilSampleRefDataModel';
import {
  getPlotIds,
  getVerifiedPlotIds,
  getAutoFetchFields,
} from '@/models/soilSamples/soilSamplePlotModel';
import {
  getSoilSampleCollection,
  getSoilSampleCollectionById,
  insertSoilSampleCollection,
  updateSoilSampleCollection,
} from '@/models/soilSamples/soilSampleCollectionModel';
import {
  getSoilTestReport,
  getSoilTestReportById,
  insertSoilTestReport,
  updateSoilTestReport,
  getSoilTestReportIdByFarmerAndPlot,
  bulkPatchSoilTestReport,
} from '@/models/soilSamples/soilTestReportModel';
import { userMasterInIndustreeDb, plotMasterInIndustreeDb, soilSampleCollectionInIndustreeDb, masterDataInIndustreeDb } from '@/models/schema';
import { eq, and } from 'drizzle-orm';
import type {
  AddSoilSampleCollectionInput,
  UpdateSoilSampleCollectionInput,
  AddSoilTestReportInput,
  UpdateSoilTestReportInput,
  SyncSoilSamplesInput,
  BulkUpdateCollectionInput,
  BulkUpdateTestReportInput,
  BulkCollectionRow,
  BulkTestReportRow,
} from '@/types/schemas/soilSamples/soilSamplesSchema';

// Entity ID that represents "Yes" for cropGrownLastSeason
const CROP_YES_ENTITY_ID = '6031059';

// ── Ref data ─────────────────────────────────────────────────────────────────

export async function getRequiredRefData(db: DbOrTx) {
  return getSoilSampleRefData(db);
}

// ── Plot helpers ──────────────────────────────────────────────────────────────

export async function getCandidatePlotIds(db: DbOrTx, candidateId: string) {
  return getPlotIds(db, candidateId);
}

export async function getLandVerificationStatus(db: DbOrTx, candidateId: string) {
  const plotIds = await getVerifiedPlotIds(db, candidateId);
  return { plotIDs: plotIds };
}

export async function getAutoFetchFieldsForSoilSample(
  db: DbOrTx,
  candidateId: string,
  plotId: string,
) {
  return getAutoFetchFields(db, candidateId, plotId);
}

// ── Collection CRUD ───────────────────────────────────────────────────────────

export async function addSoilSampleCollection(
  db: DbOrTx,
  input: AddSoilSampleCollectionInput,
  userInfo: UserInfo,
) {
  // Batch-convert entity IDs → refDataCodes (one query)
  const entityIds = [input.soilColor, input.hasCropLastSeason].filter(Boolean) as string[];
  const idToRefCode = await batchEntityIdToRefDataCode(db, entityIds);

  const id = await insertSoilSampleCollection(
    db,
    {
      candidateId: input.candidateId,
      plotId: input.plotId,
      landSurveyNumber: input.landSurveyNumber ?? null,
      soilColorRefCode: input.soilColor ? (idToRefCode.get(input.soilColor) ?? null) : null,
      soilSampleDate: input.soilSampleDate ?? null,
      cropGrownLastSeasonRefCode: input.hasCropLastSeason
        ? (idToRefCode.get(input.hasCropLastSeason) ?? null)
        : null,
      cropGrown: input.cropGrown ?? null,
      soilSamplePhoto: input.soilSamplePhoto ?? null,
    },
    userInfo,
  );

  return { sampleCollectionId: id };
}

export async function editSoilSampleCollection(
  db: DbOrTx,
  input: UpdateSoilSampleCollectionInput,
  userInfo: UserInfo,
) {
  // Verify record exists
  const [existing] = await db
    .select({ id: soilSampleCollectionInIndustreeDb.id })
    .from(soilSampleCollectionInIndustreeDb)
    .where(
      and(
        eq(soilSampleCollectionInIndustreeDb.id, input.id),
        eq(soilSampleCollectionInIndustreeDb.userId, input.candidateId),
        eq(soilSampleCollectionInIndustreeDb.plotid, input.plotId as any),
      ),
    )
    .limit(1);

  if (!existing) {
    throw new AppError(
      ErrorCodes.NOT_FOUND,
      404,
      `Soil sample collection '${input.id}' not found for this farmer/plot.`,
    );
  }

  // Batch-convert entity IDs → refDataCodes
  const entityIds = [input.soilColor, input.hasCropLastSeason].filter(Boolean) as string[];
  const idToRefCode = await batchEntityIdToRefDataCode(db, entityIds);

  const id = await updateSoilSampleCollection(
    db,
    {
      id: input.id,
      candidateId: input.candidateId,
      plotId: input.plotId,
      landSurveyNumber: input.landSurveyNumber ?? null,
      soilColorRefCode: input.soilColor ? (idToRefCode.get(input.soilColor) ?? null) : null,
      soilSampleDate: input.soilSampleDate ?? null,
      cropGrownLastSeasonRefCode: input.hasCropLastSeason
        ? (idToRefCode.get(input.hasCropLastSeason) ?? null)
        : null,
      cropGrown: input.cropGrown ?? null,
      soilSamplePhoto: input.soilSamplePhoto ?? null,
    },
    userInfo,
  );

  return { sampleCollectionId: id };
}

export async function fetchSoilSampleCollection(db: DbOrTx, candidateId: string, plotId: string) {
  return getSoilSampleCollection(db, candidateId, plotId);
}

export async function fetchSoilSampleCollectionById(db: DbOrTx, id: string) {
  return getSoilSampleCollectionById(db, id);
}

// ── Test report CRUD ──────────────────────────────────────────────────────────

export async function addSoilTestReport(
  db: DbOrTx,
  input: AddSoilTestReportInput,
  userInfo: UserInfo,
) {
  const id = await insertSoilTestReport(db, input, userInfo);
  return { soilTestReportId: id };
}

export async function editSoilTestReport(
  db: DbOrTx,
  input: UpdateSoilTestReportInput,
  userInfo: UserInfo,
) {
  const existing = await getSoilTestReportById(db, input.id);
  if (!existing || existing.candidateId !== input.candidateId || existing.plotId !== input.plotId) {
    throw new AppError(
      ErrorCodes.NOT_FOUND,
      404,
      `Soil test report '${input.id}' not found for this farmer/plot.`,
    );
  }

  const id = await updateSoilTestReport(db, input, userInfo);
  return { soilTestReportId: id };
}

export async function fetchSoilTestReport(db: DbOrTx, candidateId: string, plotId: string) {
  return getSoilTestReport(db, candidateId, plotId);
}

export async function fetchSoilTestReportById(db: DbOrTx, id: string) {
  return getSoilTestReportById(db, id);
}

// ── Sync (collection + test report in parallel) ───────────────────────────────

export async function syncSoilSamples(
  db: DbOrTx,
  input: SyncSoilSamplesInput,
  userInfo: UserInfo,
) {
  const [collectionResult, testReportResult] = await Promise.all([
    addSoilSampleCollection(db, input.soilSampleCollection, userInfo),
    addSoilTestReport(db, input.soilTestReport, userInfo),
  ]);

  return {
    sampleCollectionId: collectionResult.sampleCollectionId,
    soilTestReportId: testReportResult.soilTestReportId,
    message: 'Soil Samples data synced successfully.',
  };
}

// ── Bulk update – collection ──────────────────────────────────────────────────

export async function bulkUpdateSoilSampleCollection(
  db: DbOrTx,
  input: BulkUpdateCollectionInput,
  userInfo: UserInfo,
) {
  const results: Array<{
    __rowNumber: number;
    __status: 'UPLOADED' | 'INVALID';
    __error: string;
    farmerId?: string;
  }> = [];

  for (const row of input.rows) {
    if (row.__uiStatus === 'INVALID') {
      results.push({
        __rowNumber: row.__rowNumber,
        __status: 'INVALID',
        __error: row.__uiError ?? 'Frontend validation failed',
      });
      continue;
    }
    try {
      const farmerId = await processSingleCollectionRow(db, row, userInfo);
      results.push({ __rowNumber: row.__rowNumber, __status: 'UPLOADED', __error: '', farmerId });
    } catch (err: any) {
      results.push({
        __rowNumber: row.__rowNumber,
        __status: 'INVALID',
        __error: err?.message ?? 'Backend validation failed',
      });
    }
  }

  const success = results.filter((r) => r.__status === 'UPLOADED').length;
  return {
    rows: results,
    summary: { total: input.rows.length, success, failed: input.rows.length - success },
  };
}

async function processSingleCollectionRow(
  db: DbOrTx,
  row: BulkCollectionRow,
  userInfo: UserInfo,
): Promise<string> {
  // Parallel lookups
  const [farmerRows, plotRows, cropRefRows] = await Promise.all([
    db
      .select({ id: userMasterInIndustreeDb.id })
      .from(userMasterInIndustreeDb)
      .where(eq(userMasterInIndustreeDb.usersystemid, row.farmerId)),
    row.plotName
      ? db
          .select({ id: plotMasterInIndustreeDb.id })
          .from(plotMasterInIndustreeDb)
          .where(eq(plotMasterInIndustreeDb.plotName, row.plotName))
      : Promise.resolve([] as { id: string }[]),
    row.cropGrownLastSeason
      ? db
          .select({ refDataCode: masterDataInIndustreeDb.refDataCode })
          .from(masterDataInIndustreeDb)
          .where(eq(masterDataInIndustreeDb.id, row.cropGrownLastSeason))
      : Promise.resolve([] as { refDataCode: string | null }[]),
  ]);

  if (!farmerRows.length) {
    throw new AppError(ErrorCodes.NOT_FOUND, 404, `Farmer '${row.farmerId}' not found.`);
  }
  if (row.plotName && !plotRows.length) {
    throw new AppError(ErrorCodes.NOT_FOUND, 404, `Plot '${row.plotName}' not found for farmer '${row.farmerId}'.`);
  }

  const farmerId = farmerRows[0].id;
  const plotId = plotRows[0]?.id;

  // Verify soil sample collection record exists
  const [existing] = await db
    .select({ id: soilSampleCollectionInIndustreeDb.id })
    .from(soilSampleCollectionInIndustreeDb)
    .where(
      and(
        eq(soilSampleCollectionInIndustreeDb.userId, farmerId),
        eq(soilSampleCollectionInIndustreeDb.plotid, plotId as any),
      ),
    )
    .limit(1);

  if (!existing) {
    throw new AppError(
      ErrorCodes.NOT_FOUND,
      404,
      `No soil sample collection for farmer '${row.farmerId}' on plot '${row.plotName}'.`,
    );
  }

  // cropGrownLastSeason → refDataCode required when provided
  if (row.cropGrownLastSeason && !cropRefRows[0]?.refDataCode) {
    throw new AppError(
      ErrorCodes.NOT_FOUND,
      404,
      `RefDataCode not found for crop entity '${row.cropGrownLastSeason}'.`,
    );
  }
  // "Yes" crop requires a crop name
  if (row.cropGrownLastSeason === CROP_YES_ENTITY_ID && !row.cropName) {
    throw new AppError(
      ErrorCodes.VALIDATION_ERROR,
      400,
      'Crop name is required when crop grown last season is "Yes".',
    );
  }

  // Build patch (only set fields that are present)
  const patch: Record<string, unknown> = {};
  if (row.collectionDate) patch.sampleCollectionDate = row.collectionDate;
  if (row.cropGrownLastSeason) patch.cropGrownLastSeason = cropRefRows[0]!.refDataCode;

  if (row.cropGrownLastSeason === CROP_YES_ENTITY_ID) {
    patch.cropName = toTitleCase(row.cropName);
  } else if (row.cropGrownLastSeason) {
    patch.cropName = null;
  }

  if (Object.keys(patch).length > 0) {
    await db
      .update(soilSampleCollectionInIndustreeDb)
      .set({ ...patch, updateddatetime: new Date().toISOString() as any, updateduser: userInfo.userId } as any)
      .where(eq(soilSampleCollectionInIndustreeDb.id, existing.id));
  }

  return farmerId;
}

// ── Bulk update – test report ─────────────────────────────────────────────────

export async function bulkUpdateSoilTestReport(
  db: DbOrTx,
  input: BulkUpdateTestReportInput,
  userInfo: UserInfo,
) {
  const results: Array<{
    __rowNumber: number;
    __status: 'UPLOADED' | 'INVALID';
    __error: string;
    farmerId?: string;
  }> = [];

  for (const row of input.rows) {
    if (row.__uiStatus === 'INVALID') {
      results.push({
        __rowNumber: row.__rowNumber,
        __status: 'INVALID',
        __error: row.__uiError ?? 'Frontend validation failed',
      });
      continue;
    }
    try {
      const farmerId = await processSingleTestReportRow(db, row, userInfo);
      results.push({ __rowNumber: row.__rowNumber, __status: 'UPLOADED', __error: '', farmerId });
    } catch (err: any) {
      results.push({
        __rowNumber: row.__rowNumber,
        __status: 'INVALID',
        __error: err?.message ?? 'Backend validation failed',
      });
    }
  }

  const success = results.filter((r) => r.__status === 'UPLOADED').length;
  return {
    rows: results,
    summary: { total: input.rows.length, success, failed: input.rows.length - success },
  };
}

async function processSingleTestReportRow(
  db: DbOrTx,
  row: BulkTestReportRow,
  userInfo: UserInfo,
): Promise<string> {
  // Parallel lookups
  const [farmerRows, plotRows] = await Promise.all([
    db
      .select({ id: userMasterInIndustreeDb.id })
      .from(userMasterInIndustreeDb)
      .where(eq(userMasterInIndustreeDb.usersystemid, row.farmerId)),
    row.plotName
      ? db
          .select({ id: plotMasterInIndustreeDb.id })
          .from(plotMasterInIndustreeDb)
          .where(eq(plotMasterInIndustreeDb.plotName, row.plotName))
      : Promise.resolve([] as { id: string }[]),
  ]);

  if (!farmerRows.length) {
    throw new AppError(ErrorCodes.NOT_FOUND, 404, `Farmer '${row.farmerId}' not found.`);
  }
  if (row.plotName && !plotRows.length) {
    throw new AppError(ErrorCodes.NOT_FOUND, 404, `Plot '${row.plotName}' not found for farmer '${row.farmerId}'.`);
  }

  const farmerId = farmerRows[0].id;
  const plotId = plotRows[0]?.id;

  const reportId = await getSoilTestReportIdByFarmerAndPlot(db, farmerId, plotId!);
  if (!reportId) {
    throw new AppError(
      ErrorCodes.NOT_FOUND,
      404,
      `No soil test report for farmer '${row.farmerId}' on plot '${row.plotName}'.`,
    );
  }

  // Build patch — only numeric fields present in the row
  const patch: Record<string, unknown> = {};
  if (row.aboveGroundBiomass != null) patch.aboveGroundBiomass = String(row.aboveGroundBiomass);
  if (row.belowGroundBiomass != null) patch.belowGroundBiomass = String(row.belowGroundBiomass);
  if (row.soilOrganicCarbon != null) patch.soilOrganicCarbonLongterm = String(row.soilOrganicCarbon);
  if (row.netPrimaryProductivity != null) patch.netPrimaryProductivity = String(row.netPrimaryProductivity);
  if (row.pH != null) patch.phLevel = String(row.pH);
  if (row.soilMoisture != null) patch.soilMoisture = String(row.soilMoisture);
  if (row.organicMatter != null) patch.organicMatter = String(row.organicMatter);
  if (row.nitrogen != null) patch.nitrogen = String(row.nitrogen);
  if (row.phosphorous != null) patch.phosphorous = String(row.phosphorous);
  if (row.potassium != null) patch.potassium = String(row.potassium);

  if (Object.keys(patch).length > 0) {
    await bulkPatchSoilTestReport(db, reportId, patch, userInfo.userId);
  }

  return farmerId;
}
