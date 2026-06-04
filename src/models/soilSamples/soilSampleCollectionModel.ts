/**
 * Soil sample collection model.
 * Handles CRUD for soilSampleCollectionInIndustreeDb.
 * soilColor and cropGrownLastSeason are stored as refDataCodes (not entity IDs).
 */

import { and, asc, eq } from 'drizzle-orm';
import { aliasedTable } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import {
  soilSampleCollectionInIndustreeDb,
  soilSampleTransliteratedEntityInIndustreeDb,
  masterDataInIndustreeDb,
} from '@/models/schema';
import { getPresignedUrl } from '@/utils/s3Utils';
import { toTitleCase } from '@/utils/toTitleCase';

// Question ID for crop-grown field (used by transliteration table)
const CROP_GROWN_QUESTION_ID = 'a1718555-4c19-4670-83dc-ba98bbc5a39e';

// ── Read ─────────────────────────────────────────────────────────────────────

export async function getSoilSampleCollection(
  db: DbOrTx,
  candidateId: string,
  plotId: string,
) {
  const cropAlias = aliasedTable(masterDataInIndustreeDb, 'cropAlias');
  const soilAlias = aliasedTable(masterDataInIndustreeDb, 'soilAlias');

  const rows = await db
    .select({
      id: soilSampleCollectionInIndustreeDb.id,
      userId: soilSampleCollectionInIndustreeDb.userId,
      plotId: soilSampleCollectionInIndustreeDb.plotid,
      landSurveyNumber: soilSampleCollectionInIndustreeDb.landSurveyNumber,
      soilColorValue: soilAlias.id,
      soilColorLabel: soilAlias.description,
      sampleCollectionDate: soilSampleCollectionInIndustreeDb.sampleCollectionDate,
      cropGrownLastSeasonValue: cropAlias.id,
      cropGrownLastSeasonLabel: cropAlias.description,
      cropName: soilSampleCollectionInIndustreeDb.cropName,
      // transliterated crop name (optional — falls back to raw cropName)
      transliteratedCropName: soilSampleTransliteratedEntityInIndustreeDb.transliteratedvalue,
      soilSamplePhoto: soilSampleCollectionInIndustreeDb.soilSamplePhoto,
    })
    .from(soilSampleCollectionInIndustreeDb)
    // transliteration for crop name
    .leftJoin(
      soilSampleTransliteratedEntityInIndustreeDb,
      and(
        eq(soilSampleTransliteratedEntityInIndustreeDb.userId, soilSampleCollectionInIndustreeDb.userId),
        eq(soilSampleTransliteratedEntityInIndustreeDb.questionid, CROP_GROWN_QUESTION_ID as any),
        eq(soilSampleTransliteratedEntityInIndustreeDb.isactive, true),
        eq(soilSampleTransliteratedEntityInIndustreeDb.plotid, soilSampleCollectionInIndustreeDb.plotid as any),
      ),
    )
    // crop last season — stored as refDataCode
    .leftJoin(cropAlias, eq(soilSampleCollectionInIndustreeDb.cropGrownLastSeason, cropAlias.refDataCode))
    // soil colour — stored as refDataCode
    .leftJoin(soilAlias, eq(soilSampleCollectionInIndustreeDb.soilColor, soilAlias.refDataCode))
    .where(
      and(
        eq(soilSampleCollectionInIndustreeDb.userId, candidateId),
        eq(soilSampleCollectionInIndustreeDb.plotid, plotId as any),
      ),
    )
    .orderBy(asc(soilSampleCollectionInIndustreeDb.createddatetime));

  if (rows.length === 0) return null;

  // Generate presigned URLs in parallel
  return Promise.all(
    rows.map(async (r) => ({
      id: r.id,
      candidateId: r.userId,
      plotId: r.plotId,
      landSurveyNumber: r.landSurveyNumber,
      soilColorValue: r.soilColorValue,
      soilColorLabel: r.soilColorLabel,
      soilSampleDate: r.sampleCollectionDate,
      hasCropLastSeasonValue: r.cropGrownLastSeasonValue,
      hasCropLastSeasonLabel: r.cropGrownLastSeasonLabel,
      cropGrown: r.transliteratedCropName ?? r.cropName,
      soilSamplePhoto: r.soilSamplePhoto,
      preSignedSoilSamplePhoto: r.soilSamplePhoto ? await getPresignedUrl(r.soilSamplePhoto) : '',
    })),
  );
}

