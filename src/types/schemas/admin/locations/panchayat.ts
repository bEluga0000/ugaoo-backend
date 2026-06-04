import { z } from 'zod'
import { DeleteRequestSchema, FilterLocationBaseSchema, IdRequestSchema } from '../../common'

// ✅ FIND PANCHAYAT QUERY SCHEMA
export const FindPanchayatQuerySchema = FilterLocationBaseSchema

export type FindPanchayatQuery = z.infer<typeof FindPanchayatQuerySchema>

// ✅ PANCHAYAT RESPONSE SCHEMA
export const PanchayatResponseSchema = z.object({
  id: z.string(),
  name: z.string(),
  mbtShow: z.string().optional(),
  isActive: z.boolean(),
})

export type PanchayatResponse = z.infer<typeof PanchayatResponseSchema>

// ✅ GET ONE PANCHAYAT SCHEMA
export const GetOnePanchayatQuerySchema = IdRequestSchema

export type GetOnePanchayatQuery = z.infer<typeof GetOnePanchayatQuerySchema>

// ✅ PANCHAYAT ONE RESPONSE SCHEMA
export const PanchayatOneResponseSchema = z.object({
  id: z.string(),
  name: z.string(),
  block: z.string().nullable(),
  blockCode: z.string().nullable(),
  state: z.string().nullable(),
  stateCode: z.string().nullable(),
  mbt: z.string().nullable(),
  mbtCode: z.string().nullable(),
  district: z.string().nullable(),
  districtCode: z.string().nullable(),
})

export type PanchayatOneResponse = z.infer<typeof PanchayatOneResponseSchema>

// ✅ CREATE PANCHAYAT SCHEMA
export const CreatePanchayatSchema = z.object({
  name: z.string().min(1, 'Panchayat name is required').trim(),
  mbt: z.string().min(1, 'MBT code is required'),
})

export type CreatePanchayatInput = z.infer<typeof CreatePanchayatSchema>

// ✅ UPDATE PANCHAYAT SCHEMA
export const UpdatePanchayatSchema = CreatePanchayatSchema.extend({
  id: z.string(),
})

export type UpdatePanchayatInput = z.infer<typeof UpdatePanchayatSchema>

// ✅ DELETE PANCHAYAT SCHEMA
export const DeletePanchayatSchema = DeleteRequestSchema

export type DeletePanchayatInput = z.infer<typeof DeletePanchayatSchema>

// ✅ BULK UPLOAD PANCHAYAT SCHEMA
export const BulkPanchayatRowSchema = z.object({
  __rowNumber: z.number(),
  __uiStatus: z.enum(['VALID', 'INVALID']),
  __uiError: z.string().optional(),
  mbt: z.string().min(1, 'MBT is required'),
  panchayat: z.string().min(1, 'Panchayat name is required'),
})

export type BulkPanchayatRow = z.infer<typeof BulkPanchayatRowSchema>

export const BulkUploadPanchayatSchema = z.object({
  rows: z.array(BulkPanchayatRowSchema).min(1, 'At least one row is required'),
})

export type BulkUploadPanchayatInput = z.infer<typeof BulkUploadPanchayatSchema>

// ✅ BULK UPLOAD RESPONSE SCHEMA
export const BulkUploadResultRowSchema = z.object({
  __rowNumber: z.number(),
  __status: z.enum(['UPLOADED', 'INVALID']),
  __error: z.string(),
})

export const BulkUploadResponseSchema = z.object({
  rows: z.array(BulkUploadResultRowSchema),
  summary: z.object({
    total: z.number(),
    success: z.number(),
    failed: z.number(),
  }),
})

export type BulkUploadResponse = z.infer<typeof BulkUploadResponseSchema>

// ✅ COUNT RESPONSE SCHEMA
export const CountResponseSchema = z.object({
  count: z.number(),
})

export type CountResponse = z.infer<typeof CountResponseSchema>