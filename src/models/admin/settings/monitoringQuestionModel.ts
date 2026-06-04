import { Database } from '@/config/database';
import {
  monitoringQuestionInIndustreeDb,
  monitoringQuestionTranslationInIndustreeDb,
  monitoringFieldRequirementConfigInIndustreeDb,
  masterDataInIndustreeDb,
} from '@/models/schema';
import {
  getQuestions, getSections,
  getQuestionsWithTranslations, getQuestionsConfig,
} from '@/utils/questionUtilities';

export const getMonitoringQuestions = (db: Database, section?: string) =>
  getQuestions(db, monitoringQuestionInIndustreeDb, section);

export const getMonitoringSections = (db: Database) =>
  getSections(db, monitoringQuestionInIndustreeDb);

export const getMonitoringQuestionsWithTranslations = (db: Database, questionId?: string) =>
  getQuestionsWithTranslations(
    db,
    monitoringQuestionInIndustreeDb,
    monitoringQuestionTranslationInIndustreeDb,
    masterDataInIndustreeDb,
    questionId,
  );

export const getMonitoringQuestionsConfig = (db: Database, questionId?: string) =>
  getQuestionsConfig(
    db,
    monitoringQuestionInIndustreeDb,
    monitoringFieldRequirementConfigInIndustreeDb,
    masterDataInIndustreeDb,
    questionId,
  );
