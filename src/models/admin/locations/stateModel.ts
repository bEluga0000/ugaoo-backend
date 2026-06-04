
import { and, eq, ilike, sql } from 'drizzle-orm'
import { Database } from '../../../config/database'
import { StateOneResponse, StateQuery, StateResponse } from '../../../types/schemas/admin/locations/state'
import { masterDataInIndustreeDb } from '../../../models/schema'
import { DATA_GROUP_CODES } from '../../../constants/dataGroup'
import { AppError, ErrorCodes } from '../../../types/domain'
import { CommonOption } from '@/types/schemas/common'

// ✅ FIND FULL STATES from master data
export async function findFullStates(
    db: Database,
    input: StateQuery
): Promise<StateResponse[]> {
    const conditions = []

    if (input.status === 'active') {
        conditions.push(eq(masterDataInIndustreeDb.isactive, true))
    } else if (input.status === 'inactive') {
        conditions.push(eq(masterDataInIndustreeDb.isactive, false))
    }

    if (input.name) {
        conditions.push(ilike(masterDataInIndustreeDb.description, `${input.name}%`))
    }
    return await db
        .select({
            id: masterDataInIndustreeDb.id,
            name: sql<string>`COALESCE(${masterDataInIndustreeDb.description}, '') || '/' || COALESCE(${masterDataInIndustreeDb.descriptionCode}, '')`,
            code: masterDataInIndustreeDb.refDataCode,
            isActive: masterDataInIndustreeDb.isactive,
        })
        .from(masterDataInIndustreeDb)
        .where(and(...conditions, eq(masterDataInIndustreeDb.refclass, DATA_GROUP_CODES.STATE.id)))
        .orderBy(masterDataInIndustreeDb.description)
}

// ✅ COUNT FULL STATES 
export async function countFullStates(
    db: Database,
    input: StateQuery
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
        .where(and(...conditions, eq(masterDataInIndustreeDb.refclass, DATA_GROUP_CODES.STATE.id)))

    return result[0]?.count || 0
}

// ✅ FIND FULL STATES from master data
export async function findOneState(
    db: Database,
    id: string
): Promise<StateOneResponse> {
    const result = await db
        .select({
            id: masterDataInIndustreeDb.id,
            name: masterDataInIndustreeDb.description,
            code: masterDataInIndustreeDb.refDataCode,
            descriptionCode: masterDataInIndustreeDb.descriptionCode,
        })
        .from(masterDataInIndustreeDb)
        .where(and(eq(masterDataInIndustreeDb.id, id), eq(masterDataInIndustreeDb.refclass, DATA_GROUP_CODES.STATE.id)))
        .orderBy(masterDataInIndustreeDb.description)
    if (!result || result.length === 0) {
        throw new AppError(
            ErrorCodes.NOT_FOUND,
            404,
            `State with ID ${id} not found`
        )
    }

    return result[0]
}

// ✅ Find states options from master data - only used to create district block and their filters
export async function StatesOptions(db: Database): Promise<CommonOption[]> {
    return await db
        .select({
            label: masterDataInIndustreeDb.description,
            value: masterDataInIndustreeDb.refDataCode,
        })
        .from(masterDataInIndustreeDb)
        .where(and(eq(masterDataInIndustreeDb.refclass, DATA_GROUP_CODES.STATE.id), eq(masterDataInIndustreeDb.isactive, true)))
        .orderBy(masterDataInIndustreeDb.description);
}