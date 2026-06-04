import { and, desc, eq, gte, lte, sql } from 'drizzle-orm';
import type { SQL } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import type { ReportQuery } from '@/types/schemas/reports/common';
import {
  mobilizationMeetingDetailsInIndustreeDb as mm,
  locationCodesInIndustreeDb as lc,
} from '@/models/schema';

const WEB_SELECT = {
  id: mm.id,
  submittedSystemID: sql<string>`(SELECT up2."crpid" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${mm.createduser} LIMIT 1)`,
  submittedBy: sql<string>`(SELECT up2."firstname" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${mm.createduser} LIMIT 1)`,
  state: lc.state,
  district: lc.district,
  block: lc.block,
  mbt: lc.mbt,
  meeting_date: mm.meetingDate,
  farmers_mobilized_count: mm.farmersMobilizedCount,
  isActive: mm.isactive,
};

const FULL_SELECT = {
  id: mm.id,
  submittedSystemID: sql<string>`(SELECT up2."crpid" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${mm.createduser} LIMIT 1)`,
  submittedBy: sql<string>`(SELECT up2."firstname" FROM industree_db."UserProfile" up2 WHERE up2.userid = ${mm.createduser} LIMIT 1)`,
  location_active: lc.isActive,
  isActive: mm.isactive,
  state: lc.state,
  district: lc.district,
  block: lc.block,
  mbt: lc.mbt,
  panchayat: sql<string>`(SELECT gp.name FROM industree_db."GramPanchayat" gp WHERE gp.id = ${mm.gramPanchayat} LIMIT 1)`,
  village: sql<string>`(SELECT vm.name FROM industree_db."VillageMaster" vm WHERE vm.id = ${mm.village} LIMIT 1)`,
  meeting_venue: mm.meetingVenue,
  meeting_date: mm.meetingDate,
  farmers_mobilized_count: mm.farmersMobilizedCount,
  photo_meeting: mm.photoMeeting,
  photo_attendance_sheet: mm.photoAttendanceSheet,
  expected_baseline_registrations: mm.expectedBaselineRegistrations,
  mobilization_deadline_given: mm.mobilizationDeadlineGiven,
  villager_response_summary: mm.villagerResponseSummary,
};

function buildConditions(input: ReportQuery): SQL[] {
  const conditions: SQL[] = [];

  if (input.state) conditions.push(eq(lc.state, input.state));
  if (input.district) conditions.push(eq(lc.district, input.district));
  if (input.block) conditions.push(eq(lc.block, input.block));
  if (input.mbtCode) conditions.push(eq(lc.mbtcode, input.mbtCode));

  if (input.startdate) conditions.push(gte(sql`DATE(${mm.meetingDate})`, input.startdate));
  if (input.enddate) conditions.push(lte(sql`DATE(${mm.meetingDate})`, input.enddate));
  if (input.year) conditions.push(eq(sql`EXTRACT(YEAR FROM ${mm.meetingDate})::text`, input.year));
  if (input.month) conditions.push(eq(sql`EXTRACT(MONTH FROM ${mm.meetingDate})::text`, input.month));

  return conditions;
}

function baseJoins(q: any) {
  return q.leftJoin(lc, eq(lc.id, mm.location));
}

export async function getMobilizationMeetingReportWeb(
  db: DbOrTx,
  input: ReportQuery,
  _userInfo: UserInfo,
) {
  const conditions = buildConditions(input);
  const q = baseJoins(db.select(WEB_SELECT).from(mm));
  if (conditions.length === 0) return q.orderBy(desc(mm.meetingDate));
  return q.where(and(...conditions)).orderBy(desc(mm.meetingDate));
}

export async function getMobilizationMeetingReport(
  db: DbOrTx,
  input: ReportQuery,
  _userInfo: UserInfo,
  { paginate: _paginate = true }: { paginate?: boolean } = {},
) {
  const conditions = buildConditions(input);
  const q = baseJoins(db.select(FULL_SELECT).from(mm));
  const query = conditions.length === 0
    ? q.orderBy(desc(mm.meetingDate))
    : q.where(and(...conditions)).orderBy(desc(mm.meetingDate));

  return query;
}
