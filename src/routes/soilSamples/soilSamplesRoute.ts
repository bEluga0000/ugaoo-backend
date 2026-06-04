/**
 * Soil samples routes.
 * Mirrors the NestJS controller endpoints 1-to-1:
 *
 *  GET  /required-soilsample-refdatas
 *  GET  /get-plotids
 *  GET  /get-isLandVerification-done
 *  GET  /auto-fetchfields
 *  POST /add-soilSample-collection
 * PATCH /update-soilSample-collection
 *  GET  /get-soilSample-collection
 *  GET  /get-soilSample-collection-by-id
 *  POST /add-soilTest-report
 * PATCH /update-soilTest-report
 *  GET  /get-soilTest-report
 *  GET  /get-soilTestReport-by-id
 *  POST /sync-soilSamples
 * PATCH /bulk/update-soil-sample-collection
 * PATCH /bulk/update-soil-test-report
 */

import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { adminGuard } from '@/middleware/guard';
import { sendSuccess } from '@/utils/response';
import {
  AddSoilSampleCollectionSchema,
  UpdateSoilSampleCollectionSchema,
  AddSoilTestReportSchema,
  UpdateSoilTestReportSchema,
  SyncSoilSamplesSchema,
  BulkUpdateCollectionSchema,
  BulkUpdateTestReportSchema,
} from '@/types/schemas/soilSamples/soilSamplesSchema';
import {
  getRequiredRefData,
  getCandidatePlotIds,
  getLandVerificationStatus,
  getAutoFetchFieldsForSoilSample,
  addSoilSampleCollection,
  editSoilSampleCollection,
  fetchSoilSampleCollection,
  fetchSoilSampleCollectionById,
  addSoilTestReport,
  editSoilTestReport,
  fetchSoilTestReport,
  fetchSoilTestReportById,
  syncSoilSamples,
  bulkUpdateSoilSampleCollection,
  bulkUpdateSoilTestReport,
} from '@/services/soilSamplesService';

const USER_TYPES = ['USER_TYPE.USER'];

export function createSoilSamplesRoutes(): Router {
  const router = Router();

  // ── Ref data ───────────────────────────────────────────────────────────────

  router.get(
    '/required-soilsample-refdatas',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        sendSuccess(res, await getRequiredRefData(req.app.locals.db));
      } catch (err) { next(err); }
    },
  );

  // ── Plot helpers ───────────────────────────────────────────────────────────

  router.get(
    '/get-plotids',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const { candidateId } = req.query as { candidateId: string };
        sendSuccess(res, await getCandidatePlotIds(req.app.locals.db, candidateId));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/get-isLandVerification-done',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const { candidateId } = req.query as { candidateId: string };
        sendSuccess(res, await getLandVerificationStatus(req.app.locals.db, candidateId));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/auto-fetchfields',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const { candidateId, plotId } = req.query as { candidateId: string; plotId: string };
        sendSuccess(res, await getAutoFetchFieldsForSoilSample(req.app.locals.db, candidateId, plotId));
      } catch (err) { next(err); }
    },
  );

  // ── Soil sample collection ─────────────────────────────────────────────────

  router.post(
    '/add-soilSample-collection',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const input = AddSoilSampleCollectionSchema.parse(req.body);
        sendSuccess(res, await addSoilSampleCollection(req.app.locals.db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  router.patch(
    '/update-soilSample-collection',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const input = UpdateSoilSampleCollectionSchema.parse(req.body);
        sendSuccess(res, await editSoilSampleCollection(req.app.locals.db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/get-soilSample-collection',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const { candidateId, plotId } = req.query as { candidateId: string; plotId: string };
        sendSuccess(res, await fetchSoilSampleCollection(req.app.locals.db, candidateId, plotId));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/get-soilSample-collection-by-id',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const { id } = req.query as { id: string };
        sendSuccess(res, await fetchSoilSampleCollectionById(req.app.locals.db, id));
      } catch (err) { next(err); }
    },
  );

  // ── Soil test report ───────────────────────────────────────────────────────

  router.post(
    '/add-soilTest-report',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const input = AddSoilTestReportSchema.parse(req.body);
        sendSuccess(res, await addSoilTestReport(req.app.locals.db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  router.patch(
    '/update-soilTest-report',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const input = UpdateSoilTestReportSchema.parse(req.body);
        sendSuccess(res, await editSoilTestReport(req.app.locals.db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/get-soilTest-report',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const { candidateId, plotId } = req.query as { candidateId: string; plotId: string };
        sendSuccess(res, await fetchSoilTestReport(req.app.locals.db, candidateId, plotId));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/get-soilTestReport-by-id',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const { id } = req.query as { id: string };
        sendSuccess(res, await fetchSoilTestReportById(req.app.locals.db, id));
      } catch (err) { next(err); }
    },
  );

  // ── Sync ───────────────────────────────────────────────────────────────────

  router.post(
    '/sync-soilSamples',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const input = SyncSoilSamplesSchema.parse(req.body);
        sendSuccess(res, await syncSoilSamples(req.app.locals.db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  // ── Bulk update ────────────────────────────────────────────────────────────

  router.patch(
    '/bulk/update-soil-sample-collection',
    authMiddleware,
    async (req, res, next) => {
      try {
        const input = BulkUpdateCollectionSchema.parse(req.body);
        sendSuccess(res, await bulkUpdateSoilSampleCollection(req.app.locals.db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  router.patch(
    '/bulk/update-soil-test-report',
    authMiddleware,
    async (req, res, next) => {
      try {
        const input = BulkUpdateTestReportSchema.parse(req.body);
        sendSuccess(res, await bulkUpdateSoilTestReport(req.app.locals.db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  return router;
}
