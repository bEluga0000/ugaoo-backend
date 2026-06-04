import { aliasedTable, and, eq, ilike, sql } from 'drizzle-orm'
import { Database } from '../../../config/database'
import { masterDataHierarchyInIndustreeDb, masterDataInIndustreeDb } from '../../../models/schema'
import { DATA_GROUP_CODES } from '../../../constants/dataGroup'
import { AppError, ErrorCodes } from '../../../types/domain'
import { DistrictOneResponse, DistrictQuery, DistrictResponse } from '../../../types/schemas/admin/locations/district'
import { CommonOption, FilterLocationBase } from '@/types/schemas/common'

// ✅ FIND FULL District from master data
export async function findFullDistricts(
    db: Database,
    input: DistrictQuery
): Promise<DistrictResponse[]> {
    const parentRefData = aliasedTable(masterDataInIndustreeDb, "parentRefData");
    const conditions = []
    if (input.status === 'active') {
        conditions.push(eq(masterDataInIndustreeDb.isactive, true))
    } else if (input.status === 'inactive') {
        conditions.push(eq(masterDataInIndustreeDb.isactive, false))
    }
    if (input.name) {
        conditions.push(ilike(masterDataInIndustreeDb.description, `${input.name}%`))
    }
    if (input.state) conditions.push(eq(parentRefData.refDataCode, input.state));
    return await db
        .select({
            id: masterDataInIndustreeDb.id,
            name: sql<string>`COALESCE(${masterDataInIndustreeDb.description}, '') || '/' || COALESCE(${masterDataInIndustreeDb.descriptionCode}, '')`,
            stateShow: sql<string>`COALESCE(${parentRefData.description}, '') || '/' || COALESCE(${parentRefData.descriptionCode}, '')`,
            code: masterDataInIndustreeDb.refDataCode,
            isActive: masterDataInIndustreeDb.isactive,
        })
        .from(masterDataInIndustreeDb)
        .leftJoin(
            masterDataHierarchyInIndustreeDb,
            eq(masterDataInIndustreeDb.id, masterDataHierarchyInIndustreeDb.refdata)
        )
        .leftJoin(parentRefData, eq(parentRefData.id, masterDataHierarchyInIndustreeDb.parentrefdata))
        .where(and(...conditions, eq(masterDataInIndustreeDb.refclass, DATA_GROUP_CODES.DISTRICT.id)))
        .orderBy(masterDataInIndustreeDb.description)
}

// ✅ COUNT FULL District 
export async function countFullDistricts(
    db: Database,
    input: DistrictQuery
): Promise<number> {
    const conditions = []

    if (input.status === 'active') {
        conditions.push(eq(masterDataInIndustreeDb.isactive, true))
    } else if (input.status === 'inactive') {
        conditions.push(eq(masterDataInIndustreeDb.isactive, false))
    }

    if (input.name) {
        conditions.push(ilike(masterDataInIndustreeDb.description, `${input.name}%`))
    }

    const result = await db
        .select({ count: sql<number>`COUNT(*)` })
        .from(masterDataInIndustreeDb)
        .where(and(...conditions, eq(masterDataInIndustreeDb.refclass, DATA_GROUP_CODES.DISTRICT.id)))

    return result[0]?.count || 0
}

// ✅ FIND one District from master data
export async function findOneDistrict(
    db: Database,
    id: string
): Promise<DistrictOneResponse> {
    const parentRefData = aliasedTable(masterDataInIndustreeDb, "parentRefData");
    const result = await db
        .select({
            id: masterDataInIndustreeDb.id,
            name: masterDataInIndustreeDb.description,
            code: masterDataInIndustreeDb.refDataCode,
            descriptionCode: masterDataInIndustreeDb.descriptionCode,
            state: parentRefData.description,
            stateId: parentRefData.refDataCode,
        })
        .from(masterDataInIndustreeDb)
        .leftJoin(
            masterDataHierarchyInIndustreeDb,
            eq(masterDataInIndustreeDb.id, masterDataHierarchyInIndustreeDb.refdata)
        )
        .leftJoin(parentRefData, eq(parentRefData.id, masterDataHierarchyInIndustreeDb.parentrefdata))
        .where(and(eq(masterDataInIndustreeDb.id, id), eq(masterDataInIndustreeDb.refclass, DATA_GROUP_CODES.DISTRICT.id)))
        .orderBy(masterDataInIndustreeDb.description)
    if (!result || result.length === 0) {
        throw new AppError(
            ErrorCodes.NOT_FOUND,
            404,
            `District with ID ${id} not found`
        )
    }

    return result[0]
}

// ✅ Find District options from master data - only used to create  block and block filter
export async function DistrictOptions(db: Database, input: FilterLocationBase): Promise<CommonOption[]> {
    const stateRefData = aliasedTable(masterDataInIndustreeDb, 'stateRefData');
    const conditions = [];
    if (input.state) conditions.push(eq(stateRefData.refDataCode, input.state));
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
        .leftJoin(stateRefData, eq(stateRefData.id, masterDataHierarchyInIndustreeDb.parentrefdata))
        .where(and(...conditions,
            eq(masterDataInIndustreeDb.refclass, DATA_GROUP_CODES.DISTRICT.id), eq(masterDataInIndustreeDb.isactive, true)))
        .orderBy(masterDataInIndustreeDb.description);
}