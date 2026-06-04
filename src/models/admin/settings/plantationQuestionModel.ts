import { Database } from '@/config/database';
import {
  plantationQuestionInIndustreeDb,
  plantationQuestionTranslationInIndustreeDb,
  plantationFieldRequirementConfigInIndustreeDb,
  masterDataInIndustreeDb,
} from '@/models/schema';
import {
  getQuestions, getSections,
  getQuestionsWithTranslations, getQuestionsConfig,
} from '@/utils/questionUtilities';

export const getPlantationQuestions = (db: Database, section?: string) =>
  getQuestions(db, plantationQuestionInIndustreeDb, section);

export const getPlantationSections = (db: Database) =>
  getSections(db, plantationQuestionInIndustreeDb);

export const getPlantationQuestionsWithTranslations = (db: Database, questionId?: string) =>
  getQuestionsWithTranslations(
    db,
    plantationQuestionInIndustreeDb,
    plantationQuestionTranslationInIndustreeDb,
    masterDataInIndustreeDb,
    questionId,
  );

export const getPlantationQuestionsConfig = (db: Database, questionId?: string) =>
  getQuestionsConfig(
    db,
    plantationQuestionInIndustreeDb,
    plantationFieldRequirementConfigInIndustreeDb,
    masterDataInIndustreeDb,
    questionId,
  );
