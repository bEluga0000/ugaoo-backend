import { and, eq, inArray, sql } from 'drizzle-orm'
import { randomUUID } from 'crypto'
import { Database } from '@/config/database'
import {
  gramPanchayatInIndustreeDb,
  locationCodesInIndustreeDb,
  masterDataInIndustreeDb,
  userAddressInIndustreeDb,
  userAssignmentInIndustreeDb,
  userAssignmentListInIndustreeDb,
  userProfileInIndustreeDb,
  villageMasterInIndustreeDb,
} from '@/models/schema'
import { ADDRESS_TYPE_CODES, DESIGNATION_CODES } from '@/constants/masterData'
import { AppError, ErrorCodes } from '@/types/domain'
import { UserInfo } from '@/types/schemas/authSchema'
import {
  ChildLocation,
  GroupedLocation,
  LocationAssignmentRefData,
} from '@/types/schemas/users/locationAssignment'

// ── Designation helpers ───────────────────────────────────────────────────────

function isDesig(code: string, target: { code: string }) {
  return code === target.code
}

function getDesigType(code: string) {
  return {
    isState: isDesig(code, DESIGNATION_CODES.STATE_COORDINATOR),
    isDistrict: isDesig(code, DESIGNATION_CODES.DISTRICT_COORDINATOR),
    isBlock: isDesig(code, DESIGNATION_CODES.BLOCK_COORDINATOR),
    isMbt: isDesig(code, DESIGNATION_CODES.MBT_COORDINATOR),
    isCs: isDesig(code, DESIGNATION_CODES.CLUSTER_SUPERVISOR),
    isCrp: isDesig(code, DESIGNATION_CODES.COMMUNITY_RESOURCE_PERSON),
  }
}

// ── Lookup helpers ────────────────────────────────────────────────────────────

/** Resolve multiple refDataCodes → { code → masterData.id } map */
async function getMdIdMap(db: Database, codes: string[]): Promise<Map<string, string>> {
  if (!codes.length) return new Map()
  const rows = await db
    .select({ id: masterDataInIndustreeDb.id, code: masterDataInIndustreeDb.refDataCode })
    .from(masterDataInIndustreeDb)
    .where(inArray(masterDataInIndustreeDb.refDataCode, codes))
  return new Map(rows.map(r => [r.code!, r.id]))
}

/** Resolve multiple masterData.id → { id → refDataCode } map */
async function getMdCodeMap(db: Database, ids: string[]): Promise<Map<string, string>> {
  if (!ids.length) return new Map()
  const rows = await db
    .select({ id: masterDataInIndustreeDb.id, code: masterDataInIndustreeDb.refDataCode, description: masterDataInIndustreeDb.description })
    .from(masterDataInIndustreeDb)
    .where(inArray(masterDataInIndustreeDb.id, ids))
  return new Map(rows.map(r => [r.id, r.code ?? '']))
}

/** Resolve multiple masterData.id → { id → description } label map */
async function getMdLabelMap(db: Database, ids: string[]): Promise<Map<string, string>> {
  if (!ids.length) return new Map()
  const rows = await db
    .select({ id: masterDataInIndustreeDb.id, description: masterDataInIndustreeDb.description })
    .from(masterDataInIndustreeDb)
    .where(inArray(masterDataInIndustreeDb.id, ids))
  return new Map(rows.map(r => [r.id, r.description ?? '']))
}

/** Resolve batch mbtcodes → { mbtcode → mbt name } */
async function getMbtNameMap(db: Database, mbtcodes: string[]): Promise<Map<string, string>> {
  if (!mbtcodes.length) return new Map()
  const rows = await db
    .select({ mbt: locationCodesInIndustreeDb.mbt, mbtcode: locationCodesInIndustreeDb.mbtcode })
    .from(locationCodesInIndustreeDb)
    .where(inArray(locationCodesInIndustreeDb.mbtcode, mbtcodes))
  return new Map(rows.map(r => [r.mbtcode, r.mbt]))
}

