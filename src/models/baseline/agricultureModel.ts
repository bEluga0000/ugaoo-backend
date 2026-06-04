import { randomUUID } from 'crypto';
import { aliasedTable, eq, sql } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { userAgricultureInIndustreeDb, masterDataInIndustreeDb } from '@/models/schema';

export interface UpsertAgricultureInput {
  landUnit?: string | null;
  agriLand?: number | null;
  barrenLand?: number | null;
  hasLivestock?: string | null;
}

/** Upsert agriculture record. Returns the record ID. */
export async function upsertAgriculture(
  db: DbOrTx,
  candidateId: string,
  input: UpsertAgricultureInput,
  userInfo: UserInfo,
): Promise<string> {
  const existing = await db
    .select({ id: userAgricultureInIndustreeDb.id })
    .from(userAgricultureInIndustreeDb)
    .where(eq(userAgricultureInIndustreeDb.userId, candidateId));

  if (existing.length > 0) {
    await db
      .update(userAgricultureInIndustreeDb)
      .set({
        landUnit: input.landUnit,
        updateduser: userInfo.userId,
        updateddatetime: sql`now()`,
        agriLand: input.agriLand,
        barrenLand: input.barrenLand,
        hasLivestock: input.hasLivestock ?? null,
      } as any)
      .where(eq(userAgricultureInIndustreeDb.id, existing[0].id));
    return existing[0].id;
  }

  const [result] = await db
    .insert(userAgricultureInIndustreeDb)
    .values({
      id: randomUUID(),
      userId: candidateId,
      createduser: userInfo.userId,
      createdtenant: userInfo.admin.tenantId,
      createddatetime: sql`now()`,
      landUnit: input.landUnit,
      agriLand: input.agriLand,
      barrenLand: input.barrenLand,
      hasLivestock: input.hasLivestock,
    } as any)
    .returning({ id: userAgricultureInIndustreeDb.id });
  return result.id;
}

/** Fetch agriculture data for a candidate with label lookups. */
export async function getAgriculture(db: DbOrTx, candidateId: string) {
  const liveStockAlias = aliasedTable(masterDataInIndustreeDb, 'liveStockAlias');

  const rows = await db
    .select({
      id: userAgricultureInIndustreeDb.id,
      landUnit: userAgricultureInIndustreeDb.landUnit,
      landUnitLabel: masterDataInIndustreeDb.description,
      agriLandHold: userAgricultureInIndustreeDb.agriLand,
      barrenLand: userAgricultureInIndustreeDb.barrenLand,
      landHolding: userAgricultureInIndustreeDb.totalLand,
      accessToLiveStock: userAgricultureInIndustreeDb.hasLivestock,
      accessToLiveStockLabel: liveStockAlias.description,
    })
    .from(userAgricultureInIndustreeDb)
    .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, userAgricultureInIndustreeDb.landUnit))
    .leftJoin(liveStockAlias, eq(liveStockAlias.id, userAgricultureInIndustreeDb.hasLivestock))
    .where(eq(userAgricultureInIndustreeDb.userId, candidateId));

  return rows[0] ?? null;
}

/** Partial-update agriculture — only keys provided will be set. */
export async function partialUpdateAgriculture(
  db: DbOrTx,
  candidateId: string,
  payload: Record<string, any>,
  userInfo: UserInfo,
) {
  if (Object.keys(payload).length === 0) return;
  const updateResult = await db
    .update(userAgricultureInIndustreeDb)
    .set({ ...payload, updateduser: userInfo.userId, updateddatetime: sql`now()` } as any)
    .where(eq(userAgricultureInIndustreeDb.userId, candidateId))
    .returning({ id: userAgricultureInIndustreeDb.id });

  if (updateResult.length === 0) {
    await db.insert(userAgricultureInIndustreeDb).values({
      id: randomUUID(),
      userId: candidateId,
      createduser: userInfo.userId,
      createdtenant: userInfo.admin.tenantId,
      createddatetime: sql`now()`,
      ...payload,
    } as any);
  }
}
