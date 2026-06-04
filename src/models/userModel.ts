import { and, eq } from 'drizzle-orm';
import { aliasedTable } from 'drizzle-orm';
import { UserInfo } from '../types/schemas/authSchema';
import { locationCodesInIndustreeDb, masterDataInIndustreeDb, projectInIndustreeDb, projectParticipantInIndustreeDb, roleInIndustreeDb, tenantInIndustreeDb, userAddressInIndustreeDb, userMasterInIndustreeDb, userProfileInIndustreeDb, userRoleMapInIndustreeDb } from './schema';
import { Database } from '../config/database';


export async function findUserByUsernameAndType(
  db: Database,
  username: string,
  userType: string,
): Promise<(UserInfo & { password: string }) | null> {
  const stateAlias = aliasedTable(masterDataInIndustreeDb, 'stateAlias');
  const blockAlias = aliasedTable(masterDataInIndustreeDb, 'blockAlias');
  const stateLocAlias = aliasedTable(locationCodesInIndustreeDb, 'stateLocAlias');
  const blockLocAlias = aliasedTable(locationCodesInIndustreeDb, 'blockLocAlias');

  const result = await db
    .select({
      id: userMasterInIndustreeDb.id,
      login: userMasterInIndustreeDb.login,
      password: userMasterInIndustreeDb.password,
      tenant: userMasterInIndustreeDb.tenant,
      createdUser: userMasterInIndustreeDb.createdUser,
      tenant_: {
        loginname: tenantInIndustreeDb.loginname,
      },
      userprofiles_userprofile_: {
        firstname: userProfileInIndustreeDb.firstname,
        lastname: userProfileInIndustreeDb.lastname,
        department: userProfileInIndustreeDb.department,
        designation: userProfileInIndustreeDb.designation,
        updatedchannel: userProfileInIndustreeDb.updatedchannel,
        stateCode: stateLocAlias.state,
      },
      role_name: roleInIndustreeDb.name,
      role_code: roleInIndustreeDb.code,
      projectLabel: projectInIndustreeDb.projectname,
      project: projectInIndustreeDb.id,
      village: userAddressInIndustreeDb.village,
      panchayath: userAddressInIndustreeDb.panchayat,
      blockCode: blockLocAlias.blockcode,
    })
    .from(userMasterInIndustreeDb)
    .leftJoin(
      tenantInIndustreeDb,
      eq(userMasterInIndustreeDb.tenant, tenantInIndustreeDb.id),
    )
    .leftJoin(
      userProfileInIndustreeDb,
      eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid),
    )
    .leftJoin(
      userRoleMapInIndustreeDb,
      eq(userMasterInIndustreeDb.id, userRoleMapInIndustreeDb.userMaster),
    )
    .leftJoin(
      roleInIndustreeDb,
      eq(userRoleMapInIndustreeDb.role, roleInIndustreeDb.id),
    )
    .leftJoin(
      locationCodesInIndustreeDb,
      eq(userProfileInIndustreeDb.location, locationCodesInIndustreeDb.id),
    )
    .leftJoin(
      masterDataInIndustreeDb,
      eq(userMasterInIndustreeDb.userType, masterDataInIndustreeDb.id),
    )
    .leftJoin(
      projectParticipantInIndustreeDb,
      eq(userMasterInIndustreeDb.id, projectParticipantInIndustreeDb.user),
    )
    .leftJoin(
      projectInIndustreeDb,
      eq(projectInIndustreeDb.id, projectParticipantInIndustreeDb.project),
    )
    .leftJoin(
      userAddressInIndustreeDb,
      eq(userAddressInIndustreeDb.userMaster, userMasterInIndustreeDb.id),
    )
    .leftJoin(stateAlias, eq(stateAlias.id, userAddressInIndustreeDb.state))
    .leftJoin(blockAlias, eq(blockAlias.id, userAddressInIndustreeDb.taluk))
    .leftJoin(stateLocAlias, eq(stateLocAlias.state, stateAlias.description))
    .leftJoin(blockLocAlias, eq(blockLocAlias.block, blockAlias.description))
    .where(
      and(
        eq(userMasterInIndustreeDb.login, username),
        eq(masterDataInIndustreeDb.refDataCode, userType),
      ),
    );

  if (!result || result.length === 0) {
    return null;
  }

  const row = result[0];
  const fullname = row.userprofiles_userprofile_
    ? `${row.userprofiles_userprofile_.firstname} ${row.userprofiles_userprofile_.lastname || ''}`.trim()
    : null;

  return {
    userId: row.id,
    username: row.login,
    fullname,
    password: row.password,
    userType,
    admin: {
      userId: row.createdUser || null,
      tenantId: row.tenant || null,
      tenantName: row.tenant_?.loginname || null,
    },
    role: {
      name: row.role_name || null,
      code: row.role_code || null,
    },
    designation: row.userprofiles_userprofile_?.designation || null,
    department: row.userprofiles_userprofile_?.department || null,
    mbtCode: row.userprofiles_userprofile_?.updatedchannel || null,
    state: row.userprofiles_userprofile_?.stateCode || null,
    projectLabel: row.projectLabel || null,
    project: row.project || null,
    village: row.village || null,
    panchayath: row.panchayath || null,
    blockCode: row.blockCode || null,
  };
}


export async function resetUserPassword(
  db: Database,
  username: string,
): Promise<{ firstname: string | null } | null> {
  const result = await db
    .select({
      firstname: userProfileInIndustreeDb.firstname,
    })
    .from(userMasterInIndustreeDb)
    .leftJoin(
      userProfileInIndustreeDb,
      eq(userMasterInIndustreeDb.id, userProfileInIndustreeDb.userid),
    )
    .where(
      and(
        eq(userMasterInIndustreeDb.isActive, true),
        eq(userMasterInIndustreeDb.login, username),
      ),
    );

  if (!result || result.length === 0) {
    return null;
  }

  return {
    firstname: result[0].firstname || null,
  };
}

export async function updateUserPassword(
  db: Database,
  username: string,
  hashedPassword: string,
): Promise<void> {
  await db
    .update(userMasterInIndustreeDb)
    .set({
      password: hashedPassword,
    })
    .where(eq(userMasterInIndustreeDb.login, username));
}