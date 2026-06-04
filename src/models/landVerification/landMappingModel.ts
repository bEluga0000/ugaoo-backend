/**
 * Land mapping model.
 * Handles read/upsert for the landMappingInIndustreeDb table.
 * Stores geo-fence, GPS coordinates, land area, and land photo.
 */

import { randomUUID } from 'crypto';
import { and, eq, sql } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { landMappingInIndustreeDb } from '@/models/schema';

// ── Read ─────────────────────────────────────────────────────────────────────

export async function getLandMappingData(
  db: DbOrTx,
  candidateId: string,
  plotId?: string,
) {
  const conditions = [
    eq(landMappingInIndustreeDb.userId, candidateId),
    eq(landMappingInIndustreeDb.isactive, true),
  ];
  if (plotId) conditions.push(eq(landMappingInIndustreeDb.plotid, plotId));

  const [row] = await db
    .select({
      id: landMappingInIndustreeDb.id,
      userId: landMappingInIndustreeDb.userId,
      plotId: landMappingInIndustreeDb.plotid,
      landAreaAcres: landMappingInIndustreeDb.landAreaAcres,
      geoFence: landMappingInIndustreeDb.geoFence,
      location: landMappingInIndustreeDb.location,
      altitude: landMappingInIndustreeDb.altitude,
      landPhotoUrl: landMappingInIndustreeDb.landPhotoUrl,
    })
    .from(landMappingInIndustreeDb)
    .where(and(...conditions))
    .limit(1);

  if (!row) {
    return {
      id: null,
      userId: candidateId,
      plotId: null,
      latitude: '',
      longitude: '',
      area: '',
      coordinates: '',
      landAreaAcres: '',
      geoFence: '',
      location: '',
      altitude: '',
      landPhotoUrl: '',
    };
  }

  const coords = row.location ? row.location.split(',') : ['', ''];
  return {
    id: row.id,
    userId: row.userId,
    plotId: row.plotId,
    latitude: coords[0]?.trim() ?? '',
    longitude: coords[1]?.trim() ?? '',
    area: row.landAreaAcres?.toString() ?? '',
    coordinates: row.geoFence ?? '',
    landAreaAcres: row.landAreaAcres?.toString() ?? '',
    geoFence: row.geoFence ?? '',
    location: row.location ?? '',
    altitude: row.altitude?.toString() ?? '',
    landPhotoUrl: row.landPhotoUrl ?? '',
  };
}

// ── Write ────────────────────────────────────────────────────────────────────

export async function upsertLandMapping(
  db: DbOrTx,
  input: {
    candidateId: string;
    plotId?: string | null;
    landAreaAcres?: number | null;
    geoFence?: string | null;
    location?: string | null;
    altitude?: number | null;
    landPhotoUrl?: string | null;
  },
  userInfo: UserInfo,
): Promise<string> {
  const [existing] = input.plotId
    ? await db
        .select({ id: landMappingInIndustreeDb.id })
        .from(landMappingInIndustreeDb)
        .where(
          and(
            eq(landMappingInIndustreeDb.userId, input.candidateId),
            eq(landMappingInIndustreeDb.plotid, input.plotId),
            eq(landMappingInIndustreeDb.isactive, true),
          ),
        )
        .limit(1)
    : [];

  if (existing) {
    await db
      .update(landMappingInIndustreeDb)
      .set({
        landAreaAcres: input.landAreaAcres?.toString(),
        geoFence: input.geoFence,
        location: input.location,
        altitude: input.altitude?.toString(),
        landPhotoUrl: input.landPhotoUrl,
        updateduser: userInfo.userId,
        updatedtenant: userInfo.admin.tenantId,
        updateddatetime: sql`now()`,
      } as any)
      .where(eq(landMappingInIndustreeDb.id, existing.id));
    return existing.id;
  }

  const newId = randomUUID();
  await db.insert(landMappingInIndustreeDb).values({
    id: newId,
    userId: input.candidateId,
    plotid: input.plotId ?? undefined,
    landAreaAcres: input.landAreaAcres?.toString(),
    geoFence: input.geoFence,
    location: input.location,
    altitude: input.altitude?.toString(),
    landPhotoUrl: input.landPhotoUrl,
    createduser: userInfo.userId,
    createdtenant: userInfo.admin.tenantId!,
    createddatetime: sql`now()`,
    isactive: true,
  } as any);
  return newId;
}
