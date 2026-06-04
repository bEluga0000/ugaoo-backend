import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { adminGuard } from '@/middleware/guard';
import { sendSuccess } from '@/utils/response';
import { AppError, ErrorCodes } from '@/types/domain';
import {
  candidateGetSchema,
  plotGetSchema,
  updateAssetsSchema,
  updateIncomeSchema,
  updateLocationSchema,
  updateAgricultureSchema,
  updatePlotSchema,
  updateBankingSchema,
  updateDocumentsSchema,
  baselineFarmerListSchema,
  bulkUpdateSchema,
  deletePlotSchema,
} from '@/types/schemas/baseline/baselineSchema';
import {
  getIncomeRefData,
  getAssetsRefData,
  getLocationRefData,
  getAgricultureRefData,
  getPlotRefData,
  getIncomeData,
  getAssetsData,
  getLocationData,
  getAgricultureData,
  getPlotsData,
  getNumberOfPlotsData,
  getBankingData,
  getDocumentsData,
  getFarmerDetails,
  updateBankingService,
  updateAssetsService,
  updateLocationService,
  updateIncomeService,
  updateDocumentsService,
  updateAgricultureService,
  updatePlotService,
  deletePlotService,
  getBaselineFarmerList,
  getAllBaselineRefData,
  mobileRefresh,
  bulkUpdate,
} from '@/services/baselineService';

const USER_TYPES = ['USER_TYPE.USER'];

export function createBaselineRoutes(): Router {
  const router = Router();

  // ── Ref-data endpoints ────────────────────────────────────────────────────

  router.get(
    '/required-income-refdatas',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        sendSuccess(res, await getIncomeRefData(db));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/required-location-refdatas',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        sendSuccess(res, await getLocationRefData(db));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/required-agri-refdatas',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        sendSuccess(res, await getAgricultureRefData(db));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/required-assests-refdatas',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        sendSuccess(res, await getAssetsRefData(db));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/required-plot-refdatas',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        sendSuccess(res, await getPlotRefData(db));
      } catch (err) { next(err); }
    },
  );

  // ── Section getters ───────────────────────────────────────────────────────

  router.get(
    '/get-assests',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const { candidateId } = candidateGetSchema.parse(req.query);
        sendSuccess(res, await getAssetsData(db, candidateId));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/get-income',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const { candidateId } = candidateGetSchema.parse(req.query);
        sendSuccess(res, await getIncomeData(db, candidateId));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/get-location',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const { candidateId } = candidateGetSchema.parse(req.query);
        sendSuccess(res, await getLocationData(db, candidateId));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/get-banking',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const { candidateId } = candidateGetSchema.parse(req.query);
        sendSuccess(res, await getBankingData(db, candidateId));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/get-agriculture',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const { candidateId } = candidateGetSchema.parse(req.query);
        sendSuccess(res, await getAgricultureData(db, candidateId));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/get-documents',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const { candidateId } = candidateGetSchema.parse(req.query);
        sendSuccess(res, await getDocumentsData(db, candidateId));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/get-plots',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const { candidateId, plotId } = plotGetSchema.parse(req.query);
        sendSuccess(res, await getPlotsData(db, candidateId, plotId));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/get-number-plots',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const { candidateId } = candidateGetSchema.parse(req.query);
        sendSuccess(res, await getNumberOfPlotsData(db, candidateId));
      } catch (err) { next(err); }
    },
  );

  // ── Candidate details (farmer detail page) ────────────────────────────────

  router.get(
    '/candidate-details',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const { candidateId } = candidateGetSchema.parse(req.query);
        const data = await getFarmerDetails(db, candidateId);
        if (!data) throw new AppError(ErrorCodes.NOT_FOUND, 404, 'Farmer not found');
        sendSuccess(res, data);
      } catch (err) { next(err); }
    },
  );

  // ── Section updaters ──────────────────────────────────────────────────────

  router.patch(
    '/update-assests',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const input = updateAssetsSchema.parse(req.body);
        sendSuccess(res, await updateAssetsService(db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  router.patch(
    '/update-locations',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const input = updateLocationSchema.parse(req.body);
        sendSuccess(res, await updateLocationService(db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  router.patch(
    '/update-income',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const input = updateIncomeSchema.parse(req.body);
        sendSuccess(res, await updateIncomeService(db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  router.patch(
    '/update-agriculture',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const input = updateAgricultureSchema.parse(req.body);
        sendSuccess(res, await updateAgricultureService(db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  router.patch(
    '/update-plots',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const input = updatePlotSchema.parse(req.body);
        sendSuccess(res, await updatePlotService(db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  router.patch(
    '/update-banking',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const input = updateBankingSchema.parse(req.body);
        sendSuccess(res, await updateBankingService(db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  router.patch(
    '/update-documents',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const input = updateDocumentsSchema.parse(req.body);
        sendSuccess(res, await updateDocumentsService(db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  router.patch(
    '/plot-delete',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const { id } = deletePlotSchema.parse(req.body);
        sendSuccess(res, await deletePlotService(db, id, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  // ── Farmer list (report table) ────────────────────────────────────────────

  router.get(
    '/candidate-baseline-report-list-for-table',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const input = baselineFarmerListSchema.parse(req.query);
        sendSuccess(res, await getBaselineFarmerList(db, input));
      } catch (err) { next(err); }
    },
  );

  // ── Mobile refresh ────────────────────────────────────────────────────────

  router.get(
    '/baseline-refresh-mobile',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        sendSuccess(res, await getAllBaselineRefData(db, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  router.get(
    '/baseline-refresh-mobile-opt',
    authMiddleware,
    adminGuard({ userTypes: USER_TYPES }),
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        sendSuccess(res, await mobileRefresh(db, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  // ── Bulk update ───────────────────────────────────────────────────────────

  router.patch(
    '/bulk/update',
    authMiddleware,
    async (req, res, next) => {
      try {
        const db = req.app.locals.db;
        const input = bulkUpdateSchema.parse(req.body);
        sendSuccess(res, await bulkUpdate(db, input, req.userInfo!));
      } catch (err) { next(err); }
    },
  );

  return router;
}
