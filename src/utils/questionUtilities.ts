import { randomUUID } from 'crypto';
import { and, eq, sql } from 'drizzle-orm';
import { Database } from '../config/database';
import { AppError, ErrorCodes } from '../types/domain';
import type { UserInfo } from '../types/schemas/authSchema';
import { masterDataInIndustreeDb } from '../models/schema';
import { GetQuestionConfigResponse, GetQuestionResponse, GetQuestionTranslationResponse } from '@/types/schemas/admin/setting/question';
import { CommonOptions } from '@/types/schemas/common';

// ✅ GENERIC GET QUESTIONS (reusable for any question type)
export async function getQuestions(
  db: Database,
  questionTable: any,
  section?: string
): Promise<GetQuestionResponse[]> {
  const conditions = section ? [eq(questionTable.section, section)] : [];

  const res = await db
    .select({
      id: questionTable.id,
      question: questionTable.questiontext,
      questionSection: questionTable.section,
      questionOrder: questionTable.questionorder,
      isActive: questionTable.isactive,
      questionGroup: questionTable.questiongroup,
    })
    .from(questionTable)
    .where(and(...conditions))
    .orderBy(questionTable.sectionorder, questionTable.questionorder);

  return res
}
export async function getSections(
  db: Database,
  questionTable: any,
): Promise<CommonOptions> {

  const res = await db
    .select({
      value: questionTable.section,
      label: questionTable.section,
    })
    .from(questionTable)
    .where(eq(questionTable.isactive, true))
    .groupBy(questionTable.section)
    .orderBy(questionTable.section);

  return res as CommonOptions
}
// ✅ GENERIC CREATE QUESTION
export async function createQuestion(
  db: Database,
  questionTable: any,
  input: {
    questionCode: string;
    questionOrder: number;
    section: string;
    sectionOrder: number;
    question: string;
  },
  userInfo: UserInfo
) {
  const result = await db
    .insert(questionTable)
    .values({
      id: randomUUID(),
      questioncode: input.questionCode,
      questionorder: input.questionOrder,
      section: input.section,
      sectionorder: input.sectionOrder,
      questiontext: input.question,
      createddatetime: sql`now()`,
      createduser: userInfo.userId,
      createdtenant: userInfo.admin?.tenantId,
      isactive: true,
    } as any)
    .returning({ id: questionTable.id });

  if (!result || result.length === 0) {
    throw new AppError(
      ErrorCodes.INTERNAL_SERVER_ERROR,
      500,
      'Failed to create question'
    );
  }

  return result[0].id;
}

// ✅ GENERIC GET QUESTIONS WITH TRANSLATIONS
export async function getQuestionsWithTranslations(
  db: Database,
  questionTable: any,
  translationTable: any,
  masterDataTable: any,
  questionId?: string
): Promise<GetQuestionTranslationResponse[]> {
  const conditions = questionId ? [eq(questionTable.id, questionId)] : [];

  const res = await db
    .select({
      id: translationTable.id,
      questionId: questionTable.id,
      question: questionTable.questiontext,
      translatedQuestion: translationTable.translatedText,
      languageMasterDataCode: translationTable.languageCode,
      languageLabel: masterDataTable.description,
    })
    .from(questionTable)
    .leftJoin(translationTable, eq(questionTable.id, translationTable.questionId))
    .leftJoin(
      masterDataTable,
      eq(translationTable.languageCode, masterDataTable.refDataCode)
    )
    .where(and(...conditions, eq(translationTable.isactive, true)))
    .orderBy(questionTable.sectionorder, questionTable.questionorder);
  return res as GetQuestionTranslationResponse[]
}

// ✅ GENERIC GET QUESTION CONFIG
export async function getQuestionsConfig(
  db: Database,
  questionTable: any,
  configTable: any,
  masterDataTable: any,
  questionId?: string
): Promise<GetQuestionConfigResponse[]> {
  const conditions = questionId ? [eq(questionTable.id, questionId)] : [];

  const res = await db
    .select({
      id: configTable.id,
      questionId: questionTable.id,
      question: questionTable.questiontext,
      stateCode: configTable.locationcode,
      stateLabel: masterDataTable.description,
      required: configTable.isrequired,
      visibility: configTable.isvisible,
    })
    .from(questionTable)
    .leftJoin(configTable, eq(questionTable.id, configTable.questionId))
    .leftJoin(
      masterDataTable,
      eq(configTable.locationcode, masterDataTable.refDataCode)
    )
    .where(and(...conditions, eq(configTable.isactive, true)))
    .orderBy(masterDataTable.description);
  return res as GetQuestionConfigResponse[]
}

