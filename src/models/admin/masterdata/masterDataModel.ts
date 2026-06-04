import { randomUUID } from 'crypto';
import { and, eq, ilike, ne, sql, } from 'drizzle-orm';
import { aliasedTable } from 'drizzle-orm';
import { Database } from '@/config/database';
import { UserInfo } from '@/types/schemas/authSchema';
import { masterDataInIndustreeDb, dataClassInIndustreeDb, masterDataHierarchyInIndustreeDb, dataClassHierarchyInIndustreeDb, masterDataTranslationInIndustreeDb } from '@/models/schema';
import { AppError, ErrorCodes } from '@/types/domain';
import { MasterDataResponse, CreateMasterDataInput, MasterDataQuery, MasterDataOptionRequest, EditMasterDataInput, MasterDataOneResponse, AddOptionTranslationInput, } from '@/types/schemas/admin/masterdata/masterData';
import { CommonOptions, ValueType } from '@/types/schemas/common';
import { generateCode } from '@/utils/generateCode';
import { dataGroupExistCheck } from './dataGroupModel';

// ✅ Create master data
export async function createMasterData(
  db: Database,
  input: CreateMasterDataInput,
  userInfo: UserInfo
): Promise<string> {
  const code = generateCode(input.name, input.refClassCode)
  // Validate data group exists
  const dataGroup = await dataGroupExistCheck("code", input.refClassCode, db)

  if (dataGroup.length === 0) {
    throw new AppError(ErrorCodes.NOT_FOUND, 404, 'Data group not found');
  }

  // Check if code already exists
  const existing = await masterDataExistCheck("code", code, db,)


  if (existing.length > 0) {
    throw new AppError(ErrorCodes.DUPLICATE_ENTRY, 409, `Master data with code ${code} already exists`);
  }

  // Check if sourceId already exists (if provided)
  if (input.sourceId) {
    const sourceExists = await masterDataExistCheck("sourceId", input.sourceId, db)

    if (sourceExists.length > 0) {
      throw new AppError(
        ErrorCodes.DUPLICATE_ENTRY,
        409,
        `Master data with source ID ${input.sourceId} already exists`
      );
    }
  }
  // check if description code already exists
  if (input.descriptionCode) {
    const descriptionCodeExists = await masterDataExistCheck("descriptionCode", input.descriptionCode, db)

    if (descriptionCodeExists.length > 0) {
      throw new AppError(
        ErrorCodes.DUPLICATE_ENTRY,
        409,
        `Master data with description code ID ${input.descriptionCode} already exists`
      );
    }
  }
  // check if parent data exists or not
  let parentId: string | null = null;
  if (input.parentDataCode) {
    const data = await masterDataExistCheck("code", input.parentDataCode, db)

    if (data.length == 0) {
      throw new AppError(
        ErrorCodes.DUPLICATE_ENTRY,
        409,
        `Parent code ${input.parentDataCode} not exists`
      );
    }
    else
      parentId = data[0].id
  }

  const dataId = await db.transaction(async (tsx) => {
    const [result] = await tsx
      .insert(masterDataInIndustreeDb)
      .values({
        id: randomUUID(),
        description: input.name,
        refclass: dataGroup[0].id,
        refDataCode: code,
        previousid: input.sourceId || null,
        descriptionCode: input.descriptionCode || null,
        createddatetime: sql`now()`,
        createduser: userInfo.userId,
        createdtenant: userInfo.admin?.tenantId,
        isactive: true,
      } as any)
      .returning({ id: masterDataInIndustreeDb.id });

    if (parentId && result.id) {
      await insertMasterDataHirarchey(result.id, parentId, tsx)
    }

    return result.id;
  })

  return dataId

}

