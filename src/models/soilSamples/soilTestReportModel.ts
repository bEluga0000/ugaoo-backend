/**
 * Soil test report model.
 * Handles CRUD for soilTestReportInIndustreeDb.
 * All measurement fields are stored as numeric in DB.
 * DB column `soilOrganicCarbonLongterm` is exposed as `soilOrganicCarbon` to the API.
 * DB column `phLevel` is exposed as `pH`.
 */

import { and, asc, eq } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { soilTestReportInIndustreeDb } from '@/models/schema';
import { getPresignedUrl } from '@/utils/s3Utils';

// ── Read ─────────────────────────────────────────────────────────────────────

export async function getSoilTestReport(db: DbOrTx, candidateId: string, plotId: string) {
  const rows = await db
    .select({
      id: soilTestReportInIndustreeDb.id,
      userId: soilTestReportInIndustreeDb.userId,
      plotId: soilTestReportInIndustreeDb.plotid,
      landSurveyNumber: soilTestReportInIndustreeDb.landSurveyNumber,
      aboveGroundBiomass: soilTestReportInIndustreeDb.aboveGroundBiomass,
      belowGroundBiomass: soilTestReportInIndustreeDb.belowGroundBiomass,
      soilOrganicCarbon: soilTestReportInIndustreeDb.soilOrganicCarbonLongterm,
      netPrimaryProductivity: soilTestReportInIndustreeDb.netPrimaryProductivity,
      pH: soilTestReportInIndustreeDb.phLevel,
      soilMoisture: soilTestReportInIndustreeDb.soilMoisture,
      organicMatter: soilTestReportInIndustreeDb.organicMatter,
      nitrogen: soilTestReportInIndustreeDb.nitrogen,
      phosphorous: soilTestReportInIndustreeDb.phosphorous,
      potassium: soilTestReportInIndustreeDb.potassium,
      soilTestReportPhoto: soilTestReportInIndustreeDb.soilTestReportPhoto,
    })
    .from(soilTestReportInIndustreeDb)
    .where(
      and(
        eq(soilTestReportInIndustreeDb.userId, candidateId),
        eq(soilTestReportInIndustreeDb.plotid, plotId as any),
      ),
    )
    .orderBy(asc(soilTestReportInIndustreeDb.createddatetime));

  if (rows.length === 0) return null;

  // Generate presigned URLs in parallel
  return Promise.all(
    rows.map(async (r) => ({
      id: r.id,
      candidateId: r.userId,
      plotId: r.plotId,
      landSurveyNumber: r.landSurveyNumber,
      aboveGroundBiomass: r.aboveGroundBiomass,
      belowGroundBiomass: r.belowGroundBiomass,
      soilOrganicCarbon: r.soilOrganicCarbon,
      netPrimaryProductivity: r.netPrimaryProductivity,
      pH: r.pH,
      soilMoisture: r.soilMoisture,
      organicMatter: r.organicMatter,
      nitrogen: r.nitrogen,
      phosphorous: r.phosphorous,
      potassium: r.potassium,
      soilTestReportPhoto: r.soilTestReportPhoto,
      preSignedSoilTestReportPhoto: r.soilTestReportPhoto ? await getPresignedUrl(r.soilTestReportPhoto) : '',
    })),
  );
}

export async function getSoilTestReportById(db: DbOrTx, id: string) {
  const [row] = await db
    .select({
      id: soilTestReportInIndustreeDb.id,
      userId: soilTestReportInIndustreeDb.userId,
      plotId: soilTestReportInIndustreeDb.plotid,
      landSurveyNumber: soilTestReportInIndustreeDb.landSurveyNumber,
      aboveGroundBiomass: soilTestReportInIndustreeDb.aboveGroundBiomass,
      belowGroundBiomass: soilTestReportInIndustreeDb.belowGroundBiomass,
      soilOrganicCarbon: soilTestReportInIndustreeDb.soilOrganicCarbonLongterm,
      netPrimaryProductivity: soilTestReportInIndustreeDb.netPrimaryProductivity,
      pH: soilTestReportInIndustreeDb.phLevel,
      soilMoisture: soilTestReportInIndustreeDb.soilMoisture,
      organicMatter: soilTestReportInIndustreeDb.organicMatter,
      nitrogen: soilTestReportInIndustreeDb.nitrogen,
      phosphorous: soilTestReportInIndustreeDb.phosphorous,
      potassium: soilTestReportInIndustreeDb.potassium,
      soilTestReportPhoto: soilTestReportInIndustreeDb.soilTestReportPhoto,
    })
    .from(soilTestReportInIndustreeDb)
    .where(eq(soilTestReportInIndustreeDb.id, id))
    .limit(1);

  if (!row) return null;

  return {
    id: row.id,
    candidateId: row.userId,
    plotId: row.plotId,
    landSurveyNumber: row.landSurveyNumber,
    aboveGroundBiomass: row.aboveGroundBiomass,
    belowGroundBiomass: row.belowGroundBiomass,
    soilOrganicCarbon: row.soilOrganicCarbon,
    netPrimaryProductivity: row.netPrimaryProductivity,
    pH: row.pH,
    soilMoisture: row.soilMoisture,
    organicMatter: row.organicMatter,
    nitrogen: row.nitrogen,
    phosphorous: row.phosphorous,
    potassium: row.potassium,
    soilTestReportPhoto: row.soilTestReportPhoto,
    preSignedSoilTestReportPhoto: row.soilTestReportPhoto ? await getPresignedUrl(row.soilTestReportPhoto) : '',
  };
}

