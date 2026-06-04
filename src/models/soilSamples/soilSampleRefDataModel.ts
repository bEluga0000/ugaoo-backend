/**
 * Soil sample ref data model.
 * Fetches masterData for soil colour and previous-crop dropdowns
 * with translations — single batch JOIN, no N+1.
 */

import { and, eq, inArray } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import {
  masterDataInIndustreeDb,
  masterDataTranslationInIndustreeDb,
  dataClassInIndustreeDb,
} from '@/models/schema';

export interface SoilRefItem {
  value: string;
  label: string;
  [key: string]: unknown;
}

const SOIL_REF_GROUPS = ['LAND_SOIL_COLOR', 'SOIL_SAMPLE_PREVIOUS_CROP'] as const;

export async function getSoilSampleRefData(db: DbOrTx): Promise<{
  soilColorData: SoilRefItem[];
  hasCropLastSeasonData: SoilRefItem[];
}> {
  // 1. Fetch all masterData rows for both groups in one JOIN
  const rows = await db
    .select({
      id: masterDataInIndustreeDb.id,
      description: masterDataInIndustreeDb.description,
      refDataCode: masterDataInIndustreeDb.refDataCode,
      groupCode: dataClassInIndustreeDb.code,
    })
    .from(masterDataInIndustreeDb)
    .innerJoin(dataClassInIndustreeDb, eq(dataClassInIndustreeDb.id, masterDataInIndustreeDb.refclass))
    .where(
      and(
        eq(masterDataInIndustreeDb.isactive, true),
        inArray(dataClassInIndustreeDb.code, [...SOIL_REF_GROUPS]),
      ),
    );

  // 2. Fetch translations for all items in one batch
  const refCodes = rows.map((r) => r.refDataCode).filter(Boolean) as string[];
  const translMap = new Map<string, Record<string, string>>();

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

    for (const t of translations) {
      if (!t.langCode || !t.masterdataId) continue;
      const rawLang = t.langCode.split('.')[1] ?? '';
      const langKey = rawLang === 'MAL' ? 'ML' : rawLang.substring(0, 2);
      if (!translMap.has(t.masterdataId)) translMap.set(t.masterdataId, {});
      translMap.get(t.masterdataId)![`label${langKey}`] = t.desc ?? '';
    }
  }

  const idToRefCode = new Map(rows.map((r) => [r.id, r.refDataCode ?? '']));

  const buildItem = (row: (typeof rows)[0]): SoilRefItem => {
    const item: SoilRefItem = { value: row.id, label: row.description ?? '' };
    const refCode = idToRefCode.get(row.id);
    if (refCode && translMap.has(refCode)) Object.assign(item, translMap.get(refCode));
    return item;
  };

  const soilColorData = rows
    .filter((r) => r.groupCode === 'LAND_SOIL_COLOR')
    .map(buildItem)
    .sort((a, b) => Number(a.value) - Number(b.value));

  const hasCropLastSeasonData = rows
    .filter((r) => r.groupCode === 'SOIL_SAMPLE_PREVIOUS_CROP')
    .map(buildItem)
    .sort((a, b) => Number(a.value) - Number(b.value));

  return { soilColorData, hasCropLastSeasonData };
}
