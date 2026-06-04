import { Database } from '@/config/database'
import { and, desc, eq, ilike, sql } from 'drizzle-orm'
import { randomUUID } from 'crypto'
import { AppError, ErrorCodes } from '@/types/domain'
import { UserInfo } from '@/types/schemas/authSchema'
import { CreatePanchayatInput, DeletePanchayatInput, FindPanchayatQuery, GetOnePanchayatQuery, PanchayatOneResponse, PanchayatResponse, UpdatePanchayatInput } from '@/types/schemas/admin/locations/panchayat'
import { gramPanchayatInIndustreeDb, locationCodesInIndustreeDb } from '@/models/schema'

// ✅ FIND ONE PANCHAYAT BY ID - WITH CHECKS
export async function findOnePanchayat(
  db: Database,
  input: GetOnePanchayatQuery
): Promise<PanchayatOneResponse> {
  const result = await db
    .select({
      id: gramPanchayatInIndustreeDb.id,
      name: gramPanchayatInIndustreeDb.name,
      block: locationCodesInIndustreeDb.block,
      blockCode: locationCodesInIndustreeDb.blockcode,
      state: locationCodesInIndustreeDb.state,
      stateCode: locationCodesInIndustreeDb.statecode,
      mbt: locationCodesInIndustreeDb.mbt,
      mbtCode: locationCodesInIndustreeDb.mbtcode,
      district: locationCodesInIndustreeDb.district,
      districtCode: locationCodesInIndustreeDb.districtcode,
    })
    .from(gramPanchayatInIndustreeDb)
    .leftJoin(
      locationCodesInIndustreeDb,
      eq(locationCodesInIndustreeDb.id, gramPanchayatInIndustreeDb.locationcode)
    )
    .where(eq(gramPanchayatInIndustreeDb.id, input.id))
    .limit(1)

  // ✅ CHECK: Result exists and has data
  if (!result || result.length === 0) {
    throw new AppError(
      ErrorCodes.NOT_FOUND,
      404,
      `Panchayat with ID ${input.id} not found`
    )
  }

  return result[0]
}

// ✅ FIND MANY PANCHAYATS
export async function findManyPanchayats(
  db: Database,
  input: FindPanchayatQuery
): Promise<PanchayatResponse[]> {
  const conditions = []

  if (input.state) conditions.push(eq(locationCodesInIndustreeDb.statecode, input.state))
  if (input.district) conditions.push(eq(locationCodesInIndustreeDb.districtcode, input.district))
  if (input.block) conditions.push(eq(locationCodesInIndustreeDb.blockcode, input.block))
  if (input.mbt) conditions.push(eq(locationCodesInIndustreeDb.mbtcode, input.mbt))

  if (input.status === 'active') {
    conditions.push(eq(gramPanchayatInIndustreeDb.isactive, true))
  } else if (input.status === 'inactive') {
    conditions.push(eq(gramPanchayatInIndustreeDb.isactive, false))
  }

  if (input.name) {
    conditions.push(ilike(gramPanchayatInIndustreeDb.name, `${input.name}%`))
  }

  const results = await db
    .select({
      id: gramPanchayatInIndustreeDb.id,
      name: gramPanchayatInIndustreeDb.name,
      mbtShow: sql<string>`COALESCE(${locationCodesInIndustreeDb.mbt}, '') || '/' || COALESCE(${locationCodesInIndustreeDb.mbtcode}, '')`,
      isActive: gramPanchayatInIndustreeDb.isactive,
    })
    .from(gramPanchayatInIndustreeDb)
    .leftJoin(
      locationCodesInIndustreeDb,
      eq(locationCodesInIndustreeDb.id, gramPanchayatInIndustreeDb.locationcode)
    )
    .where(and(...conditions))
    .orderBy(desc(gramPanchayatInIndustreeDb.createdat))
  // .limit(input.limit)
  // .offset(input.offset)

  // ✅ MAP RESULTS WITH "SHOW" FIELDS
  return results
}

// ✅ COUNT PANCHAYATS
export async function countPanchayats(
  db: Database,
  input: FindPanchayatQuery
): Promise<number> {
  const conditions = []

  if (input.state) conditions.push(eq(locationCodesInIndustreeDb.statecode, input.state))
  if (input.district) conditions.push(eq(locationCodesInIndustreeDb.districtcode, input.district))
  if (input.block) conditions.push(eq(locationCodesInIndustreeDb.blockcode, input.block))
  if (input.mbt) conditions.push(eq(locationCodesInIndustreeDb.mbtcode, input.mbt))

  if (input.status === 'active') {
    conditions.push(eq(gramPanchayatInIndustreeDb.isactive, true))
  } else if (input.status === 'inactive') {
    conditions.push(eq(gramPanchayatInIndustreeDb.isactive, false))
  }

  if (input.name) {
    conditions.push(ilike(gramPanchayatInIndustreeDb.name, `${input.name}%`))
  }

  const result = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(gramPanchayatInIndustreeDb)
    .leftJoin(
      locationCodesInIndustreeDb,
      eq(locationCodesInIndustreeDb.id, gramPanchayatInIndustreeDb.locationcode)
    )
    .where(and(...conditions))

  return result[0]?.count || 0
}

