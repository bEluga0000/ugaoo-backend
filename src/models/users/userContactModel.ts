// src/schemas/userContactSchema.ts
import { DbOrTx } from '@/config/database'
import { userContactInIndustreeDb } from '../schema'
import { eq, and } from 'drizzle-orm'
import { AppError, ErrorCodes } from '@/types/domain'
import { CreateUserContactInput, CreateUserContactSchema, UpdateUserContactInput, UpdateUserContactSchema, UserContactResponseSchema } from '@/types/schemas/users/userContact'
import { ContactTypeCode } from '@/constants/masterData'
import { UserInfo } from '@/types/schemas/authSchema'



// ── VALIDATION FUNCTIONS ────────────────────────────────────────

/**
 * Check if contact value already exists
 */
export async function checkContactValueExists(
    db: DbOrTx,
    value: string,
    contactType: ContactTypeCode,
    excludeContactId?: string,
): Promise<boolean> {
    try {
        const conditions = [
            eq(userContactInIndustreeDb.value, value),
            eq(userContactInIndustreeDb.userContactType, contactType.id)
        ]

        if (excludeContactId) {
            conditions.push(eq(userContactInIndustreeDb.id, excludeContactId))
        }

        const existing = await db
            .select({ id: userContactInIndustreeDb.id })
            .from(userContactInIndustreeDb)
            .where(and(...conditions))
            .limit(1)

        return existing && existing.length > 0
    } catch (error) {
        throw new AppError(
            ErrorCodes.INTERNAL_SERVER_ERROR,
            500,
            'Failed to check contact value existence',
            { value, originalError: error instanceof Error ? error.message : 'Unknown error' }
        )
    }
}

/**
 * Check if primary contact already exists for user
 */
export async function checkPrimaryContactExists(
    db: DbOrTx,
    userMaster: string,
    contactType: string,
    excludeContactId?: string
): Promise<boolean> {
    try {
        const conditions = [
            eq(userContactInIndustreeDb.userMaster, userMaster),
            eq(userContactInIndustreeDb.userContactType, contactType),
            eq(userContactInIndustreeDb.isPrimaryContact, true),
        ]

        if (excludeContactId) {
            conditions.push(eq(userContactInIndustreeDb.id, excludeContactId))
        }

        const existing = await db
            .select({ id: userContactInIndustreeDb.id })
            .from(userContactInIndustreeDb)
            .where(and(...conditions))
            .limit(1)

        return existing && existing.length > 0
    } catch (error) {
        throw new AppError(
            ErrorCodes.INTERNAL_SERVER_ERROR,
            500,
            'Failed to check primary contact existence',
            { userMaster, originalError: error instanceof Error ? error.message : 'Unknown error' }
        )
    }
}

// ── INSERT FUNCTION ─────────────────────────────────────────────

/**
 * Insert a new user contact record
 * @param db Database instance
 * @param input Validated user contact input
 * @returns Inserted user contact record
 * @throws AppError if validation fails
 */
