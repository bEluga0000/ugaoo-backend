import { randomUUID } from 'crypto';
import { aliasedTable, and, eq, ilike, sql } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { plotMasterInIndustreeDb, masterDataInIndustreeDb } from '@/models/schema';
import { toTitleCase } from '@/utils/toTitleCase';
import { generatePlotName } from '@/utils/generatePlotName';

export interface UpsertPlotInput {
  userPlotId?: string | null;
  candidateId: string;
  landtype?: string | null;
  previouslyCultivated?: string | null;
  previouslyCultivatedCropDetails?: string | null;
  distance?: string | null;
  ownerShip?: string | null;
  relationWithOwner?: string | null;
  landSurveyNumber?: string | null;
  plotName?: string | null;
  geolocation?: string | null;
  typeOfLandOwnerShip?: string | null;
  numberOfBambooSaplingToPlant?: number | null;
  numberOfBambooSpalingsPlannedToPlant?: string | null;
  seasonPlanToPlant?: string | null;
}

/**
 * Upsert a plot record.
 * - If `userPlotId` is provided → update existing plot.
 * - Otherwise → generate a new plot name and insert.
 * Returns the plot ID.
 */
export async function upsertPlot(
  db: DbOrTx,
  input: UpsertPlotInput,
  userInfo: UserInfo,
): Promise<string> {
  if (input.userPlotId) {
    await db
      .update(plotMasterInIndustreeDb)
      .set({
        landType: input.landtype,
        updateduser: userInfo.userId,
        updateddatetime: sql`now()`,
        previousCropCultivation: input.previouslyCultivated ?? null,
        previousCropDetails: toTitleCase(input.previouslyCultivatedCropDetails),
        distanceFromHome: input.distance ?? null,
        landholderNameAadhar: toTitleCase(input.ownerShip),
        relationshipWithLandholder: input.relationWithOwner ?? null,
        landSurveyNumber: input.landSurveyNumber,
        plotName: toTitleCase(input.plotName),
        geolocation: input.geolocation,
        landOwnershipType: input.typeOfLandOwnerShip,
        bambooSaplingsCount: input.numberOfBambooSaplingToPlant,
        bambooSaplingsPlan: input.numberOfBambooSpalingsPlannedToPlant,
        plantationSeason: input.seasonPlanToPlant,
      } as any)
      .where(eq(plotMasterInIndustreeDb.id, input.userPlotId));
    return input.userPlotId;
  }

  const plotNameStr = await generatePlotName(db, input.candidateId);
  const newId = randomUUID();
  await db
    .insert(plotMasterInIndustreeDb)
    .values({
      id: newId,
      createdtenant: userInfo.admin.tenantId,
      createduser: userInfo.userId,
      createddatetime: sql`now()`,
      landType: input.landtype,
      previousCropCultivation: input.previouslyCultivated,
      previousCropDetails: toTitleCase(input.previouslyCultivatedCropDetails),
      distanceFromHome: input.distance,
      landholderNameAadhar: toTitleCase(input.ownerShip),
      relationshipWithLandholder: input.relationWithOwner,
      landSurveyNumber: input.landSurveyNumber,
      userId: input.candidateId,
      plotName: plotNameStr,
      geolocation: input.geolocation,
      landOwnershipType: input.typeOfLandOwnerShip,
      bambooSaplingsCount: input.numberOfBambooSaplingToPlant,
      bambooSaplingsPlan: input.numberOfBambooSpalingsPlannedToPlant,
      plantationSeason: input.seasonPlanToPlant,
    } as any);
  return newId;
}

/** Soft-delete a plot and its linked entities (caller handles linked entities separately). */
export async function deletePlot(db: DbOrTx, plotId: string, userInfo: UserInfo) {
  await db
    .update(plotMasterInIndustreeDb)
    .set({ isactive: false, updateduser: userInfo.userId, updateddatetime: sql`now()` } as any)
    .where(eq(plotMasterInIndustreeDb.id, plotId));
}

/** Return all active plot IDs for a candidate. */
export async function getPlotIds(db: DbOrTx, candidateId: string): Promise<{ id: string; plotName: string | null }[]> {
  return db
    .select({ id: plotMasterInIndustreeDb.id, plotName: plotMasterInIndustreeDb.plotName })
    .from(plotMasterInIndustreeDb)
    .where(and(eq(plotMasterInIndustreeDb.userId, candidateId), eq(plotMasterInIndustreeDb.isactive, true)));
}

