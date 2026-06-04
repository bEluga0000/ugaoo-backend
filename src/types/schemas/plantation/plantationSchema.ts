import { z } from 'zod/v4';

// ── Shared ────────────────────────────────────────────────────────────────────

const multiselectItem = z.object({
  entityType: z.string(),
  entityValue: z.string(),
});

// ── Land Preparation ─────────────────────────────────────────────────────────

export const AddLandPreparationSchema = z.object({
  candidateId: z.string(),
  plotId: z.string(),
  landCleaned: z.string().nullish(),
  landLevelledOrTerraced: z.string().nullish(),
  pitSpacingAsPerGuidelines: z.string().nullish(),
  pitDiggingMethod: z.string().nullish(),
  pitDiggingMonth: z.string().nullish(),
  pitSpacingDistance: z.union([z.string(), z.number()]).nullish(),
  preparedLandPhoto: z.string().nullish(),
});
export type AddLandPreparationInput = z.infer<typeof AddLandPreparationSchema>;

export const UpdateLandPreparationSchema = AddLandPreparationSchema.extend({
  id: z.string(),
});
export type UpdateLandPreparationInput = z.infer<typeof UpdateLandPreparationSchema>;

export const GetLandPreparationSchema = z.object({
  candidateId: z.string(),
  plotId: z.string(),
});

export const GetLandPreparationByIdSchema = z.object({
  id: z.string(),
  candidateId: z.string(),
  plotId: z.string(),
});

// ── Plantation Details ────────────────────────────────────────────────────────

export const AddPlantationDetailsSchema = z.object({
  candidateId: z.string(),
  plotId: z.string(),
  saplingsReceived: z.number().int().nullish(),
  plantationCompleted: z.string().nullish(),
  plantationNotCompletedReason: z.string().nullish(),
  numberOfSaplingsPlanted: z.number().int().nullish(),
  saplingsAlive: z.number().int().nullish(),
  fertilizerApplied: z.string().nullish(),
  chemicalName: z.string().nullish(),
  vermicompostQuantityKg: z.string().nullish(),
  cowDungManureQuantityKg: z.string().nullish(),
  jeevamrutamQuantityKg: z.string().nullish(),
  chemicalQuantityKg: z.string().nullish(),
  fertilizerPerSapling: z.string().nullish(),
  bambooPlantationType: z.string().nullish(),
  plantSpacing: z.string().nullish(),
  plantationStartDate: z.string().nullish(),
  plantationEndDate: z.string().nullish(),
  plantationDate: z.string().nullish(),
  plantationRating: z.string().nullish(),
  plantationLocation: z.string().nullish(),
  farmerStatus: z.string().nullish(),
  farmerDropoutReason: z.string().nullish(),
  plantationPhoto: z.string().nullish(),
  pitSize: z.string().nullish(),
  speciesPlanted: z.array(multiselectItem).nullish(),
  fertilizerType: z.array(multiselectItem).nullish(),
});
export type AddPlantationDetailsInput = z.infer<typeof AddPlantationDetailsSchema>;

export const UpdatePlantationDetailsSchema = AddPlantationDetailsSchema.extend({
  id: z.string(),
});
export type UpdatePlantationDetailsInput = z.infer<typeof UpdatePlantationDetailsSchema>;

export const GetPlantationDetailsSchema = z.object({
  candidateId: z.string(),
  plotId: z.string(),
});

export const GetPlantationDetailsByIdSchema = z.object({
  id: z.string(),
  candidateId: z.string(),
  plotid: z.string(),
});

// Sync (create land prep + plantation details in one call)
export const SyncPlantationSchema = z.object({
  landPreparation: AddLandPreparationSchema.nullish(),
  plantationDetails: AddPlantationDetailsSchema.nullish(),
});
export type SyncPlantationInput = z.infer<typeof SyncPlantationSchema>;

// Bulk pre-plantation
export const PrePlantationBulkRowSchema = z.object({
  __rowNumber: z.number(),
  __uiStatus: z.enum(['VALID', 'INVALID']).optional(),
  __uiError: z.string().nullish(),
  farmerId: z.string(),
  plotName: z.string().nullish(),
  landCleaned: z.string().nullish(),
  landLevelledOrTerraced: z.string().nullish(),
  pitSpacingAsPerGuidelines: z.string().nullish(),
  pitDiggingMethod: z.string().nullish(),
  pitDiggingMonth: z.string().nullish(),
  pitSpacingDistance: z.union([z.string(), z.number()]).nullish(),
  preparedLandPhoto: z.string().nullish(),
});
export const PrePlantationBulkSchema = z.object({ rows: z.array(PrePlantationBulkRowSchema) });
export type PrePlantationBulkInput = z.infer<typeof PrePlantationBulkSchema>;
export type PrePlantationBulkRowInput = z.infer<typeof PrePlantationBulkRowSchema>;

