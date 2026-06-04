import {
  aliasedTable, and, eq, exists, inArray, isNotNull, isNull, ne, or, sql,
} from 'drizzle-orm';
import { unionAll } from 'drizzle-orm/pg-core';
import {
  baselineLinkedEntityInIndustreeDb,
  dataClassInIndustreeDb,
  gramPanchayatInIndustreeDb,
  landAssessmentInIndustreeDb,
  landMappingInIndustreeDb,
  landPreparationInIndustreeDb,
  landVerificationLinkedEntityInIndustreeDb,
  locationCodesInIndustreeDb,
  masterDataInIndustreeDb,
  plantationDetailsInIndustreeDb,
  plantationFollowUpDetailsInIndustreeDb,
  plantationLinkedEntityInIndustreeDb,
  plotMasterInIndustreeDb,
  projectParticipantInIndustreeDb,
  soilSampleCollectionInIndustreeDb,
  soilTestReportInIndustreeDb,
  userAddressInIndustreeDb,
  userEducationInIndustreeDb,
  userIncomeSecurityInIndustreeDb,
  userMasterInIndustreeDb,
  userProfileInIndustreeDb,
  villageMasterInIndustreeDb,
} from '@/models/schema';
import type { DbOrTx } from '@/config/database';
import type { BaseFilter } from '@/types/schemas/dashboard/dashboardSchema';

// ── Entity type constants ─────────────────────────────────────────────────────

const ENTITY_TYPES = {
  SOURCE_OF_INCOME: '6030796',
  IRRIGATION_SOURCE: '6030845',
} as const;

const SPECIES_PLANTED_ENTITY_TYPE = '6030855';

// ── Location ID cache (module-level, survives across requests) ────────────────

const locationCache = new Map<
  string,
  { stateId: string | null; districtId: string | null; blockId: string | null }
>();

// ── Private helpers ───────────────────────────────────────────────────────────

async function getMasterDataIdByRefCode(db: DbOrTx, refDataCode: string): Promise<string | null> {
  const result = await db
    .select({ id: masterDataInIndustreeDb.id })
    .from(masterDataInIndustreeDb)
    .where(eq(masterDataInIndustreeDb.refDataCode, refDataCode))
    .limit(1);
  return result.length > 0 ? result[0].id : null;
}

async function resolveLocationIds(
  db: DbOrTx,
  query: Pick<BaseFilter, 'state' | 'district' | 'block'>,
): Promise<{ stateId: string | null; districtId: string | null; blockId: string | null }> {
  const cacheKey = `${query.state || ''}-${query.district || ''}-${query.block || ''}`;
  if (locationCache.has(cacheKey)) return locationCache.get(cacheKey)!;

  let stateId: string | null = null;
  let districtId: string | null = null;
  let blockId: string | null = null;

  if (query.state && isNaN(Number(query.state))) {
    stateId = await getMasterDataIdByRefCode(
      db,
      `REGION_STATE.${query.state.toUpperCase().replace(/\s+/g, '_')}`,
    );
  } else {
    stateId = query.state || null;
  }

  if (query.district && isNaN(Number(query.district))) {
    districtId = await getMasterDataIdByRefCode(
      db,
      `REGION_DISTRICT.${query.district.toUpperCase().replace(/\s+/g, '_')}`,
    );
  } else {
    districtId = query.district || null;
  }

  if (query.block && isNaN(Number(query.block))) {
    blockId = await getMasterDataIdByRefCode(
      db,
      `REGION_BLOCK.${query.block.toUpperCase().replace(/\s+/g, '_')}`,
    );
  } else {
    blockId = query.block || null;
  }

  const resolved = { stateId, districtId, blockId };
  locationCache.set(cacheKey, resolved);
  return resolved;
}

// ── 1. getFarmerCount ─────────────────────────────────────────────────────────

export async function getFarmerCount(
  db: DbOrTx,
  query: BaseFilter,
): Promise<{
  totalCount: number;
  activeFarmers: number;
  inactiveFarmers: number;
  lastMonthFarmers: number;
}> {
  const { stateId, districtId, blockId } = await resolveLocationIds(db, query);

  const conditions: ReturnType<typeof eq>[] = [];
  conditions.push(eq(userProfileInIndustreeDb.userLevel, 'Farmer'));

  if (stateId)    conditions.push(eq(userAddressInIndustreeDb.state, stateId));
  if (districtId) conditions.push(eq(userAddressInIndustreeDb.district, districtId));
  if (blockId)    conditions.push(eq(userAddressInIndustreeDb.taluk, blockId));
  if (query.mbt)       conditions.push(eq(locationCodesInIndustreeDb.mbt, query.mbt));
  if (query.panchayat) conditions.push(eq(userAddressInIndustreeDb.panchayat, query.panchayat));
  if (query.village)   conditions.push(eq(userAddressInIndustreeDb.village, query.village));
  if (query.project)   conditions.push(eq(projectParticipantInIndustreeDb.project, query.project));
  if (query.caste)     conditions.push(eq(userProfileInIndustreeDb.caste, query.caste));
  if (query.totalHouseholdIncome)
    conditions.push(eq(userIncomeSecurityInIndustreeDb.totalHouseholdIncome, query.totalHouseholdIncome));
  if (query.sourceOfIncome) {
    conditions.push(
      exists(
        db.select({ one: sql`1` })
          .from(baselineLinkedEntityInIndustreeDb)
          .where(and(
            eq(baselineLinkedEntityInIndustreeDb.userId, userProfileInIndustreeDb.userid),
            eq(baselineLinkedEntityInIndustreeDb.entityType, ENTITY_TYPES.SOURCE_OF_INCOME),
            eq(baselineLinkedEntityInIndustreeDb.entityValue, query.sourceOfIncome),
          )),
      ),
    );
  }
  if (query.startDate && query.endDate) {
    conditions.push(
      sql`DATE(${userMasterInIndustreeDb.createdDateTime}) BETWEEN ${query.startDate} AND ${query.endDate}`,
    );
  }

  const now = new Date();
  const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastMonthEnd   = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999);

  const result = await db
    .select({
      totalCount:      sql<number>`COUNT(DISTINCT ${userProfileInIndustreeDb.userid})`,
      activeFarmers:   sql<number>`COUNT(DISTINCT ${userProfileInIndustreeDb.userid}) FILTER (WHERE ${userMasterInIndustreeDb.isActive} = true)`,
      inactiveFarmers: sql<number>`COUNT(DISTINCT ${userProfileInIndustreeDb.userid}) FILTER (WHERE ${userMasterInIndustreeDb.isActive} = false)`,
      lastMonthFarmers:sql<number>`COUNT(DISTINCT ${userProfileInIndustreeDb.userid}) FILTER (WHERE ${userMasterInIndustreeDb.isActive} = true AND DATE(${userMasterInIndustreeDb.createdDateTime}) BETWEEN ${lastMonthStart.toISOString()} AND ${lastMonthEnd.toISOString()})`,
    })
    .from(userProfileInIndustreeDb)
    .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
    .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
    .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
    .leftJoin(
      projectParticipantInIndustreeDb,
      and(
        eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid),
        eq(projectParticipantInIndustreeDb.isactive, true),
      ),
    )
    .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
    .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
    .where(and(...conditions));

  return {
    totalCount:      Number(result[0].totalCount)      || 0,
    activeFarmers:   Number(result[0].activeFarmers)   || 0,
    inactiveFarmers: Number(result[0].inactiveFarmers) || 0,
    lastMonthFarmers:Number(result[0].lastMonthFarmers)|| 0,
  };
}

// ── 2. getDashboardStatistics ─────────────────────────────────────────────────

export async function getDashboardStatistics(db: DbOrTx, query: BaseFilter) {
  const { stateId, districtId, blockId } = await resolveLocationIds(db, query);

  const filterConditions: ReturnType<typeof eq>[] = [eq(userProfileInIndustreeDb.userLevel, 'Farmer')];
  if (stateId)    filterConditions.push(eq(userAddressInIndustreeDb.state, stateId));
  if (districtId) filterConditions.push(eq(userAddressInIndustreeDb.district, districtId));
  if (blockId)    filterConditions.push(eq(userAddressInIndustreeDb.taluk, blockId));
  if (query.mbt)       filterConditions.push(eq(locationCodesInIndustreeDb.mbt, query.mbt));
  if (query.panchayat) filterConditions.push(eq(userAddressInIndustreeDb.panchayat, query.panchayat));
  if (query.village)   filterConditions.push(eq(userAddressInIndustreeDb.village, query.village));
  if (query.project)   filterConditions.push(eq(projectParticipantInIndustreeDb.project, query.project));
  if (query.caste)     filterConditions.push(eq(userProfileInIndustreeDb.caste, query.caste));
  if (query.totalHouseholdIncome)
    filterConditions.push(eq(userIncomeSecurityInIndustreeDb.totalHouseholdIncome, query.totalHouseholdIncome));
  if (query.sourceOfIncome) {
    filterConditions.push(
      exists(
        db.select({ one: sql`1` })
          .from(baselineLinkedEntityInIndustreeDb)
          .where(and(
            eq(baselineLinkedEntityInIndustreeDb.userId, userProfileInIndustreeDb.userid),
            eq(baselineLinkedEntityInIndustreeDb.entityType, ENTITY_TYPES.SOURCE_OF_INCOME),
            eq(baselineLinkedEntityInIndustreeDb.entityValue, query.sourceOfIncome),
          )),
      ),
    );
  }

  const dateFilter =
    query.startDate && query.endDate
      ? sql`DATE(${userMasterInIndustreeDb.createdDateTime}) BETWEEN ${query.startDate} AND ${query.endDate}`
      : null;

  const baseQuery = db
    .select({
      userId:           userProfileInIndustreeDb.userid,
      state:            userAddressInIndustreeDb.state,
      landAreaAcres:    landMappingInIndustreeDb.landAreaAcres,
      saplingsReceived: plantationDetailsInIndustreeDb.saplingsReceived,
    })
    .from(userProfileInIndustreeDb)
    .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
    .leftJoin(landMappingInIndustreeDb, eq(landMappingInIndustreeDb.userId, userProfileInIndustreeDb.userid))
    .leftJoin(plantationDetailsInIndustreeDb, eq(plantationDetailsInIndustreeDb.userId, userProfileInIndustreeDb.userid))
    .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
    .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
    .leftJoin(
      projectParticipantInIndustreeDb,
      and(
        eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid),
        eq(projectParticipantInIndustreeDb.isactive, true),
      ),
    )
    .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
    .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid));

  const baseCte = baseQuery
    .where(dateFilter ? and(...filterConditions, dateFilter) : and(...filterConditions))
    .as('base');

  const overallCte = db
    .select({
      stateCode:    sql<string>`'OVERALL'`.as('state_code'),
      stateName:    sql<string>`'Overall Total'`.as('state_name'),
      totalFarmers: sql<number>`COUNT(DISTINCT ${baseCte.userId})`.as('total_farmers'),
      totalSaplings:sql<number>`SUM(${baseCte.saplingsReceived})`.as('total_saplings'),
      totalLandArea:sql<number>`SUM(${baseCte.landAreaAcres})`.as('total_land_area'),
    })
    .from(baseCte);

  const statewiseCte = db
    .select({
      stateCode:    sql<string>`${masterDataInIndustreeDb.descriptionCode}`.as('state_code'),
      stateName:    sql<string>`${masterDataInIndustreeDb.description}`.as('state_name'),
      totalFarmers: sql<number>`COUNT(DISTINCT ${baseCte.userId})`.as('total_farmers'),
      totalSaplings:sql<number>`SUM(${baseCte.saplingsReceived})`.as('total_saplings'),
      totalLandArea:sql<number>`SUM(${baseCte.landAreaAcres})`.as('total_land_area'),
    })
    .from(baseCte)
    .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, baseCte.state))
    .groupBy(masterDataInIndustreeDb.descriptionCode, masterDataInIndustreeDb.description);

  const result = await unionAll(overallCte, statewiseCte).orderBy(sql`state_name`);

  const overallRow = result.find((r) => r.stateCode === 'OVERALL');
  const stateRows  = result.filter((r) => r.stateCode !== 'OVERALL');

  return {
    overall: {
      stateCode:    overallRow?.stateCode  || 'OVERALL',
      stateName:    overallRow?.stateName  || 'Overall Total',
      totalFarmers: Number(overallRow?.totalFarmers)  || 0,
      totalSaplings:Number(overallRow?.totalSaplings) || 0,
      totalLandArea:Number(overallRow?.totalLandArea) || 0,
    },
    states: stateRows.map((row) => ({
      stateCode:    row.stateCode  || '',
      stateName:    row.stateName  || '',
      totalFarmers: Number(row.totalFarmers)  || 0,
      totalSaplings:Number(row.totalSaplings) || 0,
      totalLandArea:Number(row.totalLandArea) || 0,
    })),
  };
}

