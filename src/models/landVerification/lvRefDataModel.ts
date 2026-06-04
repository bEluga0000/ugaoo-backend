/**
 * Land verification ref data helpers.
 * Handles masterData lookups scoped by state, state-code resolution,
 * candidate state/project lookup, and bamboo-suitability auto-assignment logic.
 */

import { and, eq, inArray } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import {
  masterDataInIndustreeDb,
  masterDataTranslationInIndustreeDb,
  dataClassInIndustreeDb,
  masterDataStateConfigInIndustreeDb,
  locationCodesInIndustreeDb,
  projectInIndustreeDb,
  projectParticipantInIndustreeDb,
  userAddressInIndustreeDb,
  userMasterInIndustreeDb,
} from '@/models/schema';

// ── Shared type ─────────────────────────────────────────────────────────────

export interface RefItem {
  value: string;
  label: string;
  score?: number | null;
  imageUrl?: string | null;
  [key: string]: unknown;
}

// ── Constants ────────────────────────────────────────────────────────────────

/** Entity ID for "Yes/Suitable" bamboo suitability (auto-assign). */
export const BAMBOO_SUITABLE_ENTITY_ID = '6031057';

/** Entity type ID for irrigation source multiselect. */
export const IRRIGATION_SOURCE_ENTITY_TYPE = '6030845';

// ── Ref data ─────────────────────────────────────────────────────────────────

/**
 * Fetch masterData for a list of dataClass codes, with translations.
 * If stateCode is provided, only items visible for that state are returned
 * (based on masterDataStateConfig). Single-batch query — no N+1.
 */
export async function getLvRefDataByGroups(
  db: DbOrTx,
  groupCodes: string[],
  stateCode: string | null,
): Promise<Map<string, RefItem[]>> {
  // 1. Get all masterData rows for the requested groups in one JOIN
  const rows = await db
    .select({
      id: masterDataInIndustreeDb.id,
      description: masterDataInIndustreeDb.description,
      refDataCode: masterDataInIndustreeDb.refDataCode,
      notes: masterDataInIndustreeDb.notes,
      iconpic: masterDataInIndustreeDb.iconpic,
      groupCode: dataClassInIndustreeDb.code,
    })
    .from(masterDataInIndustreeDb)
    .innerJoin(dataClassInIndustreeDb, eq(dataClassInIndustreeDb.id, masterDataInIndustreeDb.refclass))
    .where(
      and(
        eq(masterDataInIndustreeDb.isactive, true),
        inArray(dataClassInIndustreeDb.code, groupCodes),
      ),
    );

  // 2. Optionally filter by state visibility (1 extra query, batch)
  let visibleRefDataCodes: Set<string> | null = null;
  if (stateCode) {
    const configs = await db
      .select({ masterdatacode: masterDataStateConfigInIndustreeDb.masterdatacode })
      .from(masterDataStateConfigInIndustreeDb)
      .where(
        and(
          eq(masterDataStateConfigInIndustreeDb.statecode, stateCode),
          eq(masterDataStateConfigInIndustreeDb.isvisible, true),
          eq(masterDataStateConfigInIndustreeDb.isactive, true),
        ),
      );
    visibleRefDataCodes = new Set(configs.map((c) => c.masterdatacode));
  }

  // 3. Build result map grouped by dataClass code
  const toIntScore = (val: string | null) => {
    if (!val) return null;
    const n = Number(val);
    return Number.isFinite(n) ? Math.trunc(n) : null;
  };

  const result = new Map<string, RefItem[]>();
  for (const row of rows) {
    if (visibleRefDataCodes && row.refDataCode && !visibleRefDataCodes.has(row.refDataCode)) continue;

    const key = row.groupCode ?? '';
    const arr = result.get(key) ?? [];
    arr.push({
      value: row.id,
      label: row.description ?? '',
      score: toIntScore(row.notes),
      imageUrl: row.iconpic ?? null,
    });
    result.set(key, arr);
  }

  // 4. Fetch translations for all items and merge them in
  const refCodes = rows.map((r) => r.refDataCode).filter(Boolean) as string[];
  if (refCodes.length > 0) {
    const translations = await db
      .select({
        masterdataId: masterDataTranslationInIndustreeDb.masterdataId,
        langCode: masterDataTranslationInIndustreeDb.languageCode,
        desc: masterDataTranslationInIndustreeDb.description,
      })
      .from(masterDataTranslationInIndustreeDb)
      .where(
        and(
          inArray(masterDataTranslationInIndustreeDb.masterdataId, refCodes),
          eq(masterDataTranslationInIndustreeDb.isactive, true),
        ),
      );

    const translMap = new Map<string, Record<string, string>>();
    for (const t of translations) {
      if (!t.langCode || !t.masterdataId) continue;
      const rawLang = t.langCode.split('.')[1] ?? '';
      const langKey = rawLang === 'MAL' ? 'ML' : rawLang.substring(0, 2);
      if (!translMap.has(t.masterdataId)) translMap.set(t.masterdataId, {});
      translMap.get(t.masterdataId)![`label${langKey}`] = t.desc ?? '';
    }

    const idToRefCode = new Map(rows.map((r) => [r.id, r.refDataCode ?? '']));
    for (const arr of result.values()) {
      for (const item of arr) {
        const refCode = idToRefCode.get(item.value as string);
        if (refCode && translMap.has(refCode)) Object.assign(item, translMap.get(refCode));
      }
    }
  }

  // 5. Sort each group by ID
  for (const arr of result.values()) {
    arr.sort((a, b) => (a.value as string).localeCompare(b.value as string));
  }

  return result;
}

