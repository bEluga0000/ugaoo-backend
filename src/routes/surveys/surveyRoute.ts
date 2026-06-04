import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { sendSuccess } from '@/utils/response';
import {
  SurveyListQuerySchema,
  SurveyCountQuerySchema,
  UsersListForSurveyQuerySchema,
  CreateSurveySchema,
  UpdateSurveySchema,
  CreateSurveySectionSchema,
  UpdateSurveySectionSchema,
  CreateSurveyQuestionSchema,
  UpdateSurveyQuestionSchema,
  UpdateSurveyOptionSchema,
  ConditionalQuestionSchema,
  CreateSurveyResponseSchema,
  ResponseListQuerySchema,
} from '@/types/schemas/surveys/surveySchema';
import {
  getSurveyRequiredRefdatas,
  listSurveysForTable,
  listSurveysForNonAdmin,
  countSurveysForTable,
  countSurveysForNonAdmin,
  searchSurveyByName,
  getUsersListForSurveyForm,
  listSurveysForMobile,
  getBaselineSurveySummary,
  getRawMaterialRequiredRefdatas,
  getTrainingSummary,
  getSurveyUsers,
  findSurvey,
  createSurvey,
  updateSurvey,
  setSurveyAutoPopulate,
  removeSurvey,
  getSurveyDepartments,
  listSurveySections,
  findSurveySection,
  createSurveySection,
  updateSurveySection,
  removeSurveySection,
  listSurveyQuestions,
  listConditionalQuestions,
  findSurveyQuestion,
  createSurveyQuestion,
  updateSurveyQuestion,
  removeSurveyQuestion,
  removeSurveyOption,
  updateSurveyOption,
  createConditionalQuestion,
  getResponseTableProps,
  listSurveyResponses,
  getNonAdminResponseProps,
  listNonAdminSurveyResponses,
  createSurveyResponse,
  getSurveyResponseRefdata,
  listSurveyResponsesPivot,
} from '@/models/surveys/surveyModel';

