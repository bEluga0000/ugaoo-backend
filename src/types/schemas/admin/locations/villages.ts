import { z } from 'zod'
import { DeleteRequestSchema, FilterLocationBaseSchema } from '../../common'

// ✅ FIND VILLAGE QUERY SCHEMA
export const FindVillageQuerySchema = FilterLocationBaseSchema

export type FindVillageQuery = z.infer<typeof FindVillageQuerySchema>

// ✅ VILLAGE RESPONSE SCHEMA
export const VillageResponseSchema = z.object({
    id: z.string(),
    name: z.string(),
    grampanchayat: z.string().nullable(),
    isActive: z.boolean(),
})

export type VillageResponse = z.infer<typeof VillageResponseSchema>

// ✅ VILLAGE One RESPONSE SCHEMA
export const VillageOneResponseSchema = z.object({
    id: z.string(),
    name: z.string(),
    grampanchayat: z.string(),
    grampanchayatId: z.string(),
    block:z.string(),
    blockCode: z.string(),
    state: z.string(),
    stateCode: z.string(),
    mbt:z.string(),
    mbtCode: z.string(),
    district: z.string(),
    districtCode: z.string(),
})

export type VillageOneResponse = z.infer<typeof VillageOneResponseSchema>

// ✅ CREATE VILLAGE SCHEMA
export const CreateVillageSchema = z.object({
    name: z.string().min(1, 'Village name is required').trim(),
    gramPanchayathId: z.string(),
})

export type CreateVillageInput = z.infer<typeof CreateVillageSchema>

// ✅ UPDATE VILLAGE SCHEMA
export const UpdateVillageSchema = CreateVillageSchema.extend({
    id: z.string(),
})

export type UpdateVillageInput = z.infer<typeof UpdateVillageSchema>

// ✅ DELETE VILLAGE SCHEMA
export const DeleteVillageSchema = DeleteRequestSchema

export type DeleteVillageInput = z.infer<typeof DeleteVillageSchema>

// ✅ COUNT RESPONSE SCHEMA
export const CountResponseSchema = z.object({
    count: z.number(),
})

export type CountResponse = z.infer<typeof CountResponseSchema>