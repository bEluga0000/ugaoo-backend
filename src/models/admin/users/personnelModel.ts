import { Database } from "@/config/database";
import { getLogger } from "@/config/logger";
import { ADDRESS_TYPE_CODES, CONTACT_TYPE_CODES, DEPARTMENT_CODES, DESIGNATION_CODES, USER_TYPE_CODES } from "@/constants/masterData";
import {
    gramPanchayatInIndustreeDb,
    locationCodesInIndustreeDb,
    masterDataInIndustreeDb,
    projectInIndustreeDb,
    projectParticipantInIndustreeDb,
    userAddressInIndustreeDb,
    userContactInIndustreeDb,
    userMasterInIndustreeDb,
    userProfileInIndustreeDb,
    villageMasterInIndustreeDb,
} from "@/models/schema";
import { createUser } from "@/services/userService";
import { AppError, ErrorCodes } from "@/types/domain";
import { UserInfo } from "@/types/schemas/authSchema";
import { FilterLocationBase } from "@/types/schemas/common";
import { CreateStaffInput, ListStaffQuery, UpdateStaffInput } from "@/types/schemas/users/staffCreation";
import { aliasedTable, and, eq, ilike, inArray, or, sql } from "drizzle-orm";


export async function createStaff(
    db: Database,
    input: CreateStaffInput,
    userInfo: UserInfo
): Promise<string> {
    const id = await createUser(db, input, userInfo, USER_TYPE_CODES.USER);
    return id.staffId;
}

/**
 * Validate designation based on department and location requirements
 */
export async function validateDesignationRequirements(
    input: CreateStaffInput,
): Promise<void> {
    // Check if this is a Bamboo team department
    const isBambooTeam =
        input.department === DEPARTMENT_CODES.BAMBOO_FIELD_TEAM.id ||
        input.department === DEPARTMENT_CODES.BAMBOO_OPERATIONS.id

    if (!isBambooTeam) return

    // State Coordinator: requires state
    if (input.designation === DESIGNATION_CODES.STATE_COORDINATOR.code && !input.state) {
        throw new AppError(
            ErrorCodes.VALIDATION_ERROR,
            400,
            'State Coordinator requires State',
            { field: 'state', designation: input.designation }
        )
    }

    // District Coordinator: requires state + district
    if (
        input.designation === DESIGNATION_CODES.DISTRICT_COORDINATOR.code &&
        (!input.state || !input.district)
    ) {
        throw new AppError(
            ErrorCodes.VALIDATION_ERROR,
            400,
            'District Coordinator requires State and District',
            { fields: ['state', 'district'], designation: input.designation }
        )
    }

    // Block Coordinator: requires state + district + block
    if (
        input.designation === DESIGNATION_CODES.BLOCK_COORDINATOR.code &&
        (!input.state || !input.district || !input.block)
    ) {
        throw new AppError(
            ErrorCodes.VALIDATION_ERROR,
            400,
            'Block Coordinator requires State, District, and Block',
            { fields: ['state', 'district', 'block'], designation: input.designation }
        )
    }

    // MBT Coordinator: requires state + district + block + mbt
    if (
        input.designation === DESIGNATION_CODES.MBT_COORDINATOR.code &&
        (!input.state || !input.district || !input.block || !input.mbt)
    ) {
        throw new AppError(
            ErrorCodes.VALIDATION_ERROR,
            400,
            'MBT Coordinator requires State, District, Block, and MBT',
            { fields: ['state', 'district', 'block', 'mbt'], designation: input.designation }
        )
    }

    // Cluster Supervisor: requires state + district + block + mbt + panchayat
    if (
        input.designation === DESIGNATION_CODES.CLUSTER_SUPERVISOR.code &&
        (!input.state || !input.district || !input.block || !input.mbt || !input.panchayat)
    ) {
        throw new AppError(
            ErrorCodes.VALIDATION_ERROR,
            400,
            'Cluster Supervisor requires State, District, Block, MBT, and Panchayat',
            { fields: ['state', 'district', 'block', 'mbt', 'panchayat'], designation: input.designation }
        )
    }

    // CRP: requires state + district + block + mbt + panchayat + village
    if (
        input.designation === DESIGNATION_CODES.COMMUNITY_RESOURCE_PERSON.code &&
        (!input.state || !input.district || !input.block || !input.mbt || !input.panchayat || !input.village)
    ) {
        throw new AppError(
            ErrorCodes.VALIDATION_ERROR,
            400,
            'CRP requires State, District, Block, MBT, Panchayat, and Village',
            { fields: ['state', 'district', 'block', 'mbt', 'panchayat', 'village'], designation: input.designation }
        )
    }

    // Project required for Bamboo teams
    if (!input.project) {
        throw new AppError(
            ErrorCodes.VALIDATION_ERROR,
            400,
            'Project is required for Bamboo Field Team / Bamboo Operations',
            { designation: input.designation }
        )
    }
}


