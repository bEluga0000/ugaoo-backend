
import { aliasedTable, and, eq, ilike, or, sql } from 'drizzle-orm';
import { Database } from '../../../config/database';
import {
  locationCodesInIndustreeDb,
  masterDataInIndustreeDb,
} from '../../schema';
import { AppError, ErrorCodes } from '../../../types/domain';

import { CreateMBTQuery, FindOneMBTResponse, MBTQuery, MBTResponse, UpdateMBTQuery } from '../../../types/schemas/mbtSchema';
import { FilterLocationBase, MessageResponse } from '../../../types/schemas/common';
import { UserInfo } from '../../../types/schemas/authSchema';
import { randomUUID } from 'crypto';
import { validateMasterData } from '../../../utils/masterDataValidation';
import { DATA_GROUP_CODES } from '../../../constants/dataGroup';
import { MasterDataValidationRequest } from '../../../types/schemas/masterDataValidation';



// ✅ Find many locations with filters
export async function findManyMBT(
  db: Database,
  input: MBTQuery
): Promise<MBTResponse[]> {
  const baseConditions = [];

  // Aliases to join masterData for code-format-agnostic filtering
  // Supports both old (descriptionCode stored) and new (refDataCode stored) records
  const stateRef = aliasedTable(masterDataInIndustreeDb, 'stateRef');
  const districtRef = aliasedTable(masterDataInIndustreeDb, 'districtRef');
  const blockRef = aliasedTable(masterDataInIndustreeDb, 'blockRef');

  if (input.state) baseConditions.push(eq(stateRef.refDataCode, input.state));
  if (input.district) baseConditions.push(eq(districtRef.refDataCode, input.district));
  if (input.block) baseConditions.push(eq(blockRef.refDataCode, input.block));
  if (input.name) baseConditions.push(ilike(locationCodesInIndustreeDb.mbt, `%${input.name}%`));

  if (input.status === 'active') {
    baseConditions.push(eq(locationCodesInIndustreeDb.isActive, true));
  } else if (input.status === 'inactive') {
    baseConditions.push(eq(locationCodesInIndustreeDb.isActive, false));
  }

  return await db
    .select({
      id: locationCodesInIndustreeDb.id,
      stateShow: sql<string>`${locationCodesInIndustreeDb.state}||'/'||${locationCodesInIndustreeDb.statecode}`,
      districtShow: sql<string>`${locationCodesInIndustreeDb.district}||'/'||${locationCodesInIndustreeDb.districtcode}`,
      blockShow: sql<string>`${locationCodesInIndustreeDb.block}||'/'||${locationCodesInIndustreeDb.blockcode}`,
      mbt: locationCodesInIndustreeDb.mbt,
      mbtcode: locationCodesInIndustreeDb.mbtcode,
      isActive: locationCodesInIndustreeDb.isActive,
    })
    .from(locationCodesInIndustreeDb)
    .leftJoin(stateRef, and(
      eq(stateRef.refclass, DATA_GROUP_CODES.STATE.id),
      or(
        eq(stateRef.refDataCode, locationCodesInIndustreeDb.statecode),
        eq(stateRef.descriptionCode, locationCodesInIndustreeDb.statecode),
      )
    ))
    .leftJoin(districtRef, and(
      eq(districtRef.refclass, DATA_GROUP_CODES.DISTRICT.id),
      or(
        eq(districtRef.refDataCode, locationCodesInIndustreeDb.districtcode),
        eq(districtRef.descriptionCode, locationCodesInIndustreeDb.districtcode),
      )
    ))
    .leftJoin(blockRef, and(
      eq(blockRef.refclass, DATA_GROUP_CODES.BLOCK.id),
      or(
        eq(blockRef.refDataCode, locationCodesInIndustreeDb.blockcode),
        eq(blockRef.descriptionCode, locationCodesInIndustreeDb.blockcode),
      )
    ))
    .where(and(...baseConditions))
    .orderBy(
      locationCodesInIndustreeDb.state,
      locationCodesInIndustreeDb.district,
      locationCodesInIndustreeDb.block,
      locationCodesInIndustreeDb.mbt
    )
}

