import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { adminGuard } from '@/middleware/guard';
import { sendSuccess } from '@/utils/response';
import {
  lvCandidateGetSchema,
  createLandVerificationSchema,
  createLandAssessmentSchema,
  createLandMappingSchema,
  createLandAssessmentResultSchema,
  syncLandVerificationSchema,
  lvBulkUpdateSchema,
} from '@/types/schemas/landVerification/landVerificationSchema';
import {
  getLandAssessmentRefData,
  getLandVerificationRefData,
  getLandMappingRefData,
  getLandAssessmentResultRefData,
  getAllLvStructuredRefData,
  getLandVerification,
  getLandMapping,
  getLandAssessment,
  getLandAssessmentResult,
  createLandVerificationService,
  createLandAssessmentService,
  createLandMappingService,
  createLandAssessmentResultService,
  syncLandVerificationForms,
  lvBulkUpdate,
} from '@/services/landVerificationService';

const USER_TYPES = ['USER_TYPE.USER'];

export function createLandVerificationRoutes(): Router {
  const router = Router();

  // ── Ref data ───────────────────────────────────────────────────────────────

  router.get(
    '/required-land-assessment-refdatas',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        sendSuccess(res, await getLandAssessmentRefData(req.app.locals.db, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/required-land-verification-refdatas',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        sendSuccess(res, await getLandVerificationRefData(req.app.locals.db, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/required-land-mapping-refdatas',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        sendSuccess(res, await getLandMappingRefData(req.app.locals.db, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/required-land-assessment-result-refdatas',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        sendSuccess(res, await getLandAssessmentResultRefData(req.app.locals.db, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  /** All ref data in one request — optimised single-batch query. */
  router.get(
    '/required-structured-refdatas',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        sendSuccess(res, await getAllLvStructuredRefData(req.app.locals.db, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  // ── Section getters ────────────────────────────────────────────────────────

  router.get(
    '/get-land-verification',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const { candidateId, plotId } = lvCandidateGetSchema.parse(req.query);
        sendSuccess(res, await getLandVerification(req.app.locals.db, candidateId, plotId));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/get-land-mapping',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const { candidateId, plotId } = lvCandidateGetSchema.parse(req.query);
        sendSuccess(res, await getLandMapping(req.app.locals.db, candidateId, plotId));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/get-land-assessment',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const { candidateId, plotId } = lvCandidateGetSchema.parse(req.query);
        sendSuccess(res, await getLandAssessment(req.app.locals.db, candidateId, plotId));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/get-land-assessment-result',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const { candidateId, plotId } = lvCandidateGetSchema.parse(req.query);
        sendSuccess(res, await getLandAssessmentResult(req.app.locals.db, candidateId, plotId));
      } catch (err) { next(err); }
    },
  );

  // ── Create / upsert ────────────────────────────────────────────────────────

  router.post(
    '/createLandVerification',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const input = createLandVerificationSchema.parse(req.body);
        sendSuccess(res, await createLandVerificationService(req.app.locals.db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  router.post(
    '/createLandAssessment',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const input = createLandAssessmentSchema.parse(req.body);
        sendSuccess(res, await createLandAssessmentService(req.app.locals.db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  router.post(
    '/createLandMapping',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const input = createLandMappingSchema.parse(req.body);
        sendSuccess(res, await createLandMappingService(req.app.locals.db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  router.post(
    '/createLandAssessmentResult',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const input = createLandAssessmentResultSchema.parse(req.body);
        sendSuccess(res, await createLandAssessmentResultService(req.app.locals.db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  // ── Sync (all four in one call) ───────────────────────────────────────────

  router.post(
    '/syncLandVerification',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const input = syncLandVerificationSchema.parse(req.body);
        sendSuccess(res, await syncLandVerificationForms(req.app.locals.db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  // ── Bulk update ───────────────────────────────────────────────────────────

  router.patch(
    '/bulk/update',
    authMiddleware,
    async (req, res, next) => {
      try {
        const input = lvBulkUpdateSchema.parse(req.body);
        sendSuccess(res, await lvBulkUpdate(req.app.locals.db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  return router;
}