export async function insertUserContact(
    db: DbOrTx,
    input: CreateUserContactInput,
    userInfo:UserInfo
): Promise<typeof userContactInIndustreeDb.$inferSelect> {
    try {
        // ✅ Validate input with Zod
        const validated = CreateUserContactSchema.parse(input)

        // ✅ CHECK: Contact value uniqueness
        // doing in the parent usercreateion level
        // const valueExists = await checkContactValueExists(db, validated.value)

        // if (valueExists) {
        //     throw new AppError(
        //         ErrorCodes.DUPLICATE_ENTRY,
        //         409,
        //         'Contact value already exists',
        //         {
        //             field: 'value',
        //             value: validated.value,
        //         }
        //     )
        // }

        // ✅ If setting as primary, remove primary from other contacts of same type
        if (validated.isPrimaryContact) {
            await db
                .update(userContactInIndustreeDb)
                .set({ isPrimaryContact: false })
                .where(
                    and(
                        eq(userContactInIndustreeDb.userMaster, validated.userMaster),
                        eq(userContactInIndustreeDb.userContactType, validated.userContactType),
                        eq(userContactInIndustreeDb.isPrimaryContact, true)
                    )
                )
        }

        // ✅ INSERT record
        const result = await db
            .insert(userContactInIndustreeDb)
            .values({
                id: crypto.randomUUID(),
                userMaster: validated.userMaster,
                userContactType: validated.userContactType,
                value: validated.value,
                isPrimaryContact: validated.isPrimaryContact,
                isVerified: false,
                createdTenant: userInfo.admin.tenantId || null,
                createdUser: userInfo.admin.userId || null,
                isActive: true,
                createdDateTime: new Date().toISOString(),
                notes: validated.notes || null,
                previousId: validated.previousId || null,
            } as any)
            .returning()

        if (!result || result.length === 0) {
            throw new AppError(
                ErrorCodes.INTERNAL_SERVER_ERROR,
                500,
                'Failed to insert user contact record',
                { input: validated }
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
                    'Contact already exists (duplicate entry)',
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
            'Failed to insert user contact',
            { originalError: error instanceof Error ? error.message : 'Unknown error' }
        )
    }
}

// ── UPDATE FUNCTION ─────────────────────────────────────────────

/**
 * Update an existing user contact record
 * @param db Database instance
 * @param contactId ID of contact to update
 * @param input Partial validated user contact input
 * @returns Updated user contact record
 * @throws AppError if validation fails or record not found
 */
export async function updateUserContact(
    db: DbOrTx,
    contactId: string,
    input: UpdateUserContactInput
): Promise<typeof userContactInIndustreeDb.$inferSelect> {
    try {
        // ✅ Validate input with Zod (partial)
        const validated = UpdateUserContactSchema.partial().parse(input)

        // ✅ CHECK: Contact value uniqueness if updating
        // doing in parent level
        // if (validated.value) {
        //     // const valueExists = await checkContactValueExists(db, validated.value, contactId)

        //     if (valueExists) {
        //         throw new AppError(
        //             ErrorCodes.DUPLICATE_ENTRY,
        //             409,
        //             'Contact value already exists',
        //             {
        //                 field: 'value',
        //                 value: validated.value,
        //             }
        //         )
        //     }
        // }

        // Build update data
        const updateData: any = {
            updatedDateTime: new Date().toISOString(),
        }

        if (validated.value !== undefined) updateData.value = validated.value
        if (validated.isVerified !== undefined) updateData.isVerified = validated.isVerified
        if (validated.verifiedBy !== undefined) updateData.verifiedBy = validated.verifiedBy
        if (validated.updatedUser) updateData.updatedUser = validated.updatedUser
        if (validated.updatedTenant) updateData.updatedTenant = validated.updatedTenant

        // Handle primary contact logic
        if (validated.isPrimaryContact === true) {
            const currentContact = await db
                .select({
                    userMaster: userContactInIndustreeDb.userMaster,
                    userContactType: userContactInIndustreeDb.userContactType,
                })
                .from(userContactInIndustreeDb)
                .where(eq(userContactInIndustreeDb.id, contactId))
                .limit(1)

            if (currentContact && currentContact.length > 0) {
                // Remove primary from other contacts of same type
                await db
                    .update(userContactInIndustreeDb)
                    .set({ isPrimaryContact: false })
                    .where(
                        and(
                            eq(userContactInIndustreeDb.userMaster, currentContact[0].userMaster),
                            eq(userContactInIndustreeDb.userContactType, currentContact[0].userContactType),
                            eq(userContactInIndustreeDb.isPrimaryContact, true)
                        )
                    )
            }
            updateData.isPrimaryContact = true
        }

        // ✅ UPDATE record
        const result = await db
            .update(userContactInIndustreeDb)
            .set(updateData)
            .where(eq(userContactInIndustreeDb.id, contactId))
            .returning()

        if (!result || result.length === 0) {
            throw new AppError(
                ErrorCodes.NOT_FOUND,
                404,
                'User contact record not found',
                { contactId }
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
            'Failed to update user contact',
            { contactId, originalError: error instanceof Error ? error.message : 'Unknown error' }
        )
    }
}

