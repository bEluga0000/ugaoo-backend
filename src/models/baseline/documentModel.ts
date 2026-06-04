import { randomUUID } from 'crypto';
import { and, desc, eq, sql } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { userIdentifierInIndustreeDb, masterDataInIndustreeDb } from '@/models/schema';

export interface DocumentInput {
  docType: string;
  docNumber: string;
  docLink?: string | null;
}

/** Fetch all document/identifier records for a candidate. */
export async function getDocuments(db: DbOrTx, candidateId: string) {
  return db
    .select({
      id: userIdentifierInIndustreeDb.id,
      docType: userIdentifierInIndustreeDb.useridentifiertype,
      docNumber: userIdentifierInIndustreeDb.identifiernumber,
      docLink: userIdentifierInIndustreeDb.attachment,
      documentTypeLabel: masterDataInIndustreeDb.description,
    })
    .from(userIdentifierInIndustreeDb)
    .leftJoin(
      masterDataInIndustreeDb,
      eq(masterDataInIndustreeDb.refDataCode, userIdentifierInIndustreeDb.useridentifiertype),
    )
    .where(eq(userIdentifierInIndustreeDb.userid, candidateId));
}

/** Upsert a single document record. Returns the existing or new record ID. */
export async function upsertDocument(
  db: DbOrTx,
  candidateId: string,
  doc: DocumentInput,
  userInfo: UserInfo,
): Promise<string> {
  const existing = await db
    .select({ id: userIdentifierInIndustreeDb.id })
    .from(userIdentifierInIndustreeDb)
    .where(
      and(
        eq(userIdentifierInIndustreeDb.useridentifiertype, doc.docType),
        eq(userIdentifierInIndustreeDb.userid, candidateId),
      ),
    )
    .orderBy(desc(userIdentifierInIndustreeDb.createddatetime));

  if (existing.length > 0) {
    await db
      .update(userIdentifierInIndustreeDb)
      .set({
        identifiernumber: doc.docNumber,
        attachment: doc.docLink,
        updateduser: userInfo.userId,
        updateddatetime: sql`now()`,
      } as any)
      .where(eq(userIdentifierInIndustreeDb.id, existing[0].id));
    return existing[0].id;
  }

  const [result] = await db
    .insert(userIdentifierInIndustreeDb)
    .values({
      id: randomUUID(),
      useridentifiertype: doc.docType,
      identifiernumber: doc.docNumber,
      attachment: doc.docLink,
      createdtenant: userInfo.admin.tenantId,
      userid: candidateId,
      createduser: userInfo.userId,
      createddatetime: sql`now()`,
    } as any)
    .returning({ id: userIdentifierInIndustreeDb.id });
  return result.id;
}

/** Check if an Aadhaar number already belongs to a different candidate. */
export async function checkAadhaarDuplication(
  db: DbOrTx,
  aadhaarNumber: string | null,
  candidateId: string,
): Promise<void> {
  if (!aadhaarNumber) return;

  const existing = await db
    .select({ id: userIdentifierInIndustreeDb.id, userId: userIdentifierInIndustreeDb.userid })
    .from(userIdentifierInIndustreeDb)
    .where(
      and(
        eq(userIdentifierInIndustreeDb.useridentifiertype, 'DOCUMENT_TYPE.AADHAAR'),
        eq(userIdentifierInIndustreeDb.identifiernumber, aadhaarNumber),
      ),
    );

  const duplicate = existing.find((d) => d.userId !== candidateId);
  if (duplicate) {
    // Throw a raw Error here — caller wraps in AppError with 409
    throw new Error(`Aadhaar number ${aadhaarNumber} already exists for another candidate`);
  }
}

/** Partial upsert a document (aadhar / mgnrega) by type. */
export async function partialUpsertDocument(
  db: DbOrTx,
  candidateId: string,
  identifierType: string,
  identifierNumber: string,
  userInfo: UserInfo,
) {
  const updateResult = await db
    .update(userIdentifierInIndustreeDb)
    .set({
      identifiernumber: identifierNumber,
      updateddatetime: sql`now()`,
      updateduser: userInfo.userId,
      isactive: true,
    } as any)
    .where(
      and(
        eq(userIdentifierInIndustreeDb.userid, candidateId),
        eq(userIdentifierInIndustreeDb.useridentifiertype, identifierType),
      ),
    )
    .returning({ id: userIdentifierInIndustreeDb.id });

  if (updateResult.length === 0) {
    await db.insert(userIdentifierInIndustreeDb).values({
      id: randomUUID(),
      createdtenant: userInfo.admin.tenantId,
      userid: candidateId,
      createduser: userInfo.userId,
      createddatetime: sql`now()`,
      isactive: true,
      identifiernumber: identifierNumber,
      useridentifiertype: identifierType,
    } as any);
  }
}
