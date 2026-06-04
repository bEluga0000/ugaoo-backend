import { and, desc, eq, gte, ilike, inArray, lte, or, sql } from 'drizzle-orm';
import type { SQL } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import type { ReportQuery } from '@/types/schemas/reports/common';
import { getUserLocationScope } from '@/utils/locationScope';
import {
  plantationFollowUpDetailsInIndustreeDb as pf,
  plantationDetailsInIndustreeDb as pd,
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
  user_id: pf.userId,
  user_code: um.usersystemid,
  user_name: up.firstname,
  user_active: um.isActive,
  createddate: pf.createddatetime,
  project: proj.projectname,
  plot_name: plot.plotName,
  submittedSystemID: sql<string>`(SELECT up2."crpid" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${pf.createduser} LIMIT 1)`,
  submittedBy: sql<string>`(SELECT up2."firstname" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${pf.createduser} LIMIT 1)`,
  visit_date: pf.visitDate,
  plants_survived: pf.plantsSurvived,
  performance_rating: pf.performanceRating,
};

const FULL_SELECT = {
  user_id: pf.userId,
  user_code: um.usersystemid,
  user_name: up.firstname,
  user_active: um.isActive,
  createddate: pf.createddatetime,
  project: proj.projectname,
  plot_name: plot.plotName,
  submittedSystemID: sql<string>`(SELECT up2."crpid" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${pf.createduser} LIMIT 1)`,
  submittedBy: sql<string>`(SELECT up2."firstname" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${pf.createduser} LIMIT 1)`,
  state: lc.state,
  district: lc.district,
  block: lc.block,
  mbt: lc.mbt,
  panchayat: sql<string>`(SELECT gp.name FROM industree_db."GramPanchayat" gp WHERE gp.id = ${ua.panchayat} LIMIT 1)`,
  village: sql<string>`(SELECT vm.name FROM industree_db."VillageMaster" vm WHERE vm.id = ${ua.village} LIMIT 1)`,
  year_of_plantation: pf.yearOfPlantation,
  visit_date: pf.visitDate,
  avg_sapling_height: pf.avgSaplingHeight,
  new_shoots_appeared: pf.newShootsAppeared,
  avg_new_shoots_count: pf.avgNewShootsCount,
  plants_survived: pf.plantsSurvived,
  sapling_mortality: pf.saplingMortality,
  mortality_count: pf.mortalityCount,
  mortality_reasons: pf.mortalityReasons,
  received_replacement_saplings: pf.receivedReplacementSaplings,
  replacement_saplings_count: pf.replacementSaplingsCount,
  irrigationSupport: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${pf.irrigationSupport} LIMIT 1)`,
  intercropAvailable: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${pf.intercropAvailable} LIMIT 1)`,
  plantProtectionAction: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${pf.plantProtectionAction} LIMIT 1)`,
  plantation_condition: pf.plantationCondition,
  plantation_followup_photo: pf.plantationFollowupPhoto,
  farmer_interested: pf.farmerInterested,
  performance_rating: pf.performanceRating,
  monitoringLocation: pf.monitoringLocation,
  farmerStatus: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${pf.farmerStatus} LIMIT 1)`,
  farmerDropoutReason: pf.farmerDropoutReason,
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

  if (input.startdate) conditions.push(gte(sql`DATE(${pf.createddatetime})`, input.startdate));
  if (input.enddate) conditions.push(lte(sql`DATE(${pf.createddatetime})`, input.enddate));
  if (input.year) {
    conditions.push(gte(pf.createddatetime, `${input.year}-01-01`));
    conditions.push(lte(pf.createddatetime, `${input.year}-12-31`));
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
    .leftJoin(pd, eq(pd.id, pf.plantationid))
    .leftJoin(um, eq(um.id, pf.userId))
    .leftJoin(up, eq(up.userid, pf.userId))
    .leftJoin(lc, eq(lc.id, up.location))
    .leftJoin(ua, and(
      eq(ua.userMaster, pf.userId),
      eq(ua.userAddressType, ADDRESS_TYPE_CODES.CORRESPONDENCE.id),
    ))
    .leftJoin(pp, eq(pp.user, pf.userId))
    .leftJoin(proj, eq(proj.id, pp.project))
    .leftJoin(plot, eq(plot.id, pd.plotid));
}

export async function getPlantationMonitoringReportWeb(
  db: DbOrTx,
  input: ReportQuery,
  userInfo: UserInfo,
) {
  const conditions = await buildConditions(db, input, userInfo);
  if (conditions[0] === sql`FALSE`) return [];

  return baseJoins(db.select(WEB_SELECT).from(pf))
    .where(and(...conditions))
    .orderBy(desc(pf.createddatetime));
}

export async function getPlantationMonitoringReport(
  db: DbOrTx,
  input: ReportQuery,
  userInfo: UserInfo,
  { paginate: _paginate = true }: { paginate?: boolean } = {},
) {
  const conditions = await buildConditions(db, input, userInfo);
  if (conditions[0] === sql`FALSE`) return [];

  const query = baseJoins(db.select(FULL_SELECT).from(pf))
    .where(and(...conditions))
    .orderBy(desc(pf.createddatetime));

  return query;
}
