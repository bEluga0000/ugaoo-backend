import { z } from 'zod';

// ── Shared sub-schemas ──────────────────────────────────────────────────────

const multiSelectValueSchema = z.object({
  entityType: z.string(),
  entityValue: z.string(),
});

const otherTextSchema = z.object({
  id: z.string().optional(),
  questionId: z.string(),
  response: z.string(),
  plotId: z.string().optional(),
});

// ── Common ──────────────────────────────────────────────────────────────────

export const lvCandidateGetSchema = z.object({
  candidateId: z.string().min(1),
  plotId: z.string().optional(),
});
export type LvCandidateGetInput = z.infer<typeof lvCandidateGetSchema>;

// ── Create / upsert schemas ─────────────────────────────────────────────────

/** Land Verification — stored in plotMasterInIndustreeDb */
export const createLandVerificationSchema = z.object({
  candidateId: z.string().min(1),
  plotId: z.string().optional(),
  distanceToHome: z.string().optional().nullable(),
  landholderName: z.string().optional().nullable(),
  farmerLandholderRelationship: z.string().optional().nullable(),
  landSurveyNumber: z.string().optional().nullable(),
  otherTexts: z.array(otherTextSchema).optional(),
  addNewMultiSelect: z.array(multiSelectValueSchema).optional(),
  inactiveMultiSelect: z.array(z.string()).optional(),
  activeMultiSelect: z.array(z.string()).optional(),
});
export type CreateLandVerificationInput = z.infer<typeof createLandVerificationSchema>;

/** Land Assessment */
export const createLandAssessmentSchema = z.object({
  candidateId: z.string().min(1),
  plotId: z.string().optional(),
  topography: z.string().optional().nullable(),
  landform: z.string().optional().nullable(),
  soilType: z.string().optional().nullable(),
  soilColor: z.string().optional().nullable(),
  soilCondition: z.string().optional().nullable(),
  irrigationAvailable: z.string().optional().nullable(),
  villageOrginizationStatus: z.string().optional().nullable(),
  villageOrginizationName: z.string().optional().nullable(),
  landOwnershipType: z.string().optional().nullable(),
  selectedBambooPlantationLand: z.string().optional().nullable(),
  howMuchPlantationLandSelected: z.string().optional().nullable(),
  plantationLandType: z.string().optional().nullable(),
  addNewMultiSelect: z.array(multiSelectValueSchema).optional(),
  inactiveMultiSelect: z.array(z.string()).optional(),
  activeMultiSelect: z.array(z.string()).optional(),
});
export type CreateLandAssessmentInput = z.infer<typeof createLandAssessmentSchema>;

/** Land Mapping */
export const createLandMappingSchema = z.object({
  candidateId: z.string().min(1),
  plotId: z.string().optional(),
  landMappingId: z.string().optional().nullable(),
  landAreaAcres: z.number().optional().nullable(),
  geoFence: z.string().optional().nullable(),
  location: z.string().optional().nullable(),
  altitude: z.number().optional().nullable(),
  landPhotoUrl: z.string().optional().nullable(),
  landPhoto: z.string().optional().nullable(),
});
export type CreateLandMappingInput = z.infer<typeof createLandMappingSchema>;

/** Land Assessment Result */
export const createLandAssessmentResultSchema = z.object({
  candidateId: z.string().min(1),
  plotId: z.string().optional(),
  totalScore: z.string().optional().nullable(),
  suitableForBamboo: z.string().optional().nullable(),
  remarks: z.string().optional().nullable(),
});
export type CreateLandAssessmentResultInput = z.infer<typeof createLandAssessmentResultSchema>;

/** Sync — all four forms at once */
export const syncLandVerificationSchema = z.object({
  landVerification: createLandVerificationSchema.optional(),
  landAssessment: createLandAssessmentSchema.optional(),
  landMapping: createLandMappingSchema.optional(),
  landAssessmentResult: createLandAssessmentResultSchema.optional(),
});
export type SyncLandVerificationInput = z.infer<typeof syncLandVerificationSchema>;

// ── Bulk update ─────────────────────────────────────────────────────────────

const lvBulkRowSchema = z.object({
  __rowNumber: z.number(),
  __uiStatus: z.string().optional(),
  __uiError: z.string().optional().nullable(),
  farmerId: z.string(),
  plotName: z.string().optional().nullable(),
  topography: z.string().optional().nullable(),
  landform: z.string().optional().nullable(),
  soilType: z.string().optional().nullable(),
  soilColor: z.string().optional().nullable(),
  soilCondition: z.string().optional().nullable(),
  irrigationAvailable: z.string().optional().nullable(),
  irrigationSource: z.array(multiSelectValueSchema).optional(),
  villageOrganisation: z.string().optional().nullable(),
  nameOfVillageOrganisation: z.string().optional().nullable(),
  landOwnershipType: z.string().optional().nullable(),
  howMuchLand: z.string().optional().nullable(),
  plantationLandSelected: z.string().optional().nullable(),
  distanceBetweenPlantationLandAndHomeLand: z.string().optional().nullable(),
  farmerLandholderRelationship: z.string().optional().nullable(),
  landSurveyNumber: z.string().optional().nullable(),
  landArea: z.string().optional().nullable(),
  totalScore: z.string().optional().nullable(),
  bambooLandSuitability: z.string().optional().nullable(),
  remarks: z.string().optional().nullable(),
});
export type LvBulkRow = z.infer<typeof lvBulkRowSchema>;

export const lvBulkUpdateSchema = z.object({
  rows: z.array(lvBulkRowSchema),
});
export type LvBulkUpdateInput = z.infer<typeof lvBulkUpdateSchema>;
