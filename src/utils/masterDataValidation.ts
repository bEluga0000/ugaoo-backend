import { Database } from '../config/database'
import { and, eq } from 'drizzle-orm'
import { AppError, ErrorCodes } from '../types/domain'
import { masterDataInIndustreeDb } from '../models/schema'
import {
  MasterDataValidationResponseSchema,
  MasterDataValidationRequestSchema,
  MasterDataValidationBatchRequestSchema,
  type MasterDataValidation,
  type MasterDataValidationRequest,
  type MasterDataValidationBatchRequest,
} from '../types/schemas/masterDataValidation'

// ✅ VALIDATION FUNCTION - USE REQUEST SCHEMA TYPE
export async function validateMasterData(
  db: Database,
  input: MasterDataValidationRequest // ✅ USE SCHEMA TYPE DIRECTLY
): Promise<MasterDataValidation> {
  // ✅ VALIDATE INPUT WITH ZOD
  const validatedInput = MasterDataValidationRequestSchema.parse(input)

  // ✅ BUILD CONDITIONS - data group + search field
  const conditions = [eq(masterDataInIndustreeDb.refclass, validatedInput.dataGroupId)]

  // ✅ SEARCH BY DIFFERENT FIELDS
  switch (validatedInput.searchBy) {
    case 'id':
      conditions.push(eq(masterDataInIndustreeDb.id, validatedInput.searchValue))
      break
    case 'name':
      conditions.push(eq(masterDataInIndustreeDb.description, validatedInput.searchValue))
      break
    case 'code':
      conditions.push(eq(masterDataInIndustreeDb.refDataCode, validatedInput.searchValue))
      break
  }

  const result = await db
    .select({
      id: masterDataInIndustreeDb.id,
      name: masterDataInIndustreeDb.description,
      code: masterDataInIndustreeDb.descriptionCode,
    })
    .from(masterDataInIndustreeDb)
    .where(and(...conditions))
    .limit(1)

  if (!result || result.length === 0) {
    throw new AppError(
      ErrorCodes.NOT_FOUND,
      404,
      `${validatedInput.fieldName} not found in ${validatedInput.dataGroupId} (searched by ${validatedInput.searchBy})`
    )
  }

  const { id, name, code } = result[0]

  if (!code) {
    throw new AppError(
      ErrorCodes.NOT_FOUND,
      404,
      `${validatedInput.fieldName} missing description code`
    )
  }

  // ✅ VALIDATE OUTPUT WITH ZOD (allows non-UUID IDs)
  return MasterDataValidationResponseSchema.parse({ id, name, code })
}

// ✅ BATCH VALIDATION - WITH ZOD VALIDATION
export async function validateMasterDataBatch(
  db: Database,
  validations: MasterDataValidationBatchRequest // ✅ USE BATCH SCHEMA TYPE
): Promise<Map<string, MasterDataValidation>> {
  // ✅ VALIDATE INPUT WITH ZOD
  const input = MasterDataValidationBatchRequestSchema.parse(validations)

  const results = new Map<string, MasterDataValidation>()

  // Run all validations in parallel
  const promises = input.map((v) =>
    validateMasterData(db, v) // ✅ PASS ENTIRE OBJECT
      .then((result) => ({ key: v.searchValue, result }))
      .catch((error) => ({ key: v.searchValue, error }))
  )

  const outcomes = await Promise.all(promises)

  for (const outcome of outcomes) {
    if ('error' in outcome) {
      throw outcome.error
    }
    results.set(outcome.key, outcome.result)
  }

  return results
}