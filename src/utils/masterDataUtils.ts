/**
 * Shared master-data conversion helpers.
 * Used across baseline, land-verification, and any future modules
 * that store refDataCode values in DB columns.
 */

import { and, eq, inArray } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import { masterDataInIndustreeDb } from '@/models/schema';

/**
 * Convert multiple entity IDs → refDataCodes in one query.
 * Returns Map<entityId, refDataCode>.
 */
export async function batchEntityIdToRefDataCode(
  db: DbOrTx,
  ids: string[],
): Promise<Map<string, string>> {
  const nonEmpty = ids.filter(Boolean);
  if (nonEmpty.length === 0) return new Map();
  const rows = await db
    .select({ id: masterDataInIndustreeDb.id, refDataCode: masterDataInIndustreeDb.refDataCode })
    .from(masterDataInIndustreeDb)
    .where(and(inArray(masterDataInIndustreeDb.id, nonEmpty), eq(masterDataInIndustreeDb.isactive, true)));
  return new Map(rows.filter((r) => r.refDataCode).map((r) => [r.id, r.refDataCode!]));
}

/**
 * Convert multiple refDataCodes → entity IDs in one query.
 * Returns Map<refDataCode, entityId>.
 */
export async function batchRefDataCodeToEntityId(
  db: DbOrTx,
  codes: string[],
): Promise<Map<string, string>> {
  const nonEmpty = codes.filter(Boolean);
  if (nonEmpty.length === 0) return new Map();
  const rows = await db
    .select({ id: masterDataInIndustreeDb.id, refDataCode: masterDataInIndustreeDb.refDataCode })
    .from(masterDataInIndustreeDb)
    .where(
      and(
        inArray(masterDataInIndustreeDb.refDataCode, nonEmpty),
        eq(masterDataInIndustreeDb.isactive, true),
      ),
    );
  return new Map(rows.filter((r) => r.refDataCode).map((r) => [r.refDataCode!, r.id]));
}

/**
 * Fetch descriptions for multiple entity IDs in one query.
 * Returns Map<entityId, description>.
 */
export async function batchEntityIdToDescription(
  db: DbOrTx,
  ids: string[],
): Promise<Map<string, string>> {
  const nonEmpty = [...new Set(ids.filter(Boolean))];
  if (nonEmpty.length === 0) return new Map();
  const rows = await db
    .select({ id: masterDataInIndustreeDb.id, description: masterDataInIndustreeDb.description })
    .from(masterDataInIndustreeDb)
    .where(and(inArray(masterDataInIndustreeDb.id, nonEmpty), eq(masterDataInIndustreeDb.isactive, true)));
  return new Map(rows.filter((r) => r.description).map((r) => [r.id, r.description!]));
}

/**
 * Convert multiple refDataCodes → { entityId, description } in one query.
 * Returns Map<refDataCode, { id, description }>.
 */
export async function batchRefDataCodeToIdAndDescription(
  db: DbOrTx,
  codes: string[],
): Promise<Map<string, { id: string; description: string }>> {
  const nonEmpty = [...new Set(codes.filter(Boolean))];
  if (nonEmpty.length === 0) return new Map();
  const rows = await db
    .select({
      id: masterDataInIndustreeDb.id,
      refDataCode: masterDataInIndustreeDb.refDataCode,
      description: masterDataInIndustreeDb.description,
    })
    .from(masterDataInIndustreeDb)
    .where(
      and(
        inArray(masterDataInIndustreeDb.refDataCode, nonEmpty),
        eq(masterDataInIndustreeDb.isactive, true),
      ),
    );
  return new Map(
    rows
      .filter((r) => r.refDataCode && r.description)
      .map((r) => [r.refDataCode!, { id: r.id, description: r.description! }]),
  );
}
