import { dataClassInIndustreeDb, dataClassHierarchyInIndustreeDb, userProfileInIndustreeDb } from '../../schema';
import { and, desc, eq, ilike, sql } from 'drizzle-orm';
import { alias } from 'drizzle-orm/pg-core';
import { DataGroupsQuery, DataGroupResponse, DataGroupOption, DataGroupOneResponse } from '../../../types/schemas/admin/masterdata/dataGroup';
import { Database } from '../../../config/database';
import { AppError, ErrorCodes } from '../../../types/domain';
import { getLogger } from '@/config/logger';
import { ValueType } from '@/types/schemas/common';

export async function findDataGroups(
  db: Database,
  query: DataGroupsQuery
): Promise<DataGroupResponse[]> {
  const refClassAlias = alias(dataClassInIndustreeDb, 'refClassAlias');

  const results = await db
    .select({
      id: dataClassInIndustreeDb.id,
      dataGroup: dataClassInIndustreeDb.name,
      code: dataClassInIndustreeDb.code,
      parent: refClassAlias.name,
      createdOn: dataClassInIndustreeDb.createdDateTime,
      createdBy: userProfileInIndustreeDb.firstname,
      isActive: dataClassInIndustreeDb.isActive,
    })
    .from(dataClassInIndustreeDb)
    .leftJoin(
      dataClassHierarchyInIndustreeDb,
      eq(dataClassHierarchyInIndustreeDb.refclass, dataClassInIndustreeDb.id)
    )
    .leftJoin(
      refClassAlias,
      eq(dataClassHierarchyInIndustreeDb.parentrefclass, refClassAlias.id)
    )
    .leftJoin(
      userProfileInIndustreeDb,
      eq(userProfileInIndustreeDb.userid, dataClassInIndustreeDb.createdUser)
    )
    .where(
      and(
        query.name ? ilike(dataClassInIndustreeDb.name, `${query.name}%`) : undefined,
        query.status === 'active' ? eq(dataClassInIndustreeDb.isActive, true) : undefined,
        query.status === 'inactive' ? eq(dataClassInIndustreeDb.isActive, false) : undefined
      )
    )
    .orderBy(desc(dataClassInIndustreeDb.createdDateTime));

  return results as DataGroupResponse[];
}

export async function findDataOneGroup(
  db: Database,
  id: string
): Promise<DataGroupOneResponse> {
  const logger = getLogger()
  logger.warn("id", id)
  const refClassAlias = alias(dataClassInIndustreeDb, 'refClassAlias');

  const results = await db
    .select({
      id: dataClassInIndustreeDb.id,
      dataGroup: dataClassInIndustreeDb.name,
      code: dataClassInIndustreeDb.code,
      parent: refClassAlias.name,
      parentId: refClassAlias.code,
    })
    .from(dataClassInIndustreeDb)
    .leftJoin(
      dataClassHierarchyInIndustreeDb,
      eq(dataClassHierarchyInIndustreeDb.refclass, dataClassInIndustreeDb.id)
    )
    .leftJoin(
      refClassAlias,
      eq(dataClassHierarchyInIndustreeDb.parentrefclass, refClassAlias.id)
    )
    .where(
      eq(dataClassInIndustreeDb.id, id)
    )
  const dataGroup = results[0]

  if (!dataGroup) {
    throw new Error(`Data group with id ${id} not found`)
  }

  return dataGroup as DataGroupOneResponse;
}

export async function countDataGroups(
  db: Database,
  query: DataGroupsQuery
): Promise<number> {
  const result = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(dataClassInIndustreeDb)
    .where(
      and(
        query.name ? ilike(dataClassInIndustreeDb.name, `${query.name}%`) : undefined,
        query.status === 'active' ? eq(dataClassInIndustreeDb.isActive, true) : undefined,
        query.status === 'inactive' ? eq(dataClassInIndustreeDb.isActive, false) : undefined
      )
    );

  return result[0]?.count || 0;
}

export async function createDataGroup(
  db: Database,
  input: { name: string; parent?: string },
  userId: string,
  tenantId: string
): Promise<string> {
  const code = input.name.split(' ').join('_').toUpperCase();
  // ✅ Check if code already exists
  const existing = await dataGroupExistCheck("code", code, db);
  if (existing.length > 0) {
    throw new AppError(
      ErrorCodes.DUPLICATE_ENTRY,  // ✅ or use existing error code
      409,  // ✅ Conflict status code
      `Data group with code ${code} already exists`
    );

  }
  let parentId: string | null = null;
  // ✅ Get parent ID if parent is provided
  if (input.parent) {
    const parent = await dataGroupExistCheck("code", input.parent, db, true);
    // ✅ Get parent ID if parent is provided
    if (parent.length === 0) {

      throw new AppError(
        ErrorCodes.NOT_FOUND,
        404,
        `Parent data group with code ${input.parent} not found`
      );

    }
    parentId = parent[0].id;
  }
  const groupId = await db.transaction(async (tsx) => {
    const [created] = await tsx
      .insert(dataClassInIndustreeDb)
      .values({
        id: crypto.randomUUID(),
        name: input.name,
        code,
        createdUser: userId,
        createdDateTime: sql`now()`,
        tenant: tenantId,
        isActive: true,
      } as any)
      .returning({ id: dataClassInIndustreeDb.id });

    // ✅ Create hierarchy if parent exists
    if (parentId && created.id) {
      await insertDataGroupHirarchey(created.id, parentId, tsx)
    }

    return created.id;
  });

  return groupId;
}

