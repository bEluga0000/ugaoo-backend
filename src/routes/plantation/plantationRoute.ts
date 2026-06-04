/**
 * Plantation routes
 *
 * Land preparation + plantation details (pre-plantation)
 * → /plantation/land-preparation/...
 * → /plantation/plantation-details/...
 * → /plantation/...  (refdata, sync, bulk)
 *
 * Plantation monitoring
 * → /plantation/monitoring/...
 */

import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { adminGuard } from '@/middleware/guard';
import { sendSuccess } from '@/utils/response';

import {
  AddLandPreparationSchema,
  UpdateLandPreparationSchema,
  AddPlantationDetailsSchema,
  UpdatePlantationDetailsSchema,
  SyncPlantationSchema,
  PrePlantationBulkSchema,
  PlantationEvalBulkSchema,
  AddMonitoringSchema,
  UpdateMonitoringSchema,
  MonitoringBulkSchema,
} from '@/types/schemas/plantation/plantationSchema';

import {
  getRequiredPlantationRefdatas,
  getRequiredMonitoringRefdatas,
  getLandPreparationService,
  getLandPreparationByIdService,
  addLandPreparation,
  editLandPreparation,
  getPlantationDetailsService,
  getPlantationDetailsByIdService,
  addPlantationDetails,
  editPlantationDetails,
  syncPlantations,
  prePlantationBulkUpdate,
  plantationEvalBulkUpdate,
  getPlantationYearService,
  getMonitoringDetailsService,
  getMonitoringByIdService,
  addMonitoringRecord,
  editMonitoringRecord,
  monitoringBulkUpdate,
} from '@/services/plantationService';

export function createPlantationRoutes(): Router {
  const router = Router();

  // ── Ref data ────────────────────────────────────────────────────────────────

  router.get('/required-plantation-refdatas', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const data = await getRequiredPlantationRefdatas(db);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  router.get('/monitoring/required-refdatas', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const data = await getRequiredMonitoringRefdatas(db);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  // ── Land Preparation ─────────────────────────────────────────────────────────

  router.get('/get-landPreparation', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const { candidateId, plotId } = req.query as { candidateId: string; plotId: string };
      const data = await getLandPreparationService(db, candidateId, plotId);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  router.get('/get-landPreparation-byId', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const { id, candidateId, plotId } = req.query as { id: string; candidateId: string; plotId: string };
      const data = await getLandPreparationByIdService(db, id, candidateId, plotId);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  router.post(
    '/add-landPreparation',
    authMiddleware,
    adminGuard({ userTypes: ['USER_TYPE.USER'] }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const input = AddLandPreparationSchema.parse(req.body);
        const result = await addLandPreparation(db, input, req.userInfo!);
        sendSuccess(res, result);
      } catch (err) { next(err); }
    },
  );

  router.patch(
    '/update-landPreparation',
    authMiddleware,
    adminGuard({ userTypes: ['USER_TYPE.USER'] }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const input = UpdateLandPreparationSchema.parse(req.body);
        const result = await editLandPreparation(db, input, req.userInfo!);
        sendSuccess(res, result);
      } catch (err) { next(err); }
    },
  );

  // ── Plantation Details ───────────────────────────────────────────────────────

  router.get('/get-plantationDetails', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const { candidateId, plotId } = req.query as { candidateId: string; plotId: string };
      const data = await getPlantationDetailsService(db, candidateId, plotId);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  router.get('/get-plantationDetails-byid', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const { id, candidateId, plotid } = req.query as { id: string; candidateId: string; plotid: string };
      const data = await getPlantationDetailsByIdService(db, id, candidateId, plotid);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  router.post(
    '/add-plantationDetails',
    authMiddleware,
    adminGuard({ userTypes: ['USER_TYPE.USER'] }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const input = AddPlantationDetailsSchema.parse(req.body);
        const result = await addPlantationDetails(db, input, req.userInfo!);
        sendSuccess(res, result);
      } catch (err) { next(err); }
    },
  );

  router.patch(
    '/update-plantationDetails',
    authMiddleware,
    adminGuard({ userTypes: ['USER_TYPE.USER'] }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const input = UpdatePlantationDetailsSchema.parse(req.body);
        const result = await editPlantationDetails(db, input, req.userInfo!);
        sendSuccess(res, result);
      } catch (err) { next(err); }
    },
  );

  // ── Sync ─────────────────────────────────────────────────────────────────────

  router.post(
    '/sync-plantations',
    authMiddleware,
    adminGuard({ userTypes: ['USER_TYPE.USER'] }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const input = SyncPlantationSchema.parse(req.body);
        const result = await syncPlantations(db, input, req.userInfo!);
        sendSuccess(res, result);
      } catch (err) { next(err); }
    },
  );

  // ── Bulk ─────────────────────────────────────────────────────────────────────

  router.patch('/bulk/update-pre-plantation', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const { rows } = PrePlantationBulkSchema.parse(req.body);
      const result = await prePlantationBulkUpdate(db, rows, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  router.patch('/bulk/update-plantation-evaluation', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const { rows } = PlantationEvalBulkSchema.parse(req.body);
      const result = await plantationEvalBulkUpdate(db, rows, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // ── Monitoring ───────────────────────────────────────────────────────────────

  router.get('/monitoring/get-plantation-year', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const { candidateId, plotid } = req.query as { candidateId: string; plotid: string };
      const data = await getPlantationYearService(db, candidateId, plotid);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  router.get('/monitoring/get-plantation-monitoring-details', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const { candidateId, plantationEvaluationId } = req.query as {
        candidateId: string;
        plantationEvaluationId: string;
      };
      const data = await getMonitoringDetailsService(db, candidateId, plantationEvaluationId);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  router.get('/monitoring/get-by-id', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const { id } = req.query as { id: string };
      const data = await getMonitoringByIdService(db, id);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  router.post(
    '/monitoring/createPlantationDetails',
    authMiddleware,
    adminGuard({ userTypes: ['USER_TYPE.USER'] }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const input = AddMonitoringSchema.parse(req.body);
        const result = await addMonitoringRecord(db, input, req.userInfo!);
        sendSuccess(res, result);
      } catch (err) { next(err); }
    },
  );

  router.patch(
    '/monitoring/update-plantation-monitoring-details',
    authMiddleware,
    adminGuard({ userTypes: ['USER_TYPE.USER'] }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const input = UpdateMonitoringSchema.parse(req.body);
        const result = await editMonitoringRecord(db, input, req.userInfo!);
        sendSuccess(res, result);
      } catch (err) { next(err); }
    },
  );

  router.patch('/monitoring/bulk/update-plantation-monitoring', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const { rows } = MonitoringBulkSchema.parse(req.body);
      const result = await monitoringBulkUpdate(db, rows, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  return router;
}
