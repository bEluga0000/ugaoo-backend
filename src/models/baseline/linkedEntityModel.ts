import { randomUUID } from 'crypto';
import { and, eq, inArray, sql } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { baselineLinkedEntityInIndustreeDb, masterDataInIndustreeDb } from '@/models/schema';

export interface LinkedEntityInput {
  entityType: string;
  entityValue: string;
  section: string;
  plotid?: string | null;
  candidateId?: string; // override candidate from outer scope if needed
}

/** Fetch all active linked entities for a candidate filtered by entityType. */
export async function getLinkedEntitiesByType(db: DbOrTx, entityType: string, candidateId: string) {
  return db
    .select({
      entityClass: baselineLinkedEntityInIndustreeDb.entityType,
      value: baselineLinkedEntityInIndustreeDb.entityValue,
      label: masterDataInIndustreeDb.description,
      entityId: baselineLinkedEntityInIndustreeDb.id,
      status: baselineLinkedEntityInIndustreeDb.isactive,
    })
    .from(baselineLinkedEntityInIndustreeDb)
    .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, baselineLinkedEntityInIndustreeDb.entityValue))
    .where(
      and(
        eq(baselineLinkedEntityInIndustreeDb.entityType, entityType),
        eq(baselineLinkedEntityInIndustreeDb.userId, candidateId),
        eq(baselineLinkedEntityInIndustreeDb.isactive, true),
      ),
    );
}

/** Fetch active linked entities for a candidate + plot combination. */
export async function getLinkedEntitiesByTypeAndPlot(
  db: DbOrTx,
  entityType: string,
  candidateId: string,
  plotId: string,
) {
  return db
    .select({
      entityClass: baselineLinkedEntityInIndustreeDb.entityType,
      value: baselineLinkedEntityInIndustreeDb.entityValue,
      label: masterDataInIndustreeDb.description,
      entityId: baselineLinkedEntityInIndustreeDb.id,
      status: baselineLinkedEntityInIndustreeDb.isactive,
    })
    .from(baselineLinkedEntityInIndustreeDb)
    .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, baselineLinkedEntityInIndustreeDb.entityValue))
    .where(
      and(
        eq(baselineLinkedEntityInIndustreeDb.entityType, entityType),
        eq(baselineLinkedEntityInIndustreeDb.userId, candidateId),
        eq(baselineLinkedEntityInIndustreeDb.plotid, plotId),
        eq(baselineLinkedEntityInIndustreeDb.isactive, true),
      ),
    );
}

/** Insert new linked entity rows. */
export async function insertLinkedEntities(
  db: DbOrTx,
  items: LinkedEntityInput[],
  candidateId: string,
  userInfo: UserInfo,
) {
  if (items.length === 0) return;
  const rows = items.map((d) => ({
    id: randomUUID(),
    userId: candidateId,
    section: d.section,
    entityType: d.entityType,
    entityValue: d.entityValue,
    createduser: userInfo.userId,
    createdTime: sql`now()`,
    createdtenant: userInfo.admin.tenantId,
    plotid: d.plotid ?? null,
    isactive: true,
  }));
  await db.insert(baselineLinkedEntityInIndustreeDb).values(rows as any);
}

/** Soft-delete linked entities by their IDs. */
export async function deactivateLinkedEntities(db: DbOrTx, ids: string[], updatedUserId: string) {
  if (ids.length === 0) return;
  await db
    .update(baselineLinkedEntityInIndustreeDb)
    .set({ isactive: false, updateddatetime: sql`now()`, updateduser: updatedUserId } as any)
    .where(inArray(baselineLinkedEntityInIndustreeDb.id, ids));
}

/** Re-activate previously soft-deleted linked entities by their IDs. */
export async function activateLinkedEntities(db: DbOrTx, ids: string[], updatedUserId: string) {
  if (ids.length === 0) return;
  await db
    .update(baselineLinkedEntityInIndustreeDb)
    .set({ isactive: true, updateddatetime: sql`now()`, updateduser: updatedUserId } as any)
    .where(inArray(baselineLinkedEntityInIndustreeDb.id, ids));
}

/**
 * Bulk-deactivate all linked entities for a candidate matching given entityTypes.
 * Used before replacing multi-select choices in bulk-update.
 */
export async function deactivateLinkedEntitiesByTypes(
  db: DbOrTx,
  candidateId: string,
  entityTypes: string[],
  updatedUserId: string,
  plotId?: string,
) {
  if (entityTypes.length === 0) return;
  const conditions = [
    inArray(baselineLinkedEntityInIndustreeDb.entityType, entityTypes),
    eq(baselineLinkedEntityInIndustreeDb.userId, candidateId),
  ];
  if (plotId) conditions.push(eq(baselineLinkedEntityInIndustreeDb.plotid, plotId) as any);

  await db
    .update(baselineLinkedEntityInIndustreeDb)
    .set({ isactive: false, updateddatetime: sql`now()`, updateduser: updatedUserId } as any)
    .where(and(...conditions));
}