/**
 * Generate CRP ID based on designation and location
 */
export async function getLatestCrpNumber(db: Database, designation: string, location: FilterLocationBase): Promise<string> {
    const prefix =
        designation === 'MBT Coordinator'
            ? `MBT-${location.state}-${location.district}-${location.mbt}`
            : designation === 'Cluster Supervisor (CS)'
                ? `CS-${location.state}-${location.district}-${location.mbt}`
                : `CRP-${location.state}-${location.district}-${location.mbt}`

    // Query UserMaster.usersystemid — the authoritative field with the unique constraint.
    // Using a suffix wildcard (prefix-%) so we only match exact prefix, not partial (e.g. MUD1 won't match MUD10).
    const rows = await db
        .select({ usersystemid: userMasterInIndustreeDb.usersystemid })
        .from(userMasterInIndustreeDb)
        .where(ilike(userMasterInIndustreeDb.usersystemid, `${prefix}-%`))

    const numbers = rows
        .map(r => parseInt(r.usersystemid?.split('-').pop() ?? '0', 10))
        .filter(n => !isNaN(n))

    const next = (numbers.length > 0 ? Math.max(...numbers) : 1000) + 1

    return `${prefix}-${next}`
}

// ── List ──────────────────────────────────────────────────────────────────────

export async function listStaffsForTable(
    db: Database,
    input: ListStaffQuery,
) {
    const logger = getLogger();
    const where = [
        eq(userMasterInIndustreeDb.userType, USER_TYPE_CODES.USER.id),
    ]
    const depAliasTable = aliasedTable(masterDataInIndustreeDb,"depAliasTable")
    const desAliasTable = aliasedTable(masterDataInIndustreeDb,"desAliasTable")

    if (input.status === 'active') where.push(eq(userMasterInIndustreeDb.isActive, true))
    if (input.status === 'inactive') where.push(eq(userMasterInIndustreeDb.isActive, false))
    if (input.dep) where.push(eq(userProfileInIndustreeDb.department, input.dep))
    if (input.des) where.push(eq(userProfileInIndustreeDb.designation, input.des))
    if (input.state) where.push(eq(userAddressInIndustreeDb.state, input.state))
    if (input.district) where.push(eq(userAddressInIndustreeDb.district, input.district))
    if (input.block) where.push(eq(userAddressInIndustreeDb.taluk, input.block))
    if (input.mbt) where.push(eq(locationCodesInIndustreeDb.mbtcode, input.mbt))
    if (input.panchayat) where.push(eq(userAddressInIndustreeDb.panchayat, input.panchayat))
    if (input.village) where.push(eq(userAddressInIndustreeDb.village, input.village))
    if (input.project) where.push(eq(projectInIndustreeDb.id, input.project))
    if (input.search) {
        where.push(or(
            ilike(userProfileInIndustreeDb.firstname, `%${input.search}%`),
            ilike(userProfileInIndustreeDb.crpid, `%${input.search}%`),
        )!)
    }

    const rows = await db
        .selectDistinct({
            id: userMasterInIndustreeDb.id,
            firstName: userProfileInIndustreeDb.firstname,
            isActive: userMasterInIndustreeDb.isActive,
            department: depAliasTable.description,
            designation: desAliasTable.description,
            crpid: userProfileInIndustreeDb.crpid,
            createdAt: userMasterInIndustreeDb.createdDateTime,
        })
        .from(userMasterInIndustreeDb)
        .leftJoin(userProfileInIndustreeDb, eq(userProfileInIndustreeDb.userid, userMasterInIndustreeDb.id))
        .leftJoin(depAliasTable, eq(userProfileInIndustreeDb.department, depAliasTable.refDataCode))
        .leftJoin(desAliasTable, eq(userProfileInIndustreeDb.designation, desAliasTable.refDataCode))
        .leftJoin(
            userAddressInIndustreeDb,
            and(
                eq(userAddressInIndustreeDb.userMaster, userMasterInIndustreeDb.id),
                eq(userAddressInIndustreeDb.userAddressType, ADDRESS_TYPE_CODES.CORRESPONDENCE.id),
            ),
        )
        .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
        .leftJoin(projectParticipantInIndustreeDb, eq(projectParticipantInIndustreeDb.user, userMasterInIndustreeDb.id))
        .leftJoin(projectInIndustreeDb, eq(projectInIndustreeDb.id, projectParticipantInIndustreeDb.project))
        .where(and(...where))
        .orderBy(sql`${userMasterInIndustreeDb.createdDateTime} DESC`)
    // .limit(input.limit)
    // .offset(input.offset)

    logger.warn(JSON.stringify(rows))
    if (!rows.length) return []

    const ids = rows.map(r => r.id)
    const contacts = await db
        .select({
            userId: userContactInIndustreeDb.userMaster,
            value: userContactInIndustreeDb.value,
        })
        .from(userContactInIndustreeDb)
        .where(and(
            inArray(userContactInIndustreeDb.userMaster, ids),
            eq(userContactInIndustreeDb.userContactType, CONTACT_TYPE_CODES.MOBILE.id),
        ))

    const phoneMap = new Map(contacts.map(c => [c.userId, c.value]))

    return rows.map(r => ({
        id: r.id,
        firstName: r.firstName ?? null,
        isActive: r.isActive,
        department: r.department ?? null,
        designation: r.designation ?? null,
        crpid: r.crpid ?? null,
        phone: phoneMap.get(r.id) ?? null,
    }))
}

