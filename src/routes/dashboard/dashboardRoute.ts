import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { sendSuccess } from '@/utils/response';
import {
  BaseFilterSchema,
} from '@/types/schemas/dashboard/dashboardSchema';
import {
  getFarmerCount,
  getDashboardStatistics,
  getAllDistributions,
  getLandVerificationMetrics,
  getLandVerificationFilterOptions,
  getLandMappingList,
  getSoilSampleCollectionDashboard,
  getSoilTestReportDashboard,
  getPlantationSummaryCards,
  getPlantationDistributionCharts,
  getPlantationPendingFarmers,
  getPlantationMonitoringDashboard,
  getLocationsDesignationHierarchy,
} from '@/models/dashboard/dashboardModel';

export function createDashboardRoutes(): Router {
  const router = Router();

  // GET /dashboard/baselined-farmer-count
  router.get('/baselined-farmer-count', authMiddleware, async (req, res, next) => {
    try {
      const db     = req.app.locals.db;
      const query  = BaseFilterSchema.parse(req.query);
      const result = await getFarmerCount(db, query);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /dashboard/location-state-metrics
  router.get('/location-state-metrics', authMiddleware, async (req, res, next) => {
    try {
      const db     = req.app.locals.db;
      const query  = BaseFilterSchema.parse(req.query);
      const result = await getDashboardStatistics(db, query);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /dashboard/baselined-farmer-demographics-metrics
  router.get('/baselined-farmer-demographics-metrics', authMiddleware, async (req, res, next) => {
    try {
      const db     = req.app.locals.db;
      const query  = BaseFilterSchema.parse(req.query);
      const result = await getAllDistributions(db, query);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /dashboard/land-verification
  router.get('/land-verification', authMiddleware, async (req, res, next) => {
    try {
      const db     = req.app.locals.db;
      const query  = BaseFilterSchema.parse(req.query);
      const result = await getLandVerificationMetrics(db, query);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /dashboard/land-verification-filter-options
  router.get('/land-verification-filter-options', authMiddleware, async (req, res, next) => {
    try {
      const db     = req.app.locals.db;
      const result = await getLandVerificationFilterOptions(db);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /dashboard/land-mapping-list
  router.get('/land-mapping-list', authMiddleware, async (req, res, next) => {
    try {
      const db     = req.app.locals.db;
      const query  = BaseFilterSchema.parse(req.query);
      const result = await getLandMappingList(db, query);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /dashboard/soil-sample-collection
  router.get('/soil-sample-collection', authMiddleware, async (req, res, next) => {
    try {
      const db     = req.app.locals.db;
      const query  = BaseFilterSchema.parse(req.query);
      const result = await getSoilSampleCollectionDashboard(db, query);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /dashboard/soil-test-reports
  router.get('/soil-test-reports', authMiddleware, async (req, res, next) => {
    try {
      const db     = req.app.locals.db;
      const query  = BaseFilterSchema.parse(req.query);
      const result = await getSoilTestReportDashboard(db, query);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /dashboard/plantation-summary-cards
  router.get('/plantation-summary-cards', authMiddleware, async (req, res, next) => {
    try {
      const db     = req.app.locals.db;
      const query  = BaseFilterSchema.parse(req.query);
      const result = await getPlantationSummaryCards(db, query);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /dashboard/plantation-distribution-charts
  router.get('/plantation-distribution-charts', authMiddleware, async (req, res, next) => {
    try {
      const db     = req.app.locals.db;
      const query  = BaseFilterSchema.parse(req.query);
      const result = await getPlantationDistributionCharts(db, query);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /dashboard/plantation-pending-farmers
  router.get('/plantation-pending-farmers', authMiddleware, async (req, res, next) => {
    try {
      const db     = req.app.locals.db;
      const query  = BaseFilterSchema.parse(req.query);
      const result = await getPlantationPendingFarmers(db, query);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /dashboard/plantation-monitoring
  router.get('/plantation-monitoring', authMiddleware, async (req, res, next) => {
    try {
      const db     = req.app.locals.db;
      const query  = BaseFilterSchema.parse(req.query);
      const result = await getPlantationMonitoringDashboard(db, query);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /dashboard/locations-designation-hierarchy
  router.get('/locations-designation-hierarchy', authMiddleware, async (req, res, next) => {
    try {
      const db     = req.app.locals.db;
      const query  = BaseFilterSchema.parse(req.query);
      const result = await getLocationsDesignationHierarchy(db, query);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  return router;
}
