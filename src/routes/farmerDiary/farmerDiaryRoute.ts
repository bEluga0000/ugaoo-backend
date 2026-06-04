/**
 * Farmer Diary routes — all 19 endpoints from the NestJS controller.
 * Mounted at: /api/v1/farmer-diary
 */

import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { adminGuard } from '@/middleware/guard';
import { sendSuccess } from '@/utils/response';
import {
  FarmerDiaryGetSchema,
  PlantationDetailsGetForDiarySchema,
  FarmerDiaryPlantationDetailsCreateSchema,
  PlantationManagementCreateSchema,
  ComplianceVerificationCreateSchema,
  FarmerLandMappingCreateSchema,
  FarmerDocumentationCreateSchema,
  FarmerDairySyncSchema,
} from '@/types/schemas/farmerDiary/farmerDiarySchema';
import {
  getPlantationDetailsRefData,
  getPlantationManagementRefData,
  getComplianceVerificationRefData,
  getDocumentationRefData,
  getAllStructuredRefData,
  getFarmerDiaryPlantationDetails,
  getPlantationManagementData,
  getComplianceVerificationData,
  getFarmerLandMappingData,
  getFarmerDocumentationData,
  getAllFarmerDiaryData,
  getPlantationDetailsForDiary,
  getPlantationYearAndSpeciesSummary,
  upsertFarmerDiaryPlantationDetails,
  upsertPlantationManagement,
  upsertComplianceVerification,
  upsertFarmerLandMapping,
  upsertFarmerDocumentation,
} from '@/models/farmerDiary/farmerDiaryModel';

const USER_GUARD = adminGuard({ userTypes: ['USER_TYPE.USER'] });