// Bulk plantation evaluation
export const PlantationEvalBulkRowSchema = z.object({
  __rowNumber: z.number(),
  __uiStatus: z.enum(['VALID', 'INVALID']).optional(),
  __uiError: z.string().nullish(),
  farmerId: z.string(),
  plotName: z.string().nullish(),
  saplingsReceived: z.number().int().nullish(),
  plantationCompleted: z.string().nullish(),
  plantationNotCompletedReason: z.string().nullish(),
  numberOfSaplingsPlanted: z.number().int().nullish(),
  saplingsAlive: z.number().int().nullish(),
  fertilizerApplied: z.string().nullish(),
  chemicalName: z.string().nullish(),
  vermicompostQuantityKg: z.string().nullish(),
  cowDungManureQuantityKg: z.string().nullish(),
  jeevamrutamQuantityKg: z.string().nullish(),
  chemicalQuantityKg: z.string().nullish(),
  fertilizerPerSapling: z.string().nullish(),
  bambooPlantationType: z.string().nullish(),
  plantSpacing: z.string().nullish(),
  plantationStartDate: z.string().nullish(),
  plantationEndDate: z.string().nullish(),
  plantationDate: z.string().nullish(),
  plantationRating: z.string().nullish(),
  plantationFarmerStatus: z.string().nullish(),
  farmerDropoutReason: z.string().nullish(),
  speciesPlanted: z.array(multiselectItem).nullish(),
  landFertilizerType: z.array(multiselectItem.extend({ entityValue: z.string() })).nullish(),
});
export const PlantationEvalBulkSchema = z.object({ rows: z.array(PlantationEvalBulkRowSchema) });
export type PlantationEvalBulkInput = z.infer<typeof PlantationEvalBulkSchema>;
export type PlantationEvalBulkRowInput = z.infer<typeof PlantationEvalBulkRowSchema>;

// ── Plantation Monitoring ─────────────────────────────────────────────────────

export const AddMonitoringSchema = z.object({
  candidateId: z.string(),
  plantationid: z.string(),
  plotid: z.string().nullish(),
  visitDate: z.string().nullish(),
  avgSaplingHeight: z.union([z.string(), z.number()]).nullish(),
  newShootsAppeared: z.string().nullish(),
  avgNewShootsCount: z.union([z.string(), z.number()]).nullish(),
  plantsSurvived: z.number().int().nullish(),
  saplingMortality: z.string().nullish(),
  mortalityCount: z.number().int().nullish(),
  receivedReplacementSaplings: z.string().nullish(),
  replacementSaplingsCount: z.number().int().nullish(),
  plantationCondition: z.string().nullish(),
  plantationFollowupPhoto: z.string().nullish(),
  farmerInterested: z.string().nullish(),
  performanceRating: z.string().nullish(),
  hasIrrigationSupport: z.string().nullish(),
  havePlotInterCrop: z.string().nullish(),
  plantProtectionAction: z.string().nullish(),
  farmerStatus: z.string().nullish(),
  location: z.string().nullish(),
  dropoutReason: z.string().nullish(),
  addNewMultiSelect: z.array(multiselectItem).nullish(),
});
export type AddMonitoringInput = z.infer<typeof AddMonitoringSchema>;

export const UpdateMonitoringSchema = AddMonitoringSchema.extend({
  id: z.string(),
});
export type UpdateMonitoringInput = z.infer<typeof UpdateMonitoringSchema>;

export const GetMonitoringSchema = z.object({
  candidateId: z.string(),
  plantationEvaluationId: z.string(),
});

export const GetMonitoringYearSchema = z.object({
  candidateId: z.string(),
  plotid: z.string(),
});

// Bulk monitoring
export const MonitoringBulkRowSchema = z.object({
  __rowNumber: z.number(),
  __uiStatus: z.enum(['VALID', 'INVALID']).optional(),
  __uiError: z.string().nullish(),
  farmerId: z.string(),
  plotName: z.string().nullish(),
  visitDate: z.string().nullish(),
  avgSaplingHeight: z.union([z.string(), z.number()]).nullish(),
  newShootsAppeared: z.string().nullish(),
  avgNewShootsCount: z.union([z.string(), z.number()]).nullish(),
  plantsSurvived: z.number().int().nullish(),
  saplingMortality: z.string().nullish(),
  mortalityCount: z.number().int().nullish(),
  receivedReplacementSaplings: z.string().nullish(),
  replacementSaplingsCount: z.number().int().nullish(),
  plantationCondition: z.string().nullish(),
  farmerInterested: z.string().nullish(),
  performanceRating: z.string().nullish(),
  hasIrrigationSupport: z.string().nullish(),
  havePlotInterCrop: z.string().nullish(),
  plantProtectionAction: z.string().nullish(),
  farmerStatus: z.string().nullish(),
  location: z.string().nullish(),
  dropoutReason: z.string().nullish(),
});
export const MonitoringBulkSchema = z.object({ rows: z.array(MonitoringBulkRowSchema) });
export type MonitoringBulkInput = z.infer<typeof MonitoringBulkSchema>;
export type MonitoringBulkRowInput = z.infer<typeof MonitoringBulkRowSchema>;
