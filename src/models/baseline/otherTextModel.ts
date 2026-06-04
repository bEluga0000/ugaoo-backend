import { randomUUID } from 'crypto';
import { and, eq, inArray, sql } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { baselineConditionalResponseInIndustreeDb } from '@/models/schema';
import { toTitleCase } from '@/utils/toTitleCase';

export interface OtherTextItem {
  id?: string;
  questionId: string;
  response: string;
  plotid?: string | null;
}

/** Fetch other-text (conditional) responses for a candidate/question. */
export async function getOtherText(
  db: DbOrTx,
  questionId: string,
  candidateId: string,
  plotId?: string,
) {
  return db
    .select({
      id: baselineConditionalResponseInIndustreeDb.id,
      questionId: baselineConditionalResponseInIndustreeDb.questionId,
      response: baselineConditionalResponseInIndustreeDb.response,
    })
    .from(baselineConditionalResponseInIndustreeDb)
    .where(
      and(
        eq(baselineConditionalResponseInIndustreeDb.questionId, questionId),
        eq(baselineConditionalResponseInIndustreeDb.userId, candidateId),
        eq(baselineConditionalResponseInIndustreeDb.isactive, true),
        plotId ? eq(baselineConditionalResponseInIndustreeDb.plotId, plotId) : undefined,
      ),
    );
}

/** Insert new other-text rows. */
export async function insertOtherText(
  db: DbOrTx,
  items: OtherTextItem[],
  candidateId: string,
  userInfo: UserInfo,
  defaultPlotId?: string | null,
) {
  if (items.length === 0) return;
  const rows = items.map((obj) => ({
    id: randomUUID(),
    questionId: obj.questionId,
    userId: candidateId,
    response: toTitleCase(obj.response),
    createduser: userInfo.userId,
    createddatetime: sql`now()`,
    plotId: obj.plotid ?? defaultPlotId ?? null,
    createdtenant: userInfo.admin.tenantId,
    isactive: true,
  }));
  await db.insert(baselineConditionalResponseInIndustreeDb).values(rows as any);
}

/** Update existing other-text rows by ID. */
export async function updateOtherText(
  db: DbOrTx,
  items: OtherTextItem[],
  userInfo: UserInfo,
) {
  for (const item of items) {
    if (!item.id) continue;
    await db
      .update(baselineConditionalResponseInIndustreeDb)
      .set({
        response: toTitleCase(item.response),
        updateduser: userInfo.userId,
        updateddatetime: sql`now()`,
        updatedtenant: userInfo.admin.tenantId,
      } as any)
      .where(eq(baselineConditionalResponseInIndustreeDb.id, item.id));
  }
}

/**
 * Upsert other-text: update if exists for candidate+question+plot, else insert.
 * Used by bulk-update.
 */
export async function upsertOtherText(
  db: DbOrTx,
  items: OtherTextItem[],
  candidateId: string,
  userInfo: UserInfo,
  defaultPlotId?: string | null,
) {
  if (items.length === 0) return;
  const questionIds = items.map((i) => i.questionId);

  const existing = await db
    .select({
      id: baselineConditionalResponseInIndustreeDb.id,
      questionId: baselineConditionalResponseInIndustreeDb.questionId,
    })
    .from(baselineConditionalResponseInIndustreeDb)
    .where(
      and(
        eq(baselineConditionalResponseInIndustreeDb.userId, candidateId),
        defaultPlotId
          ? eq(baselineConditionalResponseInIndustreeDb.plotId, defaultPlotId)
          : undefined,
        inArray(baselineConditionalResponseInIndustreeDb.questionId, questionIds),
      ),
    );

  const existingMap = new Map(existing.map((e) => [e.questionId, e.id]));

  const toInsert: OtherTextItem[] = [];
  const toUpdate: OtherTextItem[] = [];

  for (const item of items) {
    const existingId = existingMap.get(item.questionId);
    if (existingId) {
      toUpdate.push({ ...item, id: existingId });
    } else {
      toInsert.push(item);
    }
  }

  if (toInsert.length > 0) {
    await insertOtherText(db, toInsert, candidateId, userInfo, defaultPlotId);
  }
  if (toUpdate.length > 0) {
    await updateOtherText(db, toUpdate, userInfo);
  }
}
