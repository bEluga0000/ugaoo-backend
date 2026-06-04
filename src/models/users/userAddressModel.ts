// src/schemas/userAddressSchema.ts
import { DbOrTx } from '@/config/database'
import { eq, and, ne } from 'drizzle-orm'
import { userAddressInIndustreeDb } from '../schema'
import { AppError, ErrorCodes } from '@/types/domain'
import { CreateUserAddressInput, CreateUserAddressSchema, UpdateUserAddressInput, UpdateUserAddressSchema, UserAddressResponseSchema } from '@/types/schemas/users/userAddress'
import { UserInfo } from '@/types/schemas/authSchema'



// ── VALIDATION FUNCTIONS ────────────────────────────────────────

/**
 * Check if primary address already exists for user
 */
export async function checkPrimaryAddressExists(
    db: DbOrTx,
    userMaster: string,
    excludeAddressId?: string
): Promise<boolean> {
    try {
        const conditions = [
            eq(userAddressInIndustreeDb.userMaster, userMaster),
            eq(userAddressInIndustreeDb.isPrimary, true),
        ]

        if (excludeAddressId) {
            conditions.push(ne(userAddressInIndustreeDb.id, excludeAddressId))
        }

        const existing = await db
            .select({ id: userAddressInIndustreeDb.id })
            .from(userAddressInIndustreeDb)
            .where(and(...conditions))
            .limit(1)

        return existing && existing.length > 0
    } catch (error) {
        throw new AppError(
            ErrorCodes.INTERNAL_SERVER_ERROR,
            500,
            'Failed to check primary address existence',
            { userMaster, originalError: error instanceof Error ? error.message : 'Unknown error' }
        )
    }
}

// ── INSERT FUNCTION ─────────────────────────────────────────────

/**
 * Insert a new user address record
 * @param db Database instance
 * @param input Validated user address input
 * @returns Inserted user address record
 * @throws AppError if validation fails
 */
export async function insertUserAddress(
    db: DbOrTx,
    input: CreateUserAddressInput,
    userInfo: UserInfo
): Promise<typeof userAddressInIndustreeDb.$inferSelect> {
    try {
        // ✅ Validate input with Zod
        const validated = CreateUserAddressSchema.parse(input)

        // ✅ If setting as primary, remove primary from other addresses
        if (validated.isPrimary) {
            await db
                .update(userAddressInIndustreeDb)
                .set({ isPrimary: false })
                .where(
                    and(
                        eq(userAddressInIndustreeDb.userMaster, validated.userMaster),
                        eq(userAddressInIndustreeDb.isPrimary, true)
                    )
                )
        }

        // ✅ INSERT record
        const result = await db
            .insert(userAddressInIndustreeDb)
            .values({
                id: crypto.randomUUID(),
                userMaster: validated.userMaster,
                addressLine1: validated.addressLine1 || null,
                addressLine2: validated.addressLine2 || null,
                village: validated.village || null,
                town: validated.town || null,
                city: validated.city || null,
                district: validated.district || null,
                state: validated.state || null,
                country: validated.country,
                pincode: validated.pincode || null,
                panchayat: validated.panchayat || null,
                taluk: validated.taluk || null,
                userAddressType: validated.userAddressType,
                landmark: validated.landmark || null,
                lattitude: validated.lattitude || null,
                longitude: validated.longitude || null,
                isPrimary: validated.isPrimary,
                isVerified: false,
                createdTenant: userInfo.admin.tenantId,
                createdUser: userInfo.userId,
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
                'Failed to insert user address record',
                { input: validated }
            )
        }

        return result[0]
    } catch (error) {
        if (error instanceof AppError) throw error

        // Handle database errors
        if (error instanceof Error) {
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
            'Failed to insert user address',
            { originalError: error instanceof Error ? error.message : 'Unknown error' }
        )
    }
}

// ── UPDATE FUNCTION ─────────────────────────────────────────────

/**
 * Update an existing user address record
 * @param db Database instance
 * @param addressId ID of address to update
 * @param input Partial validated user address input
 * @returns Updated user address record
 * @throws AppError if validation fails or record not found
 */
export async function updateUserAddress(
    db: DbOrTx,
    addressId: string,
    input: UpdateUserAddressInput
): Promise<typeof userAddressInIndustreeDb.$inferSelect> {
    try {
        // ✅ Validate input with Zod (partial)
        const validated = UpdateUserAddressSchema.partial().parse(input)

        // Build update data
        const updateData: any = {
            updatedDateTime: new Date().toISOString(),
        }

        if (validated.addressLine1 !== undefined) updateData.addressLine1 = validated.addressLine1
        if (validated.addressLine2 !== undefined) updateData.addressLine2 = validated.addressLine2
        if (validated.village !== undefined) updateData.village = validated.village
        if (validated.town !== undefined) updateData.town = validated.town
        if (validated.city !== undefined) updateData.city = validated.city
        if (validated.district !== undefined) updateData.district = validated.district
        if (validated.state !== undefined) updateData.state = validated.state
        if (validated.country !== undefined) updateData.country = validated.country
        if (validated.pincode !== undefined) updateData.pincode = validated.pincode
        if (validated.panchayat !== undefined) updateData.panchayat = validated.panchayat
        if (validated.taluk !== undefined) updateData.taluk = validated.taluk
        if (validated.landmark !== undefined) updateData.landmark = validated.landmark
        if (validated.lattitude !== undefined) updateData.lattitude = validated.lattitude
        if (validated.longitude !== undefined) updateData.longitude = validated.longitude
        if (validated.isVerified !== undefined) updateData.isVerified = validated.isVerified
        if (validated.verifiedBy !== undefined) updateData.verifiedBy = validated.verifiedBy
        if (validated.updatedUser) updateData.updatedUser = validated.updatedUser
        if (validated.updatedTenant) updateData.updatedTenant = validated.updatedTenant

        // Handle primary address logic
        if (validated.isPrimary === true) {
            const currentAddress = await db
                .select({ userMaster: userAddressInIndustreeDb.userMaster })
                .from(userAddressInIndustreeDb)
                .where(eq(userAddressInIndustreeDb.id, addressId))
                .limit(1)

            if (currentAddress && currentAddress.length > 0) {
                // Remove primary from other addresses
                await db
                    .update(userAddressInIndustreeDb)
                    .set({ isPrimary: false })
                    .where(
                        and(
                            eq(userAddressInIndustreeDb.userMaster, currentAddress[0].userMaster),
                            eq(userAddressInIndustreeDb.isPrimary, true)
                        )
                    )
            }
            updateData.isPrimary = true
        }

        // ✅ UPDATE record
        const result = await db
            .update(userAddressInIndustreeDb)
            .set(updateData)
            .where(eq(userAddressInIndustreeDb.id, addressId))
            .returning()

        if (!result || result.length === 0) {
            throw new AppError(
                ErrorCodes.NOT_FOUND,
                404,
                'User address record not found',
                { addressId }
            )
        }

        return result[0]
    } catch (error) {
        if (error instanceof AppError) throw error

        // Handle database errors
        if (error instanceof Error) {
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
            'Failed to update user address',
            { addressId, originalError: error instanceof Error ? error.message : 'Unknown error' }
        )
    }
}

