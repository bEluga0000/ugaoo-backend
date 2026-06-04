// src/schemas/userProfileSchema.ts
import { DbOrTx } from '@/config/database'
import { eq } from 'drizzle-orm'
import { userProfileInIndustreeDb } from '../schema'
import { AppError, ErrorCodes } from '@/types/domain'
import { CreateUserProfileInput, CreateUserProfileSchema, UpdateUserProfileInput, UpdateUserProfileSchema } from '@/types/schemas/users/userProfile'
import { UserInfo } from '@/types/schemas/authSchema'

// ── VALIDATION FUNCTIONS ────────────────────────────────────────

/**
 * Check if user profile already exists for a user
 */
export async function checkUserProfileExists(
    db: DbOrTx,
    userid: string
): Promise<boolean> {
    try {
        const existing = await db
            .select({ id: userProfileInIndustreeDb.id })
            .from(userProfileInIndustreeDb)
            .where(eq(userProfileInIndustreeDb.userid, userid))
            .limit(1)

        return existing && existing.length > 0
    } catch (error) {
        throw new AppError(
            ErrorCodes.INTERNAL_SERVER_ERROR,
            500,
            'Failed to check user profile existence',
            { userid, originalError: error instanceof Error ? error.message : 'Unknown error' }
        )
    }
}

// ── INSERT FUNCTION ─────────────────────────────────────────────

/**
 * Insert a new user profile record
 * @param db Database instance
 * @param input Validated user profile input
 * @returns Inserted user profile record
 * @throws AppError if validation fails or record already exists
 */
export async function insertUserProfile(
    db: DbOrTx,
    input: CreateUserProfileInput,
    userInfo: UserInfo
): Promise<string> {
    try {
        // ✅ Validate input with Zod
        const validated = CreateUserProfileSchema.parse(input)

        // ✅ CHECK: User profile uniqueness (one profile per user)
        const profileExists = await checkUserProfileExists(db, validated.userid)

        if (profileExists) {
            throw new AppError(
                ErrorCodes.DUPLICATE_ENTRY,
                409,
                'User profile already exists for this user',
                {
                    field: 'userid',
                    value: validated.userid,
                }
            )
        }

        // ✅ INSERT record
        const [result] = await db
            .insert(userProfileInIndustreeDb)
            .values({
                id: crypto.randomUUID(),
                userid: validated.userid,
                firstname: validated.firstname,
                department: validated.department || null,
                designation: validated.designation || null,
                crpid: validated.crpid || null,
                location: validated.location || null,
                createduser: userInfo.userId,
                createdtenant: userInfo.admin.tenantId,
                isactive: true,
                createddatetime: new Date().toISOString(),
            } as any)
            .returning({ id: userProfileInIndustreeDb.id })

        if (!result || !result.id) {
            throw new AppError(
                ErrorCodes.INTERNAL_SERVER_ERROR,
                500,
                'Failed to insert user profile record',
                { input: validated }
            )
        }

        return result.id
    } catch (error) {
        if (error instanceof AppError) throw error

        // Unwrap Drizzle's "Failed query" wrapper to get the actual Postgres message
        const pgMessage = error instanceof Error
            ? ((error as any).cause?.message ?? error.message)
            : 'Unknown error'

        if (pgMessage.includes('unique') || pgMessage.includes('duplicate')) {
            throw new AppError(
                ErrorCodes.DUPLICATE_ENTRY,
                409,
                'User profile already exists (duplicate entry)',
                { originalError: pgMessage }
            )
        }

        if (pgMessage.includes('foreign key')) {
            throw new AppError(
                ErrorCodes.NOT_FOUND,
                400,
                'Referenced record not found',
                { originalError: pgMessage }
            )
        }

        throw new AppError(
            ErrorCodes.INTERNAL_SERVER_ERROR,
            500,
            'Failed to insert user profile',
            { originalError: pgMessage }
        )
    }
}

// ── UPDATE FUNCTION ─────────────────────────────────────────────

/**
 * Update an existing user profile record
 * @param db Database instance
 * @param profileId ID of profile to update
 * @param input Partial validated user profile input
 * @returns Updated user profile record
 * @throws AppError if validation fails or record not found
 */
export async function updateUserProfile(
    db: DbOrTx,
    profileId: string,
    input: UpdateUserProfileInput,
    userInfo: UserInfo
): Promise<typeof userProfileInIndustreeDb.$inferSelect> {
    try {
        // ✅ Validate input with Zod (partial)
        const validated = UpdateUserProfileSchema.partial().parse(input)

        // Build update data
        const updateData: any = {
            updatedDateTime: new Date().toISOString(),
        }

        if (validated.firstname) updateData.firstname = validated.firstname
        if (validated.department !== undefined) updateData.department = validated.department
        if (validated.designation !== undefined) updateData.designation = validated.designation
        if (validated.crpid !== undefined) updateData.crpid = validated.crpid
        updateData.updatedchannel = userInfo.admin.tenantId
        if (validated.location !== undefined) updateData.location = validated.location
        updateData.updateduser = userInfo.userId
        updateData.updatedtenant = userInfo.admin.tenantId

        // ✅ UPDATE record
        const result = await db
            .update(userProfileInIndustreeDb)
            .set(updateData)
            .where(eq(userProfileInIndustreeDb.id, profileId))
            .returning()

        if (!result || result.length === 0) {
            throw new AppError(
                ErrorCodes.NOT_FOUND,
                404,
                'User profile record not found',
                { profileId }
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
            'Failed to update user profile',
            { profileId, originalError: error instanceof Error ? error.message : 'Unknown error' }
        )
    }
}
