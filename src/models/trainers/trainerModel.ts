import { and, eq, ilike, inArray, sql } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import type { TrainerListQuery } from '@/types/schemas/trainers/trainerSchema';
import {
  userMasterInIndustreeDb as um,
  userProfileInIndustreeDb as up,
  masterDataInIndustreeDb as md,
} from '@/models/schema';

// ── List ───────────────────────────────────────────────────────

export async function listTrainers(db: DbOrTx, input: TrainerListQuery, userInfo: UserInfo) {
  // 1. Get all trainer userType IDs
  const userTypeIds = (
    await db
      .select({ id: md.id })
      .from(md)
      .where(ilike(md.refDataCode, 'USER_TYPE.TRAINER%'))
  ).map((d) => d.id);

  if (!userTypeIds.length) return [];

  // 2. If name filter, resolve to user IDs via profile
  let nameFilterIds: string[] | null = null;
  if (input.name) {
    nameFilterIds = (
      await db
        .select({ id: up.userid })
        .from(up)
        .where(ilike(up.firstname, `${input.name}%`))
    ).map((d) => d.id);

    if (!nameFilterIds.length) return [];
  }

  // 3. Build where conditions
  const conditions = [
    eq(um.createdTenant, userInfo.admin.tenantId!),
    inArray(um.userType, userTypeIds),
    ...(nameFilterIds ? [inArray(um.id, nameFilterIds)] : []),
    ...(input.status === 'active'
      ? [eq(um.isActive, true)]
      : input.status === 'inactive'
        ? [eq(um.isActive, false)]
        : []),
  ];

  // 4. Relational query with all nested relations
  const trainers = await (db as any).query.userMasterInIndustreeDb.findMany({
    orderBy: (t: any, { desc }: any) => desc(t.createdDateTime),
    where: (_t: any, { and: _and }: any) => and(...conditions),
    with: {
      userContactInIndustreeDbs_userMaster: {
        with: { masterDataInIndustreeDb: true },
      },
      userLinkedEntityInIndustreeDbs: {
        with: {
          dataClassInIndustreeDb: true,
          masterDataInIndustreeDb: true,
        },
      },
      userProfileInIndustreeDbs_userid: {
        with: { masterDataInIndustreeDb_orgtype: true },
      },
      userAddressInIndustreeDbs_userMaster: {
        with: { masterDataInIndustreeDb_city: true },
      },
    },
    limit:  +input.limit,
    offset: +input.offset,
  });

  // 5. Map to response shape
  return trainers.map((trainer: any) => {
    const phone = trainer.userContactInIndustreeDbs_userMaster.find(
      (c: any) => c.masterDataInIndustreeDb?.refDataCode === 'CONTACT_TYPE.MOBILE',
    )?.value;

    const email = trainer.userContactInIndustreeDbs_userMaster.find(
      (c: any) => c.masterDataInIndustreeDb?.refDataCode === 'CONTACT_TYPE.MAIL',
    )?.value;

    const skillClass = trainer.userLinkedEntityInIndustreeDbs.find(
      (e: any) => e.dataClassInIndustreeDb?.name === 'Skill Class',
    )?.masterDataInIndustreeDb;

    const sector = trainer.userLinkedEntityInIndustreeDbs.find(
      (e: any) => e.dataClassInIndustreeDb?.name === 'Job Sector',
    )?.masterDataInIndustreeDb;

    const profile = trainer.userProfileInIndustreeDbs_userid?.[0];
    const address = trainer.userAddressInIndustreeDbs_userMaster?.[0];

    return {
      id:             trainer.id,
      isActive:       trainer.isActive,
      name:           profile?.firstname ?? null,
      orgTypeLabel:   profile?.masterDataInIndustreeDb_orgtype?.description ?? null,
      sectorLabel:    sector?.description ?? null,
      skillClassLabel: skillClass?.description ?? null,
      phone:          phone ?? null,
      email:          email ?? null,
      cityLabel:      address?.masterDataInIndustreeDb_city?.description ?? null,
      stateLabel:     address?.masterDataInIndustreeDb_city?.description ?? null,
      createdAt:      new Date(trainer.createdDateTime),
    };
  });
}

// ── Count ──────────────────────────────────────────────────────

export async function countTrainers(db: DbOrTx, input: TrainerListQuery, userInfo: UserInfo) {
  const conditions: ReturnType<typeof eq>[] = [
    ilike(md.refDataCode, 'USER_TYPE.TRAINER%') as any,
    eq(um.createdTenant, userInfo.admin.tenantId!) as any,
  ];

  if (input.name) {
    conditions.push(ilike(up.firstname, `${input.name}%`) as any);
  }
  if (input.status === 'active') {
    conditions.push(eq(um.isActive, true) as any);
  } else if (input.status === 'inactive') {
    conditions.push(eq(um.isActive, false) as any);
  }

  const [row] = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(um)
    .leftJoin(up, eq(um.id, up.userid))
    .leftJoin(md, eq(md.id, um.userType))
    .where(and(...conditions));

  return Number(row?.count ?? 0);
}