// ✅ Count locations
export async function countMBT(db: Database, input: MBTQuery): Promise<number> {
  const baseConditions = [];

  const stateRef = aliasedTable(masterDataInIndustreeDb, 'stateRef');
  const districtRef = aliasedTable(masterDataInIndustreeDb, 'districtRef');
  const blockRef = aliasedTable(masterDataInIndustreeDb, 'blockRef');

  if (input.state) baseConditions.push(eq(stateRef.refDataCode, input.state));
  if (input.district) baseConditions.push(eq(districtRef.refDataCode, input.district));
  if (input.block) baseConditions.push(eq(blockRef.refDataCode, input.block));
  if (input.name) baseConditions.push(ilike(locationCodesInIndustreeDb.mbt, `%${input.name}%`));

  if (input.status === 'active') {
    baseConditions.push(eq(locationCodesInIndustreeDb.isActive, true));
  } else if (input.status === 'inactive') {
    baseConditions.push(eq(locationCodesInIndustreeDb.isActive, false));
  }

  const [result] = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(locationCodesInIndustreeDb)
    .leftJoin(stateRef, and(
      eq(stateRef.refclass, DATA_GROUP_CODES.STATE.id),
      or(
        eq(stateRef.refDataCode, locationCodesInIndustreeDb.statecode),
        eq(stateRef.descriptionCode, locationCodesInIndustreeDb.statecode),
      )
    ))
    .leftJoin(districtRef, and(
      eq(districtRef.refclass, DATA_GROUP_CODES.DISTRICT.id),
      or(
        eq(districtRef.refDataCode, locationCodesInIndustreeDb.districtcode),
        eq(districtRef.descriptionCode, locationCodesInIndustreeDb.districtcode),
      )
    ))
    .leftJoin(blockRef, and(
      eq(blockRef.refclass, DATA_GROUP_CODES.BLOCK.id),
      or(
        eq(blockRef.refDataCode, locationCodesInIndustreeDb.blockcode),
        eq(blockRef.descriptionCode, locationCodesInIndustreeDb.blockcode),
      )
    ))
    .where(and(...baseConditions));

  return result?.count || 0;
}

// ✅ Delete location
export async function deleteMBT(db: Database, id): Promise<MessageResponse> {
  const existing = await db
    .select({ id: locationCodesInIndustreeDb.id })
    .from(locationCodesInIndustreeDb)
    .where(eq(locationCodesInIndustreeDb.id, id))
    .limit(1);

  if (existing.length === 0) {
    throw new AppError(ErrorCodes.NOT_FOUND, 404, `Location Code with id ${id} not exist`);
  }

  await db
    .update(locationCodesInIndustreeDb)
    .set({ isActive: false })
    .where(eq(locationCodesInIndustreeDb.id, id));

  return { message: `Location Code with ${id} deleted successfully` }
}

// ✅ CREATE MBT - OPTIMIZED WITH PARALLEL CHECKS
export async function createMBT(
  db: Database,
  input: CreateMBTQuery,
  userInfo: UserInfo
): Promise<MessageResponse> {
  // ✅ CREATE REQUEST OBJECTS
  const stateValidation: MasterDataValidationRequest = {
    searchValue: input.stateCode,
    fieldName: 'State',
    dataGroupId: DATA_GROUP_CODES.STATE.id,
    searchBy: 'code',
  }

  const districtValidation: MasterDataValidationRequest = {
    searchValue: input.districtCode,
    fieldName: 'District',
    dataGroupId: DATA_GROUP_CODES.DISTRICT.id,
    searchBy: 'code',
  }

  const blockValidation: MasterDataValidationRequest = {
    searchValue: input.blockCode,
    fieldName: 'Block',
    dataGroupId: DATA_GROUP_CODES.BLOCK.id,
    searchBy: 'code',
  }

  // ✅ RUN ALL VALIDATIONS IN PARALLEL
  const [dup, stateData, districtData, blockData] = await Promise.all([
    db
      .select({ id: locationCodesInIndustreeDb.id })
      .from(locationCodesInIndustreeDb)
      .where(eq(locationCodesInIndustreeDb.mbtcode, input.mbtCode))
      .limit(1),
    validateMasterData(db, stateValidation),
    validateMasterData(db, districtValidation),
    validateMasterData(db, blockValidation),
  ])


  if (dup.length > 0) {
    throw new AppError(
      ErrorCodes.DUPLICATE_ENTRY,
      409,
      `MBT with code ${input.mbtCode} already exists`
    )
  }

  const [result] = await db
    .insert(locationCodesInIndustreeDb)
    .values({
      id: randomUUID(),
      state: stateData.name,
      statecode: input.stateCode,       // store refDataCode so filters match
      district: districtData.name,
      districtcode: input.districtCode, // store refDataCode so filters match
      block: blockData.name,
      blockcode: input.blockCode,       // store refDataCode so filters match
      mbt: input.mbt,
      mbtcode: input.mbtCode,
      isActive: true,
      createdDateTime: sql`now()`,
      createdUser: userInfo.userId,
    } as any)
    .returning({ id: locationCodesInIndustreeDb.id })

  return {
    message: `MBT created successfully`,
  }
}

