import { eq } from 'drizzle-orm'
import { Database } from '@/config/database'
import { AppError, ErrorCodes } from '@/types/domain'
import { UserInfo } from '@/types/schemas/authSchema'
import { CreateStaffInput, CreateStaffResponseDto, CreateStaffSchema } from '@/types/schemas/users/staffCreation'
import { ADDRESS_TYPE_CODES, CONTACT_TYPE_CODES, COUNTRY_CODES, USER_TYPE_CODES, UserTypeCode } from '@/constants/masterData'
import { masterDataInIndustreeDb } from '@/models/schema'
import { checkContactValueExists, insertUserContact } from '@/models/users/userContactModel'
import { getLatestCrpNumber, validateDesignationRequirements } from '@/models/admin/users/personnelModel'
import { findLocationExist } from '@/models/admin/locations/mbtModel'
import { findPanchayatExists } from '@/models/admin/locations/panchayatModel'
import { findVillageExists } from '@/models/admin/locations/villageModal'
import { insertUserMaster } from '@/models/users/userMasterModel'
import { insertUserProfile } from '@/models/users/userProfileModel'
import { assignUserRole } from '@/models/users/roleAssignmentModel'
import { insertUserAddress } from '@/models/users/userAddressModel'
import { projectAssign } from '@/models/admin/masterdata/projectModel'
import { generateStaffCreationEmailHtml } from '@/utils/email/templates/staffCreationEmail'
import { sendEmail } from '@/utils/email/emailClient'

// ── STAFF CREATION SERVICE ───────────────────────────────────────

/**
 * Validate hierarchical location references
 */
async function validateLocation(db: Database, input: CreateStaffInput) {
  const locationPromise = input.state
    ? findLocationExist(db, {
        state: input.state,
        district: input.district ?? undefined,
        block: input.block ?? undefined,
        mbt: input.mbt ?? undefined,
      })
    : Promise.resolve(null)

  const panchayatPromise =
    input.mbt && input.panchayat
      ? findPanchayatExists(db, input.panchayat, undefined, input.mbt)
      : Promise.resolve(false)

  const villagePromise =
    input.panchayat && input.village
      ? findVillageExists(db, input.village, input.panchayat)
      : Promise.resolve(false)

  const [locationId, panchayatExists, villageExists] = await Promise.all([
    locationPromise,
    panchayatPromise,
    villagePromise,
  ])

  if (input.state && !locationId)
    throw new AppError(ErrorCodes.NOT_FOUND, 404, `State reference not found for code: ${input.state}`, { code: input.state })

  if (input.district && !locationId)
    throw new AppError(ErrorCodes.NOT_FOUND, 404, `District reference not found for code: ${input.district}`, { code: input.district })

  if (input.block && !locationId)
    throw new AppError(ErrorCodes.NOT_FOUND, 404, `Block reference not found for code: ${input.block}`, { code: input.block })

  if (input.mbt && !locationId)
    throw new AppError(ErrorCodes.NOT_FOUND, 404, `MBT reference not found for code: ${input.mbt}`, { code: input.mbt })

  if (input.panchayat && !panchayatExists)
    throw new AppError(ErrorCodes.NOT_FOUND, 404, `Panchayat reference not found for ID: ${input.panchayat}`, { code: input.panchayat })

  if (input.village && !villageExists)
    throw new AppError(ErrorCodes.NOT_FOUND, 404, `Village reference not found for ID: ${input.village}`, { code: input.village })

  return { locationId, panchayatExists, villageExists }
}

/**
 * Generate temporary password
 */
function generatePassword(firstName: string): string {
  return (
    firstName.replace(' ', '').slice(0, 3) +
    `${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)}` +
    ('0' + new Date().getDate()).slice(-2) +
    new Date().getMilliseconds()
  )
}

/**
 * Look up the human-readable label for a master data refDataCode.
 * UserProfile.designation / .department FKs require the description, not the code.
 */
function lookupLabel(db: Database, code: string | null | undefined): Promise<string | null> {
  if (!code) return Promise.resolve(null)
  return db
    .select({ description: masterDataInIndustreeDb.description })
    .from(masterDataInIndustreeDb)
    .where(eq(masterDataInIndustreeDb.refDataCode, code))
    .limit(1)
    .then(r => r[0]?.description ?? code)
}

/**
 * Create staff user with all related data
 */