export async function getDataGroupOptions(
  db: Database,
  valueType: 'id' | 'code'
): Promise<DataGroupOption> {
  const results = await db
    .select({
      value: valueType === 'id' ? dataClassInIndustreeDb.id : dataClassInIndustreeDb.code,
      label: dataClassInIndustreeDb.name,
    })
    .from(dataClassInIndustreeDb)
    .where(eq(dataClassInIndustreeDb.isActive, true))
    .orderBy(dataClassInIndustreeDb.name);

  return results as DataGroupOption;
}

export async function updateDataGroup(
  db: Database,
  input: { id: string; name?: string; parent?: string },
  userId: string,
  tenantId: string
): Promise<void> {
  // ✅ Check if group exists
  const [existing] = await dataGroupExistCheck("id", input.id, db);

  if (!existing) {
    throw new AppError(
      ErrorCodes.NOT_FOUND,
      404,
      `Data group with id ${input.id} not found`
    );
  }

  // ✅ Get parent ID if provided (before transaction)
  let parentId: string | null = null;
  if (input.parent) {
    // ✅ Validation 1: Check if trying to set self as parent
    if (input.parent === input.id) {
      throw new AppError(
        ErrorCodes.VALIDATION_ERROR,
        400,
        `A data group cannot be its own parent`
      );
    }

    // ✅ Validation 2: Check if parent exists
    const [parentRecord] = await dataGroupExistCheck("code", input.parent, db);

    if (!parentRecord) {
      throw new AppError(
        ErrorCodes.NOT_FOUND,
        404,
        `Parent data group with id ${input.parent} not found`
      );
    }

    parentId = parentRecord.id;
  }

  // ✅ Update in transaction
  await db.transaction(async (tsx) => {
    // ✅ Update data group
    await tsx
      .update(dataClassInIndustreeDb)
      .set({
        ...(input.name && { name: input.name }),  // Only update if provided
        updatedDateTime: sql`now()`,
        updatedUser: userId,
        updatedTenant: tenantId,
        isActive: true,
      } as any)
      .where(eq(dataClassInIndustreeDb.id, input.id));

    // ✅ Update or create hierarchy
    if (parentId) {
      const [hierarchy] = await tsx
        .select({ id: dataClassHierarchyInIndustreeDb.id })
        .from(dataClassHierarchyInIndustreeDb)
        .where(eq(dataClassHierarchyInIndustreeDb.refclass, input.id))
        .limit(1);

      if (!hierarchy) {
        // ✅ Create new hierarchy if doesn't exist
        await insertDataGroupHirarchey(input.id, parentId, tsx)
      } else {
        // ✅ Update existing hierarchy
        await tsx
          .update(dataClassHierarchyInIndustreeDb)
          .set({ parentrefclass: parentId, isactive: true, })  // ✅ Use stored parent ID
          .where(eq(dataClassHierarchyInIndustreeDb.refclass, input.id));
      }
    } else if (input.parent === null || input.parent === '') {
      // ✅ Remove parent if explicitly set to null/empty
      await tsx
        .update(dataClassHierarchyInIndustreeDb)
        .set({ isactive: false, })  // ✅ Use stored parent ID
        .where(eq(dataClassHierarchyInIndustreeDb.refclass, input.id));
    }
  });
}

export async function deleteDataGroup(db: Database, id: string): Promise<void> {
  await db
    .update(dataClassInIndustreeDb)
    .set({ isActive: false })
    .where(eq(dataClassInIndustreeDb.id, id));
}

export async function dataGroupExistCheck(column: ValueType, value: string, db: Database, activeOnly?: boolean) {
  const condition = []
  if (column == "id") {
    condition.push(eq(dataClassInIndustreeDb.id, value))
  }
  else {
    condition.push(eq(dataClassInIndustreeDb.code, value))
  }
  if (activeOnly) {
    condition.push(eq(dataClassInIndustreeDb.isActive, true))
  }
  return await db
    .select({ id: dataClassInIndustreeDb.id })
    .from(dataClassInIndustreeDb)
    .where(and(...condition))
    .limit(1);
}

export async function insertDataGroupHirarchey(refData: string, parentRefDataId: string, tsx: any) {
  await tsx.insert(dataClassHierarchyInIndustreeDb).values({
    id: crypto.randomUUID(),
    parentrefclass: parentRefDataId,  // ✅ Use the stored parent ID
    refclass: refData,
    previousid: '',
    isactive: true,
  } as any);
}