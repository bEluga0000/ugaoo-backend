import { aliasedTable, and, desc, eq, gte, ilike, inArray, lte, or, sql } from 'drizzle-orm';
import type { SQL } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import type { ReportQuery } from '@/types/schemas/reports/common';
import { getUserLocationScope } from '@/utils/locationScope';
import {
  landAssessmentInIndustreeDb as la,
  landVerificationInIndustreeDb as lv,
  landMappingInIndustreeDb as lm,
  landAssessmentResultInIndustreeDb as lar,
  userMasterInIndustreeDb as um,
  userProfileInIndustreeDb as up,
  locationCodesInIndustreeDb as lc,
  userAddressInIndustreeDb as ua,
  projectParticipantInIndustreeDb as pp,
  projectInIndustreeDb as proj,
  plotMasterInIndustreeDb as plot,
  masterDataInIndustreeDb,
} from '@/models/schema';
import { ADDRESS_TYPE_CODES } from '@/constants/masterData';

function scopeFilter(column: Parameters<typeof eq>[0], values: string[] | null): SQL | null {
  if (!values || values.length === 0) return null;
  if (values.length === 1) return eq(column, values[0]);
  return inArray(column, values);
}

const WEB_SELECT = {
  user_id: la.userId,
  user_code: um.usersystemid,
  user_name: up.firstname,
  user_active: um.isActive,
  createddate: la.createddatetime,
  project: proj.projectname,
  submittedSystemID: sql<string>`(SELECT up2."crpid" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${la.createduser} LIMIT 1)`,
  submittedBy: sql<string>`(SELECT up2."firstname" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${la.createduser} LIMIT 1)`,
  landholder_name: lv.landholderName,
  land_survey_number: lv.landSurveyNumber,
  land_area_acres: lm.landAreaAcres,
  total_score: lar.totalScore,
};

const FULL_SELECT = {
  user_id: la.userId,
  user_code: um.usersystemid,
  user_name: up.firstname,
  user_active: um.isActive,
  createddate: la.createddatetime,
  project: proj.projectname,
  plotName: plot.plotName,
  submittedSystemID: sql<string>`(SELECT up2."crpid" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${la.createduser} LIMIT 1)`,
  submittedBy: sql<string>`(SELECT up2."firstname" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${la.createduser} LIMIT 1)`,
  gender: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md."refDataCode" = ${up.gender} LIMIT 1)`,
  state: lc.state,
  district: lc.district,
  block: lc.block,
  mbt: lc.mbt,
  panchayat: sql<string>`(SELECT gp.name FROM industree_db."GramPanchayat" gp WHERE gp.id = ${ua.panchayat} LIMIT 1)`,
  village: sql<string>`(SELECT vm.name FROM industree_db."VillageMaster" vm WHERE vm.id = ${ua.village} LIMIT 1)`,
  villageOrgStratus: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${la.villageOrganisationStatus} LIMIT 1)`,
  villageName: la.villageOrganisationName,
  topography: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md."refDataCode" = ${la.topography} LIMIT 1)`,
  landform: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md."refDataCode" = ${la.landform} LIMIT 1)`,
  soil_type: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md."refDataCode" = ${la.soilType} LIMIT 1)`,
  soil_color: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md."refDataCode" = ${la.soilColor} LIMIT 1)`,
  soil_condition: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md."refDataCode" = ${la.soilCondition} LIMIT 1)`,
  irrigation_available: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md."refDataCode" = ${la.irrigationAvailable} LIMIT 1)`,
  landOwnershipType: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${la.landOwnershipType} LIMIT 1)`,
  plantationLandUnit: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${la.plantationLandUnit} LIMIT 1)`,
  howMuchPlantationLandSelected: la.howMuchPlantationLandSelected,
  landType: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${la.plantationLandType} LIMIT 1)`,
  distance_to_home: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md."refDataCode" = ${lv.distanceToHome} LIMIT 1)`,
  landholder_name: lv.landholderName,
  farmer_landholder_relationship: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md."refDataCode" = ${lv.farmerLandholderRelationship} LIMIT 1)`,
  land_survey_number: lv.landSurveyNumber,
  land_area_acres: lm.landAreaAcres,
  geo_fence: lm.geoFence,
  location: lm.location,
  altitude: lm.altitude,
  land_photo_url: lm.landPhotoUrl,
  total_score: lar.totalScore,
  suitable_for_bamboo: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md."refDataCode" = ${lar.suitableForBamboo} LIMIT 1)`,
  remarks: lar.remarks,
};

