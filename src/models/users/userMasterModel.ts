// src/schemas/userMasterSchema.ts
import { DbOrTx } from '@/config/database'
import { eq, and, ne } from 'drizzle-orm'
import { CreateUserMasterInput, CreateUserMasterSchema, UpdateUserMasterInput, UpdateUserMasterSchema } from '@/types/schemas/users/userMaster'
import { AppError, ErrorCodes } from '@/types/domain'
import { userMasterInIndustreeDb } from '../schema'
import { UserInfo } from '@/types/schemas/authSchema'
import { hashPassword } from '@/utils/password'


// ── VALIDATION FUNCTIONS ────────────────────────────────────────

/**
 * Check if login already exists for this tenant and userType
 * Takes into account the unique constraint: login + tenant + userType
 */
export async function checkLoginExists(
    db: DbOrTx,
    login: string,
    excludeUserId?: string // For update operations
): Promise<boolean> {
    const conditions = [
        eq(userMasterInIndustreeDb.login, login),
    ]

    if (excludeUserId) {
        // For updates, exclude the current user
        conditions.push(ne(userMasterInIndustreeDb.id, excludeUserId))
    }

    const existing = await db
        .select({ id: userMasterInIndustreeDb.id })
        .from(userMasterInIndustreeDb)
        .where(and(...conditions))
        .limit(1)

    return existing && existing.length > 0
}

/**
 * Check if usersystemid already exists
 */
export async function checkUserSystemIdExists(
    db: DbOrTx,
    usersystemid: string,
    excludeUserId?: string // For update operations
): Promise<boolean> {
    if (!usersystemid) return false

    const conditions = [
        eq(userMasterInIndustreeDb.usersystemid, usersystemid),
    ]

    if (excludeUserId) {
        conditions.push(ne(userMasterInIndustreeDb.id, excludeUserId))
    }

    const existing = await db
        .select({ id: userMasterInIndustreeDb.id })
        .from(userMasterInIndustreeDb)
        .where(and(...conditions))
        .limit(1)

    return existing && existing.length > 0
}

// ── INSERT FUNCTION ─────────────────────────────────────────────

/**
 * Insert a new user master record
 * @param db Database instance
 * @param input Validated user master input
 * @param hashedPassword Already hashed password
 * @returns Inserted user master record
 * @throws AppError if validation fails or record already exists
 */
export async function insertUserMaster(
    db: DbOrTx,
    input: CreateUserMasterInput,
    userInfo: UserInfo
): Promise<string> {
    try {
        // ✅ Validate input with Zod
        const validated = CreateUserMasterSchema.parse({
            ...input,
        })

        const hashedPassword = await hashPassword(validated.password)

        // ✅ CHECK: User system ID uniqueness
        if (validated.usersystemid) {
            const usersystemIdExists = await checkUserSystemIdExists(
                db,
                validated.usersystemid
            )

            if (usersystemIdExists) {
                throw new AppError(
                    ErrorCodes.DUPLICATE_ENTRY,
                    409,
                    'User system ID already exists',
                    {
                        field: 'usersystemid',
                        value: validated.usersystemid,
                    }
                )
            }
        }

        // ✅ INSERT record
        const [result] = await db
            .insert(userMasterInIndustreeDb)
            .values({
                id: crypto.randomUUID(),
                login: validated.login,
                usersystemid: validated.usersystemid || null,
                password: hashedPassword,
                userType: validated.userType,
                tenant: userInfo.admin.tenantId,
                createdTenant: userInfo.admin.tenantId,
                createdUser: userInfo.userId,
                source: validated.source || null,
                notes: validated.notes || null,
                iconPic: validated.iconPic || null,
                previousId: validated.previousId || null,
                isActive: true,
                createdDateTime: new Date().toISOString(),
            } as any)
            .returning({ id: userMasterInIndustreeDb.id })

        if (!result || !result.id) {
            throw new AppError(
                ErrorCodes.INTERNAL_SERVER_ERROR,
                500,
                'Failed to insert user master record',
                { input: validated }
            )
        }

        return result.id
    } catch (error) {
        if (error instanceof AppError) throw error

        // Handle database errors
        if (error instanceof Error) {
            if (error.message.includes('unique constraint')) {
                throw new AppError(
                    ErrorCodes.DUPLICATE_ENTRY,
                    409,
                    'User already exists (duplicate entry)',
                    { originalError: error.message }
                )
            }

            if (error.message.includes('foreign key constraint')) {
                throw new AppError(
                    ErrorCodes.NOT_FOUND,
                    400,
                    'Referenced record not found',
                    { originalError: error.message }
                )
            }
        }

        const cause = (error as any)?.cause
        throw new AppError(
            ErrorCodes.INTERNAL_SERVER_ERROR,
            500,
            'Failed to insert user master',
            {
                originalError: error instanceof Error ? error.message : 'Unknown error',
                cause: cause ? String(cause) : undefined,
                causeMessage: cause?.message,
                causeCode: cause?.code,
            }
        )
    }
}

