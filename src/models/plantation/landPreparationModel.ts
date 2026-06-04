/**
 * Land preparation model.
 * Handles CRUD for landPreparationInIndustreeDb.
 *
 * 5 fields stored as refDataCodes: landCleaned, landLevelledOrTerraced,
 * pitSpacingAsPerGuidelines, pitDiggingMethod, pitDiggingMonth.
 * GET resolves them via 5 aliasedTable joins in one query.
 * INSERT/UPDATE uses batchEntityIdToRefDataCode for all 5 in one query.
 */

import { aliasedTable, and, asc, eq } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { landPreparationInIndustreeDb, masterDataInIndustreeDb } from '@/models/schema';
import { batchEntityIdToRefDataCode } from '@/utils/masterDataUtils';
import { getPresignedUrl } from '@/utils/s3Utils';

// ── Read ─────────────────────────────────────────────────────────────────────

export async function getLandPreparation(db: DbOrTx, candidateId: string, plotId: string) {
  const a1 = aliasedTable(masterDataInIndustreeDb, 'lpAlias1');
  const a2 = aliasedTable(masterDataInIndustreeDb, 'lpAlias2');
  const a3 = aliasedTable(masterDataInIndustreeDb, 'lpAlias3');
  const a4 = aliasedTable(masterDataInIndustreeDb, 'lpAlias4');
  const a5 = aliasedTable(masterDataInIndustreeDb, 'lpAlias5');

  const rows = await db
    .select({
      id: landPreparationInIndustreeDb.id,
      userId: landPreparationInIndustreeDb.userId,
      plotId: landPreparationInIndustreeDb.plotid,
      landCleaned: a1.id,
      landCleanedLabel: a1.description,
      landLevelledOrTerraced: a2.id,
      landLevelledOrTerracedLabel: a2.description,
      pitSpacingAsPerGuidelines: a3.id,
      pitSpacingAsPerGuidelinesLabel: a3.description,
      pitSpacingDistance: landPreparationInIndustreeDb.pitSpacingDistance,
      pitDiggingMethod: a4.id,
      pitDiggingMethodLabel: a4.description,
      pitDiggingMonth: a5.id,
      pitDiggingMonthLabel: a5.description,
      preparedLandPhoto: landPreparationInIndustreeDb.preparedLandPhoto,
    })
    .from(landPreparationInIndustreeDb)
    .leftJoin(a1, eq(landPreparationInIndustreeDb.landCleaned, a1.refDataCode))
    .leftJoin(a2, eq(landPreparationInIndustreeDb.landLevelledOrTerraced, a2.refDataCode))
    .leftJoin(a3, eq(landPreparationInIndustreeDb.pitSpacingAsPerGuidelines, a3.refDataCode))
    .leftJoin(a4, eq(landPreparationInIndustreeDb.pitDiggingMethod, a4.refDataCode))
    .leftJoin(a5, eq(landPreparationInIndustreeDb.pitDiggingMonth, a5.refDataCode))
    .where(
      and(
        eq(landPreparationInIndustreeDb.userId, candidateId),
        eq(landPreparationInIndustreeDb.plotid, plotId as any),
        eq(landPreparationInIndustreeDb.isactive, true),
      ),
    )
    .orderBy(asc(landPreparationInIndustreeDb.createddatetime));

  // Generate presigned URLs in parallel
  return Promise.all(
    rows.map(async (r) => ({
      id: r.id,
      userId: r.userId,
      plotId: r.plotId,
      landCleaned: r.landCleaned,
      landCleanedLabel: r.landCleanedLabel,
      landLevelledOrTerraced: r.landLevelledOrTerraced,
      landLevelledOrTerracedLabel: r.landLevelledOrTerracedLabel,
      pitSpacingAsPerGuidelines: r.pitSpacingAsPerGuidelines,
      pitSpacingAsPerGuidelinesLabel: r.pitSpacingAsPerGuidelinesLabel,
      pitSpacingDistance: r.pitSpacingDistance ?? null,
      pitDiggingMethod: r.pitDiggingMethod,
      pitDiggingMethodLabel: r.pitDiggingMethodLabel,
      pitDiggingMonth: r.pitDiggingMonth,
      pitDiggingMonthLabel: r.pitDiggingMonthLabel,
      landPreparedPhoto: r.preparedLandPhoto,
      preSignedLandPreparedPhoto: r.preparedLandPhoto ? await getPresignedUrl(r.preparedLandPhoto) : '',
    })),
  );
}

