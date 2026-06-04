import { and, eq } from 'drizzle-orm'
import type { Database } from '@/config/database'
import { locationCodesInIndustreeDb, gramPanchayatInIndustreeDb, villageMasterInIndustreeDb } from '@/models/schema'
import type { CommonOptions, FilterLocationBase } from '@/types/schemas/common'
import type { LocationOptionsResponse } from '@/types/schemas/admin/locations/locationOption'

export async function getLocationOptions(
  db: Database,
  input: FilterLocationBase
): Promise<LocationOptionsResponse> {
  try {
    const [states, districts, blocks, mbts, panchayats, villages] = await Promise.all([
      getStates(db),
      getDistrictsByState(db, input.state),
      getBlocksByDistrict(db, input.state, input.district),
      getMBTsByBlock(db, input.state, input.district, input.block),
      getPanchayatsByMBT(db, input.mbt),
      getVillagesByPanchayat(db, input.panchayat),
    ])
    return { states, districts, blocks, mbts, panchayats, villages }
  } catch {
    return { states: [], districts: [], blocks: [], mbts: [], panchayats: [], villages: [] }
  }
}

// State value = masterData UUID (for use in userAddress.state filter)
export async function getStates(db: Database): Promise<CommonOptions> {
  try {
    const results = await db
      .selectDistinct({
        label: locationCodesInIndustreeDb.state,
        value: locationCodesInIndustreeDb.statecode,
      })
      .from(locationCodesInIndustreeDb)
      .where(eq(locationCodesInIndustreeDb.isActive, true))
      .orderBy(locationCodesInIndustreeDb.state)
    return results
  } catch { return [] }
}

// stateId = masterData UUID; district value = masterData UUID
export async function getDistrictsByState(db: Database, stateId?: string): Promise<CommonOptions> {
  if (!stateId) return []
  try {
    const results = await db
      .selectDistinct({
        label: locationCodesInIndustreeDb.district,
        value: locationCodesInIndustreeDb.districtcode,
      })
      .from(locationCodesInIndustreeDb)
      .where(and(eq(locationCodesInIndustreeDb.isActive, true), eq(locationCodesInIndustreeDb.statecode, stateId),))
      .orderBy(locationCodesInIndustreeDb.district)
    return results
  } catch { return [] }
}

// districtId = masterData UUID; block value = masterData UUID
export async function getBlocksByDistrict(db: Database, stateId?: string, districtId?: string): Promise<CommonOptions> {
  if (!districtId) return []
  try {

    const results = await db
      .selectDistinct({
        label: locationCodesInIndustreeDb.block,
        value: locationCodesInIndustreeDb.blockcode,
      })
      .from(locationCodesInIndustreeDb)
      .where(and(eq(locationCodesInIndustreeDb.isActive, true), eq(locationCodesInIndustreeDb.districtcode, districtId), eq(locationCodesInIndustreeDb.statecode, stateId)))
      .orderBy(locationCodesInIndustreeDb.block)
    return results
  } catch { return [] }
}

// blockId = masterData UUID; mbt value = mbtcode string (no masterData for MBTs)
export async function getMBTsByBlock(db: Database, stateId?: string, districtId?: string, blockId?: string): Promise<CommonOptions> {
  if (!blockId) return []
  try {

    const results = await db
      .selectDistinct({
        label: locationCodesInIndustreeDb.mbt,
        value: locationCodesInIndustreeDb.mbtcode,
      })
      .from(locationCodesInIndustreeDb)
      .where(and(eq(locationCodesInIndustreeDb.isActive, true), eq(locationCodesInIndustreeDb.districtcode, districtId), eq(locationCodesInIndustreeDb.statecode, stateId), eq(locationCodesInIndustreeDb.blockcode, blockId),))
      .orderBy(locationCodesInIndustreeDb.mbt)
    return results
  } catch { return [] }
}

// mbtCode = mbtcode string; panchayat value = gramPanchayat UUID
export async function getPanchayatsByMBT(db: Database, mbtCode?: string): Promise<CommonOptions> {
  if (!mbtCode) return []
  try {
    const results = await db
      .selectDistinct({
        label: gramPanchayatInIndustreeDb.name,
        value: gramPanchayatInIndustreeDb.id,
      })
      .from(gramPanchayatInIndustreeDb)
      .innerJoin(
        locationCodesInIndustreeDb,
        eq(locationCodesInIndustreeDb.id, gramPanchayatInIndustreeDb.locationcode),
      )
      .where(and(
        eq(locationCodesInIndustreeDb.mbtcode, mbtCode),
        eq(locationCodesInIndustreeDb.isActive, true),
      ))
      .orderBy(gramPanchayatInIndustreeDb.name)
    return results
  } catch { return [] }
}

// panchayatId = gramPanchayat UUID; village value = villageMaster UUID
export async function getVillagesByPanchayat(db: Database, panchayatId?: string): Promise<CommonOptions> {
  if (!panchayatId) return []
  try {
    const results = await db
      .selectDistinct({
        label: villageMasterInIndustreeDb.name,
        value: villageMasterInIndustreeDb.id,
      })
      .from(villageMasterInIndustreeDb)
      .where(eq(villageMasterInIndustreeDb.grampanchayat, panchayatId))
      .orderBy(villageMasterInIndustreeDb.name)
    return results
  } catch { return [] }
}
