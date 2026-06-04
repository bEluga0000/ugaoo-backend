/**
 * Land verification plot model.
 * Handles the "Land Verification" section — data stored in plotMasterInIndustreeDb
 * (distanceToHome, landholder name/relationship, survey number).
 */

import { randomUUID } from 'crypto';
import { aliasedTable, and, eq, sql } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { plotMasterInIndustreeDb, masterDataInIndustreeDb } from '@/models/schema';
import { toTitleCase } from '@/utils/toTitleCase';

// ── Read ─────────────────────────────────────────────────────────────────────

export async function getLandVerificationData(
  db: DbOrTx,
  candidateId: string,
  plotId?: string,
) {
  const distanceAlias = aliasedTable(masterDataInIndustreeDb, 'distanceAlias');
  const relationAlias = aliasedTable(masterDataInIndustreeDb, 'relationAlias');

  const conditions = [
    eq(plotMasterInIndustreeDb.userId, candidateId),
    eq(plotMasterInIndustreeDb.isactive, true),
  ];
  if (plotId) conditions.push(eq(plotMasterInIndustreeDb.id, plotId));

  const [row] = await db
    .select({
      plotId: plotMasterInIndustreeDb.id,
      distanceToHome: plotMasterInIndustreeDb.distanceFromHome,
      distanceToHomeLabel: distanceAlias.description,
      landholderName: plotMasterInIndustreeDb.landholderNameAadhar,
      farmerLandholderRelationship: plotMasterInIndustreeDb.relationshipWithLandholder,
      farmerLandholderRelationshipLabel: relationAlias.description,
      landSurveyNumber: plotMasterInIndustreeDb.landSurveyNumber,
    })
    .from(plotMasterInIndustreeDb)
    .leftJoin(distanceAlias, eq(distanceAlias.id, plotMasterInIndustreeDb.distanceFromHome))
    .leftJoin(relationAlias, eq(relationAlias.id, plotMasterInIndustreeDb.relationshipWithLandholder))
    .where(and(...conditions))
    .limit(1);

  return {
    userId: candidateId,
    plotId: row?.plotId ?? '',
    distanceToHome: row?.distanceToHome ?? '',
    distanceToHomeLabel: row?.distanceToHomeLabel ?? '',
    landholderName: row?.landholderName ?? '',
    farmerLandholderRelationship: row?.farmerLandholderRelationship ?? '',
    farmerLandholderRelationshipLabel: row?.farmerLandholderRelationshipLabel ?? '',
    landSurveyNumber: row?.landSurveyNumber ?? '',
  };
}

// ── Write ────────────────────────────────────────────────────────────────────

export async function upsertLandVerificationPlot(
  db: DbOrTx,
  input: {
    candidateId: string;
    plotId?: string | null;
    distanceToHome?: string | null;
    landholderName?: string | null;
    farmerLandholderRelationship?: string | null;
    landSurveyNumber?: string | null;
  },
  userInfo: UserInfo,
): Promise<string> {
  if (input.plotId) {
    await db
      .update(plotMasterInIndustreeDb)
      .set({
        distanceFromHome: input.distanceToHome ?? null,
        landholderNameAadhar: toTitleCase(input.landholderName),
        relationshipWithLandholder: input.farmerLandholderRelationship ?? null,
        landSurveyNumber: input.landSurveyNumber ?? null,
        updateduser: userInfo.userId,
        updateddatetime: sql`now()`,
      } as any)
      .where(eq(plotMasterInIndustreeDb.id, input.plotId));
    return input.plotId;
  }

  const newId = randomUUID();
  await db.insert(plotMasterInIndustreeDb).values({
    id: newId,
    userId: input.candidateId,
    distanceFromHome: input.distanceToHome ?? null,
    landholderNameAadhar: toTitleCase(input.landholderName),
    relationshipWithLandholder: input.farmerLandholderRelationship ?? null,
    landSurveyNumber: input.landSurveyNumber ?? null,
    createduser: userInfo.userId,
    createdtenant: userInfo.admin.tenantId!,
    createddatetime: sql`now()`,
  } as any);
  return newId;
}
