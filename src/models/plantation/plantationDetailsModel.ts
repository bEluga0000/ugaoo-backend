/**
 * Plantation details model.
 * Handles CRUD for plantationDetailsInIndustreeDb.
 *
 * Only `plantationRating` is stored as a refDataCode.
 * All other master-data columns (plantationCompleted, fertilizerApplied,
 * bambooPlantationType, farmerStatus) store entity IDs directly.
 *
 * Multiselect linked entities (speciesPlanted, fertilizerType) live in
 * plantationLinkedEntityInIndustreeDb with section = "plantation_evaluation".
 *
 * Transliteration fields (chemicalName, plantationNotCompletedReason,
 * farmerDropoutReason) come from plantationTransliteratedEntityInIndustreeDb.
 */

import { aliasedTable, and, asc, eq, inArray, sql } from 'drizzle-orm';
import { randomUUID } from 'crypto';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import {
  plantationDetailsInIndustreeDb,
  plantationLinkedEntityInIndustreeDb,
  plantationTransliteratedEntityInIndustreeDb,
  masterDataInIndustreeDb,
  userMasterInIndustreeDb,
  dataClassInIndustreeDb,
} from '@/models/schema';
import {
  batchEntityIdToRefDataCode,
  batchEntityIdToDescription,
} from '@/utils/masterDataUtils';
import { getPresignedUrl } from '@/utils/s3Utils';
import { toTitleCase } from '@/utils/toTitleCase';

// Question IDs for transliteration joins
const Q_CHEMICAL = 'd3d4d576-d408-4b25-833d-f4105d15bf16';
const Q_NOT_COMPLETED = '81b86429-4c18-418d-b6f6-8f3def58c3a2';
const Q_DROPOUT = '7c893aca-4d8a-4c6f-af85-8a50939b964b';

// Entity type IDs for linked entities
const ET_SPECIES = '6030855';
const ET_FERTILIZER = '6196';

// Farmer status entity IDs
const FARMER_STATUS_ACTIVE = '10105';
const FARMER_STATUS_DROPOUT = '10106';

// Section constant
const SECTION = 'plantation_evaluation';

// ── Helpers ───────────────────────────────────────────────────────────────────

type LinkedEntity = { entityType: string; entityValue: string; label: string | null; status: boolean | null };

function groupLinkedEntities(
  rows: (LinkedEntity & { plantationdetailsid: string | null })[],
): Map<string, Map<string, LinkedEntity[]>> {
  const map = new Map<string, Map<string, LinkedEntity[]>>();
  for (const r of rows) {
    if (!r.plantationdetailsid) continue;
    if (!map.has(r.plantationdetailsid)) map.set(r.plantationdetailsid, new Map());
    const byType = map.get(r.plantationdetailsid)!;
    if (!byType.has(r.entityType)) byType.set(r.entityType, []);
    byType.get(r.entityType)!.push({ entityType: r.entityType, entityValue: r.entityValue, label: r.label, status: r.status });
  }
  return map;
}

// ── Read ─────────────────────────────────────────────────────────────────────