// ✅ Get all master data
export async function getMasterData(
  db: Database,
  query: MasterDataQuery
): Promise<MasterDataResponse[]> {
  const conditions = [];
  const refClassAlias = aliasedTable(dataClassInIndustreeDb, 'refClassAlias');
  const parentRefData = aliasedTable(masterDataInIndustreeDb, 'parentRefData');

  if (query.dataGroup) {
    conditions.push(eq(dataClassInIndustreeDb.code, query.dataGroup));
  }

  if (query.name) {
    conditions.push(ilike(masterDataInIndustreeDb.description, `%${query.name}%`));
  }

  if (query.status === 'active') {
    conditions.push(eq(masterDataInIndustreeDb.isactive, true));
  } else if (query.status === 'inactive') {
    conditions.push(eq(masterDataInIndustreeDb.isactive, false));
  }

  const selectConfig = {
    id: masterDataInIndustreeDb.id,
    dataGroup: dataClassInIndustreeDb.name,
    code: masterDataInIndustreeDb.refDataCode,
    label: masterDataInIndustreeDb.description,
    parentData: sql<string>`COALESCE(${parentRefData.description}, '') || '/' || COALESCE(${refClassAlias.name}, '')`,
    isActive: masterDataInIndustreeDb.isactive,
    descriptionCode: masterDataInIndustreeDb.descriptionCode,
  };

  const results = await db
    .select(selectConfig)
    .from(masterDataInIndustreeDb)
    .leftJoin(dataClassInIndustreeDb, eq(dataClassInIndustreeDb.id, masterDataInIndustreeDb.refclass))
    .leftJoin(
      masterDataHierarchyInIndustreeDb,
      eq(masterDataInIndustreeDb.id, masterDataHierarchyInIndustreeDb.refdata)
    )
    .leftJoin(parentRefData, eq(parentRefData.id, masterDataHierarchyInIndustreeDb.parentrefdata))
    .leftJoin(
      dataClassHierarchyInIndustreeDb,
      eq(dataClassHierarchyInIndustreeDb.refclass, dataClassInIndustreeDb.id)
    )
    .leftJoin(refClassAlias, eq(dataClassHierarchyInIndustreeDb.parentrefclass, refClassAlias.id))
    .where(
      and(
        ...conditions,
      )
    )
    .orderBy(masterDataInIndustreeDb.createddatetime)

  return results as MasterDataResponse[]
}

// ✅ Get one master data
export async function getOneMasterData(
  db: Database,
  id: string
): Promise<MasterDataOneResponse> {
  const parentRefData = aliasedTable(masterDataInIndustreeDb, 'parentRefData');

  const selectConfig = {
    id: masterDataInIndustreeDb.id,
    dataGroup: dataClassInIndustreeDb.name,
    dataGroupId: dataClassInIndustreeDb.code,
    code: masterDataInIndustreeDb.refDataCode,
    label: masterDataInIndustreeDb.description,
    parentData: parentRefData.description,
    parentDataId: parentRefData.refDataCode,
    descriptionCode: masterDataInIndustreeDb.descriptionCode,
  };

  const [results] = await db
    .select(selectConfig)
    .from(masterDataInIndustreeDb)
    .leftJoin(dataClassInIndustreeDb, eq(dataClassInIndustreeDb.id, masterDataInIndustreeDb.refclass))
    .leftJoin(
      masterDataHierarchyInIndustreeDb,
      eq(masterDataInIndustreeDb.id, masterDataHierarchyInIndustreeDb.refdata)
    )
    .leftJoin(parentRefData, eq(parentRefData.id, masterDataHierarchyInIndustreeDb.parentrefdata))
    .leftJoin(
      dataClassHierarchyInIndustreeDb,
      eq(dataClassHierarchyInIndustreeDb.refclass, dataClassInIndustreeDb.id)
    )
    .where(
      eq(masterDataInIndustreeDb.id, id)
    )

  return results as MasterDataOneResponse
}

// ✅ Get master data count
export async function getMasterDataCount(
  db: Database,
  query: MasterDataQuery
): Promise<number> {
  const conditions = [];

  if (query.dataGroup) {
    conditions.push(eq(masterDataInIndustreeDb.refclass, query.dataGroup));
  }

  if (query.name) {
    conditions.push(ilike(masterDataInIndustreeDb.description, `%${query.name}%`));
  }

  if (query.status === 'active') {
    conditions.push(eq(masterDataInIndustreeDb.isactive, true));
  } else if (query.status === 'inactive') {
    conditions.push(eq(masterDataInIndustreeDb.isactive, false));
  }

  const [result] = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(masterDataInIndustreeDb)
    .where(and(...conditions));

  return result?.count || 0;
}

