// ── ZOD SCHEMAS ──────────────────────────────────────────────────

import z from "zod"

/**
 * Schema for creating a new user address
 */
export const CreateUserAddressSchema = z.object({
    userMaster: z
        .string()
        .uuid('Invalid user ID'),

    addressLine1: z
        .string()
        .max(255, 'Address line 1 must not exceed 255 characters')
        .optional()
        .nullable(),

    addressLine2: z
        .string()
        .max(255, 'Address line 2 must not exceed 255 characters')
        .optional()
        .nullable(),

    village: z
        .string()
        .max(100, 'Village must not exceed 100 characters')
        .optional()
        .nullable(),

    town: z
        .string()
        .max(100, 'Town must not exceed 100 characters')
        .optional()
        .nullable(),

    city: z
        .string()
        .optional()
        .nullable(),

    district: z
        .string()
        .optional()
        .nullable(),

    state: z
        .string()
        .optional()
        .nullable(),

    country: z
        .string()
        .min(1, 'Country is required'),

    pincode: z
        .string()
        .max(10, 'Pincode must not exceed 10 characters')
        .optional()
        .nullable(),

    panchayat: z
        .string()
        .max(100, 'Panchayat must not exceed 100 characters')
        .optional()
        .nullable(),

    taluk: z
        .string()
        .optional()
        .nullable(),

    userAddressType: z
        .string()
        .min(1, 'Address type is required'),

    landmark: z
        .string()
        .max(255, 'Landmark must not exceed 255 characters')
        .optional()
        .nullable(),

    lattitude: z
        .number()
        .min(-90, 'Latitude must be between -90 and 90')
        .max(90, 'Latitude must be between -90 and 90')
        .optional()
        .nullable(),

    longitude: z
        .number()
        .min(-180, 'Longitude must be between -180 and 180')
        .max(180, 'Longitude must be between -180 and 180')
        .optional()
        .nullable(),

    isPrimary: z
        .boolean()
        .default(false),


    notes: z
        .string()
        .max(500, 'Notes must not exceed 500 characters')
        .optional()
        .nullable(),

    previousId: z
        .string()
        .optional()
        .nullable(),
})

/**
 * Schema for updating user address
 * All fields are optional for PATCH requests
 */
export const UpdateUserAddressSchema = CreateUserAddressSchema.partial().extend({
    updatedTenant: z
        .string()
        .uuid('Invalid updated tenant ID')
        .optional(),

    updatedUser: z
        .string()
        .uuid('Invalid updated user ID')
        .optional(),

    isVerified: z
        .boolean()
        .optional(),

    verifiedBy: z
        .string()
        .uuid('Invalid verified by user ID')
        .optional()
        .nullable(),
})

/**
 * Schema for user address response
 */
export const UserAddressResponseSchema = z.object({
    id: z.string().uuid(),
    userMaster: z.string().uuid(),
    addressLine1: z.string().optional().nullable(),
    addressLine2: z.string().optional().nullable(),
    village: z.string().optional().nullable(),
    town: z.string().optional().nullable(),
    city: z.string().optional().nullable(),
    district: z.string().optional().nullable(),
    state: z.string().optional().nullable(),
    country: z.string(),
    pincode: z.string().optional().nullable(),
    panchayat: z.string().optional().nullable(),
    taluk: z.string().optional().nullable(),
    userAddressType: z.string(),
    landmark: z.string().optional().nullable(),
    lattitude: z.number().optional().nullable(),
    longitude: z.number().optional().nullable(),
    isPrimary: z.boolean(),
    isVerified: z.boolean(),
    createdTenant: z.string(),
    createdUser: z.string(),
    updatedTenant: z.string().optional().nullable(),
    updatedUser: z.string().optional().nullable(),
    isActive: z.boolean(),
    createdDateTime: z.string(),
    updatedDateTime: z.string().optional().nullable(),
})

export type CreateUserAddressInput = z.infer<typeof CreateUserAddressSchema>
export type UpdateUserAddressInput = z.infer<typeof UpdateUserAddressSchema>
export type UserAddressResponse = z.infer<typeof UserAddressResponseSchema>