export async function getPlantationDetails(db: DbOrTx, candidateId: string, plotId: string) {
  const translitChemical = aliasedTable(plantationTransliteratedEntityInIndustreeDb, 'pdTranslitChem');
  const translitNotCompleted = aliasedTable(plantationTransliteratedEntityInIndustreeDb, 'pdTranslitNotCompleted');
  const translitDropout = aliasedTable(plantationTransliteratedEntityInIndustreeDb, 'pdTranslitDropout');
  const ratingAlias = aliasedTable(masterDataInIndustreeDb, 'pdRatingAlias');

  const rows = await db
    .select({
      id: plantationDetailsInIndustreeDb.id,
      userId: plantationDetailsInIndustreeDb.userId,
      plotId: plantationDetailsInIndustreeDb.plotid,
      saplingsReceived: plantationDetailsInIndustreeDb.saplingsReceived,
      plantationCompleted: plantationDetailsInIndustreeDb.plantationCompleted,
      plantationNotCompletedReason: plantationDetailsInIndustreeDb.plantationNotCompletedReason,
      transliteratedNotCompletedReason: translitNotCompleted.transliteratedvalue,
      numberOfSaplingsPlanted: plantationDetailsInIndustreeDb.numberOfSaplingsPlanted,
      saplingsAlive: plantationDetailsInIndustreeDb.saplingsAlive,
      fertilizerApplied: plantationDetailsInIndustreeDb.fertilizerApplied,
      chemicalName: plantationDetailsInIndustreeDb.chemicalName,
      transliteratedChemicalName: translitChemical.transliteratedvalue,
      vermicompostQuantityKg: plantationDetailsInIndustreeDb.vermicompostQuantityKg,
      cowDungManureQuantityKg: plantationDetailsInIndustreeDb.cowDungManureQuantityKg,
      jeevamrutamQuantityKg: plantationDetailsInIndustreeDb.jeevamrutamQuantityKg,
      chemicalQuantityKg: plantationDetailsInIndustreeDb.chemicalQuantityKg,
      fertilizerPerSapling: plantationDetailsInIndustreeDb.fertilizerPerSapling,
      bambooPlantationType: plantationDetailsInIndustreeDb.bambooPlantationType,
      plantSpacing: plantationDetailsInIndustreeDb.plantSpacing,
      plantationStartDate: plantationDetailsInIndustreeDb.plantationStartDate,
      plantationEndDate: plantationDetailsInIndustreeDb.plantationEndDate,
      plantationDate: plantationDetailsInIndustreeDb.plantationDate,
      plantationRatingRefCode: plantationDetailsInIndustreeDb.plantationRating,
      plantationRatingEntityId: ratingAlias.id,
      plantationRatingLabel: ratingAlias.description,
      plantationLocation: plantationDetailsInIndustreeDb.plantationLocation,
      farmerStatus: plantationDetailsInIndustreeDb.farmerStatus,
      farmerDropoutReason: plantationDetailsInIndustreeDb.farmerDropoutReason,
      transliteratedDropoutReason: translitDropout.transliteratedvalue,
      plantationPhoto: plantationDetailsInIndustreeDb.plantationPhoto,
      pitSize: plantationDetailsInIndustreeDb.pitSize,
    })
    .from(plantationDetailsInIndustreeDb)
    .leftJoin(ratingAlias, eq(plantationDetailsInIndustreeDb.plantationRating, ratingAlias.refDataCode))
    .leftJoin(
      translitChemical,
      and(
        eq(translitChemical.userId, plantationDetailsInIndustreeDb.userId),
        eq(translitChemical.questionid, Q_CHEMICAL as any),
        eq(translitChemical.plotid, plantationDetailsInIndustreeDb.plotid as any),
        eq(translitChemical.isactive, true),
      ),
    )
    .leftJoin(
      translitNotCompleted,
      and(
        eq(translitNotCompleted.userId, plantationDetailsInIndustreeDb.userId),
        eq(translitNotCompleted.questionid, Q_NOT_COMPLETED as any),
        eq(translitNotCompleted.plotid, plantationDetailsInIndustreeDb.plotid as any),
        eq(translitNotCompleted.isactive, true),
      ),
    )
    .leftJoin(
      translitDropout,
      and(
        eq(translitDropout.userId, plantationDetailsInIndustreeDb.userId),
        eq(translitDropout.questionid, Q_DROPOUT as any),
        eq(translitDropout.plotid, plantationDetailsInIndustreeDb.plotid as any),
        eq(translitDropout.isactive, true),
      ),
    )
    .where(
      and(
        eq(plantationDetailsInIndustreeDb.userId, candidateId),
        eq(plantationDetailsInIndustreeDb.plotid, plotId as any),
        eq(plantationDetailsInIndustreeDb.isactive, true),
      ),
    )
    .orderBy(asc(plantationDetailsInIndustreeDb.createddatetime));

  if (rows.length === 0) return [];

  const plantationIds = rows.map((r) => r.id);

  // Batch 1: labels for entity ID columns (plantationCompleted, fertilizerApplied, bambooPlantationType, farmerStatus)
  const allEntityIds = rows.flatMap((r) =>
    [r.plantationCompleted, r.fertilizerApplied, r.bambooPlantationType, r.farmerStatus, r.pitSize].filter(
      (id): id is string => !!id,
    ),
  );
  const labelMap = await batchEntityIdToDescription(db, allEntityIds);

  // Batch 2: all linked entities in one query, grouped by plantationdetailsid
  const linkedRows = await db
    .select({
      plantationdetailsid: plantationLinkedEntityInIndustreeDb.plantationdetailsid,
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
        eq(plantationLinkedEntityInIndustreeDb.userId, candidateId),
        eq(plantationLinkedEntityInIndustreeDb.section, SECTION),
        inArray(plantationLinkedEntityInIndustreeDb.plantationdetailsid, plantationIds as any),
        eq(plantationLinkedEntityInIndustreeDb.isactive, true),
      ),
    );

  const linkedByPlantation = groupLinkedEntities(
    linkedRows.map((r) => ({
      plantationdetailsid: r.plantationdetailsid as string | null,
      entityType: r.entityType,
      entityValue: r.entityValue,
      label: r.label,
      status: r.status,
    })),
  );

  // Generate presigned URLs in parallel
  return Promise.all(
    rows.map(async (r) => {
      const byType = linkedByPlantation.get(r.id) ?? new Map<string, LinkedEntity[]>();
      const plantationCompletedLabel = r.plantationCompleted ? (labelMap.get(r.plantationCompleted) ?? '') : '';
      const fertilizerAppliedLabel = r.fertilizerApplied ? (labelMap.get(r.fertilizerApplied) ?? '') : '';
      const bambooPlantationTypeLabel = r.bambooPlantationType ? (labelMap.get(r.bambooPlantationType) ?? '') : '';
      const farmerStatusLabel = r.farmerStatus ? (labelMap.get(r.farmerStatus) ?? '') : '';
      const pitSizeLabel = r.pitSize ? (labelMap.get(r.pitSize) ?? '') : '';

      return {
        id: r.id,
        userId: r.userId,
        plotId: r.plotId,
        saplingsReceived: r.saplingsReceived,
        plantationCompleted: r.plantationCompleted,
        plantationCompletedLabel,
        plantationNotCompletedReason: r.transliteratedNotCompletedReason ?? r.plantationNotCompletedReason,
        numberOfSaplingsPlanted: r.numberOfSaplingsPlanted,
        saplingsAlive: r.saplingsAlive,
        fertilizerApplied: r.fertilizerApplied,
        fertilizerAppliedLabel,
        chemicalName: r.transliteratedChemicalName ?? r.chemicalName,
        vermicompostQuantityKg: r.vermicompostQuantityKg,
        cowDungManureQuantityKg: r.cowDungManureQuantityKg,
        jeevamrutamQuantityKg: r.jeevamrutamQuantityKg,
        chemicalQuantityKg: r.chemicalQuantityKg,
        fertilizerPerSapling: r.fertilizerPerSapling,
        bambooPlantationType: r.bambooPlantationType,
        bambooPlantationTypeLabel,
        plantSpacing: r.plantSpacing,
        plantationStartDate: r.plantationStartDate,
        plantationEndDate: r.plantationEndDate,
        plantationDate: r.plantationDate,
        plantationRating: r.plantationRatingEntityId,
        plantationRatingLabel: r.plantationRatingLabel,
        plantationLocation: r.plantationLocation,
        farmerStatus: r.farmerStatus,
        farmerStatusLabel,
        farmerDropoutReason: r.transliteratedDropoutReason ?? r.farmerDropoutReason,
        pitSize: r.pitSize,
        pitSizeLabel,
        speciesPlanted: byType.get(ET_SPECIES) ?? [],
        fertilizerType: byType.get(ET_FERTILIZER) ?? [],
        plantationPhoto: r.plantationPhoto,
        preSignedPlantationPhoto: r.plantationPhoto ? await getPresignedUrl(r.plantationPhoto) : '',
      };
    }),
  );
}