export async function getLandPreparationById(db: DbOrTx, id: string) {
  const a1 = aliasedTable(masterDataInIndustreeDb, 'lpAlias1');
  const a2 = aliasedTable(masterDataInIndustreeDb, 'lpAlias2');
  const a3 = aliasedTable(masterDataInIndustreeDb, 'lpAlias3');
  const a4 = aliasedTable(masterDataInIndustreeDb, 'lpAlias4');
  const a5 = aliasedTable(masterDataInIndustreeDb, 'lpAlias5');

  const [row] = await db
    .select({
      id: landPreparationInIndustreeDb.id,
      userId: landPreparationInIndustreeDb.userId,
      plotId: landPreparationInIndustreeDb.plotid,
      landCleaned: a1.id,
      landCleanedLabel: a1.description,
      landLevelledOrTerraced: a2.id,
      landLevelledOrTerracedLabel: a2.description,
      pitSpacingAsPerGuidelines: a3.id,
      pitSpacingAsPerGuidelinesLabel: a3.description,
      pitSpacingDistance: landPreparationInIndustreeDb.pitSpacingDistance,
      pitDiggingMethod: a4.id,
      pitDiggingMethodLabel: a4.description,
      pitDiggingMonth: a5.id,
      pitDiggingMonthLabel: a5.description,
      preparedLandPhoto: landPreparationInIndustreeDb.preparedLandPhoto,
    })
    .from(landPreparationInIndustreeDb)
    .leftJoin(a1, eq(landPreparationInIndustreeDb.landCleaned, a1.refDataCode))
    .leftJoin(a2, eq(landPreparationInIndustreeDb.landLevelledOrTerraced, a2.refDataCode))
    .leftJoin(a3, eq(landPreparationInIndustreeDb.pitSpacingAsPerGuidelines, a3.refDataCode))
    .leftJoin(a4, eq(landPreparationInIndustreeDb.pitDiggingMethod, a4.refDataCode))
    .leftJoin(a5, eq(landPreparationInIndustreeDb.pitDiggingMonth, a5.refDataCode))
    .where(eq(landPreparationInIndustreeDb.id, id as any))
    .limit(1);

  if (!row) return null;

  return {
    id: row.id,
    userId: row.userId,
    plotId: row.plotId,
    landCleaned: row.landCleaned,
    landCleanedLabel: row.landCleanedLabel,
    landLevelledOrTerraced: row.landLevelledOrTerraced,
    landLevelledOrTerracedLabel: row.landLevelledOrTerracedLabel,
    pitSpacingAsPerGuidelines: row.pitSpacingAsPerGuidelines,
    pitSpacingAsPerGuidelinesLabel: row.pitSpacingAsPerGuidelinesLabel,
    pitSpacingDistance: row.pitSpacingDistance ?? null,
    pitDiggingMethod: row.pitDiggingMethod,
    pitDiggingMethodLabel: row.pitDiggingMethodLabel,
    pitDiggingMonth: row.pitDiggingMonth,
    pitDiggingMonthLabel: row.pitDiggingMonthLabel,
    landPreparedPhoto: row.preparedLandPhoto,
    preSignedLandPreparedPhoto: row.preparedLandPhoto ? await getPresignedUrl(row.preparedLandPhoto) : '',
  };
}

// ── Write ─────────────────────────────────────────────────────────────────────