// ── Write ─────────────────────────────────────────────────────────────────────

export async function insertSoilTestReport(
  db: DbOrTx,
  input: {
    candidateId: string;
    plotId?: string | null;
    landSurveyNumber?: string | null;
    aboveGroundBiomass?: string | null;
    belowGroundBiomass?: string | null;
    soilOrganicCarbon?: string | null;   // stored as soilOrganicCarbonLongterm
    netPrimaryProductivity?: string | null;
    pH?: string | null;                  // stored as phLevel
    soilMoisture?: string | null;
    organicMatter?: string | null;
    nitrogen?: string | null;
    phosphorous?: string | null;
    potassium?: string | null;
    soilTestReportPhoto?: string | null;
  },
  userInfo: UserInfo,
): Promise<string> {
  const [result] = await db
    .insert(soilTestReportInIndustreeDb)
    .values({
      userId: input.candidateId,
      plotid: input.plotId ?? undefined,
      landSurveyNumber: input.landSurveyNumber ?? null,
      aboveGroundBiomass: input.aboveGroundBiomass ?? null,
      belowGroundBiomass: input.belowGroundBiomass ?? null,
      soilOrganicCarbonLongterm: input.soilOrganicCarbon ?? null,
      netPrimaryProductivity: input.netPrimaryProductivity ?? null,
      phLevel: input.pH ?? null,
      soilMoisture: input.soilMoisture ?? null,
      organicMatter: input.organicMatter ?? null,
      nitrogen: input.nitrogen ?? null,
      phosphorous: input.phosphorous ?? null,
      potassium: input.potassium ?? null,
      soilTestReportPhoto: input.soilTestReportPhoto ?? null,
      createdtenant: userInfo.admin.tenantId!,
      createduser: userInfo.userId,
      createddatetime: new Date().toISOString() as any,
      isactive: true,
    } as any)
    .returning({ id: soilTestReportInIndustreeDb.id });

  return result.id;
}

export async function updateSoilTestReport(
  db: DbOrTx,
  input: {
    id: string;
    candidateId: string;
    plotId: string;
    landSurveyNumber?: string | null;
    aboveGroundBiomass?: string | null;
    belowGroundBiomass?: string | null;
    soilOrganicCarbon?: string | null;
    netPrimaryProductivity?: string | null;
    pH?: string | null;
    soilMoisture?: string | null;
    organicMatter?: string | null;
    nitrogen?: string | null;
    phosphorous?: string | null;
    potassium?: string | null;
    soilTestReportPhoto?: string | null;
  },
  userInfo: UserInfo,
): Promise<string> {
  const [result] = await db
    .update(soilTestReportInIndustreeDb)
    .set({
      landSurveyNumber: input.landSurveyNumber ?? null,
      aboveGroundBiomass: input.aboveGroundBiomass ?? null,
      belowGroundBiomass: input.belowGroundBiomass ?? null,
      soilOrganicCarbonLongterm: input.soilOrganicCarbon ?? null,
      netPrimaryProductivity: input.netPrimaryProductivity ?? null,
      phLevel: input.pH ?? null,
      soilMoisture: input.soilMoisture ?? null,
      organicMatter: input.organicMatter ?? null,
      nitrogen: input.nitrogen ?? null,
      phosphorous: input.phosphorous ?? null,
      potassium: input.potassium ?? null,
      soilTestReportPhoto: input.soilTestReportPhoto ?? null,
      updateddatetime: new Date().toISOString() as any,
      updateduser: userInfo.userId,
    } as any)
    .where(
      and(
        eq(soilTestReportInIndustreeDb.id, input.id),
        eq(soilTestReportInIndustreeDb.userId, input.candidateId),
        eq(soilTestReportInIndustreeDb.plotid, input.plotId as any),
      ),
    )
    .returning({ id: soilTestReportInIndustreeDb.id });

  return result.id;
}

// ── Bulk update helpers ───────────────────────────────────────────────────────

/** Return the first test report ID for farmer+plot (used by bulk update). */
export async function getSoilTestReportIdByFarmerAndPlot(
  db: DbOrTx,
  farmerId: string,
  plotId: string,
): Promise<string | null> {
  const [row] = await db
    .select({ id: soilTestReportInIndustreeDb.id })
    .from(soilTestReportInIndustreeDb)
    .where(
      and(
        eq(soilTestReportInIndustreeDb.userId, farmerId),
        eq(soilTestReportInIndustreeDb.plotid, plotId as any),
      ),
    )
    .limit(1);

  return row?.id ?? null;
}

export async function bulkPatchSoilTestReport(
  db: DbOrTx,
  id: string,
  patch: Record<string, unknown>,
  userId: string,
): Promise<void> {
  await db
    .update(soilTestReportInIndustreeDb)
    .set({ ...patch, updateddatetime: new Date().toISOString() as any, updateduser: userId } as any)
    .where(eq(soilTestReportInIndustreeDb.id, id));
}