// ── State resolution ─────────────────────────────────────────────────────────

/** Resolve a state name (from userInfo) to its ISO state code. */
export async function resolveStateCode(db: DbOrTx, stateName: string | null): Promise<string | null> {
  if (!stateName) return null;
  const [row] = await db
    .select({ statecode: locationCodesInIndustreeDb.statecode })
    .from(locationCodesInIndustreeDb)
    .where(eq(locationCodesInIndustreeDb.state, stateName))
    .limit(1);
  return row?.statecode ?? null;
}

// ── Candidate context ────────────────────────────────────────────────────────

/** Fetch the candidate's state code and project name (needed for bamboo auto-assign). */
export async function getCandidateStateAndProject(
  db: DbOrTx,
  candidateId: string,
): Promise<{ state: string; projectName: string } | null> {
  const ADDRESS_CORRESPONDENCE_TYPE = '4476893';

  const [row] = await db
    .select({
      state: locationCodesInIndustreeDb.statecode,
      projectName: projectInIndustreeDb.projectname,
    })
    .from(userAddressInIndustreeDb)
    .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, userAddressInIndustreeDb.state))
    .leftJoin(
      locationCodesInIndustreeDb,
      eq(masterDataInIndustreeDb.description, locationCodesInIndustreeDb.state),
    )
    .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userAddressInIndustreeDb.userMaster))
    .leftJoin(
      projectParticipantInIndustreeDb,
      eq(projectParticipantInIndustreeDb.user, userMasterInIndustreeDb.id),
    )
    .leftJoin(projectInIndustreeDb, eq(projectInIndustreeDb.id, projectParticipantInIndustreeDb.project))
    .where(
      and(
        eq(userAddressInIndustreeDb.userAddressType, ADDRESS_CORRESPONDENCE_TYPE),
        eq(userAddressInIndustreeDb.userMaster, candidateId),
      ),
    )
    .limit(1);

  if (!row?.state || !row?.projectName) return null;
  return { state: row.state, projectName: row.projectName };
}

// ── Bamboo suitability rule ──────────────────────────────────────────────────

/**
 * Returns true when bamboo suitability should be auto-assigned.
 * Auto-assign when candidate is NOT (in KA/MH AND in Industree Foundation project).
 */
export function shouldAutoAssignBamboo(state: string, projectName: string): boolean {
  const isKAorMH = ['KA', 'MH'].includes(state);
  const isIndustreeFoundation = projectName.toLowerCase() === 'industree foundation';
  return !(isKAorMH && isIndustreeFoundation);
}
