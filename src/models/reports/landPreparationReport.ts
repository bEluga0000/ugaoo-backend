import { and, desc, eq, gte, ilike, inArray, lte, or, sql } from 'drizzle-orm';
import type { SQL } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import type { ReportQuery } from '@/types/schemas/reports/common';
import { getUserLocationScope } from '@/utils/locationScope';
import {
  landPreparationInIndustreeDb as lp,
  userMasterInIndustreeDb as um,
  userProfileInIndustreeDb as up,
  locationCodesInIndustreeDb as lc,
  userAddressInIndustreeDb as ua,
  projectParticipantInIndustreeDb as pp,
  projectInIndustreeDb as proj,
  plotMasterInIndustreeDb as plot,
} from '@/models/schema';
import { ADDRESS_TYPE_CODES } from '@/constants/masterData';

function scopeFilter(column: Parameters<typeof eq>[0], values: string[] | null): SQL | null {
  if (!values || values.length === 0) return null;
  if (values.length === 1) return eq(column, values[0]);
  return inArray(column, values);
}

const WEB_SELECT = {
  user_id: lp.userId,
  user_code: um.usersystemid,
  user_name: up.firstname,
  user_active: um.isActive,
  createddate: lp.createddatetime,
  project: proj.projectname,
  plotName: plot.plotName,
  submittedSystemID: sql<string>`(SELECT up2."crpid" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${lp.createduser} LIMIT 1)`,
  submittedBy: sql<string>`(SELECT up2."firstname" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${lp.createduser} LIMIT 1)`,
  land_cleaned: lp.landCleaned,
};

const FULL_SELECT = {
  user_id: lp.userId,
  user_code: um.usersystemid,
  user_name: up.firstname,
  user_active: um.isActive,
  createddate: lp.createddatetime,
  project: proj.projectname,
  plotName: plot.plotName,
  submittedSystemID: sql<string>`(SELECT up2."crpid" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${lp.createduser} LIMIT 1)`,
  submittedBy: sql<string>`(SELECT up2."firstname" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${lp.createduser} LIMIT 1)`,
  state: lc.state,
  district: lc.district,
  block: lc.block,
  mbt: lc.mbt,
  panchayat: sql<string>`(SELECT gp.name FROM industree_db."GramPanchayat" gp WHERE gp.id = ${ua.panchayat} LIMIT 1)`,
  village: sql<string>`(SELECT vm.name FROM industree_db."VillageMaster" vm WHERE vm.id = ${ua.village} LIMIT 1)`,
  land_cleaned: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md."refDataCode" = ${lp.landCleaned} LIMIT 1)`,
  land_levelled_or_terraced: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md."refDataCode" = ${lp.landLevelledOrTerraced} LIMIT 1)`,
  pit_spacing_as_per_guidelines: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md."refDataCode" = ${lp.pitSpacingAsPerGuidelines} LIMIT 1)`,
  pit_spacing_distance: lp.pitSpacingDistance,
  pit_digging_method: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md."refDataCode" = ${lp.pitDiggingMethod} LIMIT 1)`,
  prepared_land_photo: lp.preparedLandPhoto,
};

async function buildConditions(
  db: DbOrTx,
  input: ReportQuery,
  userInfo: UserInfo,
): Promise<SQL[]> {
  const scope = await getUserLocationScope(db, userInfo);
  if (scope.isEmpty) return [sql`FALSE`];

  const conditions: SQL[] = [eq(up.userLevel, 'Farmer')];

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

  if (input.startdate) conditions.push(gte(sql`DATE(${lp.createddatetime})`, input.startdate));
  if (input.enddate) conditions.push(lte(sql`DATE(${lp.createddatetime})`, input.enddate));
  if (input.year) {
    conditions.push(gte(lp.createddatetime, `${input.year}-01-01`));
    conditions.push(lte(lp.createddatetime, `${input.year}-12-31`));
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

function baseJoins(q: any) {
  return q
    .leftJoin(um, eq(um.id, lp.userId))
    .leftJoin(up, eq(up.userid, lp.userId))
    .leftJoin(lc, eq(lc.id, up.location))
    .leftJoin(ua, and(
      eq(ua.userMaster, lp.userId),
      eq(ua.userAddressType, ADDRESS_TYPE_CODES.CORRESPONDENCE.id),
    ))
    .leftJoin(pp, eq(pp.user, lp.userId))
    .leftJoin(proj, eq(proj.id, pp.project))
    .leftJoin(plot, eq(plot.id, lp.plotid));
}

export async function getLandPreparationReportWeb(
  db: DbOrTx,
  input: ReportQuery,
  userInfo: UserInfo,
) {
  const conditions = await buildConditions(db, input, userInfo);
  if (conditions[0] === sql`FALSE`) return [];

  return baseJoins(db.select(WEB_SELECT).from(lp))
    .where(and(...conditions))
    .orderBy(desc(lp.createddatetime));
}

export async function getLandPreparationReport(
  db: DbOrTx,
  input: ReportQuery,
  userInfo: UserInfo,
  { paginate: _paginate = true }: { paginate?: boolean } = {},
) {
  const conditions = await buildConditions(db, input, userInfo);
  if (conditions[0] === sql`FALSE`) return [];

  const query = baseJoins(db.select(FULL_SELECT).from(lp))
    .where(and(...conditions))
    .orderBy(desc(lp.createddatetime));

  return query;
}
