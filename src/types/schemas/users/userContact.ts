// ── ZOD SCHEMAS ──────────────────────────────────────────────────

import z from "zod"

/**
 * Schema for creating a new user contact
 */
export const CreateUserContactSchema = z.object({
    userMaster: z
      .string()
      .uuid('Invalid user ID'),
  
    userContactType: z
      .string()
      .min(1, 'Contact type is required'),
  
    value: z
      .string()
      .min(1, 'Contact value is required')
      .max(255, 'Contact value must not exceed 255 characters'),
  
    isPrimaryContact: z
      .boolean()
      .default(false),
  
    notes: z
      .string()
      .max(500, 'Notes must not exceed 500 characters')
      .optional()
      .nullable(),
  
    previousId: z
      .string()
      .uuid('Invalid previous ID')
      .optional()
      .nullable(),
  })
  
  /**
   * Schema for updating user contact
   * All fields are optional for PATCH requests
   */
  export const UpdateUserContactSchema = CreateUserContactSchema.partial().extend({
    updatedTenant: z
      .string()
      .uuid('Invalid updated tenant ID')
      .optional()
      .nullable(),
  
    updatedUser: z
      .string()
      .uuid('Invalid updated user ID')
      .optional()
      .nullable(),
  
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
   * Schema for user contact response
   */
  export const UserContactResponseSchema = z.object({
    id: z.string().uuid(),
    userMaster: z.string().uuid(),
    userContactType: z.string(),
    value: z.string(),
    isPrimaryContact: z.boolean(),
    isVerified: z.boolean(),
    verifiedBy: z.string().optional().nullable(),
    verifiedDateTime: z.string().optional().nullable(),
    createdTenant: z.string().optional().nullable(),
    createdUser: z.string().optional().nullable(),
    updatedTenant: z.string().optional().nullable(),
    updatedUser: z.string().optional().nullable(),
    isActive: z.boolean(),
    createdDateTime: z.string().optional().nullable(),
    updatedDateTime: z.string().optional().nullable(),
  })
  
  export type CreateUserContactInput = z.infer<typeof CreateUserContactSchema>
  export type UpdateUserContactInput = z.infer<typeof UpdateUserContactSchema>
  export type UserContactResponse = z.infer<typeof UserContactResponseSchema>