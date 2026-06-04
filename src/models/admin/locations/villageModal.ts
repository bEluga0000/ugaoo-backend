import { Database } from '@/config/database'
import { and, desc, eq, ilike, sql } from 'drizzle-orm'
import { randomUUID } from 'crypto'
import { AppError, ErrorCodes } from '@/types/domain'
import { CreateVillageInput, DeleteVillageInput, FindVillageQuery, UpdateVillageInput, VillageOneResponse, VillageResponse } from '@/types/schemas/admin/locations/villages'
import { gramPanchayatInIndustreeDb, locationCodesInIndustreeDb, villageMasterInIndustreeDb } from '@/models/schema'
import { UserInfo } from '@/types/schemas/authSchema'

// ✅ FIND MANY VILLAGES
export async function findManyVillages(
    db: Database,
    input: FindVillageQuery
): Promise<VillageResponse[]> {
    const conditions = []

    if (input.state) conditions.push(eq(locationCodesInIndustreeDb.statecode, input.state))
    if (input.district) conditions.push(eq(locationCodesInIndustreeDb.districtcode, input.district))
    if (input.block) conditions.push(eq(locationCodesInIndustreeDb.blockcode, input.block))
    if (input.mbt) conditions.push(eq(locationCodesInIndustreeDb.mbtcode, input.mbt))
    if (input.panchayat) conditions.push(eq(gramPanchayatInIndustreeDb.id, input.panchayat))

    if (input.status === 'active') {
        conditions.push(eq(villageMasterInIndustreeDb.isactive, true))
    } else if (input.status === 'inactive') {
        conditions.push(eq(villageMasterInIndustreeDb.isactive, false))
    }

    if (input.name) {
        conditions.push(ilike(villageMasterInIndustreeDb.name, `${input.name}%`))
    }

    return await db
        .select({
            id: villageMasterInIndustreeDb.id,
            name: villageMasterInIndustreeDb.name,
            grampanchayat: gramPanchayatInIndustreeDb.name,
            isActive: villageMasterInIndustreeDb.isactive,
        })
        .from(villageMasterInIndustreeDb)
        .leftJoin(
            gramPanchayatInIndustreeDb,
            eq(villageMasterInIndustreeDb.grampanchayat, gramPanchayatInIndustreeDb.id)
        )
        .leftJoin(
            locationCodesInIndustreeDb,
            eq(locationCodesInIndustreeDb.id, gramPanchayatInIndustreeDb.locationcode)
        )
        .where(and(...conditions))
        .orderBy(desc(villageMasterInIndustreeDb.createdat))
    // .limit(input.limit)
    // .offset(input.offset)
}

// ✅ FIND One VILLAGES
export async function findOneVillages(
    db: Database,
    id: string
): Promise<VillageOneResponse> {

    const result = await db
        .select({
            id: villageMasterInIndustreeDb.id,
            name: villageMasterInIndustreeDb.name,
            grampanchayat: gramPanchayatInIndustreeDb.name,
            grampanchayatId: gramPanchayatInIndustreeDb.id,
            block: locationCodesInIndustreeDb.block,
            blockCode: locationCodesInIndustreeDb.blockcode,
            state: locationCodesInIndustreeDb.state,
            stateCode: locationCodesInIndustreeDb.statecode,
            mbt: locationCodesInIndustreeDb.mbt,
            mbtCode: locationCodesInIndustreeDb.mbtcode,
            district: locationCodesInIndustreeDb.district,
            districtCode: locationCodesInIndustreeDb.districtcode,
        })
        .from(villageMasterInIndustreeDb)
        .leftJoin(
            gramPanchayatInIndustreeDb,
            eq(villageMasterInIndustreeDb.grampanchayat, gramPanchayatInIndustreeDb.id)
        )
        .leftJoin(
            locationCodesInIndustreeDb,
            eq(locationCodesInIndustreeDb.id, gramPanchayatInIndustreeDb.locationcode)
        )
        .where(eq(villageMasterInIndustreeDb.id, id))
    // ✅ Verify result exists
    if (!result || result.length === 0) {
        throw new AppError(
            ErrorCodes.NOT_FOUND,
            404,
            `Village with ID ${id} not found`
        )
    }

    // ✅ RETURN: First result (guaranteed to exist)
    return result[0]
}

