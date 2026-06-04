import { randomUUID } from 'crypto';
import { aliasedTable, eq, sql } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { userAssetsInIndustreeDb, masterDataInIndustreeDb } from '@/models/schema';

export interface UpsertAssetsInput {
  smartPhone?: string | null;
  toiletAccess?: string | null;
  toiletType?: string | null;
  houseType?: string | null;
  houseOwnedBy?: string | null;
}

/** Upsert user assets record. Returns the record ID. */
export async function upsertAssets(
  db: DbOrTx,
  candidateId: string,
  input: UpsertAssetsInput,
  userInfo: UserInfo,
): Promise<string> {
  const existing = await db
    .select({ id: userAssetsInIndustreeDb.id })
    .from(userAssetsInIndustreeDb)
    .where(eq(userAssetsInIndustreeDb.userId, candidateId));

  if (existing.length > 0) {
    await db
      .update(userAssetsInIndustreeDb)
      .set({
        smartphoneAccess: input.smartPhone,
        updateduser: userInfo.userId,
        updateddatetime: sql`now()`,
        toiletAccess: input.toiletAccess ?? null,
        toiletType: input.toiletType ?? null,
        housingOwnership: input.houseOwnedBy ?? null,
        houseType: input.houseType ?? null,
      } as any)
      .where(eq(userAssetsInIndustreeDb.id, existing[0].id));
    return existing[0].id;
  }

  const [result] = await db
    .insert(userAssetsInIndustreeDb)
    .values({
      id: randomUUID(),
      userId: candidateId,
      createdtenant: userInfo.admin.tenantId,
      smartphoneAccess: input.smartPhone,
      createduser: userInfo.userId,
      createddatetime: sql`now()`,
      toiletAccess: input.toiletAccess,
      toiletType: input.toiletType,
      housingOwnership: input.houseOwnedBy,
      houseType: input.houseType,
    } as any)
    .returning({ id: userAssetsInIndustreeDb.id });
  return result.id;
}

/** Fetch assets for a candidate with label lookups. */
export async function getAssets(db: DbOrTx, candidateId: string) {
  const refAlias1 = aliasedTable(masterDataInIndustreeDb, 'toiletAccessAlias');
  const refAlias2 = aliasedTable(masterDataInIndustreeDb, 'toiletTypeAlias');
  const refAlias3 = aliasedTable(masterDataInIndustreeDb, 'houseTypeAlias');
  const refAlias4 = aliasedTable(masterDataInIndustreeDb, 'houseOwnedAlias');

  const rows = await db
    .select({
      id: userAssetsInIndustreeDb.id,
      houseOwned: userAssetsInIndustreeDb.housingOwnership,
      houseOwnedLabel: refAlias4.description,
      smartPhone: userAssetsInIndustreeDb.smartphoneAccess,
      smartPhoneLabel: masterDataInIndustreeDb.description,
      toiletAccess: userAssetsInIndustreeDb.toiletAccess,
      toiletAccessLabel: refAlias1.description,
      toiletType: userAssetsInIndustreeDb.toiletType,
      toiletTypeLabel: refAlias2.description,
      houseType: userAssetsInIndustreeDb.houseType,
      houseTypeLabel: refAlias3.description,
    })
    .from(userAssetsInIndustreeDb)
    .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, userAssetsInIndustreeDb.smartphoneAccess))
    .leftJoin(refAlias1, eq(refAlias1.id, userAssetsInIndustreeDb.toiletAccess))
    .leftJoin(refAlias2, eq(refAlias2.id, userAssetsInIndustreeDb.toiletType))
    .leftJoin(refAlias3, eq(refAlias3.id, userAssetsInIndustreeDb.houseType))
    .leftJoin(refAlias4, eq(refAlias4.id, userAssetsInIndustreeDb.housingOwnership))
    .where(eq(userAssetsInIndustreeDb.userId, candidateId));

  return rows[0] ?? null;
}

/** Partial-update assets — only keys provided will be set. */
export async function partialUpdateAssets(
  db: DbOrTx,
  candidateId: string,
  payload: Record<string, any>,
  userInfo: UserInfo,
) {
  if (Object.keys(payload).length === 0) return;
  const updateResult = await db
    .update(userAssetsInIndustreeDb)
    .set({ ...payload, updateduser: userInfo.userId, updateddatetime: sql`now()` } as any)
    .where(eq(userAssetsInIndustreeDb.userId, candidateId))
    .returning({ id: userAssetsInIndustreeDb.id });

  if (updateResult.length === 0) {
    await db.insert(userAssetsInIndustreeDb).values({
      id: randomUUID(),
      userId: candidateId,
      createdtenant: userInfo.admin.tenantId,
      createduser: userInfo.userId,
      createddatetime: sql`now()`,
      ...payload,
    } as any);
  }
}