/** Resolve batch locationCodes.mbt names → { mbt name → mbtcode } */
async function getMbtCodeMap(db: Database, mbtNames: string[]): Promise<Map<string, string>> {
  if (!mbtNames.length) return new Map()
  const rows = await db
    .select({ mbt: locationCodesInIndustreeDb.mbt, mbtcode: locationCodesInIndustreeDb.mbtcode })
    .from(locationCodesInIndustreeDb)
    .where(inArray(locationCodesInIndustreeDb.mbt, mbtNames))
  return new Map(rows.map(r => [r.mbt, r.mbtcode]))
}

// ── Get ref data ──────────────────────────────────────────────────────────────

/**
 * Returns available parent/child location pairs for a staff member,
 * based on their designation and assigned home location.
 *
 * parentCode / childCode are the "codes" used by the frontend:
 *   state/district/block → refDataCode (e.g. "KA", "CHI", "MUD")
 *   MBT               → mbtcode
 *   panchayat/village → UUID
 */
export async function getLocationAssignmentRefData(
  db: Database,
  staffId: string,
): Promise<LocationAssignmentRefData> {
  // ── 1. Fetch staff profile + address in one query ─────────────
  const [row] = await db
    .selectDistinct({
      designation: userProfileInIndustreeDb.designation,
      locationId: userProfileInIndustreeDb.location,       // locationCodes.id
      state: userAddressInIndustreeDb.state,               // statecode
      district: userAddressInIndustreeDb.district,         // districtcode
      taluk: userAddressInIndustreeDb.taluk,               // blockcode
      panchayat: userAddressInIndustreeDb.panchayat,       // gramPanchayat.id
    })
    .from(userProfileInIndustreeDb)
    .leftJoin(
      userAddressInIndustreeDb,
      and(
        eq(userAddressInIndustreeDb.userMaster, staffId),
        eq(userAddressInIndustreeDb.userAddressType, ADDRESS_TYPE_CODES.CORRESPONDENCE.id),
      ),
    )
    .where(eq(userProfileInIndustreeDb.userid, staffId))
    .limit(1)

  if (!row?.designation) {
    throw new AppError(ErrorCodes.NOT_FOUND, 404, 'Staff profile not found or designation not set')
  }

  const designation = row.designation
  const { isState, isDistrict, isBlock, isMbt, isCs, isCrp } = getDesigType(designation)

  let refData: GroupedLocation[] = []

  // ── 2. Build refData based on designation ─────────────────────

  if (isState && row.state) {
    // Parent = state, children = all districts in that state
    const [stateMd] = await db
      .select({ description: masterDataInIndustreeDb.description })
      .from(masterDataInIndustreeDb)
      .where(eq(masterDataInIndustreeDb.refDataCode, row.state))
      .limit(1)

    const districts = await db
      .selectDistinct({
        label: locationCodesInIndustreeDb.district,
        code: locationCodesInIndustreeDb.districtcode,
      })
      .from(locationCodesInIndustreeDb)
      .where(and(
        eq(locationCodesInIndustreeDb.statecode, row.state),
        eq(locationCodesInIndustreeDb.isActive, true),
      ))
      .orderBy(locationCodesInIndustreeDb.district)

    refData = [{
      parent: stateMd?.description ?? row.state,
      parentCode: row.state,
      children: districts.map(d => ({ child: d.label, childCode: d.code })),
    }]

  } else if (isDistrict && row.district && row.state) {
    // Parent = district, children = all blocks in that district
    const [districtMd] = await db
      .select({ description: masterDataInIndustreeDb.description })
      .from(masterDataInIndustreeDb)
      .where(eq(masterDataInIndustreeDb.refDataCode, row.district))
      .limit(1)

    const blocks = await db
      .selectDistinct({
        label: locationCodesInIndustreeDb.block,
        code: locationCodesInIndustreeDb.blockcode,
      })
      .from(locationCodesInIndustreeDb)
      .where(and(
        eq(locationCodesInIndustreeDb.statecode, row.state),
        eq(locationCodesInIndustreeDb.districtcode, row.district),
        eq(locationCodesInIndustreeDb.isActive, true),
      ))
      .orderBy(locationCodesInIndustreeDb.block)

    refData = [{
      parent: districtMd?.description ?? row.district,
      parentCode: row.district,
      children: blocks.map(b => ({ child: b.label, childCode: b.code })),
    }]

  } else if (isBlock && row.taluk && row.state && row.district) {
    // Parent = block, children = all MBTs in that block
    const [blockMd] = await db
      .select({ description: masterDataInIndustreeDb.description })
      .from(masterDataInIndustreeDb)
      .where(eq(masterDataInIndustreeDb.refDataCode, row.taluk))
      .limit(1)

    const mbts = await db
      .select({
        label: locationCodesInIndustreeDb.mbt,
        code: locationCodesInIndustreeDb.mbtcode,
      })
      .from(locationCodesInIndustreeDb)
      .where(and(
        eq(locationCodesInIndustreeDb.statecode, row.state),
        eq(locationCodesInIndustreeDb.districtcode, row.district),
        eq(locationCodesInIndustreeDb.blockcode, row.taluk),
        eq(locationCodesInIndustreeDb.isActive, true),
      ))
      .orderBy(locationCodesInIndustreeDb.mbt)

    refData = [{
      parent: blockMd?.description ?? row.taluk,
      parentCode: row.taluk,
      children: mbts.map(m => ({ child: m.label, childCode: m.code })),
    }]

  } else if (isMbt && row.locationId) {
    // Parent = MBT, children = all panchayats for that MBT
    const [mbtRow] = await db
      .select({ mbt: locationCodesInIndustreeDb.mbt, mbtcode: locationCodesInIndustreeDb.mbtcode })
      .from(locationCodesInIndustreeDb)
      .where(eq(locationCodesInIndustreeDb.id, row.locationId))
      .limit(1)

    if (!mbtRow) throw new AppError(ErrorCodes.NOT_FOUND, 404, 'MBT not found for this staff')

    const panchayats = await db
      .select({ id: gramPanchayatInIndustreeDb.id, name: gramPanchayatInIndustreeDb.name })
      .from(gramPanchayatInIndustreeDb)
      .where(and(
        eq(gramPanchayatInIndustreeDb.locationcode, row.locationId),
        eq(gramPanchayatInIndustreeDb.isactive, true),
      ))
      .orderBy(gramPanchayatInIndustreeDb.name)

    refData = [{
      parent: mbtRow.mbt,
      parentCode: mbtRow.mbtcode,
      children: panchayats.map(p => ({ child: p.name, childCode: p.id })),
    }]

  } else if ((isCs || isCrp) && row.panchayat) {
    // Parent = panchayat, children = all villages in that panchayat
    const [panchayatRow] = await db
      .select({ name: gramPanchayatInIndustreeDb.name })
      .from(gramPanchayatInIndustreeDb)
      .where(eq(gramPanchayatInIndustreeDb.id, row.panchayat))
      .limit(1)

    const villages = await db
      .select({ id: villageMasterInIndustreeDb.id, name: villageMasterInIndustreeDb.name })
      .from(villageMasterInIndustreeDb)
      .where(and(
        eq(villageMasterInIndustreeDb.grampanchayat, row.panchayat),
        eq(villageMasterInIndustreeDb.isactive, true),
      ))
      .orderBy(villageMasterInIndustreeDb.name)

    refData = [{
      parent: panchayatRow?.name ?? row.panchayat,
      parentCode: row.panchayat,
      children: villages.map(v => ({ child: v.name, childCode: v.id })),
    }]
  }

  return { designation, refData }
}

