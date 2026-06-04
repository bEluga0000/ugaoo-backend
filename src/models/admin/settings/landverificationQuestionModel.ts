import { Database } from '../../../config/database';
import {
    landVerificationQuestionInIndustreeDb,
    landVerificationQuestionTranslationInIndustreeDb,
    landVerificationFieldRequirementConfigInIndustreeDb,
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
export const getlandverificationQuestions = (db: Database, section?: string) =>
    getQuestions(db, landVerificationQuestionInIndustreeDb, section);

export const getlandverificationSections = (db: Database) =>
    getSections(db, landVerificationQuestionInIndustreeDb);

export const createlandverificationQuestion = (
    db: Database,
    input: any,
    userInfo: UserInfo
) =>
    createQuestion(db, landVerificationQuestionInIndustreeDb, input, userInfo);

export const getlandverificationQuestionsWithTranslations = (
    db: Database,
    questionId?: string
) =>
    getQuestionsWithTranslations(
        db,
        landVerificationQuestionInIndustreeDb,
        landVerificationQuestionTranslationInIndustreeDb,
        masterDataInIndustreeDb,
        questionId
    );

export const getlandverificationQuestionsConfig = (
    db: Database,
    questionId?: string
) =>
    getQuestionsConfig(
        db,
        landVerificationQuestionInIndustreeDb,
        landVerificationFieldRequirementConfigInIndustreeDb,
        masterDataInIndustreeDb,
        questionId
    );
// ✅ Reusable utilities (same functions for all question types)
export async function addlandverificationTranslation(
    db: Database,
    input: any,
    userInfo: UserInfo
) {
    return addTranslation(db, input, landVerificationQuestionTranslationInIndustreeDb, userInfo);
}

export async function deletelandverificationTranslation(db: Database, id: string) {
    return deleteTranslation(db, id, landVerificationQuestionTranslationInIndustreeDb);
}

export async function addlandverificationConfig(
    db: Database,
    input: any,
    userInfo: UserInfo
) {
    return addConfig(db, input, landVerificationFieldRequirementConfigInIndustreeDb, userInfo);
}

export async function deletelandverificationConfig(db: Database, id: string) {
    return deleteConfig(db, id, landVerificationFieldRequirementConfigInIndustreeDb);
}

// move them to the master data model 
export async function getlandverificationOptions(db: Database, dataGroupCode: string) {
    return getOptions(db, { value: "code", dataGroup: dataGroupCode });
}
