import { Database } from '../../../config/database';
import {
  baselineQuestionInIndustreeDb,
  baselineQuestionTranslationInIndustreeDb,
  baselineFieldRequirementConfigInIndustreeDb,
  masterDataInIndustreeDb,
} from '../../schema';
import type { UserInfo } from '../../../types/schemas/authSchema';
import {
  addTranslation,
  deleteTranslation,
  addConfig,
  deleteConfig,
  getQuestions,
  createQuestion,
  getQuestionsWithTranslations,
  getQuestionsConfig,
  getSections,
} from '../../../utils/questionUtilities';
import { getOptions } from '../masterdata/masterDataModel';

// ✅ Question-specific functions
export const getBaselineQuestions = (db: Database, section?: string) =>
  getQuestions(db, baselineQuestionInIndustreeDb, section);

export const getBaselineSections = (db: Database) =>
  getSections(db, baselineQuestionInIndustreeDb);

export const createBaselineQuestion = (
  db: Database,
  input: any,
  userInfo: UserInfo
) =>
  createQuestion(db, baselineQuestionInIndustreeDb, input, userInfo);

export const getBaselineQuestionsWithTranslations = (
  db: Database,
  questionId?: string
) =>
  getQuestionsWithTranslations(
    db,
    baselineQuestionInIndustreeDb,
    baselineQuestionTranslationInIndustreeDb,
    masterDataInIndustreeDb,
    questionId
  );

export const getBaselineQuestionsConfig = (
  db: Database,
  questionId?: string
) =>
  getQuestionsConfig(
    db,
    baselineQuestionInIndustreeDb,
    baselineFieldRequirementConfigInIndustreeDb,
    masterDataInIndustreeDb,
    questionId
  );
// ✅ Reusable utilities (same functions for all question types)
export async function addBaselineTranslation(
  db: Database,
  input: any,
  userInfo: UserInfo
) {
  return addTranslation(db, input, baselineQuestionTranslationInIndustreeDb, userInfo);
}

export async function deleteBaselineTranslation(db: Database, id: string) {
  return deleteTranslation(db, id, baselineQuestionTranslationInIndustreeDb);
}

export async function addBaselineConfig(
  db: Database,
  input: any,
  userInfo: UserInfo
) {
  return addConfig(db, input, baselineFieldRequirementConfigInIndustreeDb, userInfo);
}

export async function deleteBaselineConfig(db: Database, id: string) {
  return deleteConfig(db, id, baselineFieldRequirementConfigInIndustreeDb);
}

// move them to the master data model 
export async function getBaselineOptions(db: Database, dataGroupCode: string) {
  return getOptions(db, { value: "code", dataGroup: dataGroupCode });
}