// ── Get existing assignments ──────────────────────────────────────────────────

/**
 * Returns currently assigned location pairs for a staff member.
 * Returns the same format as get-refdata but only for assigned items.
 */
export async function getLocationAssignments(
  db: Database,
  staffId: string,
): Promise<GroupedLocation[]> {
  // Get designation to know how to interpret stored codes
  const [profileRow] = await db
    .select({ designation: userProfileInIndustreeDb.designation })
    .from(userProfileInIndustreeDb)
    .where(eq(userProfileInIndustreeDb.userid, staffId))
    .limit(1)

  const designation = profileRow?.designation
  if (!designation) return []

  const { isState, isDistrict, isBlock, isMbt, isCs, isCrp } = getDesigType(designation)

  // Get all active assignments for this staff
  const assignments = await db
    .select({
      id: userAssignmentInIndustreeDb.id,
      assigment: userAssignmentInIndustreeDb.assigment,
    })
    .from(userAssignmentInIndustreeDb)
    .where(and(
      eq(userAssignmentInIndustreeDb.userid, staffId),
      eq(userAssignmentInIndustreeDb.isactive, true),
    ))

  if (!assignments.length) return []

  const assignmentIds = assignments.map(a => a.id)

  // Get all children in one query
  const allLists = await db
    .select({
      userassignment: userAssignmentListInIndustreeDb.userassignment,
      state: userAssignmentListInIndustreeDb.state,
      district: userAssignmentListInIndustreeDb.district,
      block: userAssignmentListInIndustreeDb.block,
      mbt: userAssignmentListInIndustreeDb.mbt,
      panchayat: userAssignmentListInIndustreeDb.panchayat,
      village: userAssignmentListInIndustreeDb.village,
    })
    .from(userAssignmentListInIndustreeDb)
    .where(and(
      inArray(userAssignmentListInIndustreeDb.userassignment, assignmentIds),
      eq(userAssignmentListInIndustreeDb.isactive, true),
    ))

  // Group lists by assignment id
  const listsByAssignment = new Map<string, typeof allLists>()
  for (const list of allLists) {
    const existing = listsByAssignment.get(list.userassignment) ?? []
    existing.push(list)
    listsByAssignment.set(list.userassignment, existing)
  }

  // Collect all codes/IDs for batch label lookups
  const parentCodes = assignments.map(a => a.assigment).filter(Boolean) as string[]
  const childValues = allLists.flatMap(l => [l.district, l.block, l.state, l.mbt, l.panchayat, l.village]).filter(Boolean) as string[]

  // Resolve labels based on designation type
  let parentLabelMap = new Map<string, string>()
  let childLabelMap = new Map<string, string>()
  let childCodeFromStoredMap = new Map<string, string>() // stored value → code to return

  if (isState) {
    // parentCode = statecode, children stored as masterData.id (district)
    const mdLabelMap = await getMdLabelMap(db, childValues)
    const mdCodeByIdMap = await getMdCodeMap(db, childValues)
    parentLabelMap = new Map(
      await Promise.all(parentCodes.map(async code => {
        const [r] = await db.select({ description: masterDataInIndustreeDb.description })
          .from(masterDataInIndustreeDb).where(eq(masterDataInIndustreeDb.refDataCode, code)).limit(1)
        return [code, r?.description ?? code] as [string, string]
      }))
    )
    childLabelMap = mdLabelMap
    childCodeFromStoredMap = mdCodeByIdMap

  } else if (isDistrict) {
    // parentCode = districtcode, children stored as masterData.id (block)
    const mdLabelMap = await getMdLabelMap(db, childValues)
    const mdCodeByIdMap = await getMdCodeMap(db, childValues)
    parentLabelMap = new Map(
      await Promise.all(parentCodes.map(async code => {
        const [r] = await db.select({ description: masterDataInIndustreeDb.description })
          .from(masterDataInIndustreeDb).where(eq(masterDataInIndustreeDb.refDataCode, code)).limit(1)
        return [code, r?.description ?? code] as [string, string]
      }))
    )
    childLabelMap = mdLabelMap
    childCodeFromStoredMap = mdCodeByIdMap

  } else if (isBlock) {
    // parentCode = blockcode, children stored as locationCodes.mbt (name) → return mbtcode
    const mbtCodeByNameMap = await getMbtCodeMap(db, childValues)
    parentLabelMap = new Map(
      await Promise.all(parentCodes.map(async code => {
        const [r] = await db.select({ description: masterDataInIndustreeDb.description })
          .from(masterDataInIndustreeDb).where(eq(masterDataInIndustreeDb.refDataCode, code)).limit(1)
        return [code, r?.description ?? code] as [string, string]
      }))
    )
    // child stored as mbt NAME, return mbtcode as childCode and mbt name as label
    for (const [name, code] of mbtCodeByNameMap) {
      childLabelMap.set(name, name) // label = name
      childCodeFromStoredMap.set(name, code) // stored mbt name → mbtcode
    }

  } else if (isMbt) {
    // parentCode = mbtcode, children stored as gramPanchayat.id → return UUID as childCode
    const mbtNameMap = await getMbtNameMap(db, parentCodes)
    for (const [code, name] of mbtNameMap) parentLabelMap.set(code, name)
    // children: panchayat UUIDs are stored and returned as-is; resolve labels
    const panchayatIds = childValues
    if (panchayatIds.length) {
      const rows = await db.select({ id: gramPanchayatInIndustreeDb.id, name: gramPanchayatInIndustreeDb.name })
        .from(gramPanchayatInIndustreeDb)
        .where(inArray(gramPanchayatInIndustreeDb.id, panchayatIds))
      for (const r of rows) {
        childLabelMap.set(r.id, r.name)
        childCodeFromStoredMap.set(r.id, r.id) // UUID is the code
      }
    }

  } else if (isCs || isCrp) {
    // parentCode = gramPanchayat.id, children stored as villageMaster.id
    if (parentCodes.length) {
      const rows = await db.select({ id: gramPanchayatInIndustreeDb.id, name: gramPanchayatInIndustreeDb.name })
        .from(gramPanchayatInIndustreeDb)
        .where(inArray(gramPanchayatInIndustreeDb.id, parentCodes))
      for (const r of rows) parentLabelMap.set(r.id, r.name)
    }
    if (childValues.length) {
      const rows = await db.select({ id: villageMasterInIndustreeDb.id, name: villageMasterInIndustreeDb.name })
        .from(villageMasterInIndustreeDb)
        .where(inArray(villageMasterInIndustreeDb.id, childValues))
      for (const r of rows) {
        childLabelMap.set(r.id, r.name)
        childCodeFromStoredMap.set(r.id, r.id)
      }
    }
  }

  // Build result
  return assignments.map(assignment => {
    const lists = listsByAssignment.get(assignment.id) ?? []
    const parentCode = assignment.assigment
    const parent = parentLabelMap.get(parentCode) ?? parentCode

    const children: ChildLocation[] = lists.map(l => {
      // Find which column has data
      const stored = l.district ?? l.block ?? l.mbt ?? l.panchayat ?? l.village ?? l.state ?? ''
      const childCode = childCodeFromStoredMap.get(stored) ?? stored
      const child = childLabelMap.get(stored) ?? stored
      return { child, childCode }
    }).filter(c => c.childCode)

    return { parent, parentCode, children }
  })
}