export async function getPlantationDetailsById(db: DbOrTx, id: string) {
  const ratingAlias = aliasedTable(masterDataInIndustreeDb, 'pdRatingAlias');

  const [row] = await db
    .select({
      id: plantationDetailsInIndustreeDb.id,
      userId: plantationDetailsInIndustreeDb.userId,
      plotId: plantationDetailsInIndustreeDb.plotid,
      saplingsReceived: plantationDetailsInIndustreeDb.saplingsReceived,
      plantationCompleted: plantationDetailsInIndustreeDb.plantationCompleted,
      plantationNotCompletedReason: plantationDetailsInIndustreeDb.plantationNotCompletedReason,
      numberOfSaplingsPlanted: plantationDetailsInIndustreeDb.numberOfSaplingsPlanted,
      saplingsAlive: plantationDetailsInIndustreeDb.saplingsAlive,
      fertilizerApplied: plantationDetailsInIndustreeDb.fertilizerApplied,
      chemicalName: plantationDetailsInIndustreeDb.chemicalName,
      vermicompostQuantityKg: plantationDetailsInIndustreeDb.vermicompostQuantityKg,
      cowDungManureQuantityKg: plantationDetailsInIndustreeDb.cowDungManureQuantityKg,
      jeevamrutamQuantityKg: plantationDetailsInIndustreeDb.jeevamrutamQuantityKg,
      chemicalQuantityKg: plantationDetailsInIndustreeDb.chemicalQuantityKg,
      fertilizerPerSapling: plantationDetailsInIndustreeDb.fertilizerPerSapling,
      bambooPlantationType: plantationDetailsInIndustreeDb.bambooPlantationType,
      plantSpacing: plantationDetailsInIndustreeDb.plantSpacing,
      plantationStartDate: plantationDetailsInIndustreeDb.plantationStartDate,
      plantationEndDate: plantationDetailsInIndustreeDb.plantationEndDate,
      plantationDate: plantationDetailsInIndustreeDb.plantationDate,
      plantationRatingRefCode: plantationDetailsInIndustreeDb.plantationRating,
      plantationRatingEntityId: ratingAlias.id,
      plantationRatingLabel: ratingAlias.description,
      plantationLocation: plantationDetailsInIndustreeDb.plantationLocation,
      farmerStatus: plantationDetailsInIndustreeDb.farmerStatus,
      farmerDropoutReason: plantationDetailsInIndustreeDb.farmerDropoutReason,
      plantationPhoto: plantationDetailsInIndustreeDb.plantationPhoto,
    })
    .from(plantationDetailsInIndustreeDb)
    .leftJoin(ratingAlias, eq(plantationDetailsInIndustreeDb.plantationRating, ratingAlias.refDataCode))
    .where(eq(plantationDetailsInIndustreeDb.id, id as any))
    .limit(1);

  if (!row) return null;

  const labelMap = await batchEntityIdToDescription(db, [
    row.plantationCompleted,
    row.fertilizerApplied,
    row.bambooPlantationType,
    row.farmerStatus,
  ].filter((id): id is string => !!id));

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
        eq(plantationLinkedEntityInIndustreeDb.plantationdetailsid, id as any),
        eq(plantationLinkedEntityInIndustreeDb.section, SECTION),
        eq(plantationLinkedEntityInIndustreeDb.isactive, true),
      ),
    );

  const speciesPlanted = linkedRows.filter((r) => r.entityType === ET_SPECIES);
  const fertilizerType = linkedRows.filter((r) => r.entityType === ET_FERTILIZER);

  return {
    id: row.id,
    userId: row.userId,
    plotId: row.plotId,
    saplingsReceived: row.saplingsReceived,
    plantationCompleted: row.plantationCompleted,
    plantationCompletedLabel: row.plantationCompleted ? (labelMap.get(row.plantationCompleted) ?? '') : '',
    plantationNotCompletedReason: row.plantationNotCompletedReason,
    numberOfSaplingsPlanted: row.numberOfSaplingsPlanted,
    saplingsAlive: row.saplingsAlive,
    fertilizerApplied: row.fertilizerApplied,
    fertilizerAppliedLabel: row.fertilizerApplied ? (labelMap.get(row.fertilizerApplied) ?? '') : '',
    chemicalName: row.chemicalName,
    vermicompostQuantityKg: row.vermicompostQuantityKg,
    cowDungManureQuantityKg: row.cowDungManureQuantityKg,
    jeevamrutamQuantityKg: row.jeevamrutamQuantityKg,
    chemicalQuantityKg: row.chemicalQuantityKg,
    fertilizerPerSapling: row.fertilizerPerSapling,
    bambooPlantationType: row.bambooPlantationType,
    bambooPlantationTypeLabel: row.bambooPlantationType ? (labelMap.get(row.bambooPlantationType) ?? '') : '',
    plantSpacing: row.plantSpacing,
    plantationStartDate: row.plantationStartDate,
    plantationEndDate: row.plantationEndDate,
    plantationDate: row.plantationDate,
    plantationRating: row.plantationRatingEntityId,
    plantationRatingLabel: row.plantationRatingLabel,
    plantationLocation: row.plantationLocation,
    farmerStatus: row.farmerStatus,
    farmerStatusLabel: row.farmerStatus ? (labelMap.get(row.farmerStatus) ?? '') : '',
    farmerDropoutReason: row.farmerDropoutReason,
    speciesPlanted,
    fertilizerType,
    plantationPhoto: row.plantationPhoto,
    preSignedPlantationPhoto: row.plantationPhoto ? await getPresignedUrl(row.plantationPhoto) : '',
  };
}

