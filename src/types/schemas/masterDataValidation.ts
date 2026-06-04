import { z } from 'zod'
import { getDataGroupIdStrings } from '../../constants/dataGroup'

// ✅ SEARCH BY TYPE SCHEMA
export const SearchBySchema = z.enum(['id', 'name', 'code'])
export type SearchBy = z.infer<typeof SearchBySchema>

// ✅ MASTER DATA VALIDATION RESPONSE SCHEMA
export const MasterDataValidationResponseSchema = z.object({
  id: z.string().min(1, 'ID is required'),
  name: z.string().min(1, 'Name is required'),
  code: z.string().min(1, 'Code is required'),
})

export type MasterDataValidation = z.infer<typeof MasterDataValidationResponseSchema>

// ✅ SINGLE VALIDATION REQUEST SCHEMA - WITH DataGroupCode
export const MasterDataValidationRequestSchema = z.object({
  searchValue: z.string().min(1, 'Search value is required'),
  fieldName: z.string().min(1, 'Field name is required'),
  dataGroupId: z.enum(getDataGroupIdStrings()),
  searchBy: SearchBySchema.default('id'),
})

export type MasterDataValidationRequest = z.infer<typeof MasterDataValidationRequestSchema>

// ✅ BATCH VALIDATION REQUEST - USE HELPER (No repetition!)
export const MasterDataValidationBatchRequestSchema = z.array(
  MasterDataValidationRequestSchema
).min(1, 'At least one validation is required')

export type MasterDataValidationBatchRequest = z.infer<typeof MasterDataValidationBatchRequestSchema>

// ✅ BATCH VALIDATION RESPONSE SCHEMA
export const MasterDataValidationBatchResponseSchema = z.record(
  z.string(),
  MasterDataValidationResponseSchema
)

export type MasterDataValidationBatchResponse = z.infer<typeof MasterDataValidationBatchResponseSchema>