// ── Save assignments ──────────────────────────────────────────────────────────

/**
 * Replaces all location assignments for a staff member.
 * Uses soft-delete: existing rows set to isactive=false, new rows inserted.
 */
export async function saveLocationAssignments(
  db: Database,
  staffId: string,
  locations: Array<{ parent: string; child: string[] }>,
  userInfo: UserInfo,
): Promise<void> {
  // Get designation to know how to store
  const [profileRow] = await db
    .select({ designation: userProfileInIndustreeDb.designation })
    .from(userProfileInIndustreeDb)
    .where(eq(userProfileInIndustreeDb.userid, staffId))
    .limit(1)

  const designation = profileRow?.designation
  if (!designation) throw new AppError(ErrorCodes.NOT_FOUND, 404, 'Staff profile not found')

  const { isState, isDistrict, isBlock, isMbt, isCs, isCrp } = getDesigType(designation)

  await db.transaction(async (tx) => {
    // ── Soft-delete existing assignments ─────────────────────────
    const existing = await tx
      .select({ id: userAssignmentInIndustreeDb.id })
      .from(userAssignmentInIndustreeDb)
      .where(and(
        eq(userAssignmentInIndustreeDb.userid, staffId),
        eq(userAssignmentInIndustreeDb.isactive, true),
      ))

    if (existing.length) {
      const existingIds = existing.map(e => e.id)
      await tx.update(userAssignmentInIndustreeDb)
        .set({ isactive: false, updateduser: userInfo.userId, updateddatetime: sql`now()` } as any)
        .where(inArray(userAssignmentInIndustreeDb.id, existingIds))

      await tx.update(userAssignmentListInIndustreeDb)
        .set({ isactive: false, updateduser: userInfo.userId, updateddatetime: sql`now()` } as any)
        .where(inArray(userAssignmentListInIndustreeDb.userassignment, existingIds))
    }

    // ── Pre-resolve codes → storage values ───────────────────────
    const allParentCodes = locations.map(l => l.parent)
    const allChildCodes = locations.flatMap(l => l.child)

    // masterData IDs for state/district/block codes
    const parentMdIdMap = (isState || isDistrict || isBlock)
      ? await getMdIdMap(db, allParentCodes)
      : new Map<string, string>()

    const childMdIdMap = (isState || isDistrict || isBlock)
      ? await getMdIdMap(db, allChildCodes)
      : new Map<string, string>()

    // MBT names for MBT codes (mbtcode → mbt name)
    const parentMbtNameMap = isMbt
      ? await getMbtNameMap(db, allParentCodes)
      : new Map<string, string>()

    const childMbtNameMap = isBlock
      ? await getMbtNameMap(db, allChildCodes)
      : new Map<string, string>()

    // ── Insert new assignments ────────────────────────────────────
    for (const loc of locations) {
      if (!loc.child.length) continue

      const assignmentId = randomUUID()

      // Resolve parent storage value
      let assignmentRecord: any = {
        id: assignmentId,
        userid: staffId,
        assigment: loc.parent,
        isactive: true,
        createdtenant: userInfo.admin.tenantId,
        createduser: userInfo.userId,
        createddatetime: sql`now()`,
      }

      if (isState) assignmentRecord.state = parentMdIdMap.get(loc.parent) ?? null
      if (isDistrict) assignmentRecord.district = parentMdIdMap.get(loc.parent) ?? null
      if (isBlock) assignmentRecord.block = parentMdIdMap.get(loc.parent) ?? null
      if (isMbt) assignmentRecord.mbt = parentMbtNameMap.get(loc.parent) ?? null
      if (isCs || isCrp) assignmentRecord.panchayat = loc.parent  // already a UUID

      await tx.insert(userAssignmentInIndustreeDb).values(assignmentRecord)

      // Insert children
      const childOps = loc.child.map(childCode => {
        const listId = randomUUID()
        const listRecord: any = {
          id: listId,
          userassignment: assignmentId,
          isactive: true,
          createdtenant: userInfo.admin.tenantId,
          createduser: userInfo.userId,
          createddatetime: sql`now()`,
        }

        if (isState) listRecord.district = childMdIdMap.get(childCode) ?? null
        if (isDistrict) listRecord.block = childMdIdMap.get(childCode) ?? null
        if (isBlock) listRecord.mbt = childMbtNameMap.get(childCode) ?? null
        if (isMbt) listRecord.panchayat = childCode    // gramPanchayat.id (UUID)
        if (isCs || isCrp) listRecord.village = childCode  // villageMaster.id (UUID)

        return tx.insert(userAssignmentListInIndustreeDb).values(listRecord)
      })

      await Promise.all(childOps)
    }
  })
}
