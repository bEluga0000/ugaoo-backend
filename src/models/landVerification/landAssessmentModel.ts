/**
 * Land assessment model.
 * Handles read/upsert for the landAssessmentInIndustreeDb table.
 * Topography, landform, soilType, soilColor, soilCondition, and
 * irrigationAvailable are stored as refDataCode strings (not entity IDs).
 */

import { randomUUID } from 'crypto';
import { aliasedTable, and, eq, sql } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { landAssessmentInIndustreeDb, masterDataInIndustreeDb } from '@/models/schema';

// ── Read ─────────────────────────────────────────────────────────────────────

export async function getLandAssessmentData(
  db: DbOrTx,
  candidateId: string,
  plotId?: string,
) {
  const villageOrgAlias = aliasedTable(masterDataInIndustreeDb, 'villageOrgAlias');
  const landOwnerAlias = aliasedTable(masterDataInIndustreeDb, 'landOwnerAlias');
  const plantLandTypeAlias = aliasedTable(masterDataInIndustreeDb, 'plantLandTypeAlias');
  const plantUnitAlias = aliasedTable(masterDataInIndustreeDb, 'plantUnitAlias');

  const conditions = [
    eq(landAssessmentInIndustreeDb.userId, candidateId),
    eq(landAssessmentInIndustreeDb.isactive, true),
  ];
  if (plotId) conditions.push(eq(landAssessmentInIndustreeDb.plotid, plotId));

  const [row] = await db
    .select({
      id: landAssessmentInIndustreeDb.id,
      userId: landAssessmentInIndustreeDb.userId,
      plotId: landAssessmentInIndustreeDb.plotid,
      // stored as refDataCode strings
      topography: landAssessmentInIndustreeDb.topography,
      landform: landAssessmentInIndustreeDb.landform,
      soilType: landAssessmentInIndustreeDb.soilType,
      soilColor: landAssessmentInIndustreeDb.soilColor,
      soilCondition: landAssessmentInIndustreeDb.soilCondition,
      irrigationAvailable: landAssessmentInIndustreeDb.irrigationAvailable,
      // stored as masterData entity IDs
      villageOrginizationStatus: landAssessmentInIndustreeDb.villageOrganisationStatus,
      villageOrginizationStatusLabel: villageOrgAlias.description,
      landOwnershipType: landAssessmentInIndustreeDb.landOwnershipType,
      landOwnershipTypeLabel: landOwnerAlias.description,
      plantationLandType: landAssessmentInIndustreeDb.plantationLandType,
      plantationLandTypeLabel: plantLandTypeAlias.description,
      plantationLandSelected: landAssessmentInIndustreeDb.plantationLandUnit,
      plantationLandSelectedLabel: plantUnitAlias.description,
      villageOrganisationName: landAssessmentInIndustreeDb.villageOrganisationName,
      howMuchPlantationLandSelected: landAssessmentInIndustreeDb.howMuchPlantationLandSelected,
    })
    .from(landAssessmentInIndustreeDb)
    .leftJoin(villageOrgAlias, eq(villageOrgAlias.id, landAssessmentInIndustreeDb.villageOrganisationStatus))
    .leftJoin(landOwnerAlias, eq(landOwnerAlias.id, landAssessmentInIndustreeDb.landOwnershipType))
    .leftJoin(plantLandTypeAlias, eq(plantLandTypeAlias.id, landAssessmentInIndustreeDb.plantationLandType))
    .leftJoin(plantUnitAlias, eq(plantUnitAlias.id, landAssessmentInIndustreeDb.plantationLandUnit))
    .where(and(...conditions))
    .limit(1);

  return row ?? null;
}

// ── Write ────────────────────────────────────────────────────────────────────

export async function upsertLandAssessment(
  db: DbOrTx,
  input: {
    candidateId: string;
    plotId?: string | null;
    topography?: string | null;           // refDataCode
    landform?: string | null;             // refDataCode
    soilType?: string | null;             // refDataCode
    soilColor?: string | null;            // refDataCode
    soilCondition?: string | null;        // refDataCode
    irrigationAvailable?: string | null;  // refDataCode
    villageOrganisationStatus?: string | null;
    villageOrganisationName?: string | null;
    landOwnershipType?: string | null;
    plantationLandUnit?: string | null;
    howMuchPlantationLandSelected?: string | null;
    plantationLandType?: string | null;
  },
  userInfo: UserInfo,
): Promise<string> {
  const [existing] = input.plotId
    ? await db
        .select({ id: landAssessmentInIndustreeDb.id })
        .from(landAssessmentInIndustreeDb)
        .where(
          and(
            eq(landAssessmentInIndustreeDb.userId, input.candidateId),
            eq(landAssessmentInIndustreeDb.plotid, input.plotId),
            eq(landAssessmentInIndustreeDb.isactive, true),
          ),
        )
        .limit(1)
    : [];

  const payload = {
    topography: input.topography,
    landform: input.landform,
    soilType: input.soilType,
    soilColor: input.soilColor,
    soilCondition: input.soilCondition,
    irrigationAvailable: input.irrigationAvailable,
    villageOrganisationStatus: input.villageOrganisationStatus,
    villageOrganisationName: input.villageOrganisationName,
    landOwnershipType: input.landOwnershipType,
    plantationLandUnit: input.plantationLandUnit,
    howMuchPlantationLandSelected: input.howMuchPlantationLandSelected,
    plantationLandType: input.plantationLandType,
  };

  if (existing) {
    await db
      .update(landAssessmentInIndustreeDb)
      .set({
        ...payload,
        updateduser: userInfo.userId,
        updatedtenant: userInfo.admin.tenantId,
        updateddatetime: sql`now()`,
      } as any)
      .where(eq(landAssessmentInIndustreeDb.id, existing.id));
    return existing.id;
  }

  const newId = randomUUID();
  await db.insert(landAssessmentInIndustreeDb).values({
    id: newId,
    userId: input.candidateId,
    plotid: input.plotId ?? undefined,
    ...payload,
    createduser: userInfo.userId,
    createdtenant: userInfo.admin.tenantId!,
    createddatetime: sql`now()`,
    isactive: true,
  } as any);
  return newId;
}
