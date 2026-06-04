import { and, desc, eq, gte, lte, sql } from 'drizzle-orm';
import type { SQL } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import type { ReportQuery } from '@/types/schemas/reports/common';
import {
  crpTrainingDetailsInIndustreeDb as ct,
  locationCodesInIndustreeDb as lc,
} from '@/models/schema';

const WEB_SELECT = {
  id: ct.id,
  submittedSystemID: sql<string>`(SELECT up2."crpid" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${ct.createduser} LIMIT 1)`,
  submittedBy: sql<string>`(SELECT up2."firstname" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${ct.createduser} LIMIT 1)`,
  state: lc.state,
  district: lc.district,
  block: lc.block,
  mbt: lc.mbt,
  training_date: ct.trainingDate,
  total_crps: ct.totalCrps,
  crps_attended: ct.crpsAttended,
};

const FULL_SELECT = {
  id: ct.id,
  submittedSystemID: sql<string>`(SELECT up2."crpid" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${ct.createduser} LIMIT 1)`,
  submittedBy: sql<string>`(SELECT up2."firstname" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${ct.createduser} LIMIT 1)`,
  location_active: lc.isActive,
  state: lc.state,
  district: lc.district,
  block: lc.block,
  mbt: lc.mbt,
  panchayat: sql<string>`(SELECT gp.name FROM industree_db."GramPanchayat" gp WHERE gp.id = ${ct.gramPanchayat} LIMIT 1)`,
  village: sql<string>`(SELECT vm.name FROM industree_db."VillageMaster" vm WHERE vm.id = ${ct.village} LIMIT 1)`,
  training_date: ct.trainingDate,
  training_type: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md."refDataCode" = ${ct.trainingType} LIMIT 1)`,
  total_crps: ct.totalCrps,
  crps_attended: ct.crpsAttended,
  training_photo: ct.trainingPhoto,
  attendance_sheet_photo: ct.attendanceSheetPhoto,
};

function buildConditions(input: ReportQuery): SQL[] {
  const conditions: SQL[] = [];

  if (input.state) conditions.push(eq(lc.state, input.state));
  if (input.district) conditions.push(eq(lc.district, input.district));
  if (input.block) conditions.push(eq(lc.block, input.block));
  if (input.mbtCode) conditions.push(eq(lc.mbtcode, input.mbtCode));

  if (input.startdate) conditions.push(gte(sql`DATE(${ct.trainingDate})`, input.startdate));
  if (input.enddate) conditions.push(lte(sql`DATE(${ct.trainingDate})`, input.enddate));
  if (input.year) conditions.push(eq(sql`EXTRACT(YEAR FROM ${ct.trainingDate})::text`, input.year));
  if (input.month) conditions.push(eq(sql`EXTRACT(MONTH FROM ${ct.trainingDate})::text`, input.month));

  return conditions;
}

function baseJoins(q: any) {
  return q.leftJoin(lc, eq(lc.id, ct.location));
}

export async function getCrpTrainingReportWeb(
  db: DbOrTx,
  input: ReportQuery,
  _userInfo: UserInfo,
) {
  const conditions = buildConditions(input);
  const q = baseJoins(db.select(WEB_SELECT).from(ct));
  if (conditions.length === 0) return q.orderBy(desc(ct.trainingDate));
  return q.where(and(...conditions)).orderBy(desc(ct.trainingDate));
}

export async function getCrpTrainingReport(
  db: DbOrTx,
  input: ReportQuery,
  _userInfo: UserInfo,
  { paginate: _paginate = true }: { paginate?: boolean } = {},
) {
  const conditions = buildConditions(input);
  const q = baseJoins(db.select(FULL_SELECT).from(ct));
  const query = conditions.length === 0
    ? q.orderBy(desc(ct.trainingDate))
    : q.where(and(...conditions)).orderBy(desc(ct.trainingDate));

  return query;
}
