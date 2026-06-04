import { Database } from '@/config/database';
import {
  farmerDairyQuestionInIndustreeDb,
  farmerDairyQuestionTranslationInIndustreeDb,
  farmerDairyFieldRequirementConfigInIndustreeDb,
  masterDataInIndustreeDb,
} from '@/models/schema';
import {
  getQuestions, getSections,
  getQuestionsWithTranslations, getQuestionsConfig,
} from '@/utils/questionUtilities';

export const getFarmerDiaryQuestions = (db: Database, section?: string) =>
  getQuestions(db, farmerDairyQuestionInIndustreeDb, section);

export const getFarmerDiarySections = (db: Database) =>
  getSections(db, farmerDairyQuestionInIndustreeDb);

export const getFarmerDiaryQuestionsWithTranslations = (db: Database, questionId?: string) =>
  getQuestionsWithTranslations(
    db,
    farmerDairyQuestionInIndustreeDb,
    farmerDairyQuestionTranslationInIndustreeDb,
    masterDataInIndustreeDb,
    questionId,
  );

export const getFarmerDiaryQuestionsConfig = (db: Database, questionId?: string) =>
  getQuestionsConfig(
    db,
    farmerDairyQuestionInIndustreeDb,
    farmerDairyFieldRequirementConfigInIndustreeDb,
    masterDataInIndustreeDb,
    questionId,
  );
