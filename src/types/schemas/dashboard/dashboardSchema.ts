import { z } from 'zod';

// ── Base filter shared by nearly every dashboard endpoint ─────────────────────

export const BaseFilterSchema = z.object({
  state:               z.string().optional(),
  district:            z.string().optional(),
  block:               z.string().optional(),
  mbt:                 z.string().optional(),
  panchayat:           z.string().optional(),
  village:             z.string().optional(),
  project:             z.string().optional(),
  caste:               z.string().optional(),
  totalHouseholdIncome:z.string().optional(),
  sourceOfIncome:      z.string().optional(),
  startDate:           z.string().optional(),
  endDate:             z.string().optional(),
});

export type BaseFilter = z.infer<typeof BaseFilterSchema>;

// Most endpoints share the exact same filter shape ─────────────────────────────

export const FarmerCountSchema             = BaseFilterSchema;
export const DashboardFilterSchema         = BaseFilterSchema;
export const LandVerificationFilterSchema  = BaseFilterSchema;
export const LandMappingListFilterSchema   = BaseFilterSchema;
export const SoilSampleFilterSchema        = BaseFilterSchema;
export const PlantationFilterSchema        = BaseFilterSchema;
export const PlantationPendingFilterSchema = BaseFilterSchema;

export type FarmerCountFilter             = BaseFilter;
export type DashboardFilter               = BaseFilter;
export type LandVerificationFilter        = BaseFilter;
export type LandMappingListFilter         = BaseFilter;
export type SoilSampleFilter              = BaseFilter;
export type PlantationFilter              = BaseFilter;
export type PlantationPendingFilter       = BaseFilter;
