import { and, desc, eq, gte, lte, sql } from 'drizzle-orm';
import type { SQL } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import type { ReportQuery } from '@/types/schemas/reports/common';
import {
  farmerTrainingDetailsInIndustreeDb as ft,
  locationCodesInIndustreeDb as lc,
} from '@/models/schema';

const WEB_SELECT = {
  id: ft.id,
  submittedSystemID: sql<string>`(SELECT up2."crpid" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${ft.createduser} LIMIT 1)`,
  submittedBy: sql<string>`(SELECT up2."firstname" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${ft.createduser} LIMIT 1)`,
  createddate: ft.createddatetime,
  state: lc.state,
  district: lc.district,
  block: lc.block,
  mbt: lc.mbt,
  training_date: ft.trainingDate,
  total_selected_farmers: ft.totalSelectedFarmers,
  participants_attended: ft.participantsAttended,
};

const FULL_SELECT = {
  id: ft.id,
  submittedSystemID: sql<string>`(SELECT up2."crpid" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${ft.createduser} LIMIT 1)`,
  submittedBy: sql<string>`(SELECT up2."firstname" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${ft.createduser} LIMIT 1)`,
  createddate: ft.createddatetime,
  location_active: lc.isActive,
  state: lc.state,
  district: lc.district,
  block: lc.block,
  mbt: lc.mbt,
  panchayat: sql<string>`(SELECT gp.name FROM industree_db."GramPanchayat" gp WHERE gp.id = ${ft.gramPanchayat} LIMIT 1)`,
  village: sql<string>`(SELECT vm.name FROM industree_db."VillageMaster" vm WHERE vm.id = ${ft.village} LIMIT 1)`,
  training_date: ft.trainingDate,
  training_type: sql<string>`(SELECT md.description FROM industree_db."MasterData" md WHERE md."refDataCode" = ${ft.trainingType} LIMIT 1)`,
  total_selected_farmers: ft.totalSelectedFarmers,
  participants_attended: ft.participantsAttended,
  training_photo: ft.trainingPhoto,
  attendance_sheet_photo: ft.attendanceSheetPhoto,
};

function buildConditions(input: ReportQuery): SQL[] {
  const conditions: SQL[] = [];

  if (input.state) conditions.push(eq(lc.state, input.state));
  if (input.district) conditions.push(eq(lc.district, input.district));
  if (input.block) conditions.push(eq(lc.block, input.block));
  if (input.mbtCode) conditions.push(eq(lc.mbtcode, input.mbtCode));

  if (input.startdate) conditions.push(gte(sql`DATE(${ft.trainingDate})`, input.startdate));
  if (input.enddate) conditions.push(lte(sql`DATE(${ft.trainingDate})`, input.enddate));
  if (input.year) conditions.push(eq(sql`EXTRACT(YEAR FROM ${ft.trainingDate})::text`, input.year));
  if (input.month) conditions.push(eq(sql`EXTRACT(MONTH FROM ${ft.trainingDate})::text`, input.month));

  return conditions;
}

function baseJoins(q: any) {
  return q.leftJoin(lc, eq(lc.id, ft.location));
}

export async function getFarmerTrainingReportWeb(
  db: DbOrTx,
  input: ReportQuery,
  _userInfo: UserInfo,
) {
  const conditions = buildConditions(input);
  const q = baseJoins(db.select(WEB_SELECT).from(ft));
  if (conditions.length === 0) return q.orderBy(desc(ft.trainingDate));
  return q.where(and(...conditions)).orderBy(desc(ft.trainingDate));
}

export async function getFarmerTrainingReport(
  db: DbOrTx,
  input: ReportQuery,
  _userInfo: UserInfo,
  { paginate: _paginate = true }: { paginate?: boolean } = {},
) {
  const conditions = buildConditions(input);
  const q = baseJoins(db.select(FULL_SELECT).from(ft));
  const query = conditions.length === 0
    ? q.orderBy(desc(ft.trainingDate))
    : q.where(and(...conditions)).orderBy(desc(ft.trainingDate));

  return query;
}