// ✅ Update master data
export async function updateMasterData(
  db: Database,
  input: EditMasterDataInput,
  userInfo: UserInfo
): Promise<void> {

  // ✅ RUN ALL CHECKS IN PARALLEL
  const [existingResult, parentResult, descriptionCodeResult] = await Promise.all([
    // Query 1: Check if master data exists
    masterDataExistCheck('id', input.id, db),

    // Query 2: Check if parent exists (only if parentDataCode provided)
    input.parentDataCode
      ? masterDataExistCheck('code', input.parentDataCode, db)
      : Promise.resolve(null),

    // Query 3: Check if descriptionCode already exists (if provided)
    input.descriptionCode
      ? masterDataExistCheck('descriptionCode', input.descriptionCode, db, false, [ne(masterDataInIndustreeDb.id, input.id)])
      : Promise.resolve(null),
  ])

  // ✅ Validate existing master data
  if (!existingResult) {
    throw new AppError(
      ErrorCodes.NOT_FOUND,
      404,
      `Master data with id ${input.id} not found`
    )
  }

  // ✅ Validate parent if provided
  let parentId: string | null = null
  if (input.parentDataCode) {
    if (!parentResult || parentResult.length === 0) {
      throw new AppError(
        ErrorCodes.NOT_FOUND,
        404,
        `Parent master data with code ${input.parentDataCode} not found`
      )
    }
    parentId = parentResult[0].id
  }

  // ✅ Validate descriptionCode if provided
  if (input.descriptionCode && descriptionCodeResult.length > 0) {
    throw new AppError(
      ErrorCodes.DUPLICATE_ENTRY,
      409,
      `Master data with description code ${input.descriptionCode} already exists`
    )
  }

  // ✅ TRANSACTION - Update master data and hierarchy
  await db.transaction(async (tsx) => {
    // ✅ 1. Update master data
    await tsx
      .update(masterDataInIndustreeDb)
      .set({
        ...(input.name && { description: input.name }),
        ...(input.descriptionCode && { descriptionCode: input.descriptionCode }),
        updateddatetime: sql`now()`,
        updateduser: userInfo.userId,
      } as any)
      .where(eq(masterDataInIndustreeDb.id, input.id))

    // ✅ 2. Update or create hierarchy
    if (parentId) {
      const [hierarchy] = await tsx
        .select({ id: masterDataHierarchyInIndustreeDb.id })
        .from(masterDataHierarchyInIndustreeDb)
        .where(eq(masterDataHierarchyInIndustreeDb.refdata, input.id))
        .limit(1)

      if (!hierarchy) {
        // ✅ Create new hierarchy if doesn't exist
        await insertMasterDataHirarchey(input.id, parentId, tsx)
      } else {
        // ✅ Update existing hierarchy
        await tsx
          .update(masterDataHierarchyInIndustreeDb)
          .set({
            parentrefdata: parentId,
            isactive: true,
          })
          .where(eq(masterDataHierarchyInIndustreeDb.refdata, input.id))
      }
    } else if (input.parentDataCode === null || input.parentDataCode === '') {
      // ✅ Remove parent if explicitly set to null/empty
      await tsx
        .update(masterDataHierarchyInIndustreeDb)
        .set({ isactive: false })
        .where(eq(masterDataHierarchyInIndustreeDb.refdata, input.id))
    }
  })

}

// ✅ Delete master data
export async function deleteMasterData(db: Database, id: string): Promise<void> {
  // Check if exists
  const existing = await db
    .select({ id: masterDataInIndustreeDb.id })
    .from(masterDataInIndustreeDb)
    .where(eq(masterDataInIndustreeDb.id, id))
    .limit(1);

  if (existing.length === 0) {
    throw new AppError(ErrorCodes.NOT_FOUND, 404, 'Master data not found');
  }

  await db
    .update(masterDataInIndustreeDb)
    .set({ isactive: false })
    .where(eq(masterDataInIndustreeDb.id, id));
}

// ✅ Generic get options from master data
export async function getOptions(
  db: Database,
  query: MasterDataOptionRequest,
): Promise<CommonOptions> {

  const conditions = [eq(masterDataInIndustreeDb.isactive, true)]
  if (query.dataGroup) {
    conditions.push(ilike(masterDataInIndustreeDb.refDataCode, `${query.dataGroup}.%`))
  }
  const resluts = await db
    .select({
      value: query.value === 'id' ? masterDataInIndustreeDb.id : masterDataInIndustreeDb.refDataCode,
      label: masterDataInIndustreeDb.description,
    })
    .from(masterDataInIndustreeDb)
    .where(and(...conditions))
  return resluts
}

// ✅ Generic get option translations
export async function getOptionTranslations(
  db: Database,
  masterDataId: string,
) {
  const masterDataTable = aliasedTable(masterDataInIndustreeDb, 'masterDataTable');

  return await db
    .select({
      id: masterDataTranslationInIndustreeDb.id,
      language: masterDataTranslationInIndustreeDb.languageCode,
      languageLabel: masterDataInIndustreeDb.description,
      languageId: masterDataInIndustreeDb.id,
      description: masterDataTranslationInIndustreeDb.description,
    })
    .from(masterDataTranslationInIndustreeDb)
    .leftJoin(
      masterDataInIndustreeDb,
      eq(masterDataInIndustreeDb.refDataCode, masterDataTranslationInIndustreeDb.languageCode)
    )
    .leftJoin(masterDataTable, eq(masterDataTable.refDataCode, masterDataTranslationInIndustreeDb.masterdataId))
    .where(and(eq(masterDataTable.refDataCode, masterDataId), eq(masterDataTranslationInIndustreeDb.isactive, true)));
}