// ── Write ─────────────────────────────────────────────────────────────────────

export interface PlantationDetailsInput {
  candidateId: string;
  plotId: string;
  saplingsReceived?: number | null;
  plantationCompleted?: string | null;         // entity ID (FK)
  plantationNotCompletedReason?: string | null;
  numberOfSaplingsPlanted?: number | null;
  saplingsAlive?: number | null;
  fertilizerApplied?: string | null;           // entity ID (FK)
  chemicalName?: string | null;
  vermicompostQuantityKg?: string | null;
  cowDungManureQuantityKg?: string | null;
  jeevamrutamQuantityKg?: string | null;
  chemicalQuantityKg?: string | null;
  fertilizerPerSapling?: string | null;
  bambooPlantationType?: string | null;        // entity ID (FK)
  plantSpacing?: string | null;
  plantationStartDate?: string | null;
  plantationEndDate?: string | null;
  plantationDate?: string | null;
  plantationRating?: string | null;            // entity ID → refDataCode
  plantationLocation?: string | null;
  farmerStatus?: string | null;                // entity ID (FK), "10105"=active "10106"=dropout
  farmerDropoutReason?: string | null;
  plantationPhoto?: string | null;
  pitSize?: string | null;
  speciesPlanted?: Array<{ entityType: string; entityValue: string }>;
  fertilizerType?: Array<{ entityType: string; entityValue: string }>;
}

