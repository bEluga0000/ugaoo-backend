/**
 * Farmer Diary Zod schemas — covers all 5 submodules:
 * FarmerDiaryPlantationDetails, PlantationManagement, ComplianceVerification,
 * FarmerLandMapping, FarmerDocumentation, and the sync wrapper.
 */

import { z } from 'zod';

// ── Common ─────────────────────────────────────────────────────────────────

const MultiselectItemSchema = z.object({
  entityType: z.string(),
  entityValue: z.string(),
});

// ── GET input ─────────────────────────────────────────────────────────────

export const FarmerDiaryGetSchema = z.object({
  candidateId: z.string().min(1, 'candidateId is required'),
  plotId: z.string().min(1, 'plotId is required'),
  plantationEvaluationId: z.string().min(1, 'plantationEvaluationId is required'),
});
export type FarmerDiaryGetInput = z.infer<typeof FarmerDiaryGetSchema>;

export const PlantationDetailsGetForDiarySchema = z.object({
  candidateId: z.string().min(1, 'candidateId is required'),
  plotId: z.string().min(1, 'plotId is required'),
});
export type PlantationDetailsGetForDiaryInput = z.infer<typeof PlantationDetailsGetForDiarySchema>;

// ── Create: FarmerDiaryPlantationDetails ──────────────────────────────────

export const FarmerDiaryPlantationDetailsCreateSchema = z.object({
  candidateId: z.string().min(1),
  plotId: z.string().min(1),
  plantationEvaluationId: z.string().min(1),
  yearOfPlantation: z.number().nullish(),
  alivePlantCount: z.number().nullish(),
  plantSpacing: z.string().nullish(),
  avgCulmCount: z.number().nullish(),
  avgCulmHeight: z.number().nullish(),
  otherFertilizerName: z.string().nullish(),
  addNewMultiSelect: z.array(MultiselectItemSchema).nullish(),
});
export type FarmerDiaryPlantationDetailsCreateInput = z.infer<
  typeof FarmerDiaryPlantationDetailsCreateSchema
>;

// ── Create: PlantationManagement ──────────────────────────────────────────

export const PlantationManagementCreateSchema = z.object({
  candidateId: z.string().min(1),
  plotId: z.string().min(1),
  plantationEvaluationId: z.string().min(1),
  waterDrainageAvailable: z.string().nullish(),
  diseaseObserved: z.string().nullish(),
  diseaseControlMeasures: z.string().nullish(),
  fireIncidentOccured: z.string().nullish(),
  fireControlMeasures: z.string().nullish(),
  addNewMultiSelect: z.array(MultiselectItemSchema).nullish(),
});
export type PlantationManagementCreateInput = z.infer<typeof PlantationManagementCreateSchema>;

// ── Create: ComplianceVerification ────────────────────────────────────────

export const ComplianceVerificationCreateSchema = z.object({
  candidateId: z.string().min(1),
  plotId: z.string().min(1),
  plantationEvaluationId: z.string().min(1),
  isProtectedForestArea: z.string().nullish(),
  protectedAreaName: z.string().nullish(),
  isHeritageSiteNearby: z.string().nullish(),
  heritageSiteNames: z.string().nullish(),
  heritageSiteDistanceKm: z.string().nullish(),
  isForestAdjoining: z.string().nullish(),
  forestDistance: z.string().nullish(),
  isWaterBodyAdjoining: z.string().nullish(),
  waterBodyDistance: z.string().nullish(),
  isThreatenedEcosystemNearby: z.string().nullish(),
  threatenedEcosystemName: z.string().nullish(),
  hasRETSpecies: z.string().nullish(),
  retPlantSpecies: z.string().nullish(),
  retAnimalSpecies: z.string().nullish(),
  retBirdSpecies: z.string().nullish(),
  addNewMultiSelect: z.array(MultiselectItemSchema).nullish(),
});
export type ComplianceVerificationCreateInput = z.infer<typeof ComplianceVerificationCreateSchema>;

// ── Create: FarmerLandMapping ─────────────────────────────────────────────

export const FarmerLandMappingCreateSchema = z.object({
  candidateId: z.string().min(1),
  plotId: z.string().min(1),
  plantationEvaluationId: z.string().min(1),
  landAreaAcres: z.number().nullish(),
  location: z.string().nullish(),
  altitude: z.number().nullish(),
  landPhoto: z.string().nullish(),
});
export type FarmerLandMappingCreateInput = z.infer<typeof FarmerLandMappingCreateSchema>;

// ── Create: FarmerDocumentation ───────────────────────────────────────────

export const FarmerDocumentationCreateSchema = z.object({
  candidateId: z.string().min(1),
  plotId: z.string().min(1),
  plantationEvaluationId: z.string().min(1),
  isFSCDeclarationSubmitted: z.string().nullish(),
  hasMBTMembershipCertificate: z.string().nullish(),
});
export type FarmerDocumentationCreateInput = z.infer<typeof FarmerDocumentationCreateSchema>;

// ── Sync wrapper ──────────────────────────────────────────────────────────

export const FarmerDairySyncSchema = z.object({
  FarmerDairyPlantationDetails: FarmerDiaryPlantationDetailsCreateSchema,
  PlantationMangement: PlantationManagementCreateSchema,
  ComplianceVerification: ComplianceVerificationCreateSchema,
  FarmerLandMapping: FarmerLandMappingCreateSchema,
  FarmerDocumentation: FarmerDocumentationCreateSchema,
});
export type FarmerDairySyncInput = z.infer<typeof FarmerDairySyncSchema>;
