// ── ZOD SCHEMAS ──────────────────────────────────────────────────

import z from "zod"
import { FilterLocationBaseSchema } from "@/types/schemas/common"

export const CreateStaffSchema = z.object({
    firstName: z
        .string()
        .min(1, 'First name is required')
        .min(2, 'First name must be at least 2 characters'),

    phone: z
        .string()
        .min(10, 'Phone must be at least 10 digits')
        .max(10, 'Phone must be exactly 10 digits')
        .regex(/^\d+$/, 'Phone must contain only digits'),

    email: z
        .string()
        .email('Invalid email address'),

    department: z
        .string()
        .min(1, 'Department is required'),

    designation: z
        .string()
        .min(1, 'Designation is required'),

    project: z
        .string()
        .optional(),

    state: z
        .string()
        .optional()
        .nullable(),

    district: z
        .string()
        .optional()
        .nullable(),

    block: z
        .string()
        .optional()
        .nullable(),

    mbt: z
        .string()
        .max(50)
        .optional()
        .nullable(),

    panchayat: z
        .string()
        .optional()
        .nullable(),

    village: z
        .string()
        .optional()
        .nullable(),
})

export type CreateStaffInput = z.infer<typeof CreateStaffSchema>

export interface CreateStaffResponseDto {
    staffId: string
    crpId: string | null
    designation: string
}

export const UpdateStaffSchema = CreateStaffSchema.partial().extend({
    staffId: z.string(),
})

export type UpdateStaffInput = z.infer<typeof UpdateStaffSchema>

export const ListStaffQuerySchema = FilterLocationBaseSchema.extend({
    project: z.string().optional(),
    dep: z.string().optional(),
    des: z.string().optional(),
    search: z.string().optional(),
})

export type ListStaffQuery = z.infer<typeof ListStaffQuerySchema>

export const LatestCrpQuerySchema = z.object({
    designation: z.string(),
    state: z.string(),
    district: z.string(),
    block: z.string(),
    mbt: z.string(),
})

export type LatestCrpQuery = z.infer<typeof LatestCrpQuerySchema>