async function buildConditions(
  db: DbOrTx,
  input: ReportQuery,
  userInfo: UserInfo,
): Promise<SQL[]> {
  const scope = await getUserLocationScope(db, userInfo);
  if (scope.isEmpty) return [sql`FALSE`];

  const stateAlias = aliasedTable(masterDataInIndustreeDb, 'stateAlias');
  const conditions: SQL[] = [
    eq(up.userLevel, 'Farmer'),
  ];

  if (!scope.isAdmin) {
    if (userInfo.project) conditions.push(eq(proj.id, userInfo.project));
    const stateF = scopeFilter(ua.state, scope.states);
    if (stateF) conditions.push(stateF);
    const distF = scopeFilter(ua.district, scope.districts);
    if (distF) conditions.push(distF);
    const blockF = scopeFilter(ua.taluk, scope.blocks);
    if (blockF) conditions.push(blockF);
    const mbtF = scopeFilter(lc.mbt, scope.mbts);
    if (mbtF) conditions.push(mbtF);
    const panF = scopeFilter(ua.panchayat, scope.panchayats);
    if (panF) conditions.push(panF);
    const vilF = scopeFilter(ua.village, scope.villages);
    if (vilF) conditions.push(vilF);
  } else {
    if (input.project) conditions.push(eq(proj.id, input.project));
  }

  if (input.state) conditions.push(eq(lc.state, input.state));
  if (input.district) conditions.push(eq(lc.district, input.district));
  if (input.block) conditions.push(eq(lc.block, input.block));
  if (input.mbtCode) conditions.push(eq(lc.mbtcode, input.mbtCode));
  if (input.gender) conditions.push(eq(
    sql`(SELECT md.description FROM industree_db."MasterData" md WHERE md."refDataCode" = ${up.gender} LIMIT 1)`,
    input.gender,
  ));

  if (input.startdate) conditions.push(gte(sql`DATE(${la.createddatetime})`, input.startdate));
  if (input.enddate) conditions.push(lte(sql`DATE(${la.createddatetime})`, input.enddate));
  if (input.year) {
    conditions.push(gte(la.createddatetime, `${input.year}-01-01`));
    conditions.push(lte(la.createddatetime, `${input.year}-12-31`));
  }

  if (input.search) {
    conditions.push(
      or(
        ilike(up.firstname, `%${input.search}%`),
        ilike(um.usersystemid, `%${input.search}%`),
      ) as SQL,
    );
  }

  if (input.status && input.status !== 'all') conditions.push(eq(um.isActive, input.status === 'active'));
  return conditions;
}

function baseJoin(db: DbOrTx) {
  return db
    .select()
    .from(la)
    .leftJoin(lv, eq(lv.userId, la.userId))
    .leftJoin(lm, eq(lm.userId, la.userId))
    .leftJoin(lar, eq(lar.userId, la.userId))
    .leftJoin(um, eq(um.id, la.userId))
    .leftJoin(up, eq(up.userid, la.userId))
    .leftJoin(lc, eq(lc.id, up.location))
    .leftJoin(ua, and(
      eq(ua.userMaster, la.userId),
      eq(ua.userAddressType, ADDRESS_TYPE_CODES.CORRESPONDENCE.id),
    ))
    .leftJoin(pp, eq(pp.user, la.userId))
    .leftJoin(proj, eq(proj.id, pp.project))
    .leftJoin(plot, eq(plot.id, la.plotid));
}

export async function getLandAssessmentReportWeb(
  db: DbOrTx,
  input: ReportQuery,
  userInfo: UserInfo,
) {
  const conditions = await buildConditions(db, input, userInfo);
  if (conditions[0] === sql`FALSE`) return [];

  return db
    .select(WEB_SELECT)
    .from(la)
    .leftJoin(lv, eq(lv.userId, la.userId))
    .leftJoin(lm, eq(lm.userId, la.userId))
    .leftJoin(lar, eq(lar.userId, la.userId))
    .leftJoin(um, eq(um.id, la.userId))
    .leftJoin(up, eq(up.userid, la.userId))
    .leftJoin(lc, eq(lc.id, up.location))
    .leftJoin(ua, and(
      eq(ua.userMaster, la.userId),
      eq(ua.userAddressType, ADDRESS_TYPE_CODES.CORRESPONDENCE.id),
    ))
    .leftJoin(pp, eq(pp.user, la.userId))
    .leftJoin(proj, eq(proj.id, pp.project))
    .where(and(...conditions))
    .orderBy(desc(la.createddatetime));
}

export async function getLandAssessmentReport(
  db: DbOrTx,
  input: ReportQuery,
  userInfo: UserInfo,
  { paginate: _paginate = true }: { paginate?: boolean } = {},
) {
  const conditions = await buildConditions(db, input, userInfo);
  if (conditions[0] === sql`FALSE`) return [];

  const query = db
    .select(FULL_SELECT)
    .from(la)
    .leftJoin(lv, eq(lv.userId, la.userId))
    .leftJoin(lm, eq(lm.userId, la.userId))
    .leftJoin(lar, eq(lar.userId, la.userId))
    .leftJoin(um, eq(um.id, la.userId))
    .leftJoin(up, eq(up.userid, la.userId))
    .leftJoin(lc, eq(lc.id, up.location))
    .leftJoin(ua, and(
      eq(ua.userMaster, la.userId),
      eq(ua.userAddressType, ADDRESS_TYPE_CODES.CORRESPONDENCE.id),
    ))
    .leftJoin(pp, eq(pp.user, la.userId))
    .leftJoin(proj, eq(proj.id, pp.project))
    .leftJoin(plot, eq(plot.id, la.plotid))
    .where(and(...conditions))
    .orderBy(desc(la.createddatetime));

  return query;
}