// ── 3. getAllDistributions ─────────────────────────────────────────────────────

export async function getAllDistributions(db: DbOrTx, query: BaseFilter) {
  const { stateId, districtId, blockId } = await resolveLocationIds(db, query);

  const mapResult = (result: { category: string | null; count: number }[]) =>
    result.map((r) => ({ category: r.category || 'Unknown', count: Number(r.count) || 0 }));

  const buildConditions = () => {
    const c: ReturnType<typeof eq>[] = [];
    c.push(eq(userProfileInIndustreeDb.isactive, true));
    c.push(eq(userProfileInIndustreeDb.userLevel, 'Farmer'));
    if (stateId)    c.push(eq(userAddressInIndustreeDb.state, stateId));
    if (districtId) c.push(eq(userAddressInIndustreeDb.district, districtId));
    if (blockId)    c.push(eq(userAddressInIndustreeDb.taluk, blockId));
    if (query.mbt)       c.push(eq(locationCodesInIndustreeDb.mbt, query.mbt));
    if (query.panchayat) c.push(eq(userAddressInIndustreeDb.panchayat, query.panchayat));
    if (query.village)   c.push(eq(userAddressInIndustreeDb.village, query.village));
    if (query.project) {
      c.push(eq(projectParticipantInIndustreeDb.project, query.project));
      c.push(eq(projectParticipantInIndustreeDb.isactive, true));
    }
    return c;
  };

  const dateFilter =
    query.startDate && query.endDate
      ? sql`DATE(${userMasterInIndustreeDb.createdDateTime}) BETWEEN ${query.startDate} AND ${query.endDate}`
      : sql`TRUE`;

  // Income
  const incomeResult = await db
    .select({ category: masterDataInIndustreeDb.description, count: sql<number>`COUNT(DISTINCT ${userProfileInIndustreeDb.userid})` })
    .from(userProfileInIndustreeDb)
    .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
    .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
    .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, userIncomeSecurityInIndustreeDb.totalHouseholdIncome))
    .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
    .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
    .leftJoin(projectParticipantInIndustreeDb, eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid))
    .where(and(...buildConditions(), dateFilter))
    .groupBy(masterDataInIndustreeDb.description);

  // Education
  const educationResult = await db
    .select({ category: masterDataInIndustreeDb.description, count: sql<number>`COUNT(DISTINCT ${userProfileInIndustreeDb.userid})` })
    .from(userProfileInIndustreeDb)
    .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
    .leftJoin(userEducationInIndustreeDb, eq(userEducationInIndustreeDb.userid, userProfileInIndustreeDb.userid))
    .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, userEducationInIndustreeDb.education))
    .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
    .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
    .leftJoin(projectParticipantInIndustreeDb, eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid))
    .where(and(...buildConditions(), dateFilter))
    .groupBy(masterDataInIndustreeDb.description);

  // Caste
  const casteResult = await db
    .select({ category: masterDataInIndustreeDb.description, count: sql<number>`COUNT(DISTINCT ${userProfileInIndustreeDb.userid})` })
    .from(userProfileInIndustreeDb)
    .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
    .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, userProfileInIndustreeDb.caste))
    .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
    .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
    .leftJoin(projectParticipantInIndustreeDb, eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid))
    .where(and(...buildConditions(), dateFilter))
    .groupBy(masterDataInIndustreeDb.description);

  // Age
  const ageResult = await db
    .select({
      category: sql<string>`
        CASE
          WHEN EXTRACT(YEAR FROM AGE(${userProfileInIndustreeDb.dateofbirth})) BETWEEN 18 AND 25 THEN '18-25'
          WHEN EXTRACT(YEAR FROM AGE(${userProfileInIndustreeDb.dateofbirth})) BETWEEN 26 AND 40 THEN '26-40'
          WHEN EXTRACT(YEAR FROM AGE(${userProfileInIndustreeDb.dateofbirth})) BETWEEN 41 AND 60 THEN '41-60'
          ELSE '60+'
        END
      `.as('age_group'),
      count: sql<number>`COUNT(DISTINCT ${userProfileInIndustreeDb.userid})`,
    })
    .from(userProfileInIndustreeDb)
    .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
    .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
    .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
    .leftJoin(projectParticipantInIndustreeDb, eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid))
    .where(and(...buildConditions(), dateFilter))
    .groupBy(sql`1`)
    .orderBy(sql`1`);

  // Gender
  const genderResult = await db
    .select({ category: masterDataInIndustreeDb.description, count: sql<number>`COUNT(DISTINCT ${userProfileInIndustreeDb.userid})` })
    .from(userProfileInIndustreeDb)
    .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
    .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, userProfileInIndustreeDb.gender))
    .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
    .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
    .leftJoin(projectParticipantInIndustreeDb, eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid))
    .where(and(...buildConditions(), dateFilter))
    .groupBy(masterDataInIndustreeDb.description);

  // Land Type
  const landTypeResult = await db
    .select({ category: masterDataInIndustreeDb.description, count: sql<number>`COUNT(DISTINCT ${plotMasterInIndustreeDb.userId})` })
    .from(userProfileInIndustreeDb)
    .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
    .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
    .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, plotMasterInIndustreeDb.landType))
    .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
    .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
    .leftJoin(projectParticipantInIndustreeDb, eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid))
    .where(and(...buildConditions(), dateFilter))
    .groupBy(masterDataInIndustreeDb.description);

  return {
    income:   mapResult(incomeResult),
    education:mapResult(educationResult),
    caste:    mapResult(casteResult),
    age:      mapResult(ageResult),
    gender:   mapResult(genderResult),
    landType: mapResult(landTypeResult),
  };
}

// ── 4. getLandVerificationMetrics ─────────────────────────────────────────────