// ✅ COUNT VILLAGES
export async function countVillages(
    db: Database,
    input: FindVillageQuery
): Promise<number> {
    const conditions = []

    if (input.state) conditions.push(eq(locationCodesInIndustreeDb.statecode, input.state))
    if (input.district) conditions.push(eq(locationCodesInIndustreeDb.districtcode, input.district))
    if (input.block) conditions.push(eq(locationCodesInIndustreeDb.blockcode, input.block))
    if (input.mbt) conditions.push(eq(locationCodesInIndustreeDb.mbtcode, input.mbt))
    if (input.panchayat) conditions.push(eq(gramPanchayatInIndustreeDb.id, input.panchayat))

    if (input.status === 'active') {
        conditions.push(eq(villageMasterInIndustreeDb.isactive, true))
    } else if (input.status === 'inactive') {
        conditions.push(eq(villageMasterInIndustreeDb.isactive, false))
    }

    if (input.name) {
        conditions.push(ilike(villageMasterInIndustreeDb.name, `${input.name}%`))
    }

    const result = await db
        .select({ count: sql<number>`COUNT(*)` })
        .from(villageMasterInIndustreeDb)
        .leftJoin(
            gramPanchayatInIndustreeDb,
            eq(villageMasterInIndustreeDb.grampanchayat, gramPanchayatInIndustreeDb.id)
        )
        .leftJoin(
            locationCodesInIndustreeDb,
            eq(locationCodesInIndustreeDb.id, gramPanchayatInIndustreeDb.locationcode)
        )
        .where(and(...conditions))

    return result[0]?.count || 0
}

// ✅ CREATE VILLAGE
export async function createVillage(
    db: Database,
    input: CreateVillageInput,
    userInfo: UserInfo
): Promise<string> {
    const gramPanchayath = await db
        .select({ id: gramPanchayatInIndustreeDb.id })
        .from(gramPanchayatInIndustreeDb)
        .where(eq(gramPanchayatInIndustreeDb.id, input.gramPanchayathId))
        .limit(1)

    if (!gramPanchayath || gramPanchayath.length === 0) {
        throw new AppError(ErrorCodes.NOT_FOUND, 404, 'Gram Panchayath not found!')
    }

    const village = await db
        .insert(villageMasterInIndustreeDb)
        .values({
            id: randomUUID(),
            createdby: userInfo.userId,
            grampanchayat: gramPanchayath[0].id,
            name: input.name,
            createdat: sql`now()`,
        } as any)
        .returning({ id: villageMasterInIndustreeDb.id })

    return village[0].id
}

// ✅ UPDATE VILLAGE
export async function updateVillage(
    db: Database,
    input: UpdateVillageInput,
    userInfo: UserInfo
): Promise<string> {
    const gramPanchayath = await db
        .select({ id: gramPanchayatInIndustreeDb.id })
        .from(gramPanchayatInIndustreeDb)
        .where(eq(gramPanchayatInIndustreeDb.id, input.gramPanchayathId))
        .limit(1)

    if (!gramPanchayath || gramPanchayath.length === 0) {
        throw new AppError(ErrorCodes.NOT_FOUND, 404, 'Gram Panchayath not found!')
    }

    await db
        .update(villageMasterInIndustreeDb)
        .set({
            updatedby: userInfo.userId,
            grampanchayat: gramPanchayath[0].id,
            name: input.name,
            updatedat: sql`now()`,
        } as any)
        .where(eq(villageMasterInIndustreeDb.id, input.id))

    return 'Village updated successfully'
}

// ✅ DELETE VILLAGE (soft delete)
export async function deleteVillage(
    db: Database,
    input: DeleteVillageInput
): Promise<string> {
    await db
        .update(villageMasterInIndustreeDb)
        .set({ isactive: false } as any)
        .where(eq(villageMasterInIndustreeDb.id, input.id))

    return 'Village deleted successfully'
}

export async function findVillageExists(
    db: Database,
    villageId: string,
    // in hirarchey we need this
    grampanchayatId?: string,
): Promise<boolean> {

    const conditions = [
        eq(villageMasterInIndustreeDb.id, villageId),
        eq(villageMasterInIndustreeDb.isactive, true),
    ];

    // Optional hierarchy validation
    if (grampanchayatId) {
        conditions.push(
            eq(
                villageMasterInIndustreeDb.grampanchayat,
                grampanchayatId,
            ),
        );
    }

    const result = await db
        .select({
            id: villageMasterInIndustreeDb.id,
        })
        .from(villageMasterInIndustreeDb)
        .where(and(...conditions))
        .limit(1);

    return result.length > 0;
}

// // ✅ BULK UPLOAD VILLAGES
// export async function bulkUploadVillages(
//   db: Database,
//   input: BulkUploadVillageInput,
//   userInfo: UserInfo
// ): Promise<BulkUploadResponse> {
//   const normalize = (v?: string) => v?.trim().toLowerCase()

