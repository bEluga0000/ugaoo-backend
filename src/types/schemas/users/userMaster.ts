import z from "zod";

// Create User schema
export const CreateUserMasterSchema = z.object({
    login: z
        .string()
        .min(3, 'Login must be at least 3 characters')
        .max(100, 'Login must not exceed 100 characters'),

    usersystemid: z
        .string()
        .min(3, 'User system ID must be at least 3 characters')
        .max(100, 'User system ID must not exceed 100 characters')
        .optional()
        .nullable(),

    password: z
        .string(),

    userType: z
        .string()
        .min(1, 'User type is required'),
    source: z
        .string()
        .optional()
        .nullable(),

    notes: z
        .string()
        .max(500, 'Notes must not exceed 500 characters')
        .optional()
        .nullable(),

    iconPic: z
        .string()
        .url('Invalid icon URL')
        .optional()
        .nullable(),

    previousId: z
        .string()
        .optional()
        .nullable(),
})

/**
 * Schema for updating user master
 * All fields are optional for PATCH requests
 */
export const UpdateUserMasterSchema = CreateUserMasterSchema.partial().extend({
    // Add fields that can only be updated
    updatedTenant: z
        .string()
        .uuid('Invalid updated tenant ID')
        .optional(),

    updatedUser: z
        .string()
        .uuid('Invalid updated user ID')
        .optional(),
})

/**
 * Schema for user master response
 */
export const UserMasterResponseSchema = z.object({
    login: z.string(),
    usersystemid: z.string().optional().nullable(),
    password: z.string(), // Never expose in real responses
    userType: z.string(),
    source: z.string().optional().nullable(),
    notes: z.string().optional().nullable(),
    iconPic: z.string().optional().nullable(),
    previousId: z.string().optional().nullable(),
})

export type CreateUserMasterInput = z.infer<typeof CreateUserMasterSchema>
export type UpdateUserMasterInput = z.infer<typeof UpdateUserMasterSchema>
export type UserMasterResponse = z.infer<typeof UserMasterResponseSchema>