export interface LandPreparationInput {
  candidateId: string;
  plotId: string;
  landCleaned?: string | null;         // entity ID → converted to refDataCode
  landLevelledOrTerraced?: string | null;
  pitSpacingAsPerGuidelines?: string | null;
  pitDiggingMethod?: string | null;
  pitDiggingMonth?: string | null;
  pitSpacingDistance?: string | number | null;
  preparedLandPhoto?: string | null;
}

export async function insertLandPreparation(
  db: DbOrTx,
  input: LandPreparationInput,
  userInfo: UserInfo,
): Promise<string> {
  const entityIds = [
    input.landCleaned,
    input.landLevelledOrTerraced,
    input.pitSpacingAsPerGuidelines,
    input.pitDiggingMethod,
    input.pitDiggingMonth,
  ].filter((id): id is string => !!id);

  const refCodeMap = await batchEntityIdToRefDataCode(db, entityIds);

  const [result] = await db
    .insert(landPreparationInIndustreeDb)
    .values({
      userId: input.candidateId,
      plotid: input.plotId as any,
      landCleaned: input.landCleaned ? (refCodeMap.get(input.landCleaned) ?? null) : null,
      landLevelledOrTerraced: input.landLevelledOrTerraced
        ? (refCodeMap.get(input.landLevelledOrTerraced) ?? null)
        : null,
      pitSpacingAsPerGuidelines: input.pitSpacingAsPerGuidelines
        ? (refCodeMap.get(input.pitSpacingAsPerGuidelines) ?? null)
        : null,
      pitDiggingMethod: input.pitDiggingMethod ? (refCodeMap.get(input.pitDiggingMethod) ?? null) : null,
      pitDiggingMonth: input.pitDiggingMonth ? (refCodeMap.get(input.pitDiggingMonth) ?? null) : null,
      pitSpacingDistance: input.pitSpacingDistance != null ? String(input.pitSpacingDistance) : null,
      preparedLandPhoto: input.preparedLandPhoto ?? null,
      createdtenant: userInfo.admin.tenantId!,
      createduser: userInfo.userId,
      createddatetime: new Date().toISOString() as any,
      isactive: true,
    } as any)
    .returning({ id: landPreparationInIndustreeDb.id });

  return result.id;
}

export async function updateLandPreparation(
  db: DbOrTx,
  input: LandPreparationInput & { id: string },
  userInfo: UserInfo,
): Promise<string> {
  const entityIds = [
    input.landCleaned,
    input.landLevelledOrTerraced,
    input.pitSpacingAsPerGuidelines,
    input.pitDiggingMethod,
    input.pitDiggingMonth,
  ].filter((id): id is string => !!id);

  const refCodeMap = await batchEntityIdToRefDataCode(db, entityIds);

  const [result] = await db
    .update(landPreparationInIndustreeDb)
    .set({
      landCleaned: input.landCleaned ? (refCodeMap.get(input.landCleaned) ?? null) : null,
      landLevelledOrTerraced: input.landLevelledOrTerraced
        ? (refCodeMap.get(input.landLevelledOrTerraced) ?? null)
        : null,
      pitSpacingAsPerGuidelines: input.pitSpacingAsPerGuidelines
        ? (refCodeMap.get(input.pitSpacingAsPerGuidelines) ?? null)
        : null,
      pitDiggingMethod: input.pitDiggingMethod ? (refCodeMap.get(input.pitDiggingMethod) ?? null) : null,
      pitDiggingMonth: input.pitDiggingMonth ? (refCodeMap.get(input.pitDiggingMonth) ?? null) : null,
      pitSpacingDistance: input.pitSpacingDistance != null ? String(input.pitSpacingDistance) : null,
      preparedLandPhoto: input.preparedLandPhoto ?? null,
      updateddatetime: new Date().toISOString() as any,
      updateduser: userInfo.userId,
      updatedtenant: userInfo.admin.tenantId!,
    } as any)
    .where(eq(landPreparationInIndustreeDb.id, input.id as any))
    .returning({ id: landPreparationInIndustreeDb.id });

  return result.id;
}