export async function getLandVerificationMetrics(db: DbOrTx, query: BaseFilter) {
  const { stateId, districtId, blockId } = await resolveLocationIds(db, query);

  const mapResult = (result: { category: string | null; count: number }[]) =>
    result.map((r) => ({ category: r.category || 'Unknown', count: Number(r.count) || 0 }));

  const buildLandAssessmentConditions = () => {
    const c: ReturnType<typeof eq>[] = [];
    c.push(eq(userProfileInIndustreeDb.userLevel, 'Farmer'));
    c.push(eq(userMasterInIndustreeDb.isActive, true));
    if (stateId)    c.push(eq(userAddressInIndustreeDb.state, stateId));
    if (districtId) c.push(eq(userAddressInIndustreeDb.district, districtId));
    if (blockId)    c.push(eq(userAddressInIndustreeDb.taluk, blockId));
    if (query.mbt)       c.push(eq(locationCodesInIndustreeDb.mbt, query.mbt));
    if (query.panchayat) c.push(eq(userAddressInIndustreeDb.panchayat, query.panchayat));
    if (query.village)   c.push(eq(userAddressInIndustreeDb.village, query.village));
    if (query.project) {
      c.push(eq(projectParticipantInIndustreeDb.project, query.project));
      c.push(eq(projectParticipantInIndustreeDb.isactive, true));
    }
    if (query.caste) c.push(eq(userProfileInIndustreeDb.caste, query.caste));
    if (query.totalHouseholdIncome)
      c.push(eq(userIncomeSecurityInIndustreeDb.totalHouseholdIncome, query.totalHouseholdIncome));
    if (query.sourceOfIncome)
      c.push(eq(baselineLinkedEntityInIndustreeDb.entityValue, query.sourceOfIncome));
    return c;
  };

  const dateFilter =
    query.startDate && query.endDate
      ? sql`DATE(${userMasterInIndustreeDb.createdDateTime}) BETWEEN ${query.startDate} AND ${query.endDate}`
      : sql`TRUE`;

  const landAssessmentJoins = (q: any) =>
    q
      .leftJoin(userProfileInIndustreeDb, eq(landAssessmentInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
      .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
      .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
      .leftJoin(
        projectParticipantInIndustreeDb,
        and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)),
      )
      .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(
        baselineLinkedEntityInIndustreeDb,
        and(
          eq(baselineLinkedEntityInIndustreeDb.userId, userProfileInIndustreeDb.userid),
          eq(baselineLinkedEntityInIndustreeDb.entityType, ENTITY_TYPES.SOURCE_OF_INCOME),
        ),
      );

  const [topographyResult, landformResult, soilTypeResult, soilColorResult, soilConditionResult] = await Promise.all([
    landAssessmentJoins(db.select({ category: masterDataInIndustreeDb.description, count: sql<number>`COUNT(${landAssessmentInIndustreeDb.userId})` }).from(landAssessmentInIndustreeDb))
      .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.refDataCode, landAssessmentInIndustreeDb.topography))
      .where(and(...buildLandAssessmentConditions(), dateFilter))
      .groupBy(masterDataInIndustreeDb.description),
    landAssessmentJoins(db.select({ category: masterDataInIndustreeDb.description, count: sql<number>`COUNT(${landAssessmentInIndustreeDb.userId})` }).from(landAssessmentInIndustreeDb))
      .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.refDataCode, landAssessmentInIndustreeDb.landform))
      .where(and(...buildLandAssessmentConditions(), dateFilter))
      .groupBy(masterDataInIndustreeDb.description),
    landAssessmentJoins(db.select({ category: masterDataInIndustreeDb.description, count: sql<number>`COUNT(${landAssessmentInIndustreeDb.userId})` }).from(landAssessmentInIndustreeDb))
      .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.refDataCode, landAssessmentInIndustreeDb.soilType))
      .where(and(...buildLandAssessmentConditions(), dateFilter))
      .groupBy(masterDataInIndustreeDb.description),
    landAssessmentJoins(db.select({ category: masterDataInIndustreeDb.description, count: sql<number>`COUNT(${landAssessmentInIndustreeDb.userId})` }).from(landAssessmentInIndustreeDb))
      .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.refDataCode, landAssessmentInIndustreeDb.soilColor))
      .where(and(...buildLandAssessmentConditions(), dateFilter))
      .groupBy(masterDataInIndustreeDb.description),
    landAssessmentJoins(db.select({ category: masterDataInIndustreeDb.description, count: sql<number>`COUNT(${landAssessmentInIndustreeDb.userId})` }).from(landAssessmentInIndustreeDb))
      .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.refDataCode, landAssessmentInIndustreeDb.soilCondition))
      .where(and(...buildLandAssessmentConditions(), dateFilter))
      .groupBy(masterDataInIndustreeDb.description),
  ]);

  // Active land verified farmers count
  const activeLandVerifiedResult = await landAssessmentJoins(
    db.select({ count: sql<number>`COUNT(DISTINCT ${landAssessmentInIndustreeDb.userId})` }).from(landAssessmentInIndustreeDb),
  ).where(and(...buildLandAssessmentConditions(), dateFilter));

  const activeLandVerifiedFarmers = Number(activeLandVerifiedResult[0]?.count) || 0;

  // Total (without isActive filter)
  const buildAllLandVerifiedConditions = () => {
    const c: ReturnType<typeof eq>[] = [];
    c.push(eq(userProfileInIndustreeDb.userLevel, 'Farmer'));
    if (stateId)    c.push(eq(userAddressInIndustreeDb.state, stateId));
    if (districtId) c.push(eq(userAddressInIndustreeDb.district, districtId));
    if (blockId)    c.push(eq(userAddressInIndustreeDb.taluk, blockId));
    if (query.mbt)       c.push(eq(locationCodesInIndustreeDb.mbt, query.mbt));
    if (query.panchayat) c.push(eq(userAddressInIndustreeDb.panchayat, query.panchayat));
    if (query.village)   c.push(eq(userAddressInIndustreeDb.village, query.village));
    if (query.project) {
      c.push(eq(projectParticipantInIndustreeDb.project, query.project));
      c.push(eq(projectParticipantInIndustreeDb.isactive, true));
    }
    if (query.caste) c.push(eq(userProfileInIndustreeDb.caste, query.caste));
    if (query.totalHouseholdIncome)
      c.push(eq(userIncomeSecurityInIndustreeDb.totalHouseholdIncome, query.totalHouseholdIncome));
    if (query.sourceOfIncome)
      c.push(eq(baselineLinkedEntityInIndustreeDb.entityValue, query.sourceOfIncome));
    return c;
  };

  const totalLandVerifiedResult = await landAssessmentJoins(
    db.select({ count: sql<number>`COUNT(DISTINCT ${landAssessmentInIndustreeDb.userId})` }).from(landAssessmentInIndustreeDb),
  ).where(and(...buildAllLandVerifiedConditions(), dateFilter));

  const totalFarmersWithLandAssessment = Number(totalLandVerifiedResult[0]?.count) || 0;

  // Irrigation source
  const buildIrrigationConditions = () => {
    const c: ReturnType<typeof eq>[] = [];
    c.push(eq(userProfileInIndustreeDb.userLevel, 'Farmer'));
    c.push(eq(userMasterInIndustreeDb.isActive, true));
    c.push(sql`${plotMasterInIndustreeDb.plotName} IS NOT NULL`);
    c.push(eq(landVerificationLinkedEntityInIndustreeDb.entityType, ENTITY_TYPES.IRRIGATION_SOURCE));
    if (stateId)    c.push(eq(userAddressInIndustreeDb.state, stateId));
    if (districtId) c.push(eq(userAddressInIndustreeDb.district, districtId));
    if (blockId)    c.push(eq(userAddressInIndustreeDb.taluk, blockId));
    if (query.mbt)       c.push(eq(locationCodesInIndustreeDb.mbt, query.mbt));
    if (query.panchayat) c.push(eq(userAddressInIndustreeDb.panchayat, query.panchayat));
    if (query.village)   c.push(eq(userAddressInIndustreeDb.village, query.village));
    if (query.project) {
      c.push(eq(projectParticipantInIndustreeDb.project, query.project));
      c.push(eq(projectParticipantInIndustreeDb.isactive, true));
    }
    if (query.caste) c.push(eq(userProfileInIndustreeDb.caste, query.caste));
    if (query.totalHouseholdIncome)
      c.push(eq(userIncomeSecurityInIndustreeDb.totalHouseholdIncome, query.totalHouseholdIncome));
    if (query.sourceOfIncome) {
      c.push(
        exists(
          db.select({ one: sql`1` })
            .from(baselineLinkedEntityInIndustreeDb)
            .where(and(
              eq(baselineLinkedEntityInIndustreeDb.userId, userProfileInIndustreeDb.userid),
              eq(baselineLinkedEntityInIndustreeDb.entityType, ENTITY_TYPES.SOURCE_OF_INCOME),
              eq(baselineLinkedEntityInIndustreeDb.entityValue, query.sourceOfIncome),
            )),
        ),
      );
    }
    return c;
  };

  const irrigationSourceResult = await db
    .select({ category: masterDataInIndustreeDb.description, count: sql<number>`COUNT(${landVerificationLinkedEntityInIndustreeDb.userId})` })
    .from(landVerificationLinkedEntityInIndustreeDb)
    .leftJoin(userProfileInIndustreeDb, eq(landVerificationLinkedEntityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
    .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
    .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
    .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
    .leftJoin(
      projectParticipantInIndustreeDb,
      and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)),
    )
    .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, landVerificationLinkedEntityInIndustreeDb.entityValue))
    .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
    .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
    .where(and(...buildIrrigationConditions(), dateFilter))
    .groupBy(masterDataInIndustreeDb.description);

  // Total land area
  const buildTotalLandAreaConditions = () => {
    const c: ReturnType<typeof eq>[] = [];
    c.push(eq(userProfileInIndustreeDb.userLevel, 'Farmer'));
    c.push(eq(userMasterInIndustreeDb.isActive, true));
    const existsConditions: ReturnType<typeof eq>[] = [
      eq(baselineLinkedEntityInIndustreeDb.userId, userProfileInIndustreeDb.userid),
      eq(baselineLinkedEntityInIndustreeDb.entityType, ENTITY_TYPES.SOURCE_OF_INCOME),
    ];
    if (query.sourceOfIncome)
      existsConditions.push(eq(baselineLinkedEntityInIndustreeDb.entityValue, query.sourceOfIncome));
    c.push(exists(db.select({ one: sql`1` }).from(baselineLinkedEntityInIndustreeDb).where(and(...existsConditions))));
    if (stateId)    c.push(eq(userAddressInIndustreeDb.state, stateId));
    if (districtId) c.push(eq(userAddressInIndustreeDb.district, districtId));
    if (blockId)    c.push(eq(userAddressInIndustreeDb.taluk, blockId));
    if (query.mbt)       c.push(eq(locationCodesInIndustreeDb.mbt, query.mbt));
    if (query.panchayat) c.push(eq(userAddressInIndustreeDb.panchayat, query.panchayat));
    if (query.village)   c.push(eq(userAddressInIndustreeDb.village, query.village));
    if (query.project)   c.push(eq(projectParticipantInIndustreeDb.project, query.project));
    if (query.caste)     c.push(eq(userProfileInIndustreeDb.caste, query.caste));
    if (query.totalHouseholdIncome)
      c.push(eq(userIncomeSecurityInIndustreeDb.totalHouseholdIncome, query.totalHouseholdIncome));
    return c;
  };

  const totalLandAreaResult = await db
    .select({ totalLandArea: sql<number>`SUM(${landMappingInIndustreeDb.landAreaAcres})` })
    .from(landMappingInIndustreeDb)
    .leftJoin(userProfileInIndustreeDb, eq(landMappingInIndustreeDb.userId, userProfileInIndustreeDb.userid))
    .leftJoin(
      plantationDetailsInIndustreeDb,
      and(eq(landMappingInIndustreeDb.userId, plantationDetailsInIndustreeDb.userId), eq(landMappingInIndustreeDb.plotid, plantationDetailsInIndustreeDb.plotid)),
    )
    .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
    .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
    .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
    .leftJoin(
      projectParticipantInIndustreeDb,
      and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)),
    )
    .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
    .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
    .where(and(...buildTotalLandAreaConditions(), dateFilter));

  // Plantation Land Type distribution
  const plantationLandTypeResult = await landAssessmentJoins(
    db.select({ category: masterDataInIndustreeDb.description, count: sql<number>`COUNT(${landAssessmentInIndustreeDb.userId})` }).from(landAssessmentInIndustreeDb),
  )
    .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, landAssessmentInIndustreeDb.plantationLandType))
    .where(and(...buildLandAssessmentConditions(), dateFilter))
    .groupBy(masterDataInIndustreeDb.description);

  return {
    topography:    mapResult(topographyResult),
    landform:      mapResult(landformResult),
    soilType:      mapResult(soilTypeResult),
    soilColor:     mapResult(soilColorResult),
    soilCondition: mapResult(soilConditionResult),
    irrigationSource:             mapResult(irrigationSourceResult),
    plantationLandType:           mapResult(plantationLandTypeResult),
    totalLandArea:                Number(totalLandAreaResult[0]?.totalLandArea) || 0,
    totalFarmersWithLandAssessment,
    activeLandVerifiedFarmers,
  };
}

