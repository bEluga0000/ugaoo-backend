/**
 * Land verification questions routes.
 * Admin endpoints for managing questions/translations/configs
 * + the `config-state` endpoint used by the mobile/web edit form.
 */

import { Router } from 'express';
import { z } from 'zod';
import { and, eq } from 'drizzle-orm';
import { authMiddleware } from '@/middleware/auth';
import { adminGuard } from '@/middleware/guard';
import { sendSuccess } from '@/utils/response';
import {
  landVerificationQuestionInIndustreeDb,
  landVerificationFieldRequirementConfigInIndustreeDb,
  masterDataInIndustreeDb,
  userAddressInIndustreeDb,
} from '@/models/schema';
import {
  getlandverificationQuestions,
  getlandverificationSections,
  getlandverificationQuestionsWithTranslations,
  getlandverificationQuestionsConfig,
  createlandverificationQuestion,
  addlandverificationTranslation,
  deletelandverificationTranslation,
  addlandverificationConfig,
  deletelandverificationConfig,
  getlandverificationOptions,
} from '@/models/admin/settings/landverificationQuestionModel';
import {
  getOptionTranslations,
  addOptionTranslation,
  deleteOptionTranslation,
} from '@/models/admin/masterdata/masterDataModel';
import {
  AddConfigSchema,
  GetQuestionQuerySchema,
  CreateQuestionSchema,
  AddTranslationSchema,
  DeleteItemSchema,
} from '@/types/schemas/admin/setting/question';

const USER_TYPES = ['USER_TYPE.USER'];