//   const results: any[] = []
//   const validRows = input.rows.filter((row) => row.__uiStatus === 'VALID')

//   // ✅ STEP 1: If no valid rows, return early
//   if (!validRows.length) {
//     const invalidResults = input.rows
//       .filter((row) => row.__uiStatus === 'INVALID')
//       .map((row) => ({
//         __rowNumber: row.__rowNumber,
//         __status: 'INVALID' as const,
//         __error: row.__uiError ?? 'Frontend validation failed',
//       }))

//     return {
//       rows: invalidResults,
//       summary: {
//         total: input.rows.length,
//         success: 0,
//         failed: invalidResults.length,
//       },
//     }
//   }

//   // ✅ STEP 2: Fetch MBTs
//   const mbts = [...new Set(validRows.map((r) => r.mbt).filter(Boolean))]

//   const locations = await db
//     .select({
//       id: locationCodesInIndustreeDb.id,
//       mbt: locationCodesInIndustreeDb.mbt,
//     })
//     .from(locationCodesInIndustreeDb)
//     .where(inArray(locationCodesInIndustreeDb.mbt, mbts))

//   const mbtMap = new Map<string, string>()
//   locations.forEach((l) => {
//     mbtMap.set(normalize(l.mbt), l.id)
//   })

//   // ✅ STEP 3: Fetch Panchayats
//   const panchayats = await db
//     .select({
//       id: gramPanchayatInIndustreeDb.id,
//       name: gramPanchayatInIndustreeDb.name,
//       locationcode: gramPanchayatInIndustreeDb.locationcode,
//     })
//     .from(gramPanchayatInIndustreeDb)

//   const panchayatMap = new Map<string, string>()
//   panchayats.forEach((p) => {
//     const key = `${p.locationcode}|${normalize(p.name)}`
//     panchayatMap.set(key, p.id)
//   })

//   // ✅ STEP 4: Fetch Existing Villages
//   const villages = await db
//     .select({
//       name: villageMasterInIndustreeDb.name,
//       panchayat: villageMasterInIndustreeDb.grampanchayat,
//     })
//     .from(villageMasterInIndustreeDb)

//   const existingVillageSet = new Set(
//     villages.map((v) => `${v.panchayat}|${normalize(v.name)}`)
//   )

//   // ✅ STEP 5: Detect duplicates and prepare inserts
//   const fileDuplicateSet = new Set<string>()
//   const inserts: any[] = []

//   for (const row of validRows) {
//     const mbtId = mbtMap.get(normalize(row.mbt))

//     if (!mbtId) {
//       results.push({
//         __rowNumber: row.__rowNumber,
//         __status: 'INVALID' as const,
//         __error: `MBT (${row.mbt}) not found`,
//       })
//       continue
//     }

//     const panchayatKey = `${mbtId}|${normalize(row.panchayat)}`
//     const panchayatId = panchayatMap.get(panchayatKey)

//     if (!panchayatId) {
//       results.push({
//         __rowNumber: row.__rowNumber,
//         __status: 'INVALID' as const,
//         __error: `Panchayat (${row.panchayat}) not found in MBT`,
//       })
//       continue
//     }

//     const villageKey = `${panchayatId}|${normalize(row.village)}`

//     if (fileDuplicateSet.has(villageKey)) {
//       results.push({
//         __rowNumber: row.__rowNumber,
//         __status: 'INVALID' as const,
//         __error: 'Duplicate village in uploaded file',
//       })
//       continue
//     }

//     fileDuplicateSet.add(villageKey)

//     if (existingVillageSet.has(villageKey)) {
//       results.push({
//         __rowNumber: row.__rowNumber,
//         __status: 'INVALID' as const,
//         __error: 'Village already exists',
//       })
//       continue
//     }

//     inserts.push({
//       id: randomUUID(),
//       name: row.village.trim(),
//       grampanchayat: panchayatId,
//       createdby: userInfo.userId,
//       createdat: sql`now()`,
//     })

//     results.push({
//       __rowNumber: row.__rowNumber,
//       __status: 'UPLOADED' as const,
//       __error: '',
//     })
//   }

//   // ✅ STEP 6: Bulk insert
//   if (inserts.length) {
//     await db.insert(villageMasterInIndustreeDb).values(inserts as any)
//   }

//   const success = results.filter((r) => r.__status === 'UPLOADED').length

//   return {
//     rows: results.sort((a, b) => a.__rowNumber - b.__rowNumber),
//     summary: {
//       total: input.rows.length,
//       success,
//       failed: input.rows.length - success,
//     },
//   }
// }