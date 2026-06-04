import { Router } from 'express';
import { z } from 'zod';
import { authMiddleware } from '@/middleware/auth';
import { adminGuard } from '@/middleware/guard';
import { sendSuccess } from '@/utils/response';
import { GetQuestionQuerySchema, DeleteItemSchema, AddTranslationSchema, AddConfigSchema, CreateQuestionSchema } from '@/types/schemas/admin/setting/question';
import {
  getMonitoringQuestions, getMonitoringSections,
  getMonitoringQuestionsWithTranslations, getMonitoringQuestionsConfig,
} from '@/models/admin/settings/monitoringQuestionModel';
import {
  monitoringQuestionInIndustreeDb,
  monitoringQuestionTranslationInIndustreeDb,
  monitoringFieldRequirementConfigInIndustreeDb,
} from '@/models/schema';
import { createQuestion, addTranslation, deleteTranslation, addConfig, deleteConfig } from '@/utils/questionUtilities';
import { getOptions, getOptionTranslations, addOptionTranslation, deleteOptionTranslation } from '@/models/admin/masterdata/masterDataModel';

const USER_TYPES = ['USER_TYPE.USER'];

export function createMonitoringQuestionRoutes(): Router {
  const router = Router();

  router.get('/', authMiddleware, async (req, res, next) => {
    try {
      const { section } = GetQuestionQuerySchema.parse(req.query);
      sendSuccess(res, await getMonitoringQuestions(req.app.locals.db, section));
    } catch (err) { next(err); }
  });

  router.get('/sections', authMiddleware, async (req, res, next) => {
    try {
      sendSuccess(res, await getMonitoringSections(req.app.locals.db));
    } catch (err) { next(err); }
  });

  router.get('/translations', authMiddleware, async (req, res, next) => {
    try {
      const { id } = DeleteItemSchema.parse({ id: req.query.questionId });
      sendSuccess(res, await getMonitoringQuestionsWithTranslations(req.app.locals.db, id));
    } catch (err) { next(err); }
  });

  router.get('/config', authMiddleware, async (req, res, next) => {
    try {
      const { id } = DeleteItemSchema.parse({ id: req.query.questionId });
      sendSuccess(res, await getMonitoringQuestionsConfig(req.app.locals.db, id));
    } catch (err) { next(err); }
  });

  router.get('/option', authMiddleware, async (req, res, next) => {
    try {
      const dataGroupCode = z.string().min(1).parse(req.query.dataGroupCode);
      sendSuccess(res, await getOptions(req.app.locals.db, { value: 'code', dataGroup: dataGroupCode }));
    } catch (err) { next(err); }
  });

  router.get('/option-translations', authMiddleware, async (req, res, next) => {
    try {
      const masterDataId = z.string().min(1).parse(req.query.masterDataId);
      sendSuccess(res, await getOptionTranslations(req.app.locals.db, masterDataId));
    } catch (err) { next(err); }
  });

  router.post('/', authMiddleware, adminGuard({ userTypes: USER_TYPES }), async (req, res, next) => {
    try {
      const input = CreateQuestionSchema.parse(req.body);
      const id = await createQuestion(req.app.locals.db, monitoringQuestionInIndustreeDb as any, input, req.userInfo!);
      sendSuccess(res, { id, message: 'Question created successfully' }, 201);
    } catch (err) { next(err); }
  });

  router.post('/translations', authMiddleware, adminGuard({ userTypes: USER_TYPES }), async (req, res, next) => {
    try {
      const input = AddTranslationSchema.parse(req.body);
      const result = await addTranslation(req.app.locals.db, input, monitoringQuestionTranslationInIndustreeDb as any, req.userInfo!);
      sendSuccess(res, { data: result, message: 'Translations added successfully' }, 201);
    } catch (err) { next(err); }
  });

  router.delete('/translations', authMiddleware, adminGuard({ userTypes: USER_TYPES }), async (req, res, next) => {
    try {
      const { id } = DeleteItemSchema.parse({ id: req.query.id });
      await deleteTranslation(req.app.locals.db, id, monitoringQuestionTranslationInIndustreeDb as any);
      sendSuccess(res, { message: 'Translation deleted successfully' });
    } catch (err) { next(err); }
  });

  router.post('/config', authMiddleware, adminGuard({ userTypes: USER_TYPES }), async (req, res, next) => {
    try {
      const input = AddConfigSchema.parse(req.body);
      const result = await addConfig(req.app.locals.db, input as any, monitoringFieldRequirementConfigInIndustreeDb as any, req.userInfo!);
      sendSuccess(res, { data: result, message: 'Config added successfully' }, 201);
    } catch (err) { next(err); }
  });

  router.delete('/config', authMiddleware, adminGuard({ userTypes: USER_TYPES }), async (req, res, next) => {
    try {
      const { id } = DeleteItemSchema.parse({ id: req.query.id });
      await deleteConfig(req.app.locals.db, id, monitoringFieldRequirementConfigInIndustreeDb as any);
      sendSuccess(res, { message: 'Config deleted successfully' });
    } catch (err) { next(err); }
  });

  router.post('/option-translations', authMiddleware, adminGuard({ userTypes: USER_TYPES }), async (req, res, next) => {
    try {
      const result = await addOptionTranslation(req.app.locals.db, req.body, req.userInfo!);
      sendSuccess(res, { data: result, message: 'Option translations saved successfully' }, 201);
    } catch (err) { next(err); }
  });

  router.delete('/option-translations', authMiddleware, adminGuard({ userTypes: USER_TYPES }), async (req, res, next) => {
    try {
      const id = z.string().min(1).parse(req.query.optionTranslationId);
      await deleteOptionTranslation(req.app.locals.db, id);
      sendSuccess(res, { message: 'Option translation deleted successfully' });
    } catch (err) { next(err); }
  });

  return router;
}