export async function countStaffsForTable(
    db: Database,
    input: ListStaffQuery,
    userInfo: UserInfo,
): Promise<number> {
    const where = [
        eq(masterDataInIndustreeDb.refDataCode, USER_TYPE_CODES.USER.code),
        eq(userMasterInIndustreeDb.createdTenant, userInfo.admin.tenantId),
    ]

    if (input.status === 'active') where.push(eq(userMasterInIndustreeDb.isActive, true))
    if (input.status === 'inactive') where.push(eq(userMasterInIndustreeDb.isActive, false))
    if (input.dep) where.push(eq(userProfileInIndustreeDb.department, input.dep))
    if (input.des) where.push(eq(userProfileInIndustreeDb.designation, input.des))
    if (input.state) where.push(eq(userAddressInIndustreeDb.state, input.state))
    if (input.district) where.push(eq(userAddressInIndustreeDb.district, input.district))
    if (input.block) where.push(eq(userAddressInIndustreeDb.taluk, input.block))
    if (input.mbt) where.push(eq(locationCodesInIndustreeDb.mbtcode, input.mbt))
    if (input.panchayat) where.push(eq(userAddressInIndustreeDb.panchayat, input.panchayat))
    if (input.village) where.push(eq(userAddressInIndustreeDb.village, input.village))
    if (input.project) where.push(eq(projectInIndustreeDb.id, input.project))
    if (input.search) {
        where.push(or(
            ilike(userProfileInIndustreeDb.firstname, `%${input.search}%`),
            ilike(userProfileInIndustreeDb.crpid, `%${input.search}%`),
        )!)
    }

    const [row] = await db
        .select({ count: sql<number>`COUNT(DISTINCT ${userMasterInIndustreeDb.id})` })
        .from(userMasterInIndustreeDb)
        .leftJoin(userProfileInIndustreeDb, eq(userProfileInIndustreeDb.userid, userMasterInIndustreeDb.id))
        .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, userMasterInIndustreeDb.userType))
        .leftJoin(
            userAddressInIndustreeDb,
            and(
                eq(userAddressInIndustreeDb.userMaster, userMasterInIndustreeDb.id),
                eq(userAddressInIndustreeDb.userAddressType, ADDRESS_TYPE_CODES.CORRESPONDENCE.id),
            ),
        )
        .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
        .leftJoin(projectParticipantInIndustreeDb, eq(projectParticipantInIndustreeDb.user, userMasterInIndustreeDb.id))
        .leftJoin(projectInIndustreeDb, eq(projectInIndustreeDb.id, projectParticipantInIndustreeDb.project))
        .where(and(...where))

    return Number(row.count)
}

