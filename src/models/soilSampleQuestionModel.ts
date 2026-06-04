import { Database } from '../config/database';
import { soilSampleQuestionInIndustreeDb, soilSampleQuestionTranslationInIndustreeDb, soilSampleFieldRequirementConfigInIndustreeDb, masterDataInIndustreeDb } from './schema';
import type { UserInfo } from '../types/schemas/authSchema';
import {
  addTranslation,
  deleteTranslation,
  addConfig,
  deleteConfig,
  getQuestions,
  getSections,
  createQuestion,
  getQuestionsWithTranslations,
  getQuestionsConfig,
} from '../utils/questionUtilities';
// ✅ Soil Sample-specific wrappers
export const getSoilSampleQuestions = (db: Database, section?: string) =>
  getQuestions(db, soilSampleQuestionInIndustreeDb, section);

export const getSoilSampleSections = (db: Database) =>
  getSections(db, soilSampleQuestionInIndustreeDb);

export const createSoilSampleQuestion = (
  db: Database,
  input: any,
  userInfo: UserInfo
) =>
  createQuestion(db, soilSampleQuestionInIndustreeDb, input, userInfo);

export const getSoilSampleQuestionsWithTranslations = (
  db: Database,
  questionId?: string
) =>
  getQuestionsWithTranslations(
    db,
    soilSampleQuestionInIndustreeDb,
    soilSampleQuestionTranslationInIndustreeDb,
    masterDataInIndustreeDb,
    questionId
  );

export const getSoilSampleQuestionsConfig = (
  db: Database,
  questionId?: string
) =>
  getQuestionsConfig(
    db,
    soilSampleQuestionInIndustreeDb,
    soilSampleFieldRequirementConfigInIndustreeDb,
    masterDataInIndustreeDb,
    questionId
  );

// ✅ Use utilities directly
export const addSoilSampleTranslation = (
  db: Database,
  input: any[],
  userInfo: UserInfo
) =>
  addTranslation(
    db,
    input,
    soilSampleQuestionTranslationInIndustreeDb,
    userInfo
  );

export const deleteSoilSampleTranslation = (db: Database, id: string) =>
  deleteTranslation(db, id, soilSampleQuestionTranslationInIndustreeDb);

export const addSoilSampleConfig = (
  db: Database,
  input: any[],
  userInfo: UserInfo
) =>
  addConfig(
    db,
    input,
    soilSampleFieldRequirementConfigInIndustreeDb,
    userInfo
  );

export const deleteSoilSampleConfig = (db: Database, id: string) =>
  deleteConfig(db, id, soilSampleFieldRequirementConfigInIndustreeDb);