export function createFarmerDiaryRoutes(): Router {
  const router = Router();

  // ── Ref-data ────────────────────────────────────────────────────────────────

  router.get('/required-plantation-details-refdatas', authMiddleware, USER_GUARD, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const result = await getPlantationDetailsRefData(db, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) {
      next(err);
    }
  });

  router.get('/required-plantation-management-refdatas', authMiddleware, USER_GUARD, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const result = await getPlantationManagementRefData(db, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) {
      next(err);
    }
  });

  router.get('/required-compliance-verification-refdatas', authMiddleware, USER_GUARD, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const result = await getComplianceVerificationRefData(db, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) {
      next(err);
    }
  });

  router.get('/required-documentation-refdatas', authMiddleware, USER_GUARD, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const result = await getDocumentationRefData(db, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) {
      next(err);
    }
  });

  router.get('/required-structured-refdatas', authMiddleware, USER_GUARD, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const result = await getAllStructuredRefData(db, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) {
      next(err);
    }
  });

  // ── GET data ─────────────────────────────────────────────────────────────────

  router.get('/get-farmer-diary-plantation-details', authMiddleware, USER_GUARD, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const { candidateId, plotId, plantationEvaluationId } = FarmerDiaryGetSchema.parse(req.query);
      const result = await getFarmerDiaryPlantationDetails(db, candidateId, plotId, plantationEvaluationId);
      sendSuccess(res, result);
    } catch (err) {
      next(err);
    }
  });

  router.get('/get-plantation-management-data', authMiddleware, USER_GUARD, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const { candidateId, plotId, plantationEvaluationId } = FarmerDiaryGetSchema.parse(req.query);
      const result = await getPlantationManagementData(db, candidateId, plotId, plantationEvaluationId);
      sendSuccess(res, result);
    } catch (err) {
      next(err);
    }
  });

  router.get('/get-compliance-verification-data', authMiddleware, USER_GUARD, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const { candidateId, plotId, plantationEvaluationId } = FarmerDiaryGetSchema.parse(req.query);
      const result = await getComplianceVerificationData(db, candidateId, plotId, plantationEvaluationId);
      sendSuccess(res, result);
    } catch (err) {
      next(err);
    }
  });

  router.get('/get-land-mapping-data', authMiddleware, USER_GUARD, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const { candidateId, plotId, plantationEvaluationId } = FarmerDiaryGetSchema.parse(req.query);
      const result = await getFarmerLandMappingData(db, candidateId, plotId, plantationEvaluationId);
      sendSuccess(res, result);
    } catch (err) {
      next(err);
    }
  });

  router.get('/get-documentation-data', authMiddleware, USER_GUARD, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const { candidateId, plotId, plantationEvaluationId } = FarmerDiaryGetSchema.parse(req.query);
      const result = await getFarmerDocumentationData(db, candidateId, plotId, plantationEvaluationId);
      sendSuccess(res, result);
    } catch (err) {
      next(err);
    }
  });

  router.get('/get-all-farmer-dairy-data', authMiddleware, USER_GUARD, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const { candidateId, plotId, plantationEvaluationId } = FarmerDiaryGetSchema.parse(req.query);
      const result = await getAllFarmerDiaryData(db, candidateId, plotId, plantationEvaluationId);
      sendSuccess(res, result);
    } catch (err) {
      next(err);
    }
  });

  router.get('/get-plantation-details', authMiddleware, USER_GUARD, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const { candidateId, plotId } = PlantationDetailsGetForDiarySchema.parse(req.query);
      const result = await getPlantationDetailsForDiary(db, candidateId, plotId);
      sendSuccess(res, result);
    } catch (err) {
      next(err);
    }
  });

  router.get('/get-plantation-year-species', authMiddleware, USER_GUARD, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const { candidateId, plotId } = PlantationDetailsGetForDiarySchema.parse(req.query);
      const result = await getPlantationYearAndSpeciesSummary(db, candidateId, plotId);
      sendSuccess(res, result);
    } catch (err) {
      next(err);
    }
  });

  // ── POST / upsert ────────────────────────────────────────────────────────────

  router.post('/create-farmer-dairy-plantation-details', authMiddleware, USER_GUARD, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = FarmerDiaryPlantationDetailsCreateSchema.parse(req.body);
      const id = await upsertFarmerDiaryPlantationDetails(db, {
        candidateId: input.candidateId,
        plotId: input.plotId,
        plantationEvaluationId: input.plantationEvaluationId,
        yearOfPlantation: input.yearOfPlantation,
        alivePlantCount: input.alivePlantCount,
        plantSpacing: input.plantSpacing,
        avgCulmCount: input.avgCulmCount,
        avgCulmHeight: input.avgCulmHeight,
        otherFertilizerName: input.otherFertilizerName,
        addNewMultiSelect: input.addNewMultiSelect,
      }, req.userInfo!);
      sendSuccess(res, { candidateId: input.candidateId, farmerDairyPlantationId: id, plotId: input.plotId });
    } catch (err) {
      next(err);
    }
  });

  router.post('/create-plantation-management', authMiddleware, USER_GUARD, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = PlantationManagementCreateSchema.parse(req.body);
      const id = await upsertPlantationManagement(db, {
        candidateId: input.candidateId,
        plotId: input.plotId,
        plantationEvaluationId: input.plantationEvaluationId,
        waterDrainageAvailable: input.waterDrainageAvailable,
        diseaseObserved: input.diseaseObserved,
        diseaseControlMeasures: input.diseaseControlMeasures,
        fireIncidentOccured: input.fireIncidentOccured,
        fireControlMeasures: input.fireControlMeasures,
        addNewMultiSelect: input.addNewMultiSelect,
      }, req.userInfo!);
      sendSuccess(res, { candidateId: input.candidateId, plantationManagementId: id, plotId: input.plotId });
    } catch (err) {
      next(err);
    }
  });

  router.post('/create-compliance-verification', authMiddleware, USER_GUARD, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ComplianceVerificationCreateSchema.parse(req.body);
      const id = await upsertComplianceVerification(db, {
        candidateId: input.candidateId,
        plotId: input.plotId,
        plantationEvaluationId: input.plantationEvaluationId,
        isProtectedForestArea: input.isProtectedForestArea,
        protectedAreaName: input.protectedAreaName,
        isHeritageSiteNearby: input.isHeritageSiteNearby,
        heritageSiteNames: input.heritageSiteNames,
        heritageSiteDistanceKm: input.heritageSiteDistanceKm,
        isForestAdjoining: input.isForestAdjoining,
        forestDistance: input.forestDistance,
        isWaterBodyAdjoining: input.isWaterBodyAdjoining,
        waterBodyDistance: input.waterBodyDistance,
        isThreatenedEcosystemNearby: input.isThreatenedEcosystemNearby,
        threatenedEcosystemName: input.threatenedEcosystemName,
        hasRETSpecies: input.hasRETSpecies,
        retPlantSpecies: input.retPlantSpecies,
        retAnimalSpecies: input.retAnimalSpecies,
        retBirdSpecies: input.retBirdSpecies,
        addNewMultiSelect: input.addNewMultiSelect,
      }, req.userInfo!);
      sendSuccess(res, { candidateId: input.candidateId, verificationId: id, plotId: input.plotId });
    } catch (err) {
      next(err);
    }
  });

  router.post('/create-farmer-land-mapping', authMiddleware, USER_GUARD, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = FarmerLandMappingCreateSchema.parse(req.body);
      const id = await upsertFarmerLandMapping(db, {
        candidateId: input.candidateId,
        plotId: input.plotId,
        plantationEvaluationId: input.plantationEvaluationId,
        landAreaAcres: input.landAreaAcres,
        location: input.location,
        altitude: input.altitude,
        landPhoto: input.landPhoto,
      }, req.userInfo!);
      sendSuccess(res, { candidateId: input.candidateId, landMappingId: id, plotId: input.plotId });
    } catch (err) {
      next(err);
    }
  });

  router.post('/create-farmer-documentation', authMiddleware, USER_GUARD, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = FarmerDocumentationCreateSchema.parse(req.body);
      const id = await upsertFarmerDocumentation(db, {
        candidateId: input.candidateId,
        plotId: input.plotId,
        plantationEvaluationId: input.plantationEvaluationId,
        isFSCDeclarationSubmitted: input.isFSCDeclarationSubmitted,
        hasMBTMembershipCertificate: input.hasMBTMembershipCertificate,
      }, req.userInfo!);
      sendSuccess(res, { candidateId: input.candidateId, farmerDocumentationId: id, plotId: input.plotId });
    } catch (err) {
      next(err);
    }
  });

  router.post('/sync-farmer-dairy-data', authMiddleware, USER_GUARD, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = FarmerDairySyncSchema.parse(req.body);
      const ui = req.userInfo!;

      // Run all 5 upserts in parallel (each internally transactional)
      const [
        farmerDairyPlantationId,
        plantationManagementId,
        verificationId,
        landMappingId,
        farmerDocumentationId,
      ] = await Promise.all([
        upsertFarmerDiaryPlantationDetails(db, input.FarmerDairyPlantationDetails, ui),
        upsertPlantationManagement(db, input.PlantationMangement, ui),
        upsertComplianceVerification(db, input.ComplianceVerification, ui),
        upsertFarmerLandMapping(db, input.FarmerLandMapping, ui),
        upsertFarmerDocumentation(db, input.FarmerDocumentation, ui),
      ]);

      sendSuccess(res, {
        farmerDairyPlantationId,
        plantationManagementId,
        verificationId,
        landMappingId,
        farmerDocumentationId,
        message: 'Farmer Dairy data synced successfully.',
      });
    } catch (err) {
      next(err);
    }
  });

  return router;
}
