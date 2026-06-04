import { and, eq } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { DESIGNATION_CODES, ADDRESS_TYPE_CODES } from '@/constants/masterData';
import {
  userAssignmentListInIndustreeDb,
  userAddressInIndustreeDb,
} from '@/models/schema';

export type LocationScope = {
  isAdmin: boolean;
  isEmpty: boolean;
  // null means "no restriction at this level"
  states: string[] | null;
  districts: string[] | null;
  blocks: string[] | null;
  mbts: string[] | null;
  panchayats: string[] | null;
  villages: string[] | null;
};

type AssignmentRow = {
  state: string | null;
  district: string | null;
  block: string | null;
  mbt: string | null;
  panchayat: string | null;
  village: string | null;
};

function unique(values: (string | null | undefined)[]): string[] {
  return [...new Set(values.filter((v): v is string => !!v))];
}

async function getAssignments(db: DbOrTx, userId: string): Promise<AssignmentRow[]> {
  return db
    .select({
      state: userAssignmentListInIndustreeDb.state,
      district: userAssignmentListInIndustreeDb.district,
      block: userAssignmentListInIndustreeDb.block,
      mbt: userAssignmentListInIndustreeDb.mbt,
      panchayat: userAssignmentListInIndustreeDb.panchayat,
      village: userAssignmentListInIndustreeDb.village,
    })
    .from(userAssignmentListInIndustreeDb)
    .where(
      and(
        eq(userAssignmentListInIndustreeDb.userassignment, userId),
        eq(userAssignmentListInIndustreeDb.isactive, true),
      ),
    );
}

async function getCorrespondenceAddress(db: DbOrTx, userId: string) {
  const rows = await db
    .select({
      state: userAddressInIndustreeDb.state,
      district: userAddressInIndustreeDb.district,
      block: userAddressInIndustreeDb.taluk,
      panchayat: userAddressInIndustreeDb.panchayat,
    })
    .from(userAddressInIndustreeDb)
    .where(
      and(
        eq(userAddressInIndustreeDb.userMaster, userId),
        eq(userAddressInIndustreeDb.userAddressType, ADDRESS_TYPE_CODES.CORRESPONDENCE.id),
      ),
    )
    .limit(1);
  return rows[0] ?? null;
}

export async function getUserLocationScope(db: DbOrTx, userInfo: UserInfo): Promise<LocationScope> {
  const designation = userInfo.designation;

  // Admin — unrestricted
  if (!designation || designation === DESIGNATION_CODES.ADMIN.code) {
    return { isAdmin: true, isEmpty: false, states: null, districts: null, blocks: null, mbts: null, panchayats: null, villages: null };
  }

  const userId = userInfo.userId;
  const assignments = await getAssignments(db, userId);
  const addr = await getCorrespondenceAddress(db, userId);

  // State Coordinator — scoped to assigned states + districts
  if (designation === DESIGNATION_CODES.STATE_COORDINATOR.code) {
    const states = unique(assignments.map((a) => a.state));
    const districts = unique(assignments.map((a) => a.district));
    if (states.length === 0 && districts.length === 0) return empty();
    return { isAdmin: false, isEmpty: false, states, districts, blocks: null, mbts: null, panchayats: null, villages: null };
  }

  // District Coordinator — fixed state, scoped to assigned districts + blocks
  if (designation === DESIGNATION_CODES.DISTRICT_COORDINATOR.code) {
    const districts = unique(assignments.map((a) => a.district));
    const blocks = unique(assignments.map((a) => a.block));
    if (districts.length === 0 && blocks.length === 0) return empty();
    return {
      isAdmin: false, isEmpty: false,
      states: addr?.state ? [addr.state] : null,
      districts, blocks, mbts: null, panchayats: null, villages: null,
    };
  }

  // Block Coordinator — fixed state+district, scoped to assigned blocks + mbts
  if (designation === DESIGNATION_CODES.BLOCK_COORDINATOR.code) {
    const blocks = unique(assignments.map((a) => a.block));
    const mbts = unique(assignments.map((a) => a.mbt));
    if (blocks.length === 0 && mbts.length === 0) return empty();
    return {
      isAdmin: false, isEmpty: false,
      states: addr?.state ? [addr.state] : null,
      districts: addr?.district ? [addr.district] : null,
      blocks, mbts, panchayats: null, villages: null,
    };
  }

  // MBT Coordinator — fixed state+district+block, scoped to assigned mbts + panchayats
  if (designation === DESIGNATION_CODES.MBT_COORDINATOR.code) {
    const mbts = unique(assignments.map((a) => a.mbt));
    const panchayats = unique(assignments.map((a) => a.panchayat));
    if (mbts.length === 0 && panchayats.length === 0) return empty();
    return {
      isAdmin: false, isEmpty: false,
      states: addr?.state ? [addr.state] : null,
      districts: addr?.district ? [addr.district] : null,
      blocks: addr?.block ? [addr.block] : null,
      mbts, panchayats, villages: null,
    };
  }

  // Cluster Supervisor / CRP — fixed state+district+block+mbt, scoped to assigned panchayats + villages
  if (
    designation === DESIGNATION_CODES.CLUSTER_SUPERVISOR.code ||
    designation === DESIGNATION_CODES.COMMUNITY_RESOURCE_PERSON.code
  ) {
    const panchayats = unique(assignments.map((a) => a.panchayat));
    const villages = unique(assignments.map((a) => a.village));
    if (panchayats.length === 0 && villages.length === 0) return empty();
    return {
      isAdmin: false, isEmpty: false,
      states: addr?.state ? [addr.state] : null,
      districts: addr?.district ? [addr.district] : null,
      blocks: addr?.block ? [addr.block] : null,
      mbts: userInfo.mbtCode ? [userInfo.mbtCode] : null,
      panchayats, villages,
    };
  }

  // Unknown designation — treat as admin
  return { isAdmin: true, isEmpty: false, states: null, districts: null, blocks: null, mbts: null, panchayats: null, villages: null };
}

function empty(): LocationScope {
  return { isAdmin: false, isEmpty: true, states: [], districts: [], blocks: [], mbts: [], panchayats: [], villages: [] };
}
