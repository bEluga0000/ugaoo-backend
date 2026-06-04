// ── ZOD SCHEMAS ──────────────────────────────────────────────────

import z from "zod";

/**
 * Schema for creating a new user profile
 */
export const CreateUserProfileSchema = z.object({
    userid: z
        .string(),

    firstname: z
        .string()
        .min(1, 'Full name is required')
        .min(2, 'Full name must be at least 2 characters')
        .max(100, 'FUll name must not exceed 100 characters'),

    department: z
        .string()
        .max(100, 'Department must not exceed 100 characters')
        .optional()
        .nullable(),

    designation: z
        .string()
        .max(100, 'Designation must not exceed 100 characters')
        .optional()
        .nullable(),

    crpid: z
        .string()
        .max(50, 'CRP ID must not exceed 50 characters')
        .optional()
        .nullable(),


    location: z
        .string()
        .optional()
        .nullable(),

})

/**
 * Schema for updating user profile
 * All fields are optional for PATCH requests
 */
export const UpdateUserProfileSchema = CreateUserProfileSchema.partial()



export type CreateUserProfileInput = z.infer<typeof CreateUserProfileSchema>
export type UpdateUserProfileInput = z.infer<typeof UpdateUserProfileSchema>