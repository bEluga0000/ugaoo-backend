import { aliasedTable, and, desc, eq, ilike, inArray, or, sql } from 'drizzle-orm';
import type { SQL } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import type { GetFarmersQuery } from '@/types/schemas/farmers/farmerSchema';
import { getUserLocationScope } from '@/utils/locationScope';
import { ADDRESS_TYPE_CODES } from '@/constants/masterData';
import {
  userMasterInIndustreeDb as um,
  userProfileInIndustreeDb as up,
  userAddressInIndustreeDb as ua,
  locationCodesInIndustreeDb as lc,
  masterDataInIndustreeDb as md,
  projectParticipantInIndustreeDb as pp,
  projectInIndustreeDb as proj,
  gramPanchayatInIndustreeDb as gp,
  villageMasterInIndustreeDb as vm,
} from '@/models/schema';

// ── masterData aliases — needed when joining the same table multiple times ─────
const genderAlias = aliasedTable(md, 'genderAlias');
const farmerStatusAlias = aliasedTable(md, 'farmerStatusAlias');
const userTypeAlias = aliasedTable(md, 'userTypeAlias');

// ── Helper ─────────────────────────────────────────────────────

function scopeFilter(column: Parameters<typeof eq>[0], values: string[] | null): SQL | null {
  if (!values || values.length === 0) return null;
  if (values.length === 1) return eq(column, values[0]!);
  return inArray(column, values);
}

// ── Main query ─────────────────────────────────────────────────

export async function getFarmers(db: DbOrTx, input: GetFarmersQuery, userInfo: UserInfo) {
  const scope = await getUserLocationScope(db, userInfo);
  if (scope.isEmpty) return [];

  const conditions: SQL[] = [
    // Only farmers (USER_TYPE.CANDIDATE)
    eq(userTypeAlias.refDataCode, 'USER_TYPE.CANDIDATE'),
  ];

  // ── Project scope ───────────────────────────────────────────
  if (!scope.isAdmin) {
    if (userInfo.project) conditions.push(eq(proj.id, userInfo.project));
  } else {
    if (input.project) conditions.push(eq(proj.id, input.project));
  }

  // ── Role-based location scope ───────────────────────────────
  // scope.states/districts/blocks = masterData IDs (ua.state/district/taluk)
  // scope.mbts = lc.mbt text labels
  // scope.panchayats/villages = entity IDs
  if (!scope.isAdmin) {
    const f = [
      scopeFilter(ua.state, scope.states),
      scopeFilter(ua.district, scope.districts),
      scopeFilter(ua.taluk, scope.blocks),
      scopeFilter(lc.mbt, scope.mbts),
      scopeFilter(ua.panchayat, scope.panchayats),
      scopeFilter(ua.village, scope.villages),
    ];
    for (const c of f) if (c) conditions.push(c);
  }

  // ── User-supplied input filters ─────────────────────────────
  // state/district/block/mbt all come in as codes from /location-options
  // (lc is joined via up.location — the farmer's MBT location record)
  if (input.state) conditions.push(eq(lc.statecode, input.state));
  if (input.district) conditions.push(eq(lc.districtcode, input.district));
  if (input.block) conditions.push(eq(lc.blockcode, input.block));
  if (input.mbt) conditions.push(eq(lc.mbtcode, input.mbt));

  // panchayath / village are gramPanchayat / villageMaster IDs
  if (input.panchayath) conditions.push(eq(ua.panchayat, input.panchayath));
  if (input.village) conditions.push(eq(ua.village, input.village));

  // gender is a masterData ID
  if (input.gender) conditions.push(eq(up.gender, input.gender));

  // farmerStatus: userProfile.farmerstatus stores the refDataCode string
  // farmerStatusAlias joined on refDataCode — filter by its masterData ID
  if (input.farmerStatus) conditions.push(eq(farmerStatusAlias.id, input.farmerStatus));

  if (input.isActive !== undefined) {
    conditions.push(eq(um.isActive, input.isActive === 'active'));
  }

  if (input.search) {
    conditions.push(
      or(
        ilike(up.firstname, `%${input.search}%`),
        ilike(um.usersystemid, `%${input.search}%`),
      ) as SQL,
    );
  }

  return db
    .selectDistinctOn([um.id], {
      id: um.id,
      firstname: up.firstname,
      userSystemId: um.usersystemid,
      isActive: um.isActive,
      createdtime: um.createdDateTime,

      // Labels only — raw IDs not needed by the UI
      stateLabel: lc.state,
      districtLabel: lc.district,
      blockLabel: lc.block,
      mbtLabel: lc.mbt,
      panchayathLabel: gp.name,
      villageLabel: vm.name,
      genderLabel: genderAlias.description,
      farmerStatusLabel: farmerStatusAlias.description,

      // Project ID kept for linking; label for display
      project: proj.id,
      projectLabel: proj.projectname,

      // Phone via correlated subquery to avoid JOIN-induced duplicate rows
      phone: sql<string>`(
        SELECT uc.value
        FROM industree_db."UserContact" uc
        JOIN industree_db."MasterData" ct ON ct.id = uc."userContactType"
        WHERE uc."userMaster" = ${um.id}
          AND ct."refDataCode" = 'CONTACT_TYPE.MOBILE'
        LIMIT 1
      )`,
    })
    .from(um)
    .leftJoin(up, eq(up.userid, um.id))
    .leftJoin(ua, and(
      eq(ua.userMaster, um.id),
      eq(ua.userAddressType, ADDRESS_TYPE_CODES.CORRESPONDENCE.id),
    ))
    // lc joined via the farmer's MBT (up.location) — provides state/district/block labels + codes
    .leftJoin(lc, eq(lc.id, up.location))
    .leftJoin(genderAlias, eq(genderAlias.id, up.gender))
    .leftJoin(farmerStatusAlias, eq(farmerStatusAlias.refDataCode, up.farmerstatus))
    .leftJoin(userTypeAlias, eq(userTypeAlias.id, um.userType))
    .leftJoin(pp, eq(pp.user, um.id))
    .leftJoin(proj, eq(proj.id, pp.project))
    .leftJoin(gp, eq(gp.id, ua.panchayat))
    .leftJoin(vm, eq(vm.id, ua.village))
    .where(and(...conditions))
    .orderBy(um.id, desc(um.createdDateTime));
}