// ── 5. getLandVerificationFilterOptions ──────────────────────────────────────

export async function getLandVerificationFilterOptions(db: DbOrTx) {
  const dataClassCodes = ['COMMUNITY_CASTE', 'HOUSEHOLD_INCOME_ANNUAL', 'INCOME_SOURCE'];

  const dataGroupIds = await db
    .select({ id: dataClassInIndustreeDb.id, code: dataClassInIndustreeDb.code })
    .from(dataClassInIndustreeDb)
    .where(inArray(dataClassInIndustreeDb.code, dataClassCodes));

  const dataGroupIdsList = dataGroupIds.map((d) => d.id);

  const refdatas = await db
    .select({ id: masterDataInIndustreeDb.id, description: masterDataInIndustreeDb.description, refclass: masterDataInIndustreeDb.refclass })
    .from(masterDataInIndustreeDb)
    .where(and(eq(masterDataInIndustreeDb.isactive, true), inArray(masterDataInIndustreeDb.refclass, dataGroupIdsList)));

  const casteClassId          = dataGroupIds.find((d) => d.code === 'COMMUNITY_CASTE')?.id;
  const incomeClassId         = dataGroupIds.find((d) => d.code === 'HOUSEHOLD_INCOME_ANNUAL')?.id;
  const sourceOfIncomeClassId = dataGroupIds.find((d) => d.code === 'INCOME_SOURCE')?.id;

  const toOptions = (classId: string | undefined) =>
    refdatas
      .filter((r) => r.refclass === classId)
      .map((r) => ({ value: r.id, label: r.description || '' }))
      .sort((a, b) => Number(a.value) - Number(b.value));

  return {
    caste:               toOptions(casteClassId),
    totalHouseholdIncome:toOptions(incomeClassId),
    sourceOfIncome:      toOptions(sourceOfIncomeClassId),
  };
}

// ── 6. getLandMappingList ─────────────────────────────────────────────────────

export async function getLandMappingList(db: DbOrTx, query: BaseFilter) {
  const { stateId, districtId, blockId } = await resolveLocationIds(db, query);

  const conditions: ReturnType<typeof eq>[] = [];
  conditions.push(eq(userProfileInIndustreeDb.userLevel, 'Farmer'));
  conditions.push(eq(userMasterInIndustreeDb.isActive, true));
  conditions.push(sql`${plotMasterInIndustreeDb.plotName} IS NOT NULL`);

  if (stateId)    conditions.push(eq(userAddressInIndustreeDb.state, stateId));
  if (districtId) conditions.push(eq(userAddressInIndustreeDb.district, districtId));
  if (blockId)    conditions.push(eq(userAddressInIndustreeDb.taluk, blockId));
  if (query.mbt)       conditions.push(eq(locationCodesInIndustreeDb.mbt, query.mbt));
  if (query.panchayat) conditions.push(eq(userAddressInIndustreeDb.panchayat, query.panchayat));
  if (query.village)   conditions.push(eq(userAddressInIndustreeDb.village, query.village));
  if (query.project) {
    conditions.push(eq(projectParticipantInIndustreeDb.project, query.project));
    conditions.push(eq(projectParticipantInIndustreeDb.isactive, true));
  }

  const dateFilter =
    query.startDate && query.endDate
      ? sql`DATE(${userMasterInIndustreeDb.createdDateTime}) BETWEEN ${query.startDate} AND ${query.endDate}`
      : sql`TRUE`;

  const results = await db
    .selectDistinct({
      userSystemId: userMasterInIndustreeDb.usersystemid,
      firstName:    userProfileInIndustreeDb.firstname,
      landAreaAcres:landMappingInIndustreeDb.landAreaAcres,
      location:     plotMasterInIndustreeDb.geolocation,
    })
    .from(plotMasterInIndustreeDb)
    .leftJoin(userProfileInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
    .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
    .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
    .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
    .leftJoin(
      projectParticipantInIndustreeDb,
      and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)),
    )
    .leftJoin(landMappingInIndustreeDb, eq(plotMasterInIndustreeDb.id, landMappingInIndustreeDb.plotid))
    .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
    .leftJoin(
      baselineLinkedEntityInIndustreeDb,
      and(
        eq(baselineLinkedEntityInIndustreeDb.userId, userProfileInIndustreeDb.userid),
        eq(baselineLinkedEntityInIndustreeDb.entityType, ENTITY_TYPES.SOURCE_OF_INCOME),
      ),
    )
    .where(and(...conditions, dateFilter));

  return {
    data: results.map((r) => ({
      userSystemId: r.userSystemId || '',
      firstName:    r.firstName,
      landAreaAcres:r.landAreaAcres,
      location:     r.location,
    })),
    totalCount: results.length,
  };
}

// ── 7. getSoilSampleCollectionDashboard ──────────────────────────────────────

export async function getSoilSampleCollectionDashboard(db: DbOrTx, query: BaseFilter) {
  const { stateId, districtId, blockId } = await resolveLocationIds(db, query);

  const buildConditions = () => {
    const c: ReturnType<typeof eq>[] = [];
    c.push(eq(userProfileInIndustreeDb.userLevel, 'Farmer'));
    c.push(eq(userMasterInIndustreeDb.isActive, true));
    if (stateId)    c.push(eq(userAddressInIndustreeDb.state, stateId));
    if (districtId) c.push(eq(userAddressInIndustreeDb.district, districtId));
    if (blockId)    c.push(eq(userAddressInIndustreeDb.taluk, blockId));
    if (query.mbt)       c.push(eq(locationCodesInIndustreeDb.mbt, query.mbt));
    if (query.panchayat) c.push(eq(userAddressInIndustreeDb.panchayat, query.panchayat));
    if (query.village)   c.push(eq(userAddressInIndustreeDb.village, query.village));
    if (query.project) {
      c.push(eq(projectParticipantInIndustreeDb.project, query.project));
      c.push(eq(projectParticipantInIndustreeDb.isactive, true));
    }
    if (query.caste) c.push(eq(userProfileInIndustreeDb.caste, query.caste));
    if (query.totalHouseholdIncome)
      c.push(eq(userIncomeSecurityInIndustreeDb.totalHouseholdIncome, query.totalHouseholdIncome));
    if (query.sourceOfIncome) {
      c.push(
        exists(
          db.select({ one: sql`1` })
            .from(baselineLinkedEntityInIndustreeDb)
            .where(and(
              eq(baselineLinkedEntityInIndustreeDb.userId, userProfileInIndustreeDb.userid),
              eq(baselineLinkedEntityInIndustreeDb.entityType, ENTITY_TYPES.SOURCE_OF_INCOME),
              eq(baselineLinkedEntityInIndustreeDb.entityValue, query.sourceOfIncome),
            )),
        ),
      );
    }
    return c;
  };

  const dateFilter =
    query.startDate && query.endDate
      ? sql`DATE(${userMasterInIndustreeDb.createdDateTime}) BETWEEN ${query.startDate} AND ${query.endDate}`
      : sql`TRUE`;

  const [totalFarmersResult, sampleCollectedResult, soilColorResult] = await Promise.all([
    db.select({ count: sql<number>`COUNT(DISTINCT ${userProfileInIndustreeDb.userid})` })
      .from(userProfileInIndustreeDb)
      .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
      .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
      .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
      .leftJoin(
        projectParticipantInIndustreeDb,
        and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)),
      )
      .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .where(and(...buildConditions(), dateFilter)),

    db.select({ count: sql<number>`COUNT(DISTINCT ${soilSampleCollectionInIndustreeDb.userId})` })
      .from(soilSampleCollectionInIndustreeDb)
      .innerJoin(userProfileInIndustreeDb, eq(userProfileInIndustreeDb.userid, soilSampleCollectionInIndustreeDb.userId))
      .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
      .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
      .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
      .leftJoin(
        projectParticipantInIndustreeDb,
        and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)),
      )
      .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .where(and(...buildConditions(), dateFilter)),

    db.select({ soilColor: masterDataInIndustreeDb.description, totalSamples: sql<number>`COUNT(DISTINCT ${soilSampleCollectionInIndustreeDb.id})` })
      .from(soilSampleCollectionInIndustreeDb)
      .innerJoin(userProfileInIndustreeDb, eq(userProfileInIndustreeDb.userid, soilSampleCollectionInIndustreeDb.userId))
      .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
      .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.refDataCode, soilSampleCollectionInIndustreeDb.soilColor))
      .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
      .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
      .leftJoin(
        projectParticipantInIndustreeDb,
        and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)),
      )
      .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .where(and(...buildConditions(), dateFilter))
      .groupBy(masterDataInIndustreeDb.description)
      .orderBy(sql`COUNT(DISTINCT ${soilSampleCollectionInIndustreeDb.id}) DESC`),
  ]);

  const totalFarmers    = Number(totalFarmersResult[0]?.count)   || 0;
  const sampleCollected = Number(sampleCollectedResult[0]?.count) || 0;

  return {
    summaryCards: { totalFarmers, sampleCollected, samplePending: totalFarmers - sampleCollected },
    soilColorDistribution: soilColorResult.map((r) => ({
      soilColor:    r.soilColor    || 'Unknown',
      totalSamples: Number(r.totalSamples) || 0,
    })),
  };
}

