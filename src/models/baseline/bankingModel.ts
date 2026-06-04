import { randomUUID } from 'crypto';
import { eq, sql } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { userBankingInIndustreeDb } from '@/models/schema';
import { toTitleCase } from '@/utils/toTitleCase';

export interface UpsertBankingInput {
  accountHolderName?: string | null;
  bankName?: string | null;
  accountNumber?: string | null;
  branch?: string | null;
  ifscCode?: string | null;
  passbookPhoto?: string | null;
}

/** Upsert banking details for a candidate. */
export async function upsertBanking(
  db: DbOrTx,
  candidateId: string,
  input: UpsertBankingInput,
  userInfo: UserInfo,
) {
  const existing = await db
    .select({ id: userBankingInIndustreeDb.id })
    .from(userBankingInIndustreeDb)
    .where(eq(userBankingInIndustreeDb.userid, candidateId));

  if (existing.length > 0) {
    await db
      .update(userBankingInIndustreeDb)
      .set({
        accname: toTitleCase(input.accountHolderName),
        bank: toTitleCase(input.bankName),
        bankacc: input.accountNumber,
        branch: input.branch,
        brcode: input.ifscCode,
        iconpic: input.passbookPhoto,
        updatedtenant: userInfo.admin.tenantId,
        updateduser: userInfo.userId,
        updateddatetime: sql`now()`,
      } as any)
      .where(eq(userBankingInIndustreeDb.id, existing[0].id));
    return existing[0].id;
  }

  const [result] = await db
    .insert(userBankingInIndustreeDb)
    .values({
      id: randomUUID(),
      userid: candidateId,
      accname: toTitleCase(input.accountHolderName),
      bank: toTitleCase(input.bankName),
      bankacc: input.accountNumber,
      branch: input.branch,
      brcode: input.ifscCode,
      iconpic: input.passbookPhoto,
      createdtenant: userInfo.admin.tenantId,
      createduser: userInfo.userId,
      createddatetime: sql`now()`,
    } as any)
    .returning({ id: userBankingInIndustreeDb.id });
  return result.id;
}

/** Fetch banking details for a candidate. */
export async function getBanking(db: DbOrTx, candidateId: string) {
  const rows = await db
    .select({
      id: userBankingInIndustreeDb.id,
      accname: userBankingInIndustreeDb.accname,
      bank: userBankingInIndustreeDb.bank,
      bankacc: userBankingInIndustreeDb.bankacc,
      branch: userBankingInIndustreeDb.branch,
      brcode: userBankingInIndustreeDb.brcode,
      iconpic: userBankingInIndustreeDb.iconpic,
    })
    .from(userBankingInIndustreeDb)
    .where(eq(userBankingInIndustreeDb.userid, candidateId));

  if (rows.length === 0) return null;
  const r = rows[0];
  return {
    id: r.id,
    accname: r.accname,
    bank: r.bank,
    bankacc: r.bankacc,
    branch: r.branch,
    ifscCode: r.brcode,
    bankproof: r.iconpic,
  };
}

/** Partial-update banking row — only sets fields that are explicitly provided. */
export async function partialUpdateBanking(
  db: DbOrTx,
  candidateId: string,
  payload: Record<string, any>,
  userInfo: UserInfo,
) {
  if (Object.keys(payload).length === 0) return;
  const updateResult = await db
    .update(userBankingInIndustreeDb)
    .set({ ...payload, updateduser: userInfo.userId, updateddatetime: sql`now()` } as any)
    .where(eq(userBankingInIndustreeDb.userid, candidateId))
    .returning({ id: userBankingInIndustreeDb.id });

  if (updateResult.length === 0) {
    await db.insert(userBankingInIndustreeDb).values({
      id: randomUUID(),
      createdtenant: userInfo.admin.tenantId,
      userid: candidateId,
      createduser: userInfo.userId,
      createddatetime: sql`now()`,
      isactive: true,
      ...payload,
    } as any);
  }
}
