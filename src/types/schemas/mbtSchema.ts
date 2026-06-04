import z from "zod";
import { DeleteRequestSchema, FilterLocationBaseSchema } from "./common";

// ✅ Location response
export const MBTResponseSchema = z.object({
    id: z.string(),
    stateShow: z.string(),
    districtShow: z.string(),
    blockShow: z.string(),
    isActive: z.boolean(),
    mbt: z.string(),
    mbtcode: z.string()
});

export type MBTResponse = z.infer<typeof MBTResponseSchema>;

// ✅ Shared filter input
export const MBTQuerySchema = FilterLocationBaseSchema

export type MBTQuery = z.infer<typeof MBTQuerySchema>;

// ✅ Delete location
export const DeleteMBTQuerySchema = DeleteRequestSchema

export type DeleteMBTQuery = z.infer<typeof DeleteMBTQuerySchema>;

// ✅ Create location (MBT)
export const CreateMBTQuerySchema = z.object({
    mbt: z.string().min(1, 'MBT name is required').trim(),
    mbtCode: z.string().min(1, 'MBT code is required').trim().toUpperCase(),
    stateCode: z.string().min(1, 'State code is required'),
    districtCode: z.string().min(1, 'District code is required'),
    blockCode: z.string().min(1, 'Block code is required'),
});

export type CreateMBTQuery = z.infer<typeof CreateMBTQuerySchema>;

export const UpdateMBTQuerySchema = CreateMBTQuerySchema.extend({
    id: z.string(),
})

export type UpdateMBTQuery = z.infer<typeof UpdateMBTQuerySchema>

// find one mbt response
export const FindONeMBTResponseSchema = z.object({
    id: z.string(),
    state: z.string(),
    stateCode: z.string(),
    district: z.string(),
    districtCode: z.string(),
    block: z.string(),
    blockCode: z.string(),
    mbt: z.string(),
    mbtCode: z.string(),
    isActive: z.boolean(),
})
export type FindOneMBTResponse = z.infer<typeof FindONeMBTResponseSchema>

