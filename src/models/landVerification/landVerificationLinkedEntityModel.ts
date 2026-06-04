/**
 * Land verification linked entities model.
 * Handles irrigation source multiselects and any other section-scoped
 * linked entity values for the land verification module.
 */

import { randomUUID } from 'crypto';
import { and, eq, inArray, sql } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { landVerificationLinkedEntityInIndustreeDb } from '@/models/schema';

// ── Read ─────────────────────────────────────────────────────────────────────

export async function getLvLinkedEntitiesByTypeAndPlot(
  db: DbOrTx,
  entityType: string,
  candidateId: string,
  plotId?: string,
) {
  const conditions = [
    eq(landVerificationLinkedEntityInIndustreeDb.userId, candidateId),
    eq(landVerificationLinkedEntityInIndustreeDb.entityType, entityType),
    eq(landVerificationLinkedEntityInIndustreeDb.isactive, true),
  ];
  if (plotId) conditions.push(eq(landVerificationLinkedEntityInIndustreeDb.plotid, plotId));

  return db
    .select({
      id: landVerificationLinkedEntityInIndustreeDb.id,
      entityType: landVerificationLinkedEntityInIndustreeDb.entityType,
      entityValue: landVerificationLinkedEntityInIndustreeDb.entityValue,
      section: landVerificationLinkedEntityInIndustreeDb.section,
      plotId: landVerificationLinkedEntityInIndustreeDb.plotid,
    })
    .from(landVerificationLinkedEntityInIndustreeDb)
    .where(and(...conditions));
}

// ── Write ────────────────────────────────────────────────────────────────────

export async function insertLvLinkedEntities(
  db: DbOrTx,
  candidateId: string,
  plotId: string | undefined,
  section: string,
  items: Array<{ entityType: string; entityValue: string }>,
  userInfo: UserInfo,
) {
  if (items.length === 0) return;
  await db.insert(landVerificationLinkedEntityInIndustreeDb).values(
    items.map((item) => ({
      id: randomUUID(),
      userId: candidateId,
      plotid: plotId ?? undefined,
      section,
      entityType: item.entityType,
      entityValue: item.entityValue,
      createduser: userInfo.userId,
      createdtenant: userInfo.admin.tenantId!,
      createddatetime: sql`now()`,
      isactive: true,
    } as any)),
  );
}

export async function deactivateLvLinkedEntities(
  db: DbOrTx,
  ids: string[],
  userInfo: UserInfo,
) {
  if (ids.length === 0) return;
  await db
    .update(landVerificationLinkedEntityInIndustreeDb)
    .set({ isactive: false, updateddatetime: sql`now()`, updateduser: userInfo.userId } as any)
    .where(inArray(landVerificationLinkedEntityInIndustreeDb.id, ids));
}

export async function activateLvLinkedEntities(
  db: DbOrTx,
  ids: string[],
  userInfo: UserInfo,
) {
  if (ids.length === 0) return;
  await db
    .update(landVerificationLinkedEntityInIndustreeDb)
    .set({ isactive: true, updateddatetime: sql`now()`, updateduser: userInfo.userId } as any)
    .where(inArray(landVerificationLinkedEntityInIndustreeDb.id, ids));
}

export async function deactivateLvLinkedEntitiesBySection(
  db: DbOrTx,
  candidateId: string,
  section: string,
  plotId: string | undefined,
  userInfo: UserInfo,
) {
  const conditions = [
    eq(landVerificationLinkedEntityInIndustreeDb.userId, candidateId),
    eq(landVerificationLinkedEntityInIndustreeDb.section, section),
  ];
  if (plotId) conditions.push(eq(landVerificationLinkedEntityInIndustreeDb.plotid, plotId));

  await db
    .update(landVerificationLinkedEntityInIndustreeDb)
    .set({ isactive: false, updateddatetime: sql`now()`, updateduser: userInfo.userId } as any)
    .where(and(...conditions));
}
