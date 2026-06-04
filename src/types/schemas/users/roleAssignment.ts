// ── ZOD SCHEMAS ──────────────────────────────────────────────────

import z from "zod"

export const AssignRoleSchema = z.object({
    userId: z
        .string()
})

export const UserRoleResponseSchema = z.object({
    id: z.string().uuid(),
    userMaster: z.string().uuid(),
    role: z.string().uuid(),
    createdUser: z.string().uuid(),
    createdTenant: z.string().uuid(),
    isActive: z.boolean(),
})

export type AssignRoleInput = z.infer<typeof AssignRoleSchema>
export type UserRoleResponse = z.infer<typeof UserRoleResponseSchema>