export async function createUser(
  db: Database,
  input: CreateStaffInput,
  userInfo: UserInfo,
  userType: UserTypeCode,
): Promise<CreateStaffResponseDto> {
  try {
    const validated = CreateStaffSchema.parse(input)
    console.log(validated.designation,validated.department)

    // Validate designation field requirements (state/district/block etc.) for staff
    if (userType.code === USER_TYPE_CODES.USER.code) {
      await validateDesignationRequirements(validated)
    }

    // Run all pre-transaction checks in parallel
    const [existingPhone, existingEmail, locations, designationLabel] = await Promise.all([
      // Duplicate phone check
      userType.code === USER_TYPE_CODES.USER.code && input.phone
        ? checkContactValueExists(db, input.phone, CONTACT_TYPE_CODES.MOBILE)
        : Promise.resolve(false),

      // Duplicate email check
      userType.code === USER_TYPE_CODES.USER.code && input.email
        ? checkContactValueExists(db, input.email, CONTACT_TYPE_CODES.EMAIL)
        : Promise.resolve(false),

      // Location hierarchy validation
      validateLocation(db, input),

      // Resolve designation label — only needed for getLatestCrpNumber prefix logic
      lookupLabel(db, validated.designation),
    ])

    if (existingPhone) {
      throw new AppError(ErrorCodes.DUPLICATE_ENTRY, 409, `User with phone ${validated.phone} already exists`, {
        field: 'phone', value: validated.phone,
      })
    }

    if (existingEmail) {
      throw new AppError(ErrorCodes.DUPLICATE_ENTRY, 409, `User with email ${validated.email} already exists`, {
        field: 'email', value: validated.email,
      })
    }

    // Generate CRP ID — pass resolved label since getLatestCrpNumber compares against "MBT Coordinator" etc.
    const crpId = input.mbt
      ? await getLatestCrpNumber(db, designationLabel ?? input.designation!, {
          state: validated.state || undefined,
          district: validated.district || undefined,
          block: validated.block || undefined,
          mbt: validated.mbt || undefined,
        })
      : null

    const password = generatePassword(validated.firstName)

    const result = await db.transaction(async (tsx) => {
      const userId = await insertUserMaster(tsx, {
        login: input.phone,
        usersystemid: crpId ?? null,
        password,
        userType: userType.id,
        source: null,
        notes: null,
        previousId: null,
      }, userInfo)

      const ops: Promise<any>[] = []

      ops.push(insertUserProfile(tsx, {
        userid: userId,
        firstname: input.firstName,
        department: validated.department,
        designation: validated.designation,
        crpid: crpId ?? null,
        location: locations?.locationId ?? null,
      }, userInfo))

      ops.push(assignUserRole(tsx, { userId }, userInfo))

      if (input.phone) {
        ops.push(insertUserContact(tsx, {
          userMaster: userId,
          userContactType: CONTACT_TYPE_CODES.MOBILE.id,
          value: input.phone,
          isPrimaryContact: false,
        }, userInfo))
      }

      if (input.email) {
        ops.push(insertUserContact(tsx, {
          userMaster: userId,
          userContactType: CONTACT_TYPE_CODES.EMAIL.id,
          value: input.email,
          isPrimaryContact: false,
        }, userInfo))
      }

      if (input.state) {
        ops.push(insertUserAddress(tsx, {
          userMaster: userId,
          userAddressType: ADDRESS_TYPE_CODES.CORRESPONDENCE.id,
          state: input.state ?? null,
          district: input.district ?? null,
          taluk: input.block ?? null,
          panchayat: input.panchayat ?? null,
          village: input.village ?? null,
          country: COUNTRY_CODES.INDIA.id,
          isPrimary: false,
        }, userInfo))
      }

      if (input.project) {
        ops.push(projectAssign(tsx, { userId, projectId: input.project }, userInfo))
      }

      await Promise.all(ops)

      // Fire-and-forget — don't block the response waiting for SES
      const emailHtml = generateStaffCreationEmailHtml({
        staffName: input.firstName,
        username: input.phone,
        password,
      })
      sendEmail(input.email, 'Account Created - Industree', emailHtml).catch(() => {
        // Email failure is non-fatal; staff is already created
      })

      return { staffId: userId, crpId, designation: validated.designation }
    })

    return {
      staffId: result.staffId,
      crpId: result.crpId,
      designation: result.designation,
    }
  } catch (error) {
    if (error instanceof AppError) throw error
    throw new AppError(
      ErrorCodes.INTERNAL_SERVER_ERROR,
      500,
      'Failed to create staff',
      { originalError: error instanceof Error ? error.message : 'Unknown error' },
    )
  }
}
