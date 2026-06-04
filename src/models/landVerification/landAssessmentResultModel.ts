/**
 * Land assessment result model.
 * Handles read/upsert for the landAssessmentResultInIndustreeDb table.
 * suitableForBamboo is stored as a refDataCode string.
 */

import { randomUUID } from 'crypto';
import { and, eq, sql } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { landAssessmentResultInIndustreeDb } from '@/models/schema';
import { toTitleCase } from '@/utils/toTitleCase';

// ── Read ─────────────────────────────────────────────────────────────────────

export async function getLandAssessmentResultData(
  db: DbOrTx,
  candidateId: string,
  plotId?: string,
) {
  const conditions = [
    eq(landAssessmentResultInIndustreeDb.userId, candidateId),
    eq(landAssessmentResultInIndustreeDb.isactive, true),
  ];
  if (plotId) conditions.push(eq(landAssessmentResultInIndustreeDb.plotid, plotId));

  const [row] = await db
    .select({
      id: landAssessmentResultInIndustreeDb.id,
      userId: landAssessmentResultInIndustreeDb.userId,
      plotId: landAssessmentResultInIndustreeDb.plotid,
      totalScore: landAssessmentResultInIndustreeDb.totalScore,
      suitableForBamboo: landAssessmentResultInIndustreeDb.suitableForBamboo, // refDataCode
      remarks: landAssessmentResultInIndustreeDb.remarks,
    })
    .from(landAssessmentResultInIndustreeDb)
    .where(and(...conditions))
    .limit(1);

  return row ?? null;
}

// ── Write ────────────────────────────────────────────────────────────────────

export async function upsertLandAssessmentResult(
  db: DbOrTx,
  input: {
    candidateId: string;
    plotId?: string | null;
    totalScore?: string | null;
    suitableForBamboo?: string | null; // refDataCode
    remarks?: string | null;
  },
  userInfo: UserInfo,
): Promise<string> {
  const [existing] = input.plotId
    ? await db
        .select({ id: landAssessmentResultInIndustreeDb.id })
        .from(landAssessmentResultInIndustreeDb)
        .where(
          and(
            eq(landAssessmentResultInIndustreeDb.userId, input.candidateId),
            eq(landAssessmentResultInIndustreeDb.plotid, input.plotId),
            eq(landAssessmentResultInIndustreeDb.isactive, true),
          ),
        )
        .limit(1)
    : [];

  if (existing) {
    await db
      .update(landAssessmentResultInIndustreeDb)
      .set({
        totalScore: input.totalScore,
        suitableForBamboo: input.suitableForBamboo,
        remarks: toTitleCase(input.remarks),
        updateduser: userInfo.userId,
        updatedtenant: userInfo.admin.tenantId,
        updateddatetime: sql`now()`,
      } as any)
      .where(eq(landAssessmentResultInIndustreeDb.id, existing.id));
    return existing.id;
  }

  const newId = randomUUID();
  await db.insert(landAssessmentResultInIndustreeDb).values({
    id: newId,
    userId: input.candidateId,
    plotid: input.plotId ?? undefined,
    totalScore: input.totalScore,
    suitableForBamboo: input.suitableForBamboo,
    remarks: toTitleCase(input.remarks),
    createduser: userInfo.userId,
    createdtenant: userInfo.admin.tenantId!,
    createddatetime: sql`now()`,
    isactive: true,
  } as any);
  return newId;
}