// ── Find one ──────────────────────────────────────────────────────────────────

export async function findOneStaff(db: Database, staffId: string) {
    const stateMd = aliasedTable(masterDataInIndustreeDb, 'stateMd')
    const districtMd = aliasedTable(masterDataInIndustreeDb, 'districtMd')
    const blockMd = aliasedTable(masterDataInIndustreeDb, 'blockMd')
    const designationMd = aliasedTable(masterDataInIndustreeDb, 'designationMd')
    const departmentMd = aliasedTable(masterDataInIndustreeDb, 'departmentMd')

    const [row] = await db
        .selectDistinct({
            id: userMasterInIndustreeDb.id,
            usersystemid: userMasterInIndustreeDb.usersystemid,
            firstName: userProfileInIndustreeDb.firstname,
            department: userProfileInIndustreeDb.department,
            departmentLabel: departmentMd.description,
            designation: userProfileInIndustreeDb.designation,
            designationLabel: designationMd.description,
            crpid: userProfileInIndustreeDb.crpid,
            stateId: userAddressInIndustreeDb.state,
            stateName: stateMd.description,
            districtId: userAddressInIndustreeDb.district,
            districtName: districtMd.description,
            blockId: userAddressInIndustreeDb.taluk,
            blockName: blockMd.description,
            mbtCode: locationCodesInIndustreeDb.mbtcode,
            mbt: locationCodesInIndustreeDb.mbt,
            panchayat: userAddressInIndustreeDb.panchayat,
            panchayatLabel: gramPanchayatInIndustreeDb.name,
            village: userAddressInIndustreeDb.village,
            villageLabel: villageMasterInIndustreeDb.name,
            project: projectInIndustreeDb.id,
            projectlabel: projectInIndustreeDb.projectname,
        })
        .from(userMasterInIndustreeDb)
        .leftJoin(userProfileInIndustreeDb, eq(userProfileInIndustreeDb.userid, userMasterInIndustreeDb.id))
        .leftJoin(
            userAddressInIndustreeDb,
            and(
                eq(userAddressInIndustreeDb.userMaster, userMasterInIndustreeDb.id),
                eq(userAddressInIndustreeDb.userAddressType, ADDRESS_TYPE_CODES.CORRESPONDENCE.id),
            ),
        )
        .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
        // address stores codes (e.g. "KA") — join on refDataCode, not id
        .leftJoin(stateMd, eq(stateMd.descriptionCode, userAddressInIndustreeDb.state))
        .leftJoin(districtMd, eq(districtMd.descriptionCode, userAddressInIndustreeDb.district))
        .leftJoin(blockMd, eq(blockMd.descriptionCode, userAddressInIndustreeDb.taluk))
        .leftJoin(designationMd, eq(designationMd.refDataCode, userProfileInIndustreeDb.designation))
        .leftJoin(departmentMd, eq(departmentMd.refDataCode, userProfileInIndustreeDb.department))
        .leftJoin(gramPanchayatInIndustreeDb, eq(gramPanchayatInIndustreeDb.id, userAddressInIndustreeDb.panchayat))
        .leftJoin(villageMasterInIndustreeDb, eq(villageMasterInIndustreeDb.id, userAddressInIndustreeDb.village))
        .leftJoin(projectParticipantInIndustreeDb, eq(projectParticipantInIndustreeDb.user, userMasterInIndustreeDb.id))
        .leftJoin(projectInIndustreeDb, eq(projectInIndustreeDb.id, projectParticipantInIndustreeDb.project))
        .where(eq(userMasterInIndustreeDb.id, staffId))

    if (!row) return null

    const contacts = await db
        .select({ value: userContactInIndustreeDb.value, refDataCode: masterDataInIndustreeDb.refDataCode })
        .from(userContactInIndustreeDb)
        .leftJoin(masterDataInIndustreeDb, eq(userContactInIndustreeDb.userContactType, masterDataInIndustreeDb.id))
        .where(eq(userContactInIndustreeDb.userMaster, staffId))

    const phone = contacts.find(c => c.refDataCode === CONTACT_TYPE_CODES.MOBILE.code)?.value ?? null
    const email = contacts.find(c => c.refDataCode === CONTACT_TYPE_CODES.EMAIL.code)?.value ?? null

    return {
        id: row.id,
        firstName: row.firstName ?? null,
        phone,
        email,
        department: row.department ?? null,
        departmentLabel: row.departmentLabel ?? null,
        designation: row.designation ?? null,
        designationLabel: row.designationLabel ?? null,
        crpid: row.crpid ?? row.usersystemid ?? null,
        stateId: row.stateId ?? null,
        state: row.stateName ?? null,
        districtId: row.districtId ?? null,
        district: row.districtName ?? null,
        blockId: row.blockId ?? null,
        block: row.blockName ?? null,
        mbtCode: row.mbtCode ?? null,
        mbt: row.mbt ?? null,
        panchayat: row.panchayat ?? null,
        panchayatLabel: row.panchayatLabel ?? null,
        village: row.village ?? null,
        villageLabel: row.villageLabel ?? null,
        project: row.project ?? null,
        projectlabel: row.projectlabel ?? null,
    }
}