// ✅ UPDATE MBT - WITH PROPER VALIDATION
export async function updateMBT(
  db: Database,
  input: UpdateMBTQuery, // ✅ Use typed schema
  userInfo: UserInfo
): Promise<MessageResponse> {
  // ✅ CHECK 1: Verify location exists
  const existingCheck = db
    .select({ id: locationCodesInIndustreeDb.id })
    .from(locationCodesInIndustreeDb)
    .where(eq(locationCodesInIndustreeDb.id, input.id))
    .limit(1)

  // ✅ CHECK 2-4: Validate master data (state, district, block) IN PARALLEL
  const stateValidation: MasterDataValidationRequest = {
    searchValue: input.stateCode,
    fieldName: 'State',
    dataGroupId: DATA_GROUP_CODES.STATE.id,
    searchBy: 'code',
  }

  const districtValidation: MasterDataValidationRequest = {
    searchValue: input.districtCode,
    fieldName: 'District',
    dataGroupId: DATA_GROUP_CODES.DISTRICT.id,
    searchBy: 'code',
  }

  const blockValidation: MasterDataValidationRequest = {
    searchValue: input.blockCode,
    fieldName: 'Block',
    dataGroupId: DATA_GROUP_CODES.BLOCK.id,
    searchBy: 'code',
  }

  // ✅ RUN ALL CHECKS IN PARALLEL
  const [existing, stateData, districtData, blockData] = await Promise.all([
    existingCheck,
    validateMasterData(db, stateValidation),
    validateMasterData(db, districtValidation),
    validateMasterData(db, blockValidation),
  ])

  // ✅ VALIDATE LOCATION EXISTS
  if (existing.length === 0) {
    throw new AppError(
      ErrorCodes.NOT_FOUND,
      404,
      `Location with ID ${input.id} not found`
    )
  }

  await db
    .update(locationCodesInIndustreeDb)
    .set({
      state: stateData.name,
      statecode: input.stateCode,       // store refDataCode so filters match
      district: districtData.name,
      districtcode: input.districtCode, // store refDataCode so filters match
      block: blockData.name,
      blockcode: input.blockCode,       // store refDataCode so filters match
      mbt: input.mbt,
      // mbtcode intentionally not updated
      updatedDateTime: sql`now()`,
      updatedUser: userInfo.userId,
    } as any)
    .where(eq(locationCodesInIndustreeDb.id, input.id))

  return {
    message: `${input.mbt} MBT updated successfully`,
  }
}

// ✅ GET ONE LOCATION BY ID - SIMPLIFIED
export async function findOneMBT(
  db: Database,
  id: string
): Promise<FindOneMBTResponse> {
  const result = await db
    .select({
      id: locationCodesInIndustreeDb.id,
      state: locationCodesInIndustreeDb.state,
      stateCode: locationCodesInIndustreeDb.statecode,
      district: locationCodesInIndustreeDb.district,
      districtCode: locationCodesInIndustreeDb.districtcode,
      block: locationCodesInIndustreeDb.block,
      blockCode: locationCodesInIndustreeDb.blockcode,
      mbt: locationCodesInIndustreeDb.mbt,
      mbtCode: locationCodesInIndustreeDb.mbtcode,
      isActive: locationCodesInIndustreeDb.isActive,
    })
    .from(locationCodesInIndustreeDb)
    .where(eq(locationCodesInIndustreeDb.id, id))
    .limit(1)

  if (!result || result.length === 0) {
    throw new AppError(
      ErrorCodes.NOT_FOUND,
      404,
      `Location with ID ${id} not found`
    )
  }

  return result[0]
}

export async function findLocationExist(
  db: Database,
  input: FilterLocationBase
): Promise<string | null> {
  const conditions = [
    eq(locationCodesInIndustreeDb.isActive, true),
  ];
  if (input.state) {
    conditions.push(
      eq(locationCodesInIndustreeDb.statecode, input.state),
    );
  }

  if (input.district) {
    conditions.push(
      eq(locationCodesInIndustreeDb.districtcode, input.district),
    );
  }

  if (input.block) {
    conditions.push(
      eq(locationCodesInIndustreeDb.blockcode, input.block),
    );
  }

  if (input.mbt) {
    conditions.push(
      eq(locationCodesInIndustreeDb.mbtcode, input.mbt),
    );
  }

  const result = await db
    .select({
      id: locationCodesInIndustreeDb.id,
    })
    .from(locationCodesInIndustreeDb)
    .where(and(...conditions))
    .limit(1);

  return (!result || result.length === 0) ? null : result[0].id
}