export function createLandVerificationQuestionRoutes(): Router {
  const router = Router();

  // ── Question getters ──────────────────────────────────────────────────────

  router.get(
    '/',
    authMiddleware,
    async (req, res, next) => {
      try {
        const { section } = GetQuestionQuerySchema.parse(req.query);
        sendSuccess(res, await getlandverificationQuestions(req.app.locals.db, section));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/sections',
    authMiddleware,
    async (req, res, next) => {
      try {
        sendSuccess(res, await getlandverificationSections(req.app.locals.db));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/translations',
    authMiddleware,
    async (req, res, next) => {
      try {
        const { id } = DeleteItemSchema.parse({ id: req.query.questionId });
        sendSuccess(res, await getlandverificationQuestionsWithTranslations(req.app.locals.db, id));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/config',
    authMiddleware,
    async (req, res, next) => {
      try {
        const { id } = DeleteItemSchema.parse({ id: req.query.questionId });
        sendSuccess(res, await getlandverificationQuestionsConfig(req.app.locals.db, id));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/option',
    authMiddleware,
    async (req, res, next) => {
      try {
        const dataGroupCode = z.string().min(1).parse(req.query.dataGroupCode);
        sendSuccess(res, await getlandverificationOptions(req.app.locals.db, dataGroupCode));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/option-translations',
    authMiddleware,
    async (req, res, next) => {
      try {
        const masterDataId = z.string().min(1).parse(req.query.masterDataId);
        sendSuccess(res, await getOptionTranslations(req.app.locals.db, masterDataId));
      } catch (err) { next(err); }
    },
  );

  // ── config-state — questions + visibility filtered by candidate's state ────
  // Called by the edit modal: GET /land-verification-questions/config-state?section=...&candidateId=...

  const configStateSchema = z.object({
    section: z.string().min(1),
    candidateId: z.string().min(1),
  });

  router.get(
    '/config-state',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const { section, candidateId } = configStateSchema.parse(req.query);
        const db = req.app.locals.db;

        /**
         * Join flow (mirrors NestJS implementation):
         *   LandVerificationQuestion
         *   → LandVerificationFieldRequirementConfig (on questionId)
         *   → masterData (on config.locationcode = masterData.refDataCode — the state's code)
         *   → userAddress (on userAddress.state = masterData.id — filters to candidate's state)
         * WHERE section = ? AND userAddress.userMaster = candidateId AND config.isactive = true
         */
        const rows = await db
          .select({
            questionId: landVerificationQuestionInIndustreeDb.id,
            question: landVerificationQuestionInIndustreeDb.questiontext,
            state: masterDataInIndustreeDb.id,
            stateCode: landVerificationFieldRequirementConfigInIndustreeDb.locationcode,
            stateLabel: masterDataInIndustreeDb.description,
            required: landVerificationFieldRequirementConfigInIndustreeDb.isrequired,
            visibility: landVerificationFieldRequirementConfigInIndustreeDb.isvisible,
            parentQuestion: landVerificationQuestionInIndustreeDb.parentQuestionId,
            parentQuestionValue: landVerificationQuestionInIndustreeDb.parentValue,
          })
          .from(landVerificationQuestionInIndustreeDb)
          .leftJoin(
            landVerificationFieldRequirementConfigInIndustreeDb,
            eq(landVerificationQuestionInIndustreeDb.id, landVerificationFieldRequirementConfigInIndustreeDb.questionId),
          )
          .leftJoin(
            masterDataInIndustreeDb,
            eq(landVerificationFieldRequirementConfigInIndustreeDb.locationcode, masterDataInIndustreeDb.refDataCode),
          )
          .leftJoin(
            userAddressInIndustreeDb,
            eq(userAddressInIndustreeDb.state, masterDataInIndustreeDb.id),
          )
          .where(
            and(
              eq(landVerificationQuestionInIndustreeDb.section, section),
              eq(userAddressInIndustreeDb.userMaster, candidateId),
              eq(landVerificationFieldRequirementConfigInIndustreeDb.isactive, true),
            ),
          )
          .orderBy(landVerificationQuestionInIndustreeDb.questionorder);

        sendSuccess(res, rows);
      } catch (err) { next(err); }
    },
  );

  // ── Question mutations (admin only) ───────────────────────────────────────

  router.post(
    '/',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const input = CreateQuestionSchema.parse(req.body);
        const id = await createlandverificationQuestion(req.app.locals.db, input, req.userInfo!);
        sendSuccess(res, { id, message: 'Question created successfully' }, 201);
      } catch (err) { next(err); }
    },
  );

  router.post(
    '/translations',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const input = AddTranslationSchema.parse(req.body);
        const result = await addlandverificationTranslation(req.app.locals.db, input, req.userInfo!);
        sendSuccess(res, { data: result, message: 'Translations added successfully' }, 201);
      } catch (err) { next(err); }
    },
  );

  router.delete(
    '/translations',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const { id } = DeleteItemSchema.parse({ id: req.query.id });
        await deletelandverificationTranslation(req.app.locals.db, id);
        sendSuccess(res, { message: 'Translation deleted successfully' });
      } catch (err) { next(err); }
    },
  );

  router.post(
    '/config',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const input = AddConfigSchema.parse(req.body);
        const result = await addlandverificationConfig(req.app.locals.db, input, req.userInfo!);
        sendSuccess(res, { data: result, message: 'Config added successfully' }, 201);
      } catch (err) { next(err); }
    },
  );

  router.delete(
    '/config',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const { id } = DeleteItemSchema.parse({ id: req.query.id });
        await deletelandverificationConfig(req.app.locals.db, id);
        sendSuccess(res, { message: 'Config deleted successfully' });
      } catch (err) { next(err); }
    },
  );

  router.post(
    '/option-translations',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const result = await addOptionTranslation(req.app.locals.db, req.body, req.userInfo!);
        sendSuccess(res, { data: result, message: 'Option translations saved successfully' }, 201);
      } catch (err) { next(err); }
    },
  );

  router.delete(
    '/option-translations',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const id = z.string().min(1).parse(req.query.optionTranslationId);
        await deleteOptionTranslation(req.app.locals.db, id);
        sendSuccess(res, { message: 'Option translation deleted successfully' });
      } catch (err) { next(err); }
    },
  );

  return router;
}