// ✅ Generic add option translation
export async function addOptionTranslation(
  db: Database,
  input:AddOptionTranslationInput,
  userInfo: UserInfo
) {
  return await db.transaction(async (tsx) => {
    const insertedArray = [];

    for (const option of input) {
      // Get language code (input is a refDataCode like "LANGUAGE.TEL")
      const languageCode = await tsx
        .select({ code: masterDataInIndustreeDb.refDataCode })
        .from(masterDataInIndustreeDb)
        .where(eq(masterDataInIndustreeDb.refDataCode, option.languageCode));

      if (!languageCode || languageCode.length === 0) {
        throw new AppError(
          ErrorCodes.NOT_FOUND,
          404,
          `Language Code not found for ID: ${option.languageCode}`
        );
      }

      // Get master data code (input is a refDataCode like "VILLAGE_ORG.YES")
      const masterDataCode = await tsx
        .select({ code: masterDataInIndustreeDb.refDataCode })
        .from(masterDataInIndustreeDb)
        .where(eq(masterDataInIndustreeDb.refDataCode, option.masterDataId));

      if (!masterDataCode || masterDataCode.length === 0) {
        throw new AppError(
          ErrorCodes.NOT_FOUND,
          404,
          `Master data not found: ${option.masterDataId}`
        );
      }

      // Check if translation exists
      const existing = await tsx
        .select({ id: masterDataTranslationInIndustreeDb.id })
        .from(masterDataTranslationInIndustreeDb)
        .where(
          and(
            eq(masterDataTranslationInIndustreeDb.masterdataId, masterDataCode[0].code),
            eq(masterDataTranslationInIndustreeDb.languageCode, languageCode[0].code)
          )
        );

      if (existing.length > 0) {
        // Update
        const result = await tsx
          .update(masterDataTranslationInIndustreeDb)
          .set({
            masterdataId: masterDataCode[0].code,
            languageCode: languageCode[0].code,
            description: option.description,
            updatedtenant: userInfo.admin?.tenantId,
            updateduser: userInfo.userId,
            isactive: true,
            updateddatetime: sql`now()`,
          } as any)
          .where(eq(masterDataTranslationInIndustreeDb.id, existing[0].id))
          .returning({ id: masterDataTranslationInIndustreeDb.id });

        insertedArray.push({ id: result[0].id });
      } else {
        // Insert
        const result = await tsx
          .insert(masterDataTranslationInIndustreeDb)
          .values({
            id: randomUUID(),
            masterdataId: masterDataCode[0].code,
            languageCode: languageCode[0].code,
            description: option.description,
            createdtenant: userInfo.admin?.tenantId,
            createduser: userInfo.userId,
            isactive: true,
            createddatetime: sql`now()`,
          } as any)
          .returning({ id: masterDataTranslationInIndustreeDb.id });

        insertedArray.push({ id: result[0].id });
      }
    }

    return insertedArray;
  });
}

// ✅ Generic delete option translation
export async function deleteOptionTranslation(db: Database, id: string) {
  const existing = await db
    .select({ id: masterDataTranslationInIndustreeDb.id })
    .from(masterDataTranslationInIndustreeDb)
    .where(eq(masterDataTranslationInIndustreeDb.id, id))
    .limit(1);

  if (existing.length === 0) {
    throw new AppError(ErrorCodes.NOT_FOUND, 404, 'Option translation not found');
  }

  await db.update(masterDataTranslationInIndustreeDb).set({ isactive: false }).where(eq(masterDataTranslationInIndustreeDb.id, id));

  return { message: 'Option deleted successfully' };
}

async function insertMasterDataHirarchey(refData: string, parentRefDataId: string, tsx: any) {
  await tsx.insert(masterDataHierarchyInIndustreeDb).values({
    id: crypto.randomUUID(),
    parentrefdata: parentRefDataId,
    refdata: refData,
    isactive: true,
  } as any)
}

export async function masterDataExistCheck(column: ValueType | "descriptionCode" | "sourceId", value: string, db: Database, activeOnly?: boolean, condition: any[] = []) {
  const conditions = [...condition]
  switch (column) {
    case 'id':
      conditions.push(eq(masterDataInIndustreeDb.id, value))
      break
    case 'code':
      conditions.push(eq(masterDataInIndustreeDb.refDataCode, value))
      break
    case 'descriptionCode':
      conditions.push(eq(masterDataInIndustreeDb.descriptionCode, value))
      break
    case 'sourceId':
      conditions.push(eq(masterDataInIndustreeDb.previousid, value))
      break
    default:
      throw new Error(`Invalid column type: ${column}`)
  }

  if (activeOnly) {
    conditions.push(eq(masterDataInIndustreeDb.isactive, true))
  }
  return await db
    .select({ id: masterDataInIndustreeDb.id })
    .from(masterDataInIndustreeDb)
    .where(and(...conditions))
    .limit(1);

}
