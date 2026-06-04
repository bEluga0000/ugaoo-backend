import { and, desc, eq, gte, ilike, inArray, lte, or, sql } from 'drizzle-orm';
import type { SQL } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import type { ReportQuery } from '@/types/schemas/reports/common';
import { getUserLocationScope } from '@/utils/locationScope';
import {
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
  user_id: pd.userId,
  user_code: um.usersystemid,
  user_name: up.firstname,
  user_active: um.isActive,
  createddate: pd.createddatetime,
  project: proj.projectname,
  plotName: plot.plotName,
  submittedSystemID: sql<string>`(SELECT up2."crpid" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${pd.createduser} LIMIT 1)`,
  submittedBy: sql<string>`(SELECT up2."firstname" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${pd.createduser} LIMIT 1)`,
  saplingsReceived: pd.saplingsReceived,
  saplingsAlive: pd.saplingsAlive,
  plantation_date: pd.plantationDate,
};

const FULL_SELECT = {
  user_id: pd.userId,
  user_code: um.usersystemid,
  user_name: up.firstname,
  user_active: um.isActive,
  createddate: pd.createddatetime,
  project: proj.projectname,
  plotName: plot.plotName,
  submittedSystemID: sql<string>`(SELECT up2."crpid" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${pd.createduser} LIMIT 1)`,
  submittedBy: sql<string>`(SELECT up2."firstname" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${pd.createduser} LIMIT 1)`,
  state: lc.state,
  district: lc.district,
  block: lc.block,
  mbt: lc.mbt,
  panchayat: sql<string>`(SELECT gp.name FROM industree_db."GramPanchayat" gp WHERE gp.id = ${ua.panchayat} LIMIT 1)`,
  village: sql<string>`(SELECT vm.name FROM industree_db."VillageMaster" vm WHERE vm.id = ${ua.village} LIMIT 1)`,
  saplingsReceived: pd.saplingsReceived,
  plantationCompleted: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${pd.plantationCompleted} LIMIT 1)`,
  plantationNotCompletedReason: pd.plantationNotCompletedReason,
  number_of_saplings_planted: pd.numberOfSaplingsPlanted,
  saplingsAlive: pd.saplingsAlive,
  fertilizerApplied: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${pd.fertilizerApplied} LIMIT 1)`,
  chemicalName: pd.chemicalName,
  vermicompostQuantityKg: pd.vermicompostQuantityKg,
  cowDungManureQuantityKg: pd.cowDungManureQuantityKg,
  jeevamrutamQuantityKg: pd.jeevamrutamQuantityKg,
  chemicalQuantityKg: pd.chemicalQuantityKg,
  fertilizer_per_sapling: pd.fertilizerPerSapling,
  bambooPlantationType: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${pd.bambooPlantationType} LIMIT 1)`,
  plant_spacing: pd.plantSpacing,
  plantationStartDate: pd.plantationStartDate,
  plantationEndDate: pd.plantationEndDate,
  plantation_date: pd.plantationDate,
  plantation_rating: pd.plantationRating,
  plantation_photo: pd.plantationPhoto,
  plantationLocation: pd.plantationLocation,
  farmerStatus: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${pd.farmerStatus} LIMIT 1)`,
  farmerDropoutReason: pd.farmerDropoutReason,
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

  if (input.startdate) conditions.push(gte(sql`DATE(${pd.createddatetime})`, input.startdate));
  if (input.enddate) conditions.push(lte(sql`DATE(${pd.createddatetime})`, input.enddate));
  if (input.year) {
    conditions.push(gte(pd.createddatetime, `${input.year}-01-01`));
    conditions.push(lte(pd.createddatetime, `${input.year}-12-31`));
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
    .leftJoin(um, eq(um.id, pd.userId))
    .leftJoin(up, eq(up.userid, pd.userId))
    .leftJoin(lc, eq(lc.id, up.location))
    .leftJoin(ua, and(
      eq(ua.userMaster, pd.userId),
      eq(ua.userAddressType, ADDRESS_TYPE_CODES.CORRESPONDENCE.id),
    ))
    .leftJoin(pp, eq(pp.user, pd.userId))
    .leftJoin(proj, eq(proj.id, pp.project))
    .leftJoin(plot, eq(plot.id, pd.plotid));
}

export async function getPlantationReportWeb(
  db: DbOrTx,
  input: ReportQuery,
  userInfo: UserInfo,
) {
  const conditions = await buildConditions(db, input, userInfo);
  if (conditions[0] === sql`FALSE`) return [];

  return baseJoins(db.select(WEB_SELECT).from(pd))
    .where(and(...conditions))
    .orderBy(desc(pd.createddatetime));
}

export async function getPlantationReport(
  db: DbOrTx,
  input: ReportQuery,
  userInfo: UserInfo,
  { paginate: _paginate = true }: { paginate?: boolean } = {},
) {
  const conditions = await buildConditions(db, input, userInfo);
  if (conditions[0] === sql`FALSE`) return [];

  const query = baseJoins(db.select(FULL_SELECT).from(pd))
    .where(and(...conditions))
    .orderBy(desc(pd.createddatetime));

  return query;
}