export async function insertPlantationDetails(
  db: DbOrTx,
  input: PlantationDetailsInput,
  userInfo: UserInfo,
): Promise<string> {
  // Convert plantationRating entity ID → refDataCode
  let plantationRatingRefCode: string | null = null;
  if (input.plantationRating) {
    const map = await batchEntityIdToRefDataCode(db, [input.plantationRating]);
    plantationRatingRefCode = map.get(input.plantationRating) ?? null;
  }

  const result = await db.transaction(async (tsx) => {
    const [inserted] = await tsx
      .insert(plantationDetailsInIndustreeDb)
      .values({
        userId: input.candidateId,
        plotid: input.plotId as any,
        saplingsReceived: input.saplingsReceived ?? null,
        plantationCompleted: input.plantationCompleted ?? null,
        plantationNotCompletedReason: toTitleCase(input.plantationNotCompletedReason),
        numberOfSaplingsPlanted: input.numberOfSaplingsPlanted ?? null,
        saplingsAlive: input.saplingsAlive ?? null,
        fertilizerApplied: input.fertilizerApplied ?? null,
        chemicalName: toTitleCase(input.chemicalName),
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
        plantationRating: plantationRatingRefCode,
        plantationLocation: input.plantationLocation ?? null,
        farmerStatus: input.farmerStatus ?? null,
        farmerDropoutReason: toTitleCase(input.farmerDropoutReason),
        plantationPhoto: input.plantationPhoto ?? null,
        pitSize: input.pitSize ?? null,
        createdtenant: userInfo.admin.tenantId!,
        createduser: userInfo.userId,
        createddatetime: sql`now()`,
        isactive: true,
      } as any)
      .returning({ id: plantationDetailsInIndustreeDb.id });

    // Farmer status → update user active state
    if (input.farmerStatus === FARMER_STATUS_ACTIVE || input.farmerStatus === FARMER_STATUS_DROPOUT) {
      await tsx
        .update(userMasterInIndustreeDb)
        .set({
          isActive: input.farmerStatus === FARMER_STATUS_ACTIVE,
          updatedUser: userInfo.userId,
          updatedDateTime: sql`now()`,
        } as any)
        .where(eq(userMasterInIndustreeDb.id, input.candidateId));
    }

    // Insert linked entities (speciesPlanted + fertilizerType)
    const multiselect = [
      ...(input.speciesPlanted ?? []),
      ...(input.fertilizerType ?? []),
    ];
    if (multiselect.length > 0) {
      await tsx.insert(plantationLinkedEntityInIndustreeDb).values(
        multiselect.map((d) => ({
          id: randomUUID(),
          userId: input.candidateId,
          plotid: input.plotId as any,
          plantationdetailsid: inserted.id as any,
          section: SECTION,
          entityType: d.entityType,
          entityValue: d.entityValue,
          isactive: true,
          createduser: userInfo.userId,
          createdtenant: userInfo.admin.tenantId!,
          createddatetime: sql`now()`,
        })),
      );
    }

    return inserted.id;
  });

  return result;
}