export function createSurveyRoutes(): Router {
  const router = Router();

  // ── Ref-data ────────────────────────────────────────────────────────────────

  // GET /surveys/required-refdatas
  router.get('/required-refdatas', authMiddleware, async (req, res, next) => {
    try {
      const result = await getSurveyRequiredRefdatas(req.app.locals.db, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /surveys/raw-material-required-refdatas
  router.get('/raw-material-required-refdatas', authMiddleware, async (req, res, next) => {
    try {
      const result = await getRawMaterialRequiredRefdatas(req.app.locals.db);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // ── Survey listings ─────────────────────────────────────────────────────────

  // GET /surveys/list-for-table
  router.get('/list-for-table', authMiddleware, async (req, res, next) => {
    try {
      const query  = SurveyListQuerySchema.parse(req.query);
      const result = await listSurveysForTable(req.app.locals.db, query, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /surveys/list-for-table-for-non-admin
  router.get('/list-for-table-for-non-admin', authMiddleware, async (req, res, next) => {
    try {
      const query  = SurveyListQuerySchema.parse(req.query);
      const result = await listSurveysForNonAdmin(req.app.locals.db, query, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /surveys/list-count-for-table
  router.get('/list-count-for-table', authMiddleware, async (req, res, next) => {
    try {
      const query  = SurveyCountQuerySchema.parse(req.query);
      const result = await countSurveysForTable(req.app.locals.db, query, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /surveys/list-count-for-table-for-non-admin
  router.get('/list-count-for-table-for-non-admin', authMiddleware, async (req, res, next) => {
    try {
      const query  = SurveyCountQuerySchema.parse(req.query);
      const result = await countSurveysForNonAdmin(req.app.locals.db, query, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /surveys/list-for-mobile
  router.get('/list-for-mobile', authMiddleware, async (req, res, next) => {
    try {
      const result = await listSurveysForMobile(req.app.locals.db, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /surveys/search-by-name/:name
  router.get('/search-by-name/:name', authMiddleware, async (req, res, next) => {
    try {
      const name   = req.params.name as string;
      const result = await searchSurveyByName(req.app.locals.db, name, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /surveys/users-list-for-survey-form
  router.get('/users-list-for-survey-form', authMiddleware, async (req, res, next) => {
    try {
      const query  = UsersListForSurveyQuerySchema.parse(req.query);
      const result = await getUsersListForSurveyForm(req.app.locals.db, query, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // ── Summary / analytics ──────────────────────────────────────────────────────

  // GET /surveys/baseline-survey-summary
  router.get('/baseline-survey-summary', authMiddleware, async (req, res, next) => {
    try {
      const result = await getBaselineSurveySummary(req.app.locals.db);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /surveys/training-summary
  router.get('/training-summary', authMiddleware, async (req, res, next) => {
    try {
      const result = await getTrainingSummary(req.app.locals.db);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // ── Sections ─────────────────────────────────────────────────────────────────

  // GET /surveys/sections?surveyId=
  router.get('/sections', authMiddleware, async (req, res, next) => {
    try {
      const surveyId = req.query.surveyId as string;
      const result   = await listSurveySections(req.app.locals.db, surveyId, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /surveys/sections/:id
  router.get('/sections/:id', authMiddleware, async (req, res, next) => {
    try {
      const id     = req.params.id as string;
      const result = await findSurveySection(req.app.locals.db, id, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // POST /surveys/sections
  router.post('/sections', authMiddleware, async (req, res, next) => {
    try {
      const input  = CreateSurveySectionSchema.parse(req.body);
      const result = await createSurveySection(req.app.locals.db, input, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // PUT /surveys/sections
  router.put('/sections', authMiddleware, async (req, res, next) => {
    try {
      const input  = UpdateSurveySectionSchema.parse(req.body);
      const result = await updateSurveySection(req.app.locals.db, input, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // DELETE /surveys/sections/:id
  router.delete('/sections/:id', authMiddleware, async (req, res, next) => {
    try {
      const id = req.params.id as string;
      await removeSurveySection(req.app.locals.db, id);
      sendSuccess(res, { id });
    } catch (err) { next(err); }
  });

  // ── Questions ─────────────────────────────────────────────────────────────────

  // GET /surveys/questions?sectionId=
  router.get('/questions', authMiddleware, async (req, res, next) => {
    try {
      const sectionId = req.query.sectionId as string;
      const result    = await listSurveyQuestions(req.app.locals.db, sectionId, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /surveys/questions/conditional?optionId=
  router.get('/questions/conditional', authMiddleware, async (req, res, next) => {
    try {
      const optionId = req.query.optionId as string;
      const result   = await listConditionalQuestions(req.app.locals.db, optionId, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /surveys/questions/:id
  router.get('/questions/:id', authMiddleware, async (req, res, next) => {
    try {
      const id     = req.params.id as string;
      const result = await findSurveyQuestion(req.app.locals.db, id, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // POST /surveys/questions
  router.post('/questions', authMiddleware, async (req, res, next) => {
    try {
      const input  = CreateSurveyQuestionSchema.parse(req.body);
      const result = await createSurveyQuestion(req.app.locals.db, input, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // PUT /surveys/questions
  router.put('/questions', authMiddleware, async (req, res, next) => {
    try {
      const input  = UpdateSurveyQuestionSchema.parse(req.body);
      const result = await updateSurveyQuestion(req.app.locals.db, input, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // DELETE /surveys/questions/:id
  router.delete('/questions/:id', authMiddleware, async (req, res, next) => {
    try {
      const id = req.params.id as string;
      await removeSurveyQuestion(req.app.locals.db, id);
      sendSuccess(res, { id });
    } catch (err) { next(err); }
  });

  // ── Options ───────────────────────────────────────────────────────────────────

  // PUT /surveys/options
  router.put('/options', authMiddleware, async (req, res, next) => {
    try {
      const input  = UpdateSurveyOptionSchema.parse(req.body);
      const result = await updateSurveyOption(req.app.locals.db, input, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // DELETE /surveys/options/:id
  router.delete('/options/:id', authMiddleware, async (req, res, next) => {
    try {
      const id = req.params.id as string;
      await removeSurveyOption(req.app.locals.db, id);
      sendSuccess(res, { id });
    } catch (err) { next(err); }
  });

  // POST /surveys/options/conditional-question
  router.post('/options/conditional-question', authMiddleware, async (req, res, next) => {
    try {
      const input  = ConditionalQuestionSchema.parse(req.body);
      const result = await createConditionalQuestion(req.app.locals.db, input, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // ── Responses ─────────────────────────────────────────────────────────────────

  // GET /surveys/responses/:surveyId/props
  router.get('/responses/:surveyId/props', authMiddleware, async (req, res, next) => {
    try {
      const surveyId = req.params.surveyId as string;
      const result   = await getResponseTableProps(req.app.locals.db, surveyId, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /surveys/responses/:surveyId/non-admin-props
  router.get('/responses/:surveyId/non-admin-props', authMiddleware, async (req, res, next) => {
    try {
      const surveyId = req.params.surveyId as string;
      const result   = await getNonAdminResponseProps(req.app.locals.db, surveyId, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /surveys/responses/:surveyId/non-admin
  router.get('/responses/:surveyId/non-admin', authMiddleware, async (req, res, next) => {
    try {
      const surveyId     = req.params.surveyId as string;
      const { page, limit } = ResponseListQuerySchema.parse(req.query);
      const result = await listNonAdminSurveyResponses(
        req.app.locals.db, surveyId, page ?? null, limit ?? null, req.userInfo!,
      );
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /surveys/responses/:surveyId/refdata
  router.get('/responses/:surveyId/refdata', authMiddleware, async (req, res, next) => {
    try {
      const surveyId = req.params.surveyId as string;
      const result   = await getSurveyResponseRefdata(req.app.locals.db, surveyId);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /surveys/responses/:surveyId/pivot
  router.get('/responses/:surveyId/pivot', authMiddleware, async (req, res, next) => {
    try {
      const surveyId = req.params.surveyId as string;
      const result   = await listSurveyResponsesPivot(req.app.locals.db, surveyId);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /surveys/responses/:surveyId
  router.get('/responses/:surveyId', authMiddleware, async (req, res, next) => {
    try {
      const surveyId     = req.params.surveyId as string;
      const { page, limit } = ResponseListQuerySchema.parse(req.query);
      const result = await listSurveyResponses(
        req.app.locals.db, surveyId, page ?? null, limit ?? null, req.userInfo!,
      );
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // POST /surveys/responses
  router.post('/responses', authMiddleware, async (req, res, next) => {
    try {
      const input  = CreateSurveyResponseSchema.parse(req.body);
      const result = await createSurveyResponse(req.app.locals.db, input, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // ── Survey CRUD (keep after specific sub-routes to avoid :id conflicts) ───────

  // GET /surveys/survey-users/:surveyId
  router.get('/survey-users/:surveyId', authMiddleware, async (req, res, next) => {
    try {
      const surveyId = req.params.surveyId as string;
      const result   = await getSurveyUsers(req.app.locals.db, surveyId);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /surveys/:id/departments
  router.get('/:id/departments', authMiddleware, async (req, res, next) => {
    try {
      const id     = req.params.id as string;
      const result = await getSurveyDepartments(req.app.locals.db, id);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /surveys/:id
  router.get('/:id', authMiddleware, async (req, res, next) => {
    try {
      const id     = req.params.id as string;
      const result = await findSurvey(req.app.locals.db, id, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // POST /surveys
  router.post('/', authMiddleware, async (req, res, next) => {
    try {
      const input  = CreateSurveySchema.parse(req.body);
      const result = await createSurvey(req.app.locals.db, input, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // PUT /surveys/:id
  router.put('/:id', authMiddleware, async (req, res, next) => {
    try {
      const id    = req.params.id as string;
      const input = UpdateSurveySchema.parse(req.body);
      await updateSurvey(req.app.locals.db, id, input, req.userInfo!);
      sendSuccess(res, { id });
    } catch (err) { next(err); }
  });

  // PATCH /surveys/:id/auto-populate
  router.patch('/:id/auto-populate', authMiddleware, async (req, res, next) => {
    try {
      const id = req.params.id as string;
      await setSurveyAutoPopulate(req.app.locals.db, id);
      sendSuccess(res, { id });
    } catch (err) { next(err); }
  });

  // DELETE /surveys/:id
  router.delete('/:id', authMiddleware, async (req, res, next) => {
    try {
      const id = req.params.id as string;
      await removeSurvey(req.app.locals.db, id);
      sendSuccess(res, { id });
    } catch (err) { next(err); }
  });

  return router;
}
