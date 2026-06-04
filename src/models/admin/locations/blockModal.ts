import { aliasedTable, and, eq, ilike, sql } from 'drizzle-orm'
import { Database } from '../../../config/database'
import { masterDataHierarchyInIndustreeDb, masterDataInIndustreeDb } from '../../../models/schema'
import { DATA_GROUP_CODES } from '../../../constants/dataGroup'
import { AppError, ErrorCodes } from '../../../types/domain'
import { BlockOneResponse, BlockQuery, BlockResponse } from '../../../types/schemas/admin/locations/block'
import { CommonOption, FilterLocationBase } from '@/types/schemas/common'

// ✅ FIND FULL Block from master data
export async function findFullBlocks(
    db: Database,
    input: BlockQuery
): Promise<BlockResponse[]> {
    const conditions = []
    if (input.status === 'active') {
        conditions.push(eq(masterDataInIndustreeDb.isactive, true))
    } else if (input.status === 'inactive') {
        conditions.push(eq(masterDataInIndustreeDb.isactive, false))
    }
    if (input.name) {
        conditions.push(ilike(masterDataInIndustreeDb.description, `${input.name}%`))
    }
    const stateRefData = aliasedTable(masterDataInIndustreeDb, "stateRefData");
    const stateMasterDataHirarchey = aliasedTable(masterDataHierarchyInIndustreeDb, "stateMasterDataHirarchey");
    const districtHirarchey = aliasedTable(masterDataHierarchyInIndustreeDb, "districtHirarchey");
    const parentRefData = aliasedTable(masterDataInIndustreeDb, "parentRefData");
    if (input.district) conditions.push(eq(parentRefData.refDataCode, input.district));
    if (input.state) conditions.push(eq(stateRefData.refDataCode, input.state));
    return await db
        .select({
            id: masterDataInIndustreeDb.id,
            name: sql<string>`COALESCE(${masterDataInIndustreeDb.description}, '') || '/' || COALESCE(${masterDataInIndustreeDb.descriptionCode}, '')`,
            stateShow: sql<string>`COALESCE(${stateRefData.description}, '') || '/' || COALESCE(${stateRefData.descriptionCode}, '')`,
            districtShow: sql<string>`COALESCE(${parentRefData.description}, '') || '/' || COALESCE(${parentRefData.descriptionCode}, '')`,
            code: masterDataInIndustreeDb.refDataCode,
            isActive: masterDataInIndustreeDb.isactive,
        })
        .from(masterDataInIndustreeDb)
        .leftJoin(
            masterDataHierarchyInIndustreeDb,
            eq(masterDataInIndustreeDb.id, masterDataHierarchyInIndustreeDb.refdata)
        )
        .leftJoin(districtHirarchey, eq(masterDataHierarchyInIndustreeDb.parentrefdata, districtHirarchey.refdata))
        .leftJoin(parentRefData, eq(parentRefData.id, masterDataHierarchyInIndustreeDb.parentrefdata))
        .leftJoin(stateMasterDataHirarchey, eq(parentRefData.id, stateMasterDataHirarchey.refdata))
        .leftJoin(stateRefData, eq(stateMasterDataHirarchey.parentrefdata, stateRefData.id))
        .where(and(...conditions, eq(masterDataInIndustreeDb.refclass, DATA_GROUP_CODES.BLOCK.id)))
        .orderBy(masterDataInIndustreeDb.description)
}