export async function updatePlantationDetails(
  db: DbOrTx,
  input: PlantationDetailsInput & { id: string },
  userInfo: UserInfo,
): Promise<string> {
  let plantationRatingRefCode: string | null = null;
  if (input.plantationRating) {
    const map = await batchEntityIdToRefDataCode(db, [input.plantationRating]);
    plantationRatingRefCode = map.get(input.plantationRating) ?? null;
  }

  const result = await db.transaction(async (tsx) => {
    await tsx
      .update(plantationDetailsInIndustreeDb)
      .set({
        saplingsReceived: input.saplingsReceived ?? null,
        plantationCompleted: input.plantationCompleted ?? null,
        plantationNotCompletedReason: toTitleCase(input.plantationNotCompletedReason),
        numberOfSaplingsPlanted: input.numberOfSaplingsPlanted ?? null,
        saplingsAlive: input.saplingsAlive ?? null,
        fertilizerApplied: input.fertilizerApplied ?? null,
        chemicalName: toTitleCase(input.chemicalName),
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
        plantationRating: plantationRatingRefCode,
        plantationLocation: input.plantationLocation ?? null,
        farmerStatus: input.farmerStatus ?? null,
        farmerDropoutReason: toTitleCase(input.farmerDropoutReason),
        plantationPhoto: input.plantationPhoto ?? null,
        pitSize: input.pitSize ?? null,
        updatedtenant: userInfo.admin.tenantId!,
        updateduser: userInfo.userId,
        updateddatetime: sql`now()`,
      } as any)
      .where(eq(plantationDetailsInIndustreeDb.id, input.id as any));

    // Farmer status → update user active state
    if (input.farmerStatus === FARMER_STATUS_ACTIVE || input.farmerStatus === FARMER_STATUS_DROPOUT) {
      await tsx
        .update(userMasterInIndustreeDb)
        .set({
          isActive: input.farmerStatus === FARMER_STATUS_ACTIVE,
          updatedUser: userInfo.userId,
          updatedDateTime: sql`now()`,
        } as any)
        .where(eq(userMasterInIndustreeDb.id, input.candidateId));
    }

    // Manage linked multiselect (active/inactive/insert pattern)
    const allNewSelections = [
      ...(input.speciesPlanted ?? []),
      ...(input.fertilizerType ?? []),
    ];

    if (allNewSelections.length > 0 || input.speciesPlanted !== undefined || input.fertilizerType !== undefined) {
      // Fetch existing entity values
      const existingRows = await tsx
        .select({ entityValue: plantationLinkedEntityInIndustreeDb.entityValue })
        .from(plantationLinkedEntityInIndustreeDb)
        .where(
          and(
            eq(plantationLinkedEntityInIndustreeDb.userId, input.candidateId),
            eq(plantationLinkedEntityInIndustreeDb.section, SECTION),
            eq(plantationLinkedEntityInIndustreeDb.plotid, input.plotId as any),
            eq(plantationLinkedEntityInIndustreeDb.plantationdetailsid, input.id as any),
          ),
        );

      const existingValues = existingRows.map((r) => r.entityValue);
      const newValues = allNewSelections.map((s) => s.entityValue);

      // Insert newly added
      const toInsert = allNewSelections.filter((s) => !existingValues.includes(s.entityValue));
      if (toInsert.length > 0) {
        await tsx.insert(plantationLinkedEntityInIndustreeDb).values(
          toInsert.map((d) => ({
            id: randomUUID(),
            userId: input.candidateId,
            plotid: input.plotId as any,
            plantationdetailsid: input.id as any,
            section: SECTION,
            entityType: d.entityType,
            entityValue: d.entityValue,
            isactive: true,
            createduser: userInfo.userId,
            createdtenant: userInfo.admin.tenantId!,
            createddatetime: sql`now()`,
          })),
        );
      }

      // Activate kept selections
      const toActivate = newValues.filter((v) => existingValues.includes(v));
      if (toActivate.length > 0) {
        await tsx
          .update(plantationLinkedEntityInIndustreeDb)
          .set({ isactive: true, updateduser: userInfo.userId, updateddatetime: sql`now()` } as any)
          .where(
            and(
              eq(plantationLinkedEntityInIndustreeDb.userId, input.candidateId),
              eq(plantationLinkedEntityInIndustreeDb.section, SECTION),
              eq(plantationLinkedEntityInIndustreeDb.plotid, input.plotId as any),
              eq(plantationLinkedEntityInIndustreeDb.plantationdetailsid, input.id as any),
              inArray(plantationLinkedEntityInIndustreeDb.entityValue, toActivate),
            ),
          );
      }

      // Deactivate removed selections
      const toDeactivate = existingValues.filter((v) => !newValues.includes(v));
      if (toDeactivate.length > 0) {
        await tsx
          .update(plantationLinkedEntityInIndustreeDb)
          .set({ isactive: false, updateduser: userInfo.userId, updateddatetime: sql`now()` } as any)
          .where(
            and(
              eq(plantationLinkedEntityInIndustreeDb.userId, input.candidateId),
              eq(plantationLinkedEntityInIndustreeDb.section, SECTION),
              eq(plantationLinkedEntityInIndustreeDb.plotid, input.plotId as any),
              eq(plantationLinkedEntityInIndustreeDb.plantationdetailsid, input.id as any),
              inArray(plantationLinkedEntityInIndustreeDb.entityValue, toDeactivate),
            ),
          );
      }
    }

    return input.id;
  });

  return result;
}

