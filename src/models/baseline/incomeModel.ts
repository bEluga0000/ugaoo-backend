import { randomUUID } from 'crypto';
import { aliasedTable, eq, sql } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { userIncomeSecurityInIndustreeDb, masterDataInIndustreeDb } from '@/models/schema';
import { toTitleCase } from '@/utils/toTitleCase';

export interface UpsertIncomeInput {
  anySelfGroup?: string | null;
  selfGroupName?: string | null;
  numberOfFamilyNumbers?: string | null;
  income?: string | null;
  individualSource?: string | null;
  rationCardColor?: string | null;
}

/** Upsert income-security record. Returns the record ID. */
export async function upsertIncome(
  db: DbOrTx,
  candidateId: string,
  input: UpsertIncomeInput,
  userInfo: UserInfo,
): Promise<string> {
  const existing = await db
    .select({ id: userIncomeSecurityInIndustreeDb.id })
    .from(userIncomeSecurityInIndustreeDb)
    .where(eq(userIncomeSecurityInIndustreeDb.userId, candidateId));

  const familyCount =
    input.numberOfFamilyNumbers && input.numberOfFamilyNumbers.length > 0
      ? parseInt(input.numberOfFamilyNumbers, 10)
      : null;

  if (existing.length > 0) {
    await db
      .update(userIncomeSecurityInIndustreeDb)
      .set({
        isPartOfShg: input.anySelfGroup ?? null,
        updateduser: userInfo.userId,
        updateddatetime: sql`now()`,
        shgInstitution: toTitleCase(input.selfGroupName),
        totalFamilyMembers: familyCount,
        totalHouseholdIncome: input.income ?? null,
        individualIncome: input.individualSource ?? null,
        rationCardColor: input.rationCardColor ?? null,
      } as any)
      .where(eq(userIncomeSecurityInIndustreeDb.id, existing[0].id));
    return existing[0].id;
  }

  const [result] = await db
    .insert(userIncomeSecurityInIndustreeDb)
    .values({
      id: randomUUID(),
      createdtenant: userInfo.admin.tenantId,
      userId: candidateId,
      createduser: userInfo.userId,
      createddatetime: sql`now()`,
      isPartOfShg: input.anySelfGroup,
      shgInstitution: toTitleCase(input.selfGroupName),
      totalFamilyMembers: familyCount,
      totalHouseholdIncome: input.income,
      individualIncome: input.individualSource,
      rationCardColor: input.rationCardColor,
    } as any)
    .returning({ id: userIncomeSecurityInIndustreeDb.id });
  return result.id;
}

/** Fetch income-security data for a candidate with label lookups. */
export async function getIncome(db: DbOrTx, candidateId: string) {
  const refAlias1 = aliasedTable(masterDataInIndustreeDb, 'householdIncomeAlias');
  const refAlias2 = aliasedTable(masterDataInIndustreeDb, 'individualIncomeAlias');
  const refAlias3 = aliasedTable(masterDataInIndustreeDb, 'rationCardAlias');

  const rows = await db
    .select({
      id: userIncomeSecurityInIndustreeDb.id,
      isPartOfShg: userIncomeSecurityInIndustreeDb.isPartOfShg,
      isPartOfShgLabel: masterDataInIndustreeDb.description,
      shgInstitution: userIncomeSecurityInIndustreeDb.shgInstitution,
      totalFamilyMembers: userIncomeSecurityInIndustreeDb.totalFamilyMembers,
      totalHouseholdIncome: userIncomeSecurityInIndustreeDb.totalHouseholdIncome,
      totalHouseholdIncomeLabel: refAlias1.description,
      individualIncome: userIncomeSecurityInIndustreeDb.individualIncome,
      individualIncomeLabel: refAlias2.description,
      rationCardColor: userIncomeSecurityInIndustreeDb.rationCardColor,
      rationCardColorLabel: refAlias3.description,
    })
    .from(userIncomeSecurityInIndustreeDb)
    .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, userIncomeSecurityInIndustreeDb.isPartOfShg))
    .leftJoin(refAlias1, eq(refAlias1.id, userIncomeSecurityInIndustreeDb.totalHouseholdIncome))
    .leftJoin(refAlias2, eq(refAlias2.id, userIncomeSecurityInIndustreeDb.individualIncome))
    .leftJoin(refAlias3, eq(refAlias3.id, userIncomeSecurityInIndustreeDb.rationCardColor))
    .where(eq(userIncomeSecurityInIndustreeDb.userId, candidateId));

  return rows[0] ?? null;
}

/** Partial-update income — only keys provided will be set. */
export async function partialUpdateIncome(
  db: DbOrTx,
  candidateId: string,
  payload: Record<string, any>,
  userInfo: UserInfo,
) {
  if (Object.keys(payload).length === 0) return;
  const updateResult = await db
    .update(userIncomeSecurityInIndustreeDb)
    .set({ ...payload, updateduser: userInfo.userId, updateddatetime: sql`now()` } as any)
    .where(eq(userIncomeSecurityInIndustreeDb.userId, candidateId))
    .returning({ id: userIncomeSecurityInIndustreeDb.id });

  if (updateResult.length === 0) {
    await db.insert(userIncomeSecurityInIndustreeDb).values({
      id: randomUUID(),
      createdtenant: userInfo.admin.tenantId,
      userId: candidateId,
      createduser: userInfo.userId,
      createddatetime: sql`now()`,
      ...payload,
    } as any);
  }
}