// ✅ CREATE PANCHAYAT
export async function createPanchayat(
  db: Database,
  input: CreatePanchayatInput,
  userInfo: UserInfo
): Promise<string> {
  const locationCode = await db
    .select({ id: locationCodesInIndustreeDb.id })
    .from(locationCodesInIndustreeDb)
    .where(
      and(
        eq(locationCodesInIndustreeDb.mbtcode, input.mbt)
      )
    )
    .limit(1)

  if (!locationCode || locationCode.length === 0) {
    throw new AppError(ErrorCodes.NOT_FOUND, 404, 'Location not found!')
  }

  const panchayat = await db
    .insert(gramPanchayatInIndustreeDb)
    .values({
      id: randomUUID(),
      createdby: userInfo.userId,
      locationcode: locationCode[0].id,
      name: input.name,
      createdat: sql`now()`,
    } as any)
    .returning({ id: gramPanchayatInIndustreeDb.id })

  return panchayat[0].id
}

// ✅ UPDATE PANCHAYAT
export async function updatePanchayat(
  db: Database,
  input: UpdatePanchayatInput,
  userInfo: UserInfo
): Promise<string> {
  const locationCode = await db
    .select({ id: locationCodesInIndustreeDb.id })
    .from(locationCodesInIndustreeDb)
    .where(
      and(
        // we will be getting the code so one is enough
        eq(locationCodesInIndustreeDb.mbtcode, input.mbt)
      )
    )
    .limit(1)

  if (!locationCode || locationCode.length === 0) {
    throw new AppError(ErrorCodes.NOT_FOUND, 404, 'Location not found!')
  }

  await db
    .update(gramPanchayatInIndustreeDb)
    .set({
      updatedby: userInfo.userId,
      locationcode: locationCode[0].id,
      name: input.name,
      updatedat: sql`now()`,
    } as any)
    .where(eq(gramPanchayatInIndustreeDb.id, input.id))

  return 'Panchayat updated successfully'
}

// ✅ DELETE PANCHAYAT (soft delete)
export async function deletePanchayat(
  db: Database,
  input: DeletePanchayatInput
): Promise<string> {
  await db
    .update(gramPanchayatInIndustreeDb)
    .set({ isactive: false } as any)
    .where(eq(gramPanchayatInIndustreeDb.id, input.id))

  return 'Panchayat deleted successfully'
}

export async function findPanchayatExists(
  db: Database,
  panchayatId: string,
  locationId?: string,
  mbtCode?: string,
): Promise<boolean> {

  const conditions = [
    eq(gramPanchayatInIndustreeDb.id, panchayatId),
    eq(gramPanchayatInIndustreeDb.isactive, true),
  ];

  if (locationId) {
    conditions.push(
      eq(
        gramPanchayatInIndustreeDb.locationcode,
        locationId,
      ),
    );
  }

  // WITH MBT VALIDATION
  if (mbtCode) {

    conditions.push(
      eq(locationCodesInIndustreeDb.mbtcode, mbtCode),
    );

    const result = await db
      .select({
        id: gramPanchayatInIndustreeDb.id,
      })
      .from(gramPanchayatInIndustreeDb)
      .leftJoin(
        locationCodesInIndustreeDb,
        eq(
          locationCodesInIndustreeDb.id,
          gramPanchayatInIndustreeDb.locationcode,
        ),
      )
      .where(and(...conditions))
      .limit(1);

    return result.length > 0;
  }

  // WITHOUT MBT VALIDATION
  const result = await db
    .select({
      id: gramPanchayatInIndustreeDb.id,
    })
    .from(gramPanchayatInIndustreeDb)
    .where(and(...conditions))
    .limit(1);

  return result.length > 0;
}

// ✅ BULK UPLOAD PANCHAYATS
// export async function bulkUploadPanchayats(
//   db: Database,
//   input: BulkUploadPanchayatInput,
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

//   // ✅ STEP 3: Fetch Existing Panchayats
//   const panchayats = await db
//     .select({
//       name: gramPanchayatInIndustreeDb.name,
//       locationcode: gramPanchayatInIndustreeDb.locationcode,
//     })
//     .from(gramPanchayatInIndustreeDb)

//   const existingPanchayatSet = new Set(
//     panchayats.map((p) => `${p.locationcode}|${normalize(p.name)}`)
//   )

//   // ✅ STEP 4: Detect duplicates and prepare inserts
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

//     if (fileDuplicateSet.has(panchayatKey)) {
//       results.push({
//         __rowNumber: row.__rowNumber,
//         __status: 'INVALID' as const,
//         __error: 'Duplicate panchayat in uploaded file',
//       })
//       continue
//     }

//     fileDuplicateSet.add(panchayatKey)

//     if (existingPanchayatSet.has(panchayatKey)) {
//       results.push({
//         __rowNumber: row.__rowNumber,
//         __status: 'INVALID' as const,
//         __error: 'Panchayat already exists',
//       })
//       continue
//     }

//     inserts.push({
//       id: randomUUID(),
//       name: row.panchayat.trim(),
//       locationcode: mbtId,
//       createdby: userInfo.userId,
//       createdat: sql`now()`,
//     })

//     results.push({
//       __rowNumber: row.__rowNumber,
//       __status: 'UPLOADED' as const,
//       __error: '',
//     })
//   }

//   // ✅ STEP 5: Bulk insert
//   if (inserts.length) {
//     await db.insert(gramPanchayatInIndustreeDb).values(inserts as any)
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