// ── UPDATE FUNCTION ─────────────────────────────────────────────

/**
 * Update an existing user master record
 * @param db Database instance
 * @param userId ID of user to update
 * @param input Partial validated user master input
 * @param hashedPassword Optional already hashed password
 * @returns Updated user master record
 * @throws AppError if validation fails or record not found
 */
export async function updateUserMaster(
    db: DbOrTx,
    userId: string,
    input: UpdateUserMasterInput,
    hashedPassword?: string
): Promise<typeof userMasterInIndustreeDb.$inferSelect> {
    try {
        // ✅ Validate input with Zod (partial)
        const validated = UpdateUserMasterSchema.partial().parse(input)

        // ✅ CHECK: Login uniqueness if updating login
        if (validated.login) {
            // Get current record to check tenant and userType
            const currentRecord = await db
                .select({
                    tenant: userMasterInIndustreeDb.tenant,
                    userType: userMasterInIndustreeDb.userType,
                })
                .from(userMasterInIndustreeDb)
                .where(eq(userMasterInIndustreeDb.id, userId))
                .limit(1)

            if (!currentRecord || currentRecord.length === 0) {
                throw new AppError(
                    ErrorCodes.NOT_FOUND,
                    404,
                    'User master record not found',
                    { userId }
                )
            }

            const loginExists = await checkLoginExists(
                db,
                validated.login,
                userId // Exclude current user
            )

            if (loginExists) {
                throw new AppError(
                    ErrorCodes.DUPLICATE_ENTRY,
                    409,
                    'User with this login already exists for this tenant and user type',
                    {
                        field: 'login',
                        value: validated.login,
                    }
                )
            }
        }

        // ✅ CHECK: User system ID uniqueness if updating
        if (validated.usersystemid) {
            const usersystemIdExists = await checkUserSystemIdExists(
                db,
                validated.usersystemid,
                userId // Exclude current user
            )

            if (usersystemIdExists) {
                throw new AppError(
                    ErrorCodes.DUPLICATE_ENTRY,
                    409,
                    'User system ID already exists',
                    {
                        field: 'usersystemid',
                        value: validated.usersystemid,
                    }
                )
            }
        }

        // Build update data
        const updateData: any = {
            updatedDateTime: new Date().toISOString(),
        }

        if (validated.login) updateData.login = validated.login.toLowerCase()
        if (validated.usersystemid) updateData.usersystemid = validated.usersystemid.toLowerCase()
        if (hashedPassword) updateData.password = hashedPassword
        if (validated.userType) updateData.userType = validated.userType
        if (validated.source !== undefined) updateData.source = validated.source
        if (validated.notes !== undefined) updateData.notes = validated.notes
        if (validated.iconPic !== undefined) updateData.iconPic = validated.iconPic
        if (validated.previousId !== undefined) updateData.previousId = validated.previousId
        if (validated.updatedTenant) updateData.updatedTenant = validated.updatedTenant
        if (validated.updatedUser) updateData.updatedUser = validated.updatedUser

        // ✅ UPDATE record
        const result = await db
            .update(userMasterInIndustreeDb)
            .set(updateData)
            .where(eq(userMasterInIndustreeDb.id, userId))
            .returning()

        if (!result || result.length === 0) {
            throw new AppError(
                ErrorCodes.NOT_FOUND,
                404,
                'User master record not found',
                { userId }
            )
        }

        return result[0]
    } catch (error) {
        if (error instanceof AppError) throw error

        // Handle database errors
        if (error instanceof Error) {
            if (error.message.includes('unique constraint')) {
                throw new AppError(
                    ErrorCodes.DUPLICATE_ENTRY,
                    409,
                    'Duplicate entry found',
                    { originalError: error.message }
                )
            }

            if (error.message.includes('foreign key constraint')) {
                throw new AppError(
                    ErrorCodes.NOT_FOUND,
                    400,
                    'Referenced record not found',
                    { originalError: error.message }
                )
            }
        }

        throw new AppError(
            ErrorCodes.INTERNAL_SERVER_ERROR,
            500,
            'Failed to update user master',
            { userId, originalError: error instanceof Error ? error.message : 'Unknown error' }
        )
    }
}