// ✅ Generic add translation
export async function addTranslation(
  db: Database,
  input: Array<{ questionId: string; languageCode: string; translatedQuestion: string }>,
  translationTable: any,
  userInfo: UserInfo
) {
  return await db.transaction(async (tsx) => {
    const insertedArray = [];

    for (const item of input) {
      // Get language code
      const languageCode = await tsx
        .select({ code: masterDataInIndustreeDb.refDataCode })
        .from(masterDataInIndustreeDb)
        .where(eq(masterDataInIndustreeDb.refDataCode, item.languageCode));

      if (!languageCode || languageCode.length === 0) {
        throw new AppError(
          ErrorCodes.NOT_FOUND,
          404,
          `Language Code not found for ID: ${item.languageCode}`
        );
      }

      // Check if translation exists
      const existing = await tsx
        .select({ id: translationTable.id })
        .from(translationTable)
        .leftJoin(
          masterDataInIndustreeDb,
          eq(masterDataInIndustreeDb.refDataCode, translationTable.languageCode)
        )
        .where(
          and(
            eq(translationTable.questionId, item.questionId),
            eq(masterDataInIndustreeDb.refDataCode, item.languageCode)
          )
        );

      if (existing.length > 0) {
        // Update
        const result = await tsx
          .update(translationTable)
          .set({
            translatedText: item.translatedQuestion,
            updateduser: userInfo.userId,
            updateddatetime: sql`now()`,
            updatedtenant: userInfo.admin?.tenantId,
            isactive: true,
          } as any)
          .where(eq(translationTable.id, existing[0].id))
          .returning({ id: translationTable.id });

        insertedArray.push({ id: result[0].id });
      } else {
        // Insert
        const result = await tsx
          .insert(translationTable)
          .values({
            id: randomUUID(),
            questionId: item.questionId,
            languageCode: languageCode[0].code,
            translatedText: item.translatedQuestion,
            createduser: userInfo.userId,
            createddatetime: sql`now()`,
            createdtenant: userInfo.admin?.tenantId,
            isactive: true,
          } as any)
          .returning({ id: translationTable.id });

        insertedArray.push({ id: result[0].id });
      }
    }

    return insertedArray;
  });
}

// ✅ Generic delete translation
export async function deleteTranslation(db: Database, id: string, translationTable: any) {
  const existing = await db
    .select({ id: translationTable.id })
    .from(translationTable)
    .where(eq(translationTable.id, id))
    .limit(1);

  if (existing.length === 0) {
    throw new AppError(ErrorCodes.NOT_FOUND, 404, 'Translation not found');
  }

  await db.update(translationTable).set({ isactive: false }).where(eq(translationTable.id, id));

  return { id };
}

// ✅ Generic add config/visibility
export async function addConfig(
  db: Database,
  input: Array<{ questionId: string; location: string; visibility: boolean; required?: boolean }>,
  configTable: any,
  userInfo: UserInfo
) {
  return await db.transaction(async (tsx) => {
    const insertedArray = [];
    for (const item of input) {
      // Get location code
      const locationCode = await tsx
        .select({ id: masterDataInIndustreeDb.refDataCode })
        .from(masterDataInIndustreeDb)
        .where(eq(masterDataInIndustreeDb.refDataCode, item.location));

      if (!locationCode || locationCode.length === 0) {
        throw new AppError(
          ErrorCodes.NOT_FOUND,
          404,
          `State/Location not found in master data: ${item.location}`
        );
      }

      // Deactivate ALL existing rows for this question+location (cleans up duplicates too)
      await tsx
        .update(configTable)
        .set({ isactive: false } as any)
        .where(
          and(
            eq(configTable.questionId, item.questionId),
            eq(configTable.locationcode, item.location)
          )
        );

      // Always insert a fresh row
      const result = await tsx
        .insert(configTable)
        .values({
          id: randomUUID(),
          questionId: item.questionId,
          locationcode: locationCode[0].id,
          isrequired: !item.visibility ? false : (item.required ?? true),
          isvisible: item.visibility,
          createduser: userInfo.userId,
          createddatetime: sql`now()`,
          createdtenant: userInfo.admin?.tenantId,
          isactive: true,
        } as any)
        .returning({ id: configTable.id });

      insertedArray.push({ id: result[0].id });
    }

    return insertedArray;
  });
}

// ✅ Generic delete config
export async function deleteConfig(db: Database, id: string, configTable: any) {
  const existing = await db
    .select({ id: configTable.id })
    .from(configTable)
    .where(eq(configTable.id, id))
    .limit(1);

  if (existing.length === 0) {
    throw new AppError(ErrorCodes.NOT_FOUND, 404, 'Config not found');
  }

  await db.update(configTable).set({ isactive: false }).where(eq(configTable.id, id));

  return { id };
}