// ── 8. getSoilTestReportDashboard ─────────────────────────────────────────────

export async function getSoilTestReportDashboard(db: DbOrTx, query: BaseFilter) {
  const { stateId, districtId, blockId } = await resolveLocationIds(db, query);

  const buildConditions = () => {
    const c: ReturnType<typeof eq>[] = [];
    c.push(eq(userProfileInIndustreeDb.userLevel, 'Farmer'));
    c.push(eq(userMasterInIndustreeDb.isActive, true));
    c.push(sql`${plotMasterInIndustreeDb.plotName} IS NOT NULL`);
    if (stateId)    c.push(eq(userAddressInIndustreeDb.state, stateId));
    if (districtId) c.push(eq(userAddressInIndustreeDb.district, districtId));
    if (blockId)    c.push(eq(userAddressInIndustreeDb.taluk, blockId));
    if (query.mbt)       c.push(eq(locationCodesInIndustreeDb.mbt, query.mbt));
    if (query.panchayat) c.push(eq(userAddressInIndustreeDb.panchayat, query.panchayat));
    if (query.village)   c.push(eq(userAddressInIndustreeDb.village, query.village));
    if (query.project) {
      c.push(eq(projectParticipantInIndustreeDb.project, query.project));
      c.push(eq(projectParticipantInIndustreeDb.isactive, true));
    }
    if (query.caste) c.push(eq(userProfileInIndustreeDb.caste, query.caste));
    if (query.totalHouseholdIncome)
      c.push(eq(userIncomeSecurityInIndustreeDb.totalHouseholdIncome, query.totalHouseholdIncome));
    if (query.sourceOfIncome) {
      c.push(
        exists(
          db.select({ one: sql`1` })
            .from(baselineLinkedEntityInIndustreeDb)
            .where(and(
              eq(baselineLinkedEntityInIndustreeDb.userId, userProfileInIndustreeDb.userid),
              eq(baselineLinkedEntityInIndustreeDb.entityType, ENTITY_TYPES.SOURCE_OF_INCOME),
              eq(baselineLinkedEntityInIndustreeDb.entityValue, query.sourceOfIncome),
            )),
        ),
      );
    }
    return c;
  };

  const dateFilter =
    query.startDate && query.endDate
      ? sql`DATE(${userMasterInIndustreeDb.createdDateTime}) BETWEEN ${query.startDate} AND ${query.endDate}`
      : sql`TRUE`;

  const soilTestJoins = (q: any) =>
    q
      .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
      .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
      .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
      .leftJoin(
        projectParticipantInIndustreeDb,
        and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)),
      )
      .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid));

  const mapWithDefaults = (
    result: { category: string | null; totalSamples: number }[],
    categories: string[],
  ) => {
    const m = new Map<string, number>();
    result.forEach((r) => m.set(r.category || 'Unknown', Number(r.totalSamples) || 0));
    return categories.map((cat) => ({ category: cat, totalSamples: m.get(cat) || 0 }));
  };

  const [totalFarmersResult, sampleCollectedResult, phResult, organicCarbonResult, nitrogenResult, phosphorusResult, potassiumResult, organicMatterResult] =
    await Promise.all([
      soilTestJoins(db.select({ count: sql<number>`COUNT(DISTINCT ${userProfileInIndustreeDb.userid})` }).from(userProfileInIndustreeDb))
        .where(and(...buildConditions(), dateFilter)),

      db.select({ count: sql<number>`COUNT(DISTINCT ${soilTestReportInIndustreeDb.userId})` })
        .from(soilTestReportInIndustreeDb)
        .innerJoin(userProfileInIndustreeDb, eq(userProfileInIndustreeDb.userid, soilTestReportInIndustreeDb.userId))
        .innerJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
        .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
        .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
        .leftJoin(
          projectParticipantInIndustreeDb,
          and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)),
        )
        .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
        .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
        .where(and(...buildConditions(), dateFilter)),

      db.select({ category: sql<string>`CASE WHEN ${soilTestReportInIndustreeDb.phLevel} < 6.5 THEN 'Acidic' WHEN ${soilTestReportInIndustreeDb.phLevel} BETWEEN 6.5 AND 7.5 THEN 'Neutral' ELSE 'Basic' END`.as('ph_category'), totalSamples: sql<number>`COUNT(*)` })
        .from(soilTestReportInIndustreeDb).innerJoin(userProfileInIndustreeDb, eq(userProfileInIndustreeDb.userid, soilTestReportInIndustreeDb.userId))
        .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
        .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
        .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
        .leftJoin(projectParticipantInIndustreeDb, and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)))
        .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
        .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
        .where(and(...buildConditions(), dateFilter)).groupBy(sql`1`),

      db.select({ category: sql<string>`CASE WHEN ${soilTestReportInIndustreeDb.soilOrganicCarbonLongterm} < 0.20 THEN 'Low' WHEN ${soilTestReportInIndustreeDb.soilOrganicCarbonLongterm} BETWEEN 0.20 AND 1.0 THEN 'Normal' WHEN ${soilTestReportInIndustreeDb.soilOrganicCarbonLongterm} >= 1.0 THEN 'High' END`.as('category'), totalSamples: sql<number>`COUNT(*)` })
        .from(soilTestReportInIndustreeDb).innerJoin(userProfileInIndustreeDb, eq(userProfileInIndustreeDb.userid, soilTestReportInIndustreeDb.userId))
        .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
        .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
        .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
        .leftJoin(projectParticipantInIndustreeDb, and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)))
        .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
        .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
        .where(and(...buildConditions(), dateFilter)).groupBy(sql`1`),

      db.select({ category: sql<string>`CASE WHEN ${soilTestReportInIndustreeDb.nitrogen} < 140 THEN 'Low' WHEN ${soilTestReportInIndustreeDb.nitrogen} BETWEEN 140 AND 700 THEN 'Normal' WHEN ${soilTestReportInIndustreeDb.nitrogen} > 700 THEN 'High' END`.as('category'), totalSamples: sql<number>`COUNT(*)` })
        .from(soilTestReportInIndustreeDb).innerJoin(userProfileInIndustreeDb, eq(userProfileInIndustreeDb.userid, soilTestReportInIndustreeDb.userId))
        .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
        .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
        .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
        .leftJoin(projectParticipantInIndustreeDb, and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)))
        .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
        .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
        .where(and(...buildConditions(), dateFilter)).groupBy(sql`1`),

      db.select({ category: sql<string>`CASE WHEN ${soilTestReportInIndustreeDb.phosphorous} < 7 THEN 'Low' WHEN ${soilTestReportInIndustreeDb.phosphorous} BETWEEN 7 AND 35 THEN 'Normal' WHEN ${soilTestReportInIndustreeDb.phosphorous} > 35 THEN 'High' END`.as('category'), totalSamples: sql<number>`COUNT(*)` })
        .from(soilTestReportInIndustreeDb).innerJoin(userProfileInIndustreeDb, eq(userProfileInIndustreeDb.userid, soilTestReportInIndustreeDb.userId))
        .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
        .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
        .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
        .leftJoin(projectParticipantInIndustreeDb, and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)))
        .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
        .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
        .where(and(...buildConditions(), dateFilter)).groupBy(sql`1`),

      db.select({ category: sql<string>`CASE WHEN ${soilTestReportInIndustreeDb.potassium} < 100 THEN 'Low' WHEN ${soilTestReportInIndustreeDb.potassium} BETWEEN 100 AND 300 THEN 'Normal' WHEN ${soilTestReportInIndustreeDb.potassium} > 300 THEN 'High' END`.as('category'), totalSamples: sql<number>`COUNT(*)` })
        .from(soilTestReportInIndustreeDb).innerJoin(userProfileInIndustreeDb, eq(userProfileInIndustreeDb.userid, soilTestReportInIndustreeDb.userId))
        .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
        .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
        .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
        .leftJoin(projectParticipantInIndustreeDb, and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)))
        .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
        .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
        .where(and(...buildConditions(), dateFilter)).groupBy(sql`1`),

      db.select({ category: sql<string>`CASE WHEN ${soilTestReportInIndustreeDb.organicMatter} < 2.0 THEN 'Low' WHEN ${soilTestReportInIndustreeDb.organicMatter} BETWEEN 2 AND 5.0 THEN 'Normal' WHEN ${soilTestReportInIndustreeDb.organicMatter} >= 5.0 THEN 'High' END`.as('category'), totalSamples: sql<number>`COUNT(*)` })
        .from(soilTestReportInIndustreeDb).innerJoin(userProfileInIndustreeDb, eq(userProfileInIndustreeDb.userid, soilTestReportInIndustreeDb.userId))
        .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
        .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
        .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
        .leftJoin(projectParticipantInIndustreeDb, and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)))
        .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
        .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
        .where(and(...buildConditions(), dateFilter)).groupBy(sql`1`),
    ]);

  const totalFarmers    = Number(totalFarmersResult[0]?.count)   || 0;
  const sampleCollected = Number(sampleCollectedResult[0]?.count) || 0;

  return {
    summaryCards: { sampleCollected, samplePending: totalFarmers - sampleCollected },
    distributions: {
      phClassification:mapWithDefaults(phResult,              ['Acidic', 'Neutral', 'Basic']),
      organicCarbon:   mapWithDefaults(organicCarbonResult,   ['Low', 'Normal', 'High']),
      nitrogen:        mapWithDefaults(nitrogenResult,         ['Low', 'Normal', 'High']),
      phosphorus:      mapWithDefaults(phosphorusResult,       ['Low', 'Normal', 'High']),
      potassium:       mapWithDefaults(potassiumResult,        ['Low', 'Normal', 'High']),
      organicMatter:   mapWithDefaults(organicMatterResult,    ['Low', 'Normal', 'High']),
    },
  };
}

// ── 9. getPlantationSummaryCards ──────────────────────────────────────────────

