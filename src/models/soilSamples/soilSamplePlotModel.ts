/**
 * Soil sample plot helper model.
 * - plotIds: active plots for a candidate
 * - isLandVerificationDone: which plots have a "suitable" assessment result
 * - autoFetchFields: pre-fill soil colour + survey number from existing assessment data
 */

import { and, eq } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import {
  plotMasterInIndustreeDb,
  landAssessmentInIndustreeDb,
  landAssessmentResultInIndustreeDb,
  landVerificationInIndustreeDb,
  masterDataInIndustreeDb,
} from '@/models/schema';
import { aliasedTable } from 'drizzle-orm';

// ── Plot IDs ──────────────────────────────────────────────────────────────────

export async function getPlotIds(db: DbOrTx, candidateId: string) {
  const rows = await db
    .select({ id: plotMasterInIndustreeDb.id })
    .from(plotMasterInIndustreeDb)
    .where(
      and(
        eq(plotMasterInIndustreeDb.userId, candidateId),
        eq(plotMasterInIndustreeDb.isactive, true),
      ),
    );

  return {
    candidateId,
    plots: rows.map((r) => ({ plotId: r.id })),
  };
}

// ── Land verification done check ──────────────────────────────────────────────

/** Returns plot IDs where bamboo suitability result is "Yes/Suitable". */
export async function getVerifiedPlotIds(db: DbOrTx, candidateId: string): Promise<string[]> {
  const rows = await db
    .select({ plotid: landAssessmentResultInIndustreeDb.plotid })
    .from(landAssessmentResultInIndustreeDb)
    .where(
      and(
        eq(landAssessmentResultInIndustreeDb.userId, candidateId),
        eq(landAssessmentResultInIndustreeDb.suitableForBamboo, 'BAMBOO_LAND_SUITABILITY.YES'),
        eq(landAssessmentResultInIndustreeDb.isactive, true),
      ),
    );

  return rows.map((r) => r.plotid).filter(Boolean) as string[];
}

// ── Auto-fetch fields ──────────────────────────────────────────────────────────

/**
 * Pre-fill soil colour (from land assessment) and land survey number
 * (from plotMaster, fallback to old LandVerification table) for a given plot.
 */
export async function getAutoFetchFields(
  db: DbOrTx,
  candidateId: string,
  plotId: string,
) {
  const soilColorAlias = aliasedTable(masterDataInIndustreeDb, 'soilColorAlias');

  const [row] = await db
    .select({
      plotId: plotMasterInIndustreeDb.id,
      soilColorValue: soilColorAlias.id,
      soilColorLabel: soilColorAlias.description,
      // plotMaster has landSurveyNumber from the new land-verification flow
      landSurveyNumber: plotMasterInIndustreeDb.landSurveyNumber,
      // old LandVerification table as fallback
      legacyLandSurveyNumber: landVerificationInIndustreeDb.landSurveyNumber,
    })
    .from(plotMasterInIndustreeDb)
    .leftJoin(
      landAssessmentInIndustreeDb,
      and(
        eq(landAssessmentInIndustreeDb.plotid, plotMasterInIndustreeDb.id),
        eq(landAssessmentInIndustreeDb.userId, plotMasterInIndustreeDb.userId),
      ),
    )
    // soil colour is stored as refDataCode in landAssessment
    .leftJoin(soilColorAlias, eq(landAssessmentInIndustreeDb.soilColor, soilColorAlias.refDataCode))
    .leftJoin(
      landVerificationInIndustreeDb,
      and(
        eq(landVerificationInIndustreeDb.plotid, plotMasterInIndustreeDb.id),
        eq(landVerificationInIndustreeDb.userId, plotMasterInIndustreeDb.userId),
      ),
    )
    .where(
      and(
        eq(plotMasterInIndustreeDb.id, plotId),
        eq(plotMasterInIndustreeDb.userId, candidateId),
      ),
    )
    .limit(1);

  if (!row) {
    return { plotId: null, soilColorValue: null, soilColorLabel: null, landSurveyNumber: null };
  }

  return {
    plotId: row.plotId,
    soilColorValue: row.soilColorValue ?? null,
    soilColorLabel: row.soilColorLabel ?? null,
    // priority: plotMaster survey number, fallback to old LandVerification table
    landSurveyNumber: row.landSurveyNumber ?? row.legacyLandSurveyNumber ?? null,
  };
}