// Duplicate check
export async function checkPlantationDuplicate(db: DbOrTx, plotId: string, plantationDate: string): Promise<boolean> {
  const existing = await db
    .select({ id: plantationDetailsInIndustreeDb.id })
    .from(plantationDetailsInIndustreeDb)
    .where(
      and(
        eq(plantationDetailsInIndustreeDb.plotid, plotId as any),
        eq(plantationDetailsInIndustreeDb.plantationDate, plantationDate),
      ),
    )
    .limit(1);
  return existing.length > 0;
}

// Ref data for GET refdata
export async function getPlantationRefData(db: DbOrTx) {
  const codes = [
    'PLANTATION_RATING',
    'LAND_CLEANING_DONE',
    'LAND_LEVELLED_OR_TERRACED',
    'PIT_SPACING_STANDARD',
    'PIT_DIGGING_METHOD',
    'PIT_DIGGING_MONTH',
    'SPECIES_PLANTED',
    'PLANTATION_STATUS',
    'FERTILIZER_APPLIED',
    'LAND_FERTILIZER_TYPE',
    'BAMBOO_PLANTATION_TYPE',
    'PLANTATION_FARMER_STATUS',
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

  return {
    plantationRating: filter('PLANTATION_RATING').map(toOption).sort((a: any, b: any) => Number(a.value) - Number(b.value)),
    landCleaned: filter('LAND_CLEANING_DONE').map(toOption).sort((a: any, b: any) => Number(a.value) - Number(b.value)),
    landLevelledOrTerraced: filter('LAND_LEVELLED_OR_TERRACED').map(toOption).sort((a: any, b: any) => Number(a.value) - Number(b.value)),
    pitSpacingAsPerGuidelines: filter('PIT_SPACING_STANDARD').map(toOption).sort((a: any, b: any) => Number(a.value) - Number(b.value)),
    pitDiggingMethod: filter('PIT_DIGGING_METHOD').map(toOption).sort((a: any, b: any) => Number(a.value) - Number(b.value)),
    pitDiggingMonth: filter('PIT_DIGGING_MONTH').map(toOption).sort((a: any, b: any) => Number(a.value) - Number(b.value)),
    plantSpecies: filter('SPECIES_PLANTED').map(toLinkedOption).sort((a: any, b: any) => Number(a.value) - Number(b.value)),
    plantationStatus: filter('PLANTATION_STATUS').map(toOption).sort((a: any, b: any) => Number(a.value) - Number(b.value)),
    fertilizerApplied: filter('FERTILIZER_APPLIED').map(toOption).sort((a: any, b: any) => Number(a.value) - Number(b.value)),
    landFertilizerType: filter('LAND_FERTILIZER_TYPE').map(toLinkedOption).sort((a: any, b: any) => Number(a.value) - Number(b.value)),
    bambooPlantationType: filter('BAMBOO_PLANTATION_TYPE').map(toOption).sort((a: any, b: any) => Number(a.value) - Number(b.value)),
    plantationFarmerStatus: filter('PLANTATION_FARMER_STATUS').map(toOption).sort((a: any, b: any) => Number(a.value) - Number(b.value)),
  };
}