export async function getPlantationSummaryCards(db: DbOrTx, query: BaseFilter) {
  const { stateId, districtId, blockId } = await resolveLocationIds(db, query);

  const buildBaseConditions = (requireActive = true) => {
    const c: ReturnType<typeof eq>[] = [];
    c.push(eq(userProfileInIndustreeDb.userLevel, 'Farmer'));
    if (requireActive) c.push(eq(userMasterInIndustreeDb.isActive, true));
    c.push(sql`${plotMasterInIndustreeDb.plotName} IS NOT NULL`);
    if (stateId)    c.push(eq(userAddressInIndustreeDb.state, stateId));
    if (districtId) c.push(eq(userAddressInIndustreeDb.district, districtId));
    if (blockId)    c.push(eq(userAddressInIndustreeDb.taluk, blockId));
    if (query.mbt)       c.push(eq(locationCodesInIndustreeDb.mbt, query.mbt));
    if (query.panchayat) c.push(eq(userAddressInIndustreeDb.panchayat, query.panchayat));
    if (query.village)   c.push(eq(userAddressInIndustreeDb.village, query.village));
    if (query.project) {
      c.push(eq(projectParticipantInIndustreeDb.project, query.project));
      c.push(eq(projectParticipantInIndustreeDb.isactive, true));
    }
    if (query.caste) c.push(eq(userProfileInIndustreeDb.caste, query.caste));
    if (query.totalHouseholdIncome)
      c.push(eq(userIncomeSecurityInIndustreeDb.totalHouseholdIncome, query.totalHouseholdIncome));
    if (query.sourceOfIncome) {
      c.push(
        exists(
          db.select({ one: sql`1` })
            .from(baselineLinkedEntityInIndustreeDb)
            .where(and(
              eq(baselineLinkedEntityInIndustreeDb.userId, userProfileInIndustreeDb.userid),
              eq(baselineLinkedEntityInIndustreeDb.entityType, ENTITY_TYPES.SOURCE_OF_INCOME),
              eq(baselineLinkedEntityInIndustreeDb.entityValue, query.sourceOfIncome),
            )),
        ),
      );
    }
    return c;
  };

  const dateFilter =
    query.startDate && query.endDate
      ? sql`DATE(${userMasterInIndustreeDb.createdDateTime}) BETWEEN ${query.startDate} AND ${query.endDate}`
      : sql`TRUE`;

  const commonJoins = (q: any) =>
    q
      .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
      .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
      .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
      .leftJoin(projectParticipantInIndustreeDb, and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)))
      .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid));

  const [totalLandVerifiedResult, , landPreparationDoneResult, totalBambooPlantsResult, totalLandAreaResult, plantationEvaluationDoneResult] =
    await Promise.all([
      // 1. Total land verified active farmers
      commonJoins(db.select({ count: sql<number>`COUNT(DISTINCT ${landAssessmentInIndustreeDb.userId})` }).from(landAssessmentInIndustreeDb)
        .leftJoin(userProfileInIndustreeDb, eq(landAssessmentInIndustreeDb.userId, userProfileInIndustreeDb.userid)))
        .where(and(...buildBaseConditions(true), dateFilter)),

      // 2. Pending land verified (skipped, matches NestJS commented logic)
      commonJoins(db.select({ landAssessmentCount: sql<number>`COUNT(DISTINCT ${landAssessmentInIndustreeDb.userId})`, landPreparationCount: sql<number>`COUNT(DISTINCT ${landPreparationInIndustreeDb.userId})` })
        .from(landAssessmentInIndustreeDb)
        .leftJoin(landPreparationInIndustreeDb, and(eq(landAssessmentInIndustreeDb.userId, landPreparationInIndustreeDb.userId), eq(landAssessmentInIndustreeDb.plotid, landPreparationInIndustreeDb.plotid)))
        .leftJoin(userProfileInIndustreeDb, eq(landAssessmentInIndustreeDb.userId, userProfileInIndustreeDb.userid)))
        .where(and(...buildBaseConditions(false), dateFilter)),

      // 3. Land preparation done
      commonJoins(db.select({ count: sql<number>`COUNT(DISTINCT ${landPreparationInIndustreeDb.userId})` }).from(landPreparationInIndustreeDb)
        .leftJoin(userProfileInIndustreeDb, eq(landPreparationInIndustreeDb.userId, userProfileInIndustreeDb.userid)))
        .where(and(...buildBaseConditions(true), dateFilter)),

      // 4. Total bamboo plants
      commonJoins(db.select({ total: sql<number>`COALESCE(SUM(${plantationDetailsInIndustreeDb.saplingsReceived}), 0)` }).from(plantationDetailsInIndustreeDb)
        .leftJoin(userProfileInIndustreeDb, eq(plantationDetailsInIndustreeDb.userId, userProfileInIndustreeDb.userid)))
        .where(and(
          ...buildBaseConditions(true),
          dateFilter,
          exists(db.select({ one: sql`1` }).from(baselineLinkedEntityInIndustreeDb).where(and(
            eq(baselineLinkedEntityInIndustreeDb.userId, userProfileInIndustreeDb.userid),
            eq(baselineLinkedEntityInIndustreeDb.entityType, ENTITY_TYPES.SOURCE_OF_INCOME),
          ))),
        )),

      // 5. Total land area acres (for farmers with plantation)
      db.select({ total: sql<number>`COALESCE(SUM(${landMappingInIndustreeDb.landAreaAcres}), 0)` })
        .from(landMappingInIndustreeDb)
        .leftJoin(userProfileInIndustreeDb, eq(landMappingInIndustreeDb.userId, userProfileInIndustreeDb.userid))
        .leftJoin(plantationDetailsInIndustreeDb, and(eq(landMappingInIndustreeDb.userId, plantationDetailsInIndustreeDb.userId), eq(landMappingInIndustreeDb.plotid, plantationDetailsInIndustreeDb.plotid)))
        .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
        .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
        .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
        .leftJoin(projectParticipantInIndustreeDb, and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)))
        .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
        .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
        .where(and(...buildBaseConditions(true), dateFilter, sql`${plantationDetailsInIndustreeDb.userId} IS NOT NULL`)),

      // 6. Plantation evaluation done
      commonJoins(db.select({ count: sql<number>`COUNT(DISTINCT ${plantationDetailsInIndustreeDb.userId})` }).from(plantationDetailsInIndustreeDb)
        .leftJoin(userProfileInIndustreeDb, eq(plantationDetailsInIndustreeDb.userId, userProfileInIndustreeDb.userid)))
        .where(and(...buildBaseConditions(true), dateFilter)),
    ]);

  return {
    summaryCards: {
      totalLandVerifiedActiveFarmers:Number(totalLandVerifiedResult[0]?.count) || 0,
      landPreparationDone:           Number(landPreparationDoneResult[0]?.count) || 0,
      totalBambooPlants:             Number(totalBambooPlantsResult[0]?.total) || 0,
      totalLandAreaAcres:            Number(totalLandAreaResult[0]?.total) || 0,
      plantationEvaluationDone:      Number(plantationEvaluationDoneResult[0]?.count) || 0,
    },
  };
}

// ── 10. getPlantationDistributionCharts ───────────────────────────────────────