export async function getSoilSampleCollectionById(db: DbOrTx, id: string) {
  const cropAlias = aliasedTable(masterDataInIndustreeDb, 'cropAlias');
  const soilAlias = aliasedTable(masterDataInIndustreeDb, 'soilAlias');

  const [row] = await db
    .select({
      id: soilSampleCollectionInIndustreeDb.id,
      userId: soilSampleCollectionInIndustreeDb.userId,
      plotId: soilSampleCollectionInIndustreeDb.plotid,
      landSurveyNumber: soilSampleCollectionInIndustreeDb.landSurveyNumber,
      soilColorValue: soilAlias.id,
      soilColorLabel: soilAlias.description,
      sampleCollectionDate: soilSampleCollectionInIndustreeDb.sampleCollectionDate,
      cropGrownLastSeasonValue: cropAlias.id,
      cropGrownLastSeasonLabel: cropAlias.description,
      cropName: soilSampleCollectionInIndustreeDb.cropName,
      soilSamplePhoto: soilSampleCollectionInIndustreeDb.soilSamplePhoto,
    })
    .from(soilSampleCollectionInIndustreeDb)
    .leftJoin(cropAlias, eq(soilSampleCollectionInIndustreeDb.cropGrownLastSeason, cropAlias.refDataCode))
    .leftJoin(soilAlias, eq(soilSampleCollectionInIndustreeDb.soilColor, soilAlias.refDataCode))
    .where(eq(soilSampleCollectionInIndustreeDb.id, id))
    .limit(1);

  if (!row) return null;

  return {
    id: row.id,
    candidateId: row.userId,
    plotId: row.plotId,
    landSurveyNumber: row.landSurveyNumber,
    soilColorValue: row.soilColorValue,
    soilColorLabel: row.soilColorLabel,
    soilSampleDate: row.sampleCollectionDate,
    hasCropLastSeasonValue: row.cropGrownLastSeasonValue,
    hasCropLastSeasonLabel: row.cropGrownLastSeasonLabel,
    cropGrown: row.cropName,
    soilSamplePhoto: row.soilSamplePhoto,
    preSignedSoilSamplePhoto: row.soilSamplePhoto ? await getPresignedUrl(row.soilSamplePhoto) : '',
  };
}

// ── Write ─────────────────────────────────────────────────────────────────────

export async function insertSoilSampleCollection(
  db: DbOrTx,
  input: {
    candidateId: string;
    plotId?: string | null;
    landSurveyNumber?: string | null;
    soilColorRefCode?: string | null;     // refDataCode (already converted)
    soilSampleDate?: string | null;
    cropGrownLastSeasonRefCode?: string | null; // refDataCode (already converted)
    cropGrown?: string | null;
    soilSamplePhoto?: string | null;
  },
  userInfo: UserInfo,
): Promise<string> {
  const [result] = await db
    .insert(soilSampleCollectionInIndustreeDb)
    .values({
      userId: input.candidateId,
      plotid: input.plotId ?? undefined,
      landSurveyNumber: input.landSurveyNumber ?? null,
      soilColor: input.soilColorRefCode ?? null,
      sampleCollectionDate: input.soilSampleDate ?? null,
      cropGrownLastSeason: input.cropGrownLastSeasonRefCode ?? null,
      cropName: toTitleCase(input.cropGrown),
      soilSamplePhoto: input.soilSamplePhoto ?? null,
      createdtenant: userInfo.admin.tenantId!,
      createduser: userInfo.userId,
      createddatetime: new Date().toISOString() as any,
      isactive: true,
    } as any)
    .returning({ id: soilSampleCollectionInIndustreeDb.id });

  return result.id;
}

export async function updateSoilSampleCollection(
  db: DbOrTx,
  input: {
    id: string;
    candidateId: string;
    plotId: string;
    landSurveyNumber?: string | null;
    soilColorRefCode?: string | null;
    soilSampleDate?: string | null;
    cropGrownLastSeasonRefCode?: string | null;
    cropGrown?: string | null;
    soilSamplePhoto?: string | null;
  },
  userInfo: UserInfo,
): Promise<string> {
  const [result] = await db
    .update(soilSampleCollectionInIndustreeDb)
    .set({
      landSurveyNumber: input.landSurveyNumber ?? null,
      soilColor: input.soilColorRefCode ?? null,
      sampleCollectionDate: input.soilSampleDate ?? null,
      cropGrownLastSeason: input.cropGrownLastSeasonRefCode ?? null,
      cropName: toTitleCase(input.cropGrown),
      soilSamplePhoto: input.soilSamplePhoto ?? null,
      updateddatetime: new Date().toISOString() as any,
      updateduser: userInfo.userId,
    } as any)
    .where(
      and(
        eq(soilSampleCollectionInIndustreeDb.id, input.id),
        eq(soilSampleCollectionInIndustreeDb.userId, input.candidateId),
        eq(soilSampleCollectionInIndustreeDb.plotid, input.plotId as any),
      ),
    )
    .returning({ id: soilSampleCollectionInIndustreeDb.id });

  return result.id;
}
