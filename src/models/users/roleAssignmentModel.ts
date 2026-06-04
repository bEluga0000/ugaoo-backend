// src/schemas/userRoleSchema.ts
import { DbOrTx } from '@/config/database'
import { eq, and } from 'drizzle-orm'
import { randomUUID } from 'crypto'
import { AssignRoleInput, AssignRoleSchema } from '@/types/schemas/users/roleAssignment'
import { roleInIndustreeDb, userRoleMapInIndustreeDb } from '../schema';
import { AppError, ErrorCodes } from '@/types/domain';
import { UserInfo } from '@/types/schemas/authSchema';



// ── VALIDATION FUNCTIONS ────────────────────────────────────────

/**
 * Find role by tenant name
 */
export async function findRoleByTenantName(
    db: DbOrTx,
    tenantName: string
): Promise<{ id: string; code: string } | null> {
    try {
        const result = await db
            .select({
                id: roleInIndustreeDb.id,
                code: roleInIndustreeDb.code,
            })
            .from(roleInIndustreeDb)
            .where(eq(roleInIndustreeDb.code, `role.user.${tenantName}`))
            .limit(1)

        return result && result.length > 0 ? result[0] : null
    } catch (error) {
        throw new AppError(
            ErrorCodes.INTERNAL_SERVER_ERROR,
            500,
            'Failed to find role by tenant name',
            { tenantName, originalError: error instanceof Error ? error.message : 'Unknown error' }
        )
    }
}

// ── INSERT FUNCTION ─────────────────────────────────────────────

/**
 * Assign role to user
 * @param db Database instance
 * @param input Role assignment input
 * @returns Assigned role record
 */
export async function assignUserRole(
    db: DbOrTx,
    input: AssignRoleInput,
    userInfo: UserInfo
): Promise<typeof userRoleMapInIndustreeDb.$inferSelect> {
    try {
        // ✅ Validate input
        const validated = AssignRoleSchema.parse(input)

        // ✅ Find role by tenant name
        const role = await findRoleByTenantName(db, userInfo.admin.tenantName)

        if (!role) {
            throw new AppError(
                ErrorCodes.NOT_FOUND,
                404,
                `Role not found for tenant: role.user.${userInfo.admin.tenantName}`,
                { tenantName: userInfo.admin.tenantName, roleCode: `role.user.${userInfo.admin.tenantName}` }
            )
        }

        // ✅ Check if user already has this role
        const existingRole = await db
            .select({ id: userRoleMapInIndustreeDb.id })
            .from(userRoleMapInIndustreeDb)
            .where(
                and(
                    eq(userRoleMapInIndustreeDb.userMaster, validated.userId),
                    eq(userRoleMapInIndustreeDb.role, role.id)
                )
            )
            .limit(1)

        if (existingRole && existingRole.length > 0) {
            throw new AppError(
                ErrorCodes.DUPLICATE_ENTRY,
                409,
                'User already has this role assigned',
                { userId: validated.userId, roleId: role.id }
            )
        }

        // ✅ INSERT role mapping
        const result = await db
            .insert(userRoleMapInIndustreeDb)
            .values({
                id: randomUUID(),
                userMaster: validated.userId,
                role: role.id,
                createdUser: userInfo.userId,
                createdTenant: userInfo.admin.tenantId,
                isActive: true,
            } as any)
            .returning()

        if (!result || result.length === 0) {
            throw new AppError(
                ErrorCodes.INTERNAL_SERVER_ERROR,
                500,
                'Failed to assign role to user',
                { input: validated }
            )
        }

        return result[0]
    } catch (error) {
        if (error instanceof AppError) throw error

        if (error instanceof Error) {
            if (error.message.includes('foreign key constraint')) {
                throw new AppError(
                    ErrorCodes.NOT_FOUND,
                    400,
                    'User or role not found',
                    { originalError: error.message }
                )
            }

            if (error.message.includes('unique constraint')) {
                throw new AppError(
                    ErrorCodes.DUPLICATE_ENTRY,
                    409,
                    'User already has this role',
                    { originalError: error.message }
                )
            }
        }

        throw new AppError(
            ErrorCodes.INTERNAL_SERVER_ERROR,
            500,
            'Failed to assign user role',
            { originalError: error instanceof Error ? error.message : 'Unknown error' }
        )
    }
}