export async function getPlantationDistributionCharts(db: DbOrTx, query: BaseFilter) {
  const { stateId, districtId, blockId } = await resolveLocationIds(db, query);

  const buildLandPreparationConditions = () => {
    const c: ReturnType<typeof eq>[] = [];
    c.push(eq(userProfileInIndustreeDb.userLevel, 'Farmer'));
    c.push(eq(userMasterInIndustreeDb.isActive, true));
    c.push(sql`${plotMasterInIndustreeDb.plotName} IS NOT NULL`);
    if (stateId)    c.push(eq(userAddressInIndustreeDb.state, stateId));
    if (districtId) c.push(eq(userAddressInIndustreeDb.district, districtId));
    if (blockId)    c.push(eq(userAddressInIndustreeDb.taluk, blockId));
    if (query.mbt)       c.push(eq(locationCodesInIndustreeDb.mbt, query.mbt));
    if (query.panchayat) c.push(eq(userAddressInIndustreeDb.panchayat, query.panchayat));
    if (query.village)   c.push(eq(userAddressInIndustreeDb.village, query.village));
    if (query.project) {
      c.push(eq(projectParticipantInIndustreeDb.project, query.project));
      c.push(eq(projectParticipantInIndustreeDb.isactive, true));
    }
    if (query.caste) c.push(eq(userProfileInIndustreeDb.caste, query.caste));
    if (query.totalHouseholdIncome)
      c.push(eq(userIncomeSecurityInIndustreeDb.totalHouseholdIncome, query.totalHouseholdIncome));
    if (query.sourceOfIncome) {
      c.push(
        exists(
          db.select({ one: sql`1` })
            .from(baselineLinkedEntityInIndustreeDb)
            .where(and(
              eq(baselineLinkedEntityInIndustreeDb.userId, userProfileInIndustreeDb.userid),
              eq(baselineLinkedEntityInIndustreeDb.entityType, ENTITY_TYPES.SOURCE_OF_INCOME),
              eq(baselineLinkedEntityInIndustreeDb.entityValue, query.sourceOfIncome),
            )),
        ),
      );
    }
    return c;
  };

  const dateFilter =
    query.startDate && query.endDate
      ? sql`DATE(${userMasterInIndustreeDb.createdDateTime}) BETWEEN ${query.startDate} AND ${query.endDate}`
      : sql`TRUE`;

  const landPrepJoins = (q: any) =>
    q
      .leftJoin(userProfileInIndustreeDb, eq(landPreparationInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
      .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
      .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
      .leftJoin(projectParticipantInIndustreeDb, and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)))
      .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid));

  const [pitDiggingMethodResult, speciesPlantedResult, pitSizeResult, plantSpacingResult, bambooPlantationTypeResult, fertilizerAppliedResult] = await Promise.all([
    landPrepJoins(db.select({ category: masterDataInIndustreeDb.description, count: sql<number>`COUNT(*)` }).from(landPreparationInIndustreeDb))
      .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.refDataCode, landPreparationInIndustreeDb.pitDiggingMethod))
      .where(and(...buildLandPreparationConditions(), dateFilter))
      .groupBy(landPreparationInIndustreeDb.pitDiggingMethod, masterDataInIndustreeDb.description),

    db.select({ category: masterDataInIndustreeDb.description, count: sql<number>`COUNT(*)` })
      .from(plantationLinkedEntityInIndustreeDb)
      .leftJoin(
        userProfileInIndustreeDb,
        and(eq(plantationLinkedEntityInIndustreeDb.userId, userProfileInIndustreeDb.userid), eq(plantationLinkedEntityInIndustreeDb.entityType, SPECIES_PLANTED_ENTITY_TYPE)),
      )
      .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
      .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
      .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
      .leftJoin(projectParticipantInIndustreeDb, and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)))
      .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, plantationLinkedEntityInIndustreeDb.entityValue))
      .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .where(and(...buildLandPreparationConditions(), dateFilter))
      .groupBy(sql`1`),

    // Pit Size distribution
    db.select({ category: masterDataInIndustreeDb.description, count: sql<number>`COUNT(${plantationDetailsInIndustreeDb.userId})` })
      .from(plantationDetailsInIndustreeDb)
      .leftJoin(userProfileInIndustreeDb, eq(plantationDetailsInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
      .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
      .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
      .leftJoin(projectParticipantInIndustreeDb, and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)))
      .leftJoin(
        masterDataInIndustreeDb,
        and(
          eq(masterDataInIndustreeDb.id, plantationDetailsInIndustreeDb.pitSize),
          eq(masterDataInIndustreeDb.isactive, true),
        ),
      )
      .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .where(and(...buildLandPreparationConditions(), dateFilter))
      .groupBy(masterDataInIndustreeDb.description),

    // Plant Spacing Status Distribution
    db.select({
      category: sql<string>`
        CASE
          WHEN ${plantationDetailsInIndustreeDb.plantSpacing} IS NULL THEN 'Pending'
          WHEN ${plantationDetailsInIndustreeDb.plantSpacing} < 12 THEN 'Bad'
          WHEN ${plantationDetailsInIndustreeDb.plantSpacing} BETWEEN 12 AND 15 THEN 'Good'
          WHEN ${plantationDetailsInIndustreeDb.plantSpacing} > 15 THEN 'Better'
        END
      `,
      count: sql<number>`COUNT(*)`
    })
      .from(plantationDetailsInIndustreeDb)
      .leftJoin(userProfileInIndustreeDb, eq(plantationDetailsInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
      .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
      .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
      .leftJoin(projectParticipantInIndustreeDb, and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)))
      .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .where(and(...buildLandPreparationConditions(), dateFilter))
      .groupBy(sql`
        CASE
          WHEN ${plantationDetailsInIndustreeDb.plantSpacing} IS NULL THEN 'Pending'
          WHEN ${plantationDetailsInIndustreeDb.plantSpacing} < 12 THEN 'Bad'
          WHEN ${plantationDetailsInIndustreeDb.plantSpacing} BETWEEN 12 AND 15 THEN 'Good'
          WHEN ${plantationDetailsInIndustreeDb.plantSpacing} > 15 THEN 'Better'
        END
      `),

    // Bamboo Plantation Type Distribution
    db.select({ category: masterDataInIndustreeDb.description, count: sql<number>`COUNT(*)` })
      .from(plantationDetailsInIndustreeDb)
      .leftJoin(userProfileInIndustreeDb, eq(plantationDetailsInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
      .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
      .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
      .leftJoin(projectParticipantInIndustreeDb, and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)))
      .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, plantationDetailsInIndustreeDb.bambooPlantationType))
      .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .where(and(...buildLandPreparationConditions(), dateFilter))
      .groupBy(masterDataInIndustreeDb.description),

    // Fertilizer Applied Distribution
    db.select({ category: masterDataInIndustreeDb.description, count: sql<number>`COUNT(*)` })
      .from(plantationDetailsInIndustreeDb)
      .leftJoin(userProfileInIndustreeDb, eq(plantationDetailsInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
      .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
      .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
      .leftJoin(projectParticipantInIndustreeDb, and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)))
      .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, plantationDetailsInIndustreeDb.fertilizerApplied))
      .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .where(and(...buildLandPreparationConditions(), dateFilter))
      .groupBy(masterDataInIndustreeDb.description),
  ]);

  return {
    distributions: {
      pitDiggingMethod: pitDiggingMethodResult.map((r: { category: string | null; count: number }) => ({ category: r.category || 'Unknown', count: Number(r.count) || 0 })),
      speciesPlanted:   speciesPlantedResult.map((r) => ({ category: r.category || 'Unknown', count: Number(r.count) || 0 })),
      pitSize:             pitSizeResult.map((r: { category: string | null; count: number }) => ({ category: r.category || 'Unknown', count: Number(r.count) || 0 })),
      plantSpacingStatus:  plantSpacingResult.map((r: { category: string | null; count: number }) => ({ category: r.category || 'Unknown', count: Number(r.count) || 0 })),
      bambooPlantationType:bambooPlantationTypeResult.map((r: { category: string | null; count: number }) => ({ category: r.category || 'Unknown', count: Number(r.count) || 0 })),
      fertilizerApplied:   fertilizerAppliedResult.map((r: { category: string | null; count: number }) => ({ category: r.category || 'Unknown', count: Number(r.count) || 0 })),
    },
  };
}

// ── 11. getPlantationPendingFarmers ───────────────────────────────────────────

export async function getPlantationPendingFarmers(db: DbOrTx, query: BaseFilter) {
  const { stateId, districtId, blockId } = await resolveLocationIds(db, query);

  const buildBaseConditions = () => {
    const c: ReturnType<typeof eq>[] = [];
    c.push(eq(userProfileInIndustreeDb.userLevel, 'Farmer'));
    c.push(sql`${plotMasterInIndustreeDb.plotName} IS NOT NULL`);
    if (stateId)    c.push(eq(userAddressInIndustreeDb.state, stateId));
    if (districtId) c.push(eq(userAddressInIndustreeDb.district, districtId));
    if (blockId)    c.push(eq(userAddressInIndustreeDb.taluk, blockId));
    if (query.mbt)       c.push(eq(locationCodesInIndustreeDb.mbt, query.mbt));
    if (query.panchayat) c.push(eq(userAddressInIndustreeDb.panchayat, query.panchayat));
    if (query.village)   c.push(eq(userAddressInIndustreeDb.village, query.village));
    if (query.project) {
      c.push(eq(projectParticipantInIndustreeDb.project, query.project));
      c.push(eq(projectParticipantInIndustreeDb.isactive, true));
    }
    if (query.caste) c.push(eq(userProfileInIndustreeDb.caste, query.caste));
    if (query.totalHouseholdIncome)
      c.push(eq(userIncomeSecurityInIndustreeDb.totalHouseholdIncome, query.totalHouseholdIncome));
    if (query.sourceOfIncome) {
      c.push(
        exists(
          db.select({ one: sql`1` })
            .from(baselineLinkedEntityInIndustreeDb)
            .where(and(
              eq(baselineLinkedEntityInIndustreeDb.userId, userProfileInIndustreeDb.userid),
              eq(baselineLinkedEntityInIndustreeDb.entityType, ENTITY_TYPES.SOURCE_OF_INCOME),
              eq(baselineLinkedEntityInIndustreeDb.entityValue, query.sourceOfIncome),
            )),
        ),
      );
    }
    return c;
  };

  const dateFilter =
    query.startDate && query.endDate
      ? sql`DATE(${userMasterInIndustreeDb.createdDateTime}) BETWEEN ${query.startDate} AND ${query.endDate}`
      : sql`TRUE`;

  const farmersResult = await db
    .select({
      firstName:    userProfileInIndustreeDb.firstname,
      lastName:     userProfileInIndustreeDb.lastname,
      userId:       userProfileInIndustreeDb.userid,
      plotName:     plotMasterInIndustreeDb.plotName,
      hasPlantation:sql<boolean>`CASE WHEN ${plantationDetailsInIndustreeDb.userId} IS NOT NULL THEN TRUE ELSE FALSE END`,
    })
    .from(landAssessmentInIndustreeDb)
    .leftJoin(userProfileInIndustreeDb, eq(landAssessmentInIndustreeDb.userId, userProfileInIndustreeDb.userid))
    .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
    .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
    .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
    .leftJoin(
      projectParticipantInIndustreeDb,
      and(eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid), eq(projectParticipantInIndustreeDb.isactive, true)),
    )
    .leftJoin(plotMasterInIndustreeDb, eq(plotMasterInIndustreeDb.userId, userProfileInIndustreeDb.userid))
    .leftJoin(
      plantationDetailsInIndustreeDb,
      and(eq(landAssessmentInIndustreeDb.userId, plantationDetailsInIndustreeDb.userId), eq(landAssessmentInIndustreeDb.plotid, plantationDetailsInIndustreeDb.plotid)),
    )
    .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
    .where(and(...buildBaseConditions(), dateFilter))
    .groupBy(
      userProfileInIndustreeDb.firstname,
      userProfileInIndustreeDb.lastname,
      userProfileInIndustreeDb.userid,
      plotMasterInIndustreeDb.plotName,
      plantationDetailsInIndustreeDb.userId,
    )
    .orderBy(userProfileInIndustreeDb.firstname);

  const farmers = farmersResult.map((row) => ({
    firstName:    row.firstName || '',
    lastName:     row.lastName  || '',
    userId:       row.userId    || '',
    plotName:     row.plotName  || '',
    status:       row.hasPlantation ? 'Completed' : 'Pending',
  }));

  return { farmers, totalCount: farmers.length };
}

// ── 12. getPlantationMonitoringDashboard ──────────────────────────────────────