// ✅ COUNT FULL BlockS
export async function countFullBlocks(
    db: Database,
    input: BlockQuery
): Promise<number> {
    const conditions = []
    const stateRefData = aliasedTable(masterDataInIndustreeDb, "stateRefData");
    const stateMasterDataHirarchey = aliasedTable(masterDataHierarchyInIndustreeDb, "stateMasterDataHirarchey");
    const parentRefData = aliasedTable(masterDataInIndustreeDb, "parentRefData");

    if (input.status === 'active') {
        conditions.push(eq(masterDataInIndustreeDb.isactive, true))
    } else if (input.status === 'inactive') {
        conditions.push(eq(masterDataInIndustreeDb.isactive, false))
    }

    if (input.name) {
        conditions.push(ilike(masterDataInIndustreeDb.description, `${input.name}%`))
    }
    if (input.district) conditions.push(eq(parentRefData.refDataCode, input.district));
    if (input.state) conditions.push(eq(stateRefData.refDataCode, input.state));

    const result = await db
        .select({ count: sql<number>`COUNT(*)` })
        .from(masterDataInIndustreeDb)
        .leftJoin(
            masterDataHierarchyInIndustreeDb,
            eq(masterDataInIndustreeDb.id, masterDataHierarchyInIndustreeDb.refdata)
        )
        .leftJoin(parentRefData, eq(parentRefData.id, masterDataHierarchyInIndustreeDb.parentrefdata))
        .leftJoin(stateMasterDataHirarchey, eq(parentRefData.id, stateMasterDataHirarchey.refdata))
        .leftJoin(stateRefData, eq(stateMasterDataHirarchey.parentrefdata, stateRefData.id))
        .where(and(...conditions, eq(masterDataInIndustreeDb.refclass, DATA_GROUP_CODES.BLOCK.id)))

    return result[0]?.count || 0
}

// ✅ FIND One Block from master data
export async function findOneBlock(
    db: Database,
    id: string
): Promise<BlockOneResponse> {
    const stateRefData = aliasedTable(masterDataInIndustreeDb, "stateRefData");
    const stateMasterDataHirarchey = aliasedTable(masterDataHierarchyInIndustreeDb, "stateMasterDataHirarchey");
    const districtHirarchey = aliasedTable(masterDataHierarchyInIndustreeDb, "districtHirarchey");
    const parentRefData = aliasedTable(masterDataInIndustreeDb, "parentRefData");
    const result = await db
        .select({
            id: masterDataInIndustreeDb.id,
            name: masterDataInIndustreeDb.description,
            code: masterDataInIndustreeDb.refDataCode,
            district: parentRefData.description,
            districtId: parentRefData.refDataCode,
            descriptionCode: masterDataInIndustreeDb.descriptionCode,
            state: stateRefData.description,
            stateId: stateRefData.refDataCode,
        })
        .from(masterDataInIndustreeDb)
        .leftJoin(
            masterDataHierarchyInIndustreeDb,
            eq(masterDataInIndustreeDb.id, masterDataHierarchyInIndustreeDb.refdata)
        )
        .leftJoin(districtHirarchey, eq(masterDataHierarchyInIndustreeDb.parentrefdata, districtHirarchey.refdata))
        .leftJoin(parentRefData, eq(parentRefData.id, masterDataHierarchyInIndustreeDb.parentrefdata))
        .leftJoin(stateMasterDataHirarchey, eq(parentRefData.id, stateMasterDataHirarchey.refdata))
        .leftJoin(stateRefData, eq(stateMasterDataHirarchey.parentrefdata, stateRefData.id))
        .where(and(eq(masterDataInIndustreeDb.id, id), eq(masterDataInIndustreeDb.refclass, DATA_GROUP_CODES.BLOCK.id)))
        .orderBy(masterDataInIndustreeDb.description)
    if (!result || result.length === 0) {
        throw new AppError(
            ErrorCodes.NOT_FOUND,
            404,
            `Block with ID ${id} not found`
        )
    }

    return result[0]
}

// ✅ Find Block options from master data
export async function BlockOptions(db: Database, input: FilterLocationBase): Promise<CommonOption[]> {
    const districtRefData = aliasedTable(masterDataInIndustreeDb, 'districtRefData');
    const conditions = [];
    if (input.district) conditions.push(eq(districtRefData.refDataCode, input.district));
    return await db
        .select({
            label: masterDataInIndustreeDb.description,
            value: masterDataInIndustreeDb.refDataCode,
        })
        .from(masterDataInIndustreeDb)
        .leftJoin(
            masterDataHierarchyInIndustreeDb,
            eq(masterDataInIndustreeDb.id, masterDataHierarchyInIndustreeDb.refdata)
        )
        .leftJoin(districtRefData, eq(districtRefData.id, masterDataHierarchyInIndustreeDb.parentrefdata))
        .where(and(...conditions,
            eq(masterDataInIndustreeDb.refclass, DATA_GROUP_CODES.BLOCK.id), eq(masterDataInIndustreeDb.isactive, true)))
        .orderBy(masterDataInIndustreeDb.description);
}