// ── Update ────────────────────────────────────────────────────────────────────

export async function updateStaff(
    db: Database,
    input: UpdateStaffInput,
    userInfo: UserInfo,
): Promise<void> {
    await validateDesignationRequirements(input as any)

    // Find locationCode row for profile.location (needed when mbt changes)
    let locationCodeId: string | null = null
    if (input.mbt) {
        const [loc] = await db
            .select({ id: locationCodesInIndustreeDb.id })
            .from(locationCodesInIndustreeDb)
            .where(and(
                eq(locationCodesInIndustreeDb.isActive, true),
                eq(locationCodesInIndustreeDb.mbtcode, input.mbt),
            ))
            .limit(1)
        locationCodeId = loc?.id ?? null
    }

    await db.transaction(async (tx) => {
        const ops: Promise<unknown>[] = []

        // ── userMaster: update login if phone changed
        if (input.phone) {
            ops.push(
                tx.update(userMasterInIndustreeDb)
                    .set({ login: input.phone, updatedUser: userInfo.userId, updatedTenant: userInfo.admin.tenantId, updatedDateTime: sql`now()` } as any)
                    .where(eq(userMasterInIndustreeDb.id, input.staffId))
            )
        }

        // ── userProfile: update name, designation, department, location
        const profileUpdate: any = {
            updateduser: userInfo.userId,
            updatedtenant: userInfo.admin.tenantId,
            updateddatetime: sql`now()`,
        }
        if (input.firstName) profileUpdate.firstname = input.firstName.trim()
        if (input.designation !== undefined) profileUpdate.designation = input.designation
        if (input.department !== undefined) profileUpdate.department = input.department
        if (input.mbt !== undefined) profileUpdate.location = locationCodeId

        ops.push(
            tx.update(userProfileInIndustreeDb)
                .set(profileUpdate)
                .where(eq(userProfileInIndustreeDb.userid, input.staffId))
        )

        // ── address: upsert correspondence address
        const [existingAddr] = await tx
            .select({ id: userAddressInIndustreeDb.id })
            .from(userAddressInIndustreeDb)
            .where(and(
                eq(userAddressInIndustreeDb.userMaster, input.staffId),
                eq(userAddressInIndustreeDb.userAddressType, ADDRESS_TYPE_CODES.CORRESPONDENCE.id),
            ))
            .limit(1)

        const addrPayload: any = {
            state: input.state ?? null,
            district: input.district ?? null,
            taluk: input.block ?? null,
            panchayat: input.panchayat ?? null,
            village: input.village ?? null,
        }

        if (existingAddr) {
            ops.push(
                tx.update(userAddressInIndustreeDb)
                    .set({ ...addrPayload, updatedDateTime: sql`now()`, updatedUser: userInfo.userId, updatedTenant: userInfo.admin.tenantId } as any)
                    .where(eq(userAddressInIndustreeDb.id, existingAddr.id))
            )
        } else {
            const { randomUUID } = await import('crypto')
            ops.push(
                tx.insert(userAddressInIndustreeDb).values({
                    id: randomUUID(),
                    userMaster: input.staffId,
                    country: '4484033',
                    ...addrPayload,
                    userAddressType: ADDRESS_TYPE_CODES.CORRESPONDENCE.id,
                    createdTenant: userInfo.admin.tenantId,
                    createdUser: userInfo.userId,
                    createdDateTime: sql`now()`,
                } as any)
            )
        }

        // ── contacts: get type IDs then update
        const contactTypes = await tx
            .select({ id: masterDataInIndustreeDb.id, code: masterDataInIndustreeDb.refDataCode })
            .from(masterDataInIndustreeDb)
            .where(or(
                eq(masterDataInIndustreeDb.refDataCode, CONTACT_TYPE_CODES.MOBILE.code),
                eq(masterDataInIndustreeDb.refDataCode, CONTACT_TYPE_CODES.EMAIL.code),
            )!)

        const mobileTypeId = contactTypes.find(c => c.code === CONTACT_TYPE_CODES.MOBILE.code)?.id
        const emailTypeId = contactTypes.find(c => c.code === CONTACT_TYPE_CODES.EMAIL.code)?.id

        if (input.phone && mobileTypeId) {
            ops.push(
                tx.update(userContactInIndustreeDb)
                    .set({ value: input.phone, updatedUser: userInfo.userId, updatedDateTime: sql`now()` } as any)
                    .where(and(
                        eq(userContactInIndustreeDb.userMaster, input.staffId),
                        eq(userContactInIndustreeDb.userContactType, mobileTypeId),
                    ))
            )
        }

        if (input.email && emailTypeId) {
            ops.push(
                tx.update(userContactInIndustreeDb)
                    .set({ value: input.email, updatedUser: userInfo.userId, updatedDateTime: sql`now()` } as any)
                    .where(and(
                        eq(userContactInIndustreeDb.userMaster, input.staffId),
                        eq(userContactInIndustreeDb.userContactType, emailTypeId),
                    ))
            )
        }

        // ── project participant: upsert
        if (input.project !== undefined) {
            const [existing] = await tx
                .select({ id: projectParticipantInIndustreeDb.id })
                .from(projectParticipantInIndustreeDb)
                .where(and(
                    eq(projectParticipantInIndustreeDb.user, input.staffId),
                    eq(projectParticipantInIndustreeDb.isactive, true),
                ))
                .limit(1)

            if (existing) {
                ops.push(
                    tx.update(projectParticipantInIndustreeDb)
                        .set({ project: input.project, updateduser: userInfo.userId, updateddatetime: sql`now()` } as any)
                        .where(eq(projectParticipantInIndustreeDb.id, existing.id))
                )
            } else if (input.project) {
                const { randomUUID } = await import('crypto')
                ops.push(
                    tx.insert(projectParticipantInIndustreeDb).values({
                        id: randomUUID(),
                        user: input.staffId,
                        project: input.project,
                        tenant: userInfo.admin.tenantId,
                        createduser: userInfo.userId,
                        isactive: true,
                        createddatetime: sql`now()`,
                        createdtenant: userInfo.admin.tenantId,
                    } as any)
                )
            }
        }

        await Promise.all(ops)
    })
}