export async function getPlantationMonitoringDashboard(db: DbOrTx, query: BaseFilter) {
  const { stateId, districtId, blockId } = await resolveLocationIds(db, query);

  const buildConditions = () => {
    const c: any[] = [];
    c.push(eq(userProfileInIndustreeDb.userLevel, 'Farmer'));
    c.push(or(isNull(userMasterInIndustreeDb.isActive), eq(userMasterInIndustreeDb.isActive, true)));
    if (stateId)    c.push(eq(userAddressInIndustreeDb.state, stateId));
    if (districtId) c.push(eq(userAddressInIndustreeDb.district, districtId));
    if (blockId)    c.push(eq(userAddressInIndustreeDb.taluk, blockId));
    if (query.panchayat && query.panchayat !== 'all')
      c.push(eq(userAddressInIndustreeDb.panchayat, query.panchayat));
    if (query.village && query.village !== 'all')
      c.push(eq(userAddressInIndustreeDb.village, query.village));
    if (query.project && query.project !== 'all') {
      c.push(eq(projectParticipantInIndustreeDb.project, query.project));
      c.push(eq(projectParticipantInIndustreeDb.isactive, true));
    }
    if (query.caste && query.caste !== 'all')
      c.push(eq(userProfileInIndustreeDb.caste, query.caste));
    if (query.totalHouseholdIncome && query.totalHouseholdIncome !== 'all')
      c.push(eq(userIncomeSecurityInIndustreeDb.totalHouseholdIncome, query.totalHouseholdIncome));
    if (query.sourceOfIncome && query.sourceOfIncome !== 'all')
      c.push(eq(baselineLinkedEntityInIndustreeDb.entityValue, query.sourceOfIncome));
    return c;
  };

  const monitoringDateFilter =
    query.startDate && query.endDate
      ? sql`DATE(${plantationFollowUpDetailsInIndustreeDb.visitDate}) BETWEEN ${query.startDate} AND ${query.endDate}`
      : sql`TRUE`;

  const followUpJoins = (q: any) =>
    q
      .innerJoin(userProfileInIndustreeDb, eq(userProfileInIndustreeDb.userid, plantationFollowUpDetailsInIndustreeDb.userId))
      .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
      .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
      .leftJoin(projectParticipantInIndustreeDb, eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid))
      .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
      .leftJoin(
        baselineLinkedEntityInIndustreeDb,
        and(eq(baselineLinkedEntityInIndustreeDb.userId, userProfileInIndustreeDb.userid), eq(baselineLinkedEntityInIndustreeDb.entityType, ENTITY_TYPES.SOURCE_OF_INCOME)),
      );

  const [totalFarmersResult, monitoringDoneAllTimeResult, evaluationDoneResult, monitoringDoneResult] =
    await Promise.all([
      db.select({ count: sql<number>`COUNT(DISTINCT ${userProfileInIndustreeDb.userid})` })
        .from(userProfileInIndustreeDb)
        .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
        .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
        .leftJoin(projectParticipantInIndustreeDb, eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid))
        .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
        .leftJoin(
          baselineLinkedEntityInIndustreeDb,
          and(eq(baselineLinkedEntityInIndustreeDb.userId, userProfileInIndustreeDb.userid), eq(baselineLinkedEntityInIndustreeDb.entityType, ENTITY_TYPES.SOURCE_OF_INCOME)),
        )
        .where(and(...buildConditions())),

      followUpJoins(db.select({ count: sql<number>`COUNT(DISTINCT ${plantationFollowUpDetailsInIndustreeDb.userId})` }).from(plantationFollowUpDetailsInIndustreeDb))
        .where(and(...buildConditions())),

      db.select({ count: sql<number>`COUNT(DISTINCT ${plantationDetailsInIndustreeDb.userId})` })
        .from(plantationDetailsInIndustreeDb)
        .innerJoin(userProfileInIndustreeDb, eq(userProfileInIndustreeDb.userid, plantationDetailsInIndustreeDb.userId))
        .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
        .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
        .leftJoin(projectParticipantInIndustreeDb, eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid))
        .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userProfileInIndustreeDb.userid))
        .leftJoin(
          baselineLinkedEntityInIndustreeDb,
          and(eq(baselineLinkedEntityInIndustreeDb.userId, userProfileInIndustreeDb.userid), eq(baselineLinkedEntityInIndustreeDb.entityType, ENTITY_TYPES.SOURCE_OF_INCOME)),
        )
        .where(and(...buildConditions())),

      followUpJoins(db.select({ count: sql<number>`COUNT(DISTINCT ${plantationFollowUpDetailsInIndustreeDb.userId})` }).from(plantationFollowUpDetailsInIndustreeDb))
        .where(and(...buildConditions(), monitoringDateFilter)),
    ]);

  const totalFarmers        = Number(totalFarmersResult[0]?.count        || 0);
  const evaluationDone      = Number(evaluationDoneResult[0]?.count      || 0);
  const monitoringDone      = Number(monitoringDoneResult[0]?.count      || 0);
  const monitoringDoneAllTime = Number(monitoringDoneAllTimeResult[0]?.count || 0);
  const monitoringPending   = Math.max(0, evaluationDone - monitoringDoneAllTime);

  // Height distribution
  const heightDistributionResult = await followUpJoins(
    db.select({
      range: sql<string>`CASE WHEN ${plantationFollowUpDetailsInIndustreeDb.avgSaplingHeight} >= 31 THEN '31+' WHEN ${plantationFollowUpDetailsInIndustreeDb.avgSaplingHeight} >= 21 THEN '21-30' WHEN ${plantationFollowUpDetailsInIndustreeDb.avgSaplingHeight} >= 11 THEN '11-20' WHEN ${plantationFollowUpDetailsInIndustreeDb.avgSaplingHeight} >= 5 THEN '5-10' ELSE '0-5' END`,
      orderIndex: sql<number>`CASE WHEN ${plantationFollowUpDetailsInIndustreeDb.avgSaplingHeight} >= 31 THEN 5 WHEN ${plantationFollowUpDetailsInIndustreeDb.avgSaplingHeight} >= 21 THEN 4 WHEN ${plantationFollowUpDetailsInIndustreeDb.avgSaplingHeight} >= 11 THEN 3 WHEN ${plantationFollowUpDetailsInIndustreeDb.avgSaplingHeight} >= 5 THEN 2 ELSE 1 END`,
      count: sql<number>`COUNT(DISTINCT ${plantationFollowUpDetailsInIndustreeDb.userId})`,
    }).from(plantationFollowUpDetailsInIndustreeDb),
  )
    .where(and(...buildConditions(), monitoringDateFilter))
    .groupBy(sql`1, 2`)
    .orderBy(sql`2`);

  // KPI metrics
  const kpiConditions = [...buildConditions()];
  if (query.startDate && query.endDate) {
    kpiConditions.push(
      sql`DATE(${plantationFollowUpDetailsInIndustreeDb.visitDate}) BETWEEN ${query.startDate} AND ${query.endDate}`,
    );
  }

  const kpiResult = await followUpJoins(
    db.select({
      newShoots:   sql<number>`SUM(${plantationFollowUpDetailsInIndustreeDb.avgNewShootsCount})`,
      survived:    sql<number>`SUM(${plantationFollowUpDetailsInIndustreeDb.plantsSurvived})`,
      mortality:   sql<number>`SUM(${plantationFollowUpDetailsInIndustreeDb.mortalityCount})`,
      replacement: sql<number>`SUM(${plantationFollowUpDetailsInIndustreeDb.replacementSaplingsCount})`,
    }).from(plantationFollowUpDetailsInIndustreeDb),
  ).where(and(...kpiConditions));

  return {
    summaryCards: { totalFarmers, evaluationDone, monitoringDone, monitoringPending, monitoringDoneAllTime },
    heightDistribution: heightDistributionResult.map((r: { range: string; orderIndex: number; count: number }) => ({ range: r.range, count: Number(r.count) })),
    kpis: {
      newShoots:      Number(kpiResult[0]?.newShoots    || 0),
      plantsSurvived: Number(kpiResult[0]?.survived     || 0),
      mortality:      Number(kpiResult[0]?.mortality    || 0),
      replacement:    Number(kpiResult[0]?.replacement  || 0),
    },
  };
}

// ── 13. getLocationsDesignationHierarchy ──────────────────────────────────────

export interface RawDesignationRecord {
  stateName:         string | null;
  districtName:      string | null;
  blockName:         string | null;
  mbtName:           string | null;
  gramPanchayatName: string | null;
  villageName:       string | null;
  userId:            string;
  designation:       string;
}

export async function getLocationsDesignationHierarchy(
  db: DbOrTx,
  query: BaseFilter,
): Promise<RawDesignationRecord[]> {
  const stateMd    = aliasedTable(masterDataInIndustreeDb, 'stateMd');
  const districtMd = aliasedTable(masterDataInIndustreeDb, 'districtMd');
  const blockMd    = aliasedTable(masterDataInIndustreeDb, 'blockMd');

  const conditions = [
    eq(userProfileInIndustreeDb.isactive, true),
    isNotNull(userProfileInIndustreeDb.designation),
    ne(userProfileInIndustreeDb.userLevel as any, 'Farmer'),
  ];

  if (query.project) {
    conditions.push(eq(projectParticipantInIndustreeDb.project, query.project) as any);
  }

  if (query.startDate && query.endDate) {
    conditions.push(
      sql`DATE(${userMasterInIndustreeDb.createdDateTime}) BETWEEN ${query.startDate} AND ${query.endDate}` as any,
    );
  }

  const rows = await db
    .selectDistinct({
      userId:            userProfileInIndustreeDb.userid,
      designation:       userProfileInIndustreeDb.designation,
      stateName:         stateMd.description,
      districtName:      districtMd.description,
      blockName:         blockMd.description,
      mbtName:           locationCodesInIndustreeDb.mbt,
      gramPanchayatName: gramPanchayatInIndustreeDb.name,
      villageName:       villageMasterInIndustreeDb.name,
    })
    .from(userProfileInIndustreeDb)
    .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid))
    .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
    .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
    .leftJoin(stateMd,    eq(stateMd.id, userAddressInIndustreeDb.state))
    .leftJoin(districtMd, eq(districtMd.id, userAddressInIndustreeDb.district))
    .leftJoin(blockMd,    eq(blockMd.id, userAddressInIndustreeDb.taluk))
    .leftJoin(gramPanchayatInIndustreeDb, eq(gramPanchayatInIndustreeDb.id, userAddressInIndustreeDb.panchayat))
    .leftJoin(villageMasterInIndustreeDb, eq(villageMasterInIndustreeDb.id, userAddressInIndustreeDb.village))
    .leftJoin(
      projectParticipantInIndustreeDb,
      and(
        eq(projectParticipantInIndustreeDb.user, userProfileInIndustreeDb.userid),
        eq(projectParticipantInIndustreeDb.isactive, true),
      ),
    )
    .where(and(...(conditions as any[])));

  return rows.map((row) => ({
    userId:            row.userId,
    designation:       row.designation ?? '',
    stateName:         row.stateName   ?? null,
    districtName:      row.districtName ?? null,
    blockName:         row.blockName   ?? null,
    mbtName:           row.mbtName     ?? null,
    gramPanchayatName: row.gramPanchayatName ?? null,
    villageName:       row.villageName ?? null,
  }));
}
