/**
 * Zod schemas for the soil samples module.
 * Covers collection, test report, sync, and bulk-update operations.
 */

import { z } from 'zod';

// ── Soil Sample Collection ────────────────────────────────────────────────────

export const AddSoilSampleCollectionSchema = z.object({
  candidateId: z.string().min(1),
  plotId: z.string().min(1),
  landSurveyNumber: z.string().nullish(),
  soilColor: z.string().nullish(),        // entity ID → batch-converted to refDataCode in service
  soilSampleDate: z.string().nullish(),
  hasCropLastSeason: z.string().nullish(), // entity ID → batch-converted to refDataCode in service
  cropGrown: z.string().nullish(),
  soilSamplePhoto: z.string().nullish(),
});
export type AddSoilSampleCollectionInput = z.infer<typeof AddSoilSampleCollectionSchema>;

export const UpdateSoilSampleCollectionSchema = z.object({
  id: z.string().min(1),
  candidateId: z.string().min(1),
  plotId: z.string().min(1),
  landSurveyNumber: z.string().nullish(),
  soilColor: z.string().nullish(),
  soilSampleDate: z.string().nullish(),
  hasCropLastSeason: z.string().nullish(),
  cropGrown: z.string().nullish(),
  soilSamplePhoto: z.string().nullish(),
});
export type UpdateSoilSampleCollectionInput = z.infer<typeof UpdateSoilSampleCollectionSchema>;

// ── Soil Test Report ─────────────────────────────────────────────────────────

export const AddSoilTestReportSchema = z.object({
  candidateId: z.string().min(1),
  plotId: z.string().min(1),
  landSurveyNumber: z.string().nullish(),
  aboveGroundBiomass: z.string().nullish(),
  belowGroundBiomass: z.string().nullish(),
  soilOrganicCarbon: z.string().nullish(),
  netPrimaryProductivity: z.string().nullish(),
  pH: z.string().nullish(),
  soilMoisture: z.string().nullish(),
  organicMatter: z.string().nullish(),
  nitrogen: z.string().nullish(),
  phosphorous: z.string().nullish(),
  potassium: z.string().nullish(),
  soilTestReportPhoto: z.string().nullish(),
});
export type AddSoilTestReportInput = z.infer<typeof AddSoilTestReportSchema>;

export const UpdateSoilTestReportSchema = z.object({
  id: z.string().min(1),
  candidateId: z.string().min(1),
  plotId: z.string().min(1),
  landSurveyNumber: z.string().nullish(),
  aboveGroundBiomass: z.string().nullish(),
  belowGroundBiomass: z.string().nullish(),
  soilOrganicCarbon: z.string().nullish(),
  netPrimaryProductivity: z.string().nullish(),
  pH: z.string().nullish(),
  soilMoisture: z.string().nullish(),
  organicMatter: z.string().nullish(),
  nitrogen: z.string().nullish(),
  phosphorous: z.string().nullish(),
  potassium: z.string().nullish(),
  soilTestReportPhoto: z.string().nullish(),
});
export type UpdateSoilTestReportInput = z.infer<typeof UpdateSoilTestReportSchema>;

// ── Sync (collection + test report together) ─────────────────────────────────

export const SyncSoilSamplesSchema = z.object({
  soilSampleCollection: AddSoilSampleCollectionSchema,
  soilTestReport: AddSoilTestReportSchema,
});
export type SyncSoilSamplesInput = z.infer<typeof SyncSoilSamplesSchema>;

// ── Bulk update – collection ──────────────────────────────────────────────────

const BulkCollectionRowSchema = z.object({
  __rowNumber: z.number(),
  __uiStatus: z.enum(['VALID', 'INVALID']).optional(),
  __uiError: z.string().optional(),
  farmerId: z.string().min(1),
  plotName: z.string().min(1),
  collectionDate: z.string().optional(),
  cropGrownLastSeason: z.string().optional(), // entity ID → refDataCode in service
  cropName: z.string().optional(),
});

export const BulkUpdateCollectionSchema = z.object({
  rows: z.array(BulkCollectionRowSchema),
});
export type BulkUpdateCollectionInput = z.infer<typeof BulkUpdateCollectionSchema>;
export type BulkCollectionRow = z.infer<typeof BulkCollectionRowSchema>;

// ── Bulk update – test report ─────────────────────────────────────────────────

const BulkTestReportRowSchema = z.object({
  __rowNumber: z.number(),
  __uiStatus: z.enum(['VALID', 'INVALID']).optional(),
  __uiError: z.string().optional(),
  farmerId: z.string().min(1),
  plotName: z.string().min(1),
  aboveGroundBiomass: z.number().optional(),
  belowGroundBiomass: z.number().optional(),
  soilOrganicCarbon: z.number().optional(),
  netPrimaryProductivity: z.number().optional(),
  pH: z.number().optional(),
  soilMoisture: z.number().optional(),
  organicMatter: z.number().optional(),
  nitrogen: z.number().optional(),
  phosphorous: z.number().optional(),
  potassium: z.number().optional(),
});

export const BulkUpdateTestReportSchema = z.object({
  rows: z.array(BulkTestReportRowSchema),
});
export type BulkUpdateTestReportInput = z.infer<typeof BulkUpdateTestReportSchema>;
export type BulkTestReportRow = z.infer<typeof BulkTestReportRowSchema>;
