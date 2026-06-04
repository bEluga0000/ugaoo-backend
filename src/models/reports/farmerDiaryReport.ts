import { and, desc, eq, gte, ilike, inArray, lte, or, sql } from 'drizzle-orm';
import type { SQL } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import type { ReportQuery } from '@/types/schemas/reports/common';
import { getUserLocationScope } from '@/utils/locationScope';
import {
  farmerDiaryPlantationDetailsInIndustreeDb as fd,
  plantationDetailsInIndustreeDb as pd,
  plantationManagementInIndustreeDb as pm,
  complianceVerificationInIndustreeDb as cv,
  farmerDocumentationInIndustreeDb as fdoc,
  farmerLandMappingInIndustreeDb as flm,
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
  user_id: fd.userId,
  user_code: um.usersystemid,
  user_name: up.firstname,
  user_active: um.isActive,
  createddate: fd.createddatetime,
  project: proj.projectname,
  plotName: plot.plotName,
  submittedSystemID: sql<string>`(SELECT up2."crpid" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${fd.createduser} LIMIT 1)`,
  submittedBy: sql<string>`(SELECT up2."firstname" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${fd.createduser} LIMIT 1)`,
  yearOfPlantation: fd.yearOfPlantation,
  alivePlantCount: fd.alivePlantCount,
};

const FULL_SELECT = {
  user_id: fd.userId,
  user_code: um.usersystemid,
  user_name: up.firstname,
  user_active: um.isActive,
  createddate: fd.createddatetime,
  project: proj.projectname,
  plotName: plot.plotName,
  submittedSystemID: sql<string>`(SELECT up2."crpid" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${fd.createduser} LIMIT 1)`,
  submittedBy: sql<string>`(SELECT up2."firstname" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${fd.createduser} LIMIT 1)`,
  state: lc.state,
  district: lc.district,
  block: lc.block,
  mbt: lc.mbt,
  panchayat: sql<string>`(SELECT gp.name FROM industree_db."GramPanchayat" gp WHERE gp.id = ${ua.panchayat} LIMIT 1)`,
  village: sql<string>`(SELECT vm.name FROM industree_db."VillageMaster" vm WHERE vm.id = ${ua.village} LIMIT 1)`,
  // Farmer Diary Plantation Details
  yearOfPlantation: fd.yearOfPlantation,
  alivePlantCount: fd.alivePlantCount,
  plantSpacing: fd.plantSpacing,
  avgCulmCount: fd.avgCulmCount,
  avgCulmHeight: fd.avgCulmHeight,
  otherFertilizerName: fd.otherFertilizerName,
  // Plantation Management
  waterDrainageAvailable: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${pm.waterDrainageAvailable} LIMIT 1)`,
  diseasesObserved: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${pm.diseasesObserved} LIMIT 1)`,
  diseaseControlMeasures: pm.diseaseControlMeasures,
  fireIncidentOccurred: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${pm.fireIncidentOccurred} LIMIT 1)`,
  fireControlMeasures: pm.fireControlMeasures,
  // Compliance Verification
  fallsUnderProtectedArea: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${cv.fallsUnderProtectedArea} LIMIT 1)`,
  protectedAreaName: cv.protectedAreaName,
  heritageSiteNearby: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${cv.heritageSiteNearby} LIMIT 1)`,
  heritageSiteNames: cv.heritageSiteNames,
  heritageSiteDistance: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${cv.heritageSiteDistance} LIMIT 1)`,
  adjoiningForestArea: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${cv.adjoiningForestArea} LIMIT 1)`,
  forestDistance: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${cv.forestDistance} LIMIT 1)`,
  adjoiningWaterBody: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${cv.adjoiningWaterBody} LIMIT 1)`,
  waterBodyDistance: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${cv.waterBodyDistance} LIMIT 1)`,
  adjoiningThreatenedEcosystem: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${cv.adjoiningThreatenedEcosystem} LIMIT 1)`,
  threatenedEcosystemNames: cv.threatenedEcosystemNames,
  retSpeciesFound: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${cv.retSpeciesFound} LIMIT 1)`,
  retSpeciesPlants: cv.retSpeciesPlants,
  retSpeciesAnimals: cv.retSpeciesAnimals,
  retSpeciesBirds: cv.retSpeciesBirds,
  // Farmer Land Mapping
  landAreaAcres: flm.landAreaAcres,
  location: flm.location,
  altitude: flm.altitude,
  landPhotoUrl: flm.landPhoto,
  // Documentation
  fscDeclarationFormSubmitted: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${fdoc.fscDeclarationFormSubmitted} LIMIT 1)`,
  mbtMembershipCertificateReceived: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md.id = ${fdoc.mbtMembershipCertificateReceived} LIMIT 1)`,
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

  if (input.startdate) conditions.push(gte(sql`DATE(${fd.createddatetime})`, input.startdate));
  if (input.enddate) conditions.push(lte(sql`DATE(${fd.createddatetime})`, input.enddate));
  if (input.year) {
    conditions.push(gte(fd.createddatetime, `${input.year}-01-01`));
    conditions.push(lte(fd.createddatetime, `${input.year}-12-31`));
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
    .leftJoin(pd, eq(pd.id, fd.plantationid))
    .leftJoin(pm, and(eq(pm.userId, fd.userId), eq(pm.plotid, fd.plotid)))
    .leftJoin(cv, and(eq(cv.userId, fd.userId), eq(cv.plotid, fd.plotid)))
    .leftJoin(fdoc, and(eq(fdoc.userId, fd.userId), eq(fdoc.plotid, fd.plotid)))
    .leftJoin(flm, and(eq(flm.userId, fd.userId), eq(flm.plotid, fd.plotid)))
    .leftJoin(um, eq(um.id, fd.userId))
    .leftJoin(up, eq(up.userid, fd.userId))
    .leftJoin(lc, eq(lc.id, up.location))
    .leftJoin(ua, and(
      eq(ua.userMaster, fd.userId),
      eq(ua.userAddressType, ADDRESS_TYPE_CODES.CORRESPONDENCE.id),
    ))
    .leftJoin(pp, eq(pp.user, fd.userId))
    .leftJoin(proj, eq(proj.id, pp.project))
    .leftJoin(plot, eq(plot.id, fd.plotid));
}

export async function getFarmerDiaryReportWeb(
  db: DbOrTx,
  input: ReportQuery,
  userInfo: UserInfo,
) {
  const conditions = await buildConditions(db, input, userInfo);
  if (conditions[0] === sql`FALSE`) return [];

  return baseJoins(db.select(WEB_SELECT).from(fd))
    .where(and(...conditions))
    .orderBy(desc(fd.createddatetime));
}

export async function getFarmerDiaryReport(
  db: DbOrTx,
  input: ReportQuery,
  userInfo: UserInfo,
  { paginate: _paginate = true }: { paginate?: boolean } = {},
) {
  const conditions = await buildConditions(db, input, userInfo);
  if (conditions[0] === sql`FALSE`) return [];

  const query = baseJoins(db.select(FULL_SELECT).from(fd))
    .where(and(...conditions))
    .orderBy(desc(fd.createddatetime));

  return query;
}