/** Fetch full plot details for a candidate + specific plot. */
export async function getPlot(db: DbOrTx, candidateId: string, plotId: string) {
  const refAlias1 = aliasedTable(masterDataInIndustreeDb, 'prevCropAlias');
  const refAlias2 = aliasedTable(masterDataInIndustreeDb, 'distanceAlias');
  const refAlias3 = aliasedTable(masterDataInIndustreeDb, 'relationAlias');
  const refAlias4 = aliasedTable(masterDataInIndustreeDb, 'landOwnershipAlias');
  const bambooSaplingPlanAlias = aliasedTable(masterDataInIndustreeDb, 'bambooSaplingPlanAlias');
  const bambooSeasonAlias      = aliasedTable(masterDataInIndustreeDb, 'bambooSeasonAlias');

  const rows = await db
    .select({
      id: plotMasterInIndustreeDb.id,
      landType: plotMasterInIndustreeDb.landType,
      landTypeLabel: masterDataInIndustreeDb.description,
      previouslyCultivated: plotMasterInIndustreeDb.previousCropCultivation,
      previouslyCultivatedLabel: refAlias1.description,
      previouslyCultivatedCropDetails: plotMasterInIndustreeDb.previousCropDetails,
      distanceFromHome: plotMasterInIndustreeDb.distanceFromHome,
      distanceFromHomeLabel: refAlias2.description,
      landholderNameAadhar: plotMasterInIndustreeDb.landholderNameAadhar,
      relationshipWithLandholder: plotMasterInIndustreeDb.relationshipWithLandholder,
      relationshipWithLandholderLabel: refAlias3.description,
      landSurveyNumber: plotMasterInIndustreeDb.landSurveyNumber,
      plotname: plotMasterInIndustreeDb.plotName,
      geolocation: plotMasterInIndustreeDb.geolocation,
      typeOfLandOwnership: plotMasterInIndustreeDb.landOwnershipType,
      typeOfLandOwnershipLabel: refAlias4.description,
      numberOfSaplingPlanWillPlant: plotMasterInIndustreeDb.bambooSaplingsCount,
      bambooSaplingsPlantPlan: plotMasterInIndustreeDb.bambooSaplingsPlan,
      bambooSaplingsPlantPlanLabel: bambooSaplingPlanAlias.description,
      bambooPlantationSeason: plotMasterInIndustreeDb.plantationSeason,
      bambooPlantationSeasonLabel: bambooSeasonAlias.description,
    })
    .from(plotMasterInIndustreeDb)
    .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, plotMasterInIndustreeDb.landType))
    .leftJoin(refAlias1, eq(refAlias1.id, plotMasterInIndustreeDb.previousCropCultivation))
    .leftJoin(refAlias2, eq(refAlias2.id, plotMasterInIndustreeDb.distanceFromHome))
    .leftJoin(refAlias3, eq(refAlias3.id, plotMasterInIndustreeDb.relationshipWithLandholder))
    .leftJoin(refAlias4, eq(refAlias4.id, plotMasterInIndustreeDb.landOwnershipType))
    .leftJoin(bambooSaplingPlanAlias, eq(bambooSaplingPlanAlias.id, plotMasterInIndustreeDb.bambooSaplingsPlan))
    .leftJoin(bambooSeasonAlias, eq(bambooSeasonAlias.id, plotMasterInIndustreeDb.plantationSeason))
    .where(
      and(
        eq(plotMasterInIndustreeDb.userId, candidateId),
        eq(plotMasterInIndustreeDb.id, plotId),
        eq(plotMasterInIndustreeDb.isactive, true),
      ),
    );

  return rows[0] ?? null;
}

/** Find a plot by name (case-insensitive, trimmed) for a candidate. */
export async function findPlotByName(db: DbOrTx, candidateId: string, plotName: string) {
  const rows = await db
    .select({ id: plotMasterInIndustreeDb.id })
    .from(plotMasterInIndustreeDb)
    .where(
      and(
        eq(plotMasterInIndustreeDb.userId, candidateId),
        ilike(sql`trim(${plotMasterInIndustreeDb.plotName})`, plotName.trim()),
      ),
    );
  return rows[0] ?? null;
}

/** Partial-update a plot by ID. Only sets fields that are provided. */
export async function partialUpdatePlot(
  db: DbOrTx,
  plotId: string,
  payload: Record<string, any>,
  candidateId: string,
  userInfo: UserInfo,
): Promise<string> {
  if (plotId) {
    await db
      .update(plotMasterInIndustreeDb)
      .set({ ...payload, updateduser: userInfo.userId, updateddatetime: sql`now()` } as any)
      .where(eq(plotMasterInIndustreeDb.id, plotId));
    return plotId;
  }

  const plotNameStr = await generatePlotName(db, candidateId);
  const newId = randomUUID();
  await db.insert(plotMasterInIndustreeDb).values({
    id: newId,
    createdtenant: userInfo.admin.tenantId,
    createduser: userInfo.userId,
    createddatetime: sql`now()`,
    plotName: plotNameStr,
    userId: candidateId,
    ...payload,
  } as any);
  return newId;
}
