import { Router, Request, Response, NextFunction } from 'express';
import { Database } from '../../../config/database';
import { authMiddleware } from '../../../middleware/auth';
import { adminGuard } from '../../../middleware/guard';
import { sendSuccess } from '../../../utils/response';

import {
    AddConfigSchema, GetQuestionQuerySchema,
    CreateQuestionSchema,
    AddTranslationSchema,
    DeleteItemSchema,
} from '@/types/schemas/admin/setting/question';
import { getlandverificationQuestionsConfig, getlandverificationQuestionsWithTranslations, getlandverificationSections, getlandverificationQuestions, createlandverificationQuestion, addlandverificationTranslation, deletelandverificationTranslation, addlandverificationConfig, deletelandverificationConfig } from '@/models/admin/settings/landverificationQuestionModel';

// src/routes/admin/questions/baselineQuestion.ts - ADD THESE ROUTES

export function createBaselineQuestionRoutes() {
    const router = Router();

    // ✅ GET /baseline-questions - Get questions by section
    router.get(
        '/',
        authMiddleware,
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database;
                const query = GetQuestionQuerySchema.parse(req.query);
                const questions = await getlandverificationQuestions(db, query.section);
                sendSuccess(res, questions, 200);
            } catch (error) {
                next(error);
            }
        }
    );

    // ✅ GET /baseline-questions/sections - Get question sections
    router.get(
        '/sections',
        authMiddleware,
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database;
                const sections = await getlandverificationSections(db);
                sendSuccess(res, sections, 200);
            } catch (error) {
                next(error);
            }
        }
    );

    // ✅ GET /baseline-questions/:id - Get question with translations and configs
    router.get(
        '/translations/:id',
        authMiddleware,
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database;
                const { id } = DeleteItemSchema.parse({ id: req.params.id });

                // Get translations for this question
                const translations = await getlandverificationQuestionsWithTranslations(db, id);

                sendSuccess(res, translations, 200);
            } catch (error) {
                next(error);
            }
        }
    );

    router.get(
        '/config/:id',
        authMiddleware,
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database;
                const { id } = DeleteItemSchema.parse({ id: req.params.id });


                // Get configs for this question
                const configs = await getlandverificationQuestionsConfig(db, id);

                sendSuccess(res, configs, 200);
            } catch (error) {
                next(error);
            }
        }
    );

    // ✅ POST /baseline-questions - Create question
    router.post(
        '/',
        authMiddleware,
        adminGuard({ userTypes: ['USER_TYPE.USER'] }),
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database;
                const input = CreateQuestionSchema.parse(req.body);
                const id = await createlandverificationQuestion(db, input, req.userInfo!);
                sendSuccess(res, { id, message: 'Question created successfully' }, 201);
            } catch (error) {
                next(error);
            }
        }
    );

    // ✅ POST /baseline-questions/translations - Add question translations
    router.post(
        '/translations',
        authMiddleware,
        adminGuard({ userTypes: ['USER_TYPE.USER'] }),
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database;
                const input = AddTranslationSchema.parse(req.body);
                const result = await addlandverificationTranslation(db, input, req.userInfo!);
                sendSuccess(res, { data: result, message: 'Translations added successfully' }, 201);
            } catch (error) {
                next(error);
            }
        }
    );

    // ✅ DELETE /baseline-questions/translations/:id - Delete translation
    router.delete(
        '/translations/:id',
        authMiddleware,
        adminGuard({ userTypes: ['USER_TYPE.USER'] }),
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database;
                const input = DeleteItemSchema.parse({ id: req.params.id });
                await deletelandverificationTranslation(db, input.id);
                sendSuccess(res, { message: 'Translation deleted successfully' }, 200);
            } catch (error) {
                next(error);
            }
        }
    );

    // ✅ POST /baseline-questions/config - Add question config/visibility
    router.post(
        '/config',
        authMiddleware,
        adminGuard({ userTypes: ['USER_TYPE.USER'] }),
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database;
                const input = AddConfigSchema.parse(req.body);
                const result = await addlandverificationConfig(db, input, req.userInfo!);
                sendSuccess(res, { data: result, message: 'Config added successfully' }, 201);
            } catch (error) {
                next(error);
            }
        }
    );

    // ✅ DELETE /baseline-questions/config/:id - Delete config
    router.delete(
        '/config/:id',
        authMiddleware,
        adminGuard({ userTypes: ['USER_TYPE.USER'] }),
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database;
                const input = DeleteItemSchema.parse({ id: req.params.id });
                await deletelandverificationConfig(db, input.id);
                sendSuccess(res, { message: 'Config deleted successfully' }, 200);
            } catch (error) {
                next(error);
            }
        }
    );

    return router;
}