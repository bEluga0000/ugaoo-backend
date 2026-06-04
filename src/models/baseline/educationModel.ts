import { randomUUID } from 'crypto';
import { eq, sql } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { userEducationInIndustreeDb } from '@/models/schema';

/** Upsert education record. Returns the record ID. */
export async function upsertEducation(
  db: DbOrTx,
  candidateId: string,
  education: string | null | undefined,
  userInfo: UserInfo,
): Promise<string> {
  const existing = await db
    .select({ id: userEducationInIndustreeDb.id })
    .from(userEducationInIndustreeDb)
    .where(eq(userEducationInIndustreeDb.userid, candidateId));

  if (existing.length > 0) {
    await db
      .update(userEducationInIndustreeDb)
      .set({
        updateddatetime: sql`now()`,
        updateduser: userInfo.admin.tenantId,
        education: education ?? null,
      } as any)
      .where(eq(userEducationInIndustreeDb.userid, candidateId));
    return existing[0].id;
  }

  const [result] = await db
    .insert(userEducationInIndustreeDb)
    .values({
      id: randomUUID(),
      createddatetime: sql`now()`,
      createdtenant: userInfo.admin.tenantId,
      userid: candidateId,
      education,
      createduser: userInfo.userId,
    } as any)
    .returning({ id: userEducationInIndustreeDb.id });
  return result.id;
}

/** Partial-update education — only applies if payload has keys beyond the two always-set ones. */
export async function partialUpdateEducation(
  db: DbOrTx,
  candidateId: string,
  payload: Record<string, any>,
  userInfo: UserInfo,
) {
  if (Object.keys(payload).length === 0) return;
  const updateResult = await db
    .update(userEducationInIndustreeDb)
    .set({ ...payload, updateduser: userInfo.userId, updateddatetime: sql`now()` } as any)
    .where(eq(userEducationInIndustreeDb.userid, candidateId))
    .returning({ id: userEducationInIndustreeDb.id });

  if (updateResult.length === 0) {
    await db.insert(userEducationInIndustreeDb).values({
      id: randomUUID(),
      createddatetime: sql`now()`,
      createdtenant: userInfo.admin.tenantId,
      userid: candidateId,
      createduser: userInfo.userId,
      ...payload,
    } as any);
  }
}
