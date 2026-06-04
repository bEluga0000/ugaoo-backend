import { randomUUID } from 'crypto';
import { and, desc, eq, ilike, ne, sql } from 'drizzle-orm';
import { Database, DbOrTx } from '../../../config/database';
import {
  projectInIndustreeDb,
  projectTranslationInIndustreeDb,
  masterDataInIndustreeDb,
  userProfileInIndustreeDb,
  projectParticipantInIndustreeDb,
} from '../../schema';
import { AppError, ErrorCodes } from '../../../types/domain';
import type { UserInfo } from '../../../types/schemas/authSchema';
import {
  CreateProjectInput, UpdateProjectInput,
  ProjectQuery,
  ProjectResponse,
  ParentGroup,
  ProjectTranslation,
  AddProjectTranslationInput,
  DeleteProjectTranslationInput,
  GetProjectTranslationInput,
  ProjectOneQuery,
  ProjectOneResponse,
  AssignProjectInput,
  AssignProjectSchema,
} from '@/types/schemas/admin/masterdata/project';

// ✅ Create project
export async function createProject(
  db: Database,
  input: CreateProjectInput,
  userInfo: UserInfo
): Promise<{ id: string; projectname: string }> {
  // Check duplicate
  const dup = await db
    .select({ id: projectInIndustreeDb.id })
    .from(projectInIndustreeDb)
    .where(
      and(
        eq(projectInIndustreeDb.tenant, userInfo.admin?.tenantId),
        ilike(projectInIndustreeDb.projectname, input.projectname.trim())
      )
    )
    .limit(1);

  if (dup.length > 0) {
    throw new AppError(
      ErrorCodes.DUPLICATE_ENTRY,
      409,
      `Project with name "${input.projectname}" already exists`
    );
  }

  const [result] = await db
    .insert(projectInIndustreeDb)
    .values({
      id: randomUUID(),
      tenant: userInfo.admin?.tenantId,
      projectname: input.projectname.trim(),
      projecttype: input.projecttype || null,
      fromdatetime: input.fromdatetime || null,
      todatetime: input.todatetime || null,
      createdtenant: userInfo.admin?.tenantId,
      updatedtenant: userInfo.admin?.tenantId,
      createduser: userInfo.userId,
      updateduser: userInfo.userId,
      isactive: true,
      createddatetime: sql`now()`,
      updateddatetime: sql`now()`,
    } as any)
    .returning({
      id: projectInIndustreeDb.id,
      projectname: projectInIndustreeDb.projectname,
    });

  return result;
}

// ✅ Update project
export async function updateProject(
  db: Database,
  input: UpdateProjectInput,
  userInfo: UserInfo
): Promise<void> {
  // Check exists
  const found = await db
    .select({ id: projectInIndustreeDb.id })
    .from(projectInIndustreeDb)
    .where(and(eq(projectInIndustreeDb.id, input.id), eq(projectInIndustreeDb.isactive, true)))
    .limit(1);

  if (found.length === 0) {
    throw new AppError(ErrorCodes.NOT_FOUND, 404, `Project with id ${input.id} not found`);
  }

  // Check duplicate (exclude current)
  const dup = await db
    .select({ id: projectInIndustreeDb.id })
    .from(projectInIndustreeDb)
    .where(
      and(
        eq(projectInIndustreeDb.tenant, userInfo.admin?.tenantId),
        ilike(projectInIndustreeDb.projectname, input.projectname.trim()),
        ne(projectInIndustreeDb.id, input.id)
      )
    )
    .limit(1);

  if (dup.length > 0) {
    throw new AppError(
      ErrorCodes.DUPLICATE_ENTRY,
      409,
      `Project with name "${input.projectname}" already exists`
    );
  }

  await db
    .update(projectInIndustreeDb)
    .set({
      projectname: input.projectname.trim(),
      fromdatetime: input.fromdatetime || null,
      todatetime: input.todatetime || null,
      updatedtenant: userInfo.admin?.tenantId,
      updateduser: userInfo.userId,
      updateddatetime: sql`now()`,
    } as any)
    .where(eq(projectInIndustreeDb.id, input.id));
}

// ✅ Find many projects
export async function findManyProjects(db: Database, query: ProjectQuery): Promise<ProjectResponse[]> {
  const conditions = [];

  if (query.name) {
    conditions.push(ilike(projectInIndustreeDb.projectname, `${query.name}%`));
  }

  if (query.status === 'active') {
    conditions.push(eq(projectInIndustreeDb.isactive, true));
  } else if (query.status === 'inactive') {
    conditions.push(eq(projectInIndustreeDb.isactive, false));
  }

  if (query.tenant) {
    conditions.push(eq(projectInIndustreeDb.tenant, query.tenant));
  }

  return await db
    .select({
      id: projectInIndustreeDb.id,
      projectname: projectInIndustreeDb.projectname,
      projecttype: projectInIndustreeDb.projecttype,
      // fromdatetime: projectInIndustreeDb.fromdatetime,
      // todatetime: projectInIndustreeDb.todatetime,
      createduser: userProfileInIndustreeDb.firstname,
      isActive: projectInIndustreeDb.isactive,
    })
    .from(projectInIndustreeDb)
    .leftJoin(userProfileInIndustreeDb, eq(userProfileInIndustreeDb.userid, projectInIndustreeDb.createduser))
    .where(and(...conditions))
    .limit(query.limit)
    .offset(query.offset)
    .orderBy(desc(projectInIndustreeDb.createddatetime));
}
// Find one project - for edit 
export async function findOneProject(
  db: Database,
  query: ProjectOneQuery
): Promise<ProjectOneResponse> {
  const result = await db
    .select({
      id: projectInIndustreeDb.id,
      projectname: projectInIndustreeDb.projectname,
      fromdatetime: projectInIndustreeDb.fromdatetime,
      todatetime: projectInIndustreeDb.todatetime,
    })
    .from(projectInIndustreeDb)
    .where(eq(projectInIndustreeDb.id, query.id))
    .limit(1);  // ✅ ADD THIS - Only get one record

  if (!result || result.length === 0) {
    throw new AppError(
      ErrorCodes.NOT_FOUND,
      404,
      `Project with ID ${query.id} not found`
    );
  }

  return result[0];  // ✅ RETURN FIRST RESULT - Not array
}

// ✅ Count projects
export async function countProjects(db: Database, query: ProjectQuery): Promise<number> {
  const conditions = [];

  if (query.name) {
    conditions.push(ilike(projectInIndustreeDb.projectname, `${query.name}%`));
  }

  if (query.status === 'active') {
    conditions.push(eq(projectInIndustreeDb.isactive, true));
  } else if (query.status === 'inactive') {
    conditions.push(eq(projectInIndustreeDb.isactive, false));
  }

  if (query.tenant) {
    conditions.push(eq(projectInIndustreeDb.tenant, query.tenant));
  }

  const [result] = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(projectInIndustreeDb)
    .where(and(...conditions));

  return result?.count || 0;
}

export async function getProjectOptions(db: Database) {
  return db
    .select({
      label: projectInIndustreeDb.projectname,
      value: projectInIndustreeDb.id,
    })
    .from(projectInIndustreeDb)
    .where(eq(projectInIndustreeDb.isactive, true))
    .orderBy(projectInIndustreeDb.projectname)
}

// ✅ Get parent groups (for dropdowns) ,make them options
export async function getParentGroups(db: Database): Promise<ParentGroup[]> {
  return await db
    .select({
      value: projectInIndustreeDb.id,
      label: projectInIndustreeDb.projectname,
    })
    .from(projectInIndustreeDb)
    .where(eq(projectInIndustreeDb.isactive, true))
    .orderBy(projectInIndustreeDb.projectname);
}

// ✅ Get project translations
export async function getProjectTranslations(
  db: Database,
  input: GetProjectTranslationInput
): Promise<ProjectTranslation[]> {
  return await db
    .select({
      id: projectTranslationInIndustreeDb.id,
      language: projectTranslationInIndustreeDb.languageCode,
      languageLabel: masterDataInIndustreeDb.description,
      description: projectTranslationInIndustreeDb.description,
    })
    .from(projectTranslationInIndustreeDb)
    .leftJoin(
      masterDataInIndustreeDb,
      eq(masterDataInIndustreeDb.refDataCode, projectTranslationInIndustreeDb.languageCode)
    )
    .where(
      and(
        eq(projectTranslationInIndustreeDb.projectId, input.id),
        eq(projectTranslationInIndustreeDb.isactive, true)
      )
    );
}

// ✅ Add project translations
export async function addProjectTranslations(
  db: Database,
  input: AddProjectTranslationInput,
  userInfo: UserInfo
): Promise<string> {
  await db.transaction(async (tsx) => {
    // Check project exists
    const project = await tsx
      .select({ id: projectInIndustreeDb.id })
      .from(projectInIndustreeDb)
      .where(eq(projectInIndustreeDb.id, input.projectId))
      .limit(1);

    if (project.length === 0) {
      throw new AppError(ErrorCodes.NOT_FOUND, 404, `Project ${input.projectId} not found`);
    }

    // Get valid languages
    const languages = await tsx
      .select({ code: masterDataInIndustreeDb.refDataCode })
      .from(masterDataInIndustreeDb)
      .where(ilike(masterDataInIndustreeDb.refDataCode, 'LANGUAGE.%'));

    const languageSet = new Set(languages.map(l => l.code));

    // Get existing translations
    const existing = await tsx
      .select({
        languageCode: projectTranslationInIndustreeDb.languageCode,
      })
      .from(projectTranslationInIndustreeDb)
      .where(eq(projectTranslationInIndustreeDb.projectId, input.projectId));

    const existingSet = new Set(existing.map(e => e.languageCode));

    // Insert or update
    for (const trans of input.translations) {
      if (!languageSet.has(trans.languageCode)) {
        throw new AppError(ErrorCodes.VALIDATION_ERROR, 400, `Invalid language code: ${trans.languageCode}`);
      }

      if (existingSet.has(trans.languageCode)) {
        await tsx
          .update(projectTranslationInIndustreeDb)
          .set({
            description: trans.description || null,
            updateduser: userInfo.userId,
            isactive: true,
            updateddatetime: sql`now()`,
          } as any)
          .where(
            and(
              eq(projectTranslationInIndustreeDb.projectId, input.projectId),
              eq(projectTranslationInIndustreeDb.languageCode, trans.languageCode)
            )
          );
      } else {
        await tsx.insert(projectTranslationInIndustreeDb).values({
          id: randomUUID(),
          projectId: input.projectId,
          languageCode: trans.languageCode,
          description: trans.description || null,
          createdtenant: userInfo.admin?.tenantId,
          createduser: userInfo.userId,
          createddatetime: sql`now()`,
          isactive: true,
        } as any);
      }
    }
  });

  return input.projectId;
}

// ✅ Delete translation
export async function deleteProjectTranslation(
  db: Database,
  input: DeleteProjectTranslationInput
): Promise<string> {
  await db
    .update(projectTranslationInIndustreeDb)
    .set({
      isactive: false,
      updateddatetime: sql`now()`,
    } as any)
    .where(eq(projectTranslationInIndustreeDb.id, input.id));

  return input.id;
}


export async function projectAssign(db: DbOrTx, input: AssignProjectInput, userInfo: UserInfo) {
  try {
    // ✅ Validate input
    const validated = AssignProjectSchema.parse(input)

    // Check if already assigned
    const existing = await db
      .select({ id: projectParticipantInIndustreeDb.id })
      .from(projectParticipantInIndustreeDb)
      .where(
        and(
          eq(projectParticipantInIndustreeDb.user, validated.userId),
          eq(projectParticipantInIndustreeDb.project, validated.projectId)
        )
      )
      .limit(1)

    if (existing && existing.length > 0) {
      throw new AppError(
        ErrorCodes.DUPLICATE_ENTRY,
        409,
        'User is already assigned to this project',
        { userId: validated.userId, projectId: validated.projectId }
      )
    }

    // ✅ INSERT assignment
    const result = await db
      .insert(projectParticipantInIndustreeDb)
      .values({
        id: crypto.randomUUID(),
        user: validated.userId,
        project: validated.projectId,
        tenant: userInfo.admin.tenantId,
        createduser: userInfo.userId,
        createddatetime: sql`now()`,
        createdtenant: userInfo.admin.tenantId,
        isactive: true,
      } as any)
      .returning()

    if (!result || result.length === 0) {
      throw new AppError(
        ErrorCodes.INTERNAL_SERVER_ERROR,
        500,
        'Failed to assign user to project',
        { input: validated }
      )
    }

    return result[0]
  } catch (error) {
    if (error instanceof AppError) throw error

    if (error instanceof Error) {
      if (error.message.includes('foreign key constraint')) {
        throw new AppError(
          ErrorCodes.NOT_FOUND,
          400,
          'User or project not found',
          { originalError: error.message }
        )
      }
    }

    throw new AppError(
      ErrorCodes.INTERNAL_SERVER_ERROR,
      500,
      'Failed to assign user to project',
      { originalError: error instanceof Error ? error.message : 'Unknown error' }
    )
  }
}

/**
 * Get all projects for a user
 */
export async function findByUserId(db: Database, userId: string) {
  try {
    return await db
      .select()
      .from(projectParticipantInIndustreeDb)
      .where(
        and(
          eq(projectParticipantInIndustreeDb.user, userId),
          eq(projectParticipantInIndustreeDb.isactive, true)
        )
      )
  } catch (error) {
    throw new AppError(
      ErrorCodes.INTERNAL_SERVER_ERROR,
      500,
      'Failed to fetch user projects',
      { userId, originalError: error instanceof Error ? error.message : 'Unknown error' }
    )
  }
}

/**
 * Check if user is assigned to project
 */
export async function isAssigned(db: Database, userId: string, projectId: string): Promise<boolean> {
  try {
    const result = await db
      .select({ id: projectParticipantInIndustreeDb.id })
      .from(projectParticipantInIndustreeDb)
      .where(
        and(
          eq(projectParticipantInIndustreeDb.user, userId),
          eq(projectParticipantInIndustreeDb.project, projectId)
        )
      )
      .limit(1)

    return result && result.length > 0
  } catch (error) {
    throw new AppError(
      ErrorCodes.INTERNAL_SERVER_ERROR,
      500,
      'Failed to check project assignment',
      { userId, projectId, originalError: error instanceof Error ? error.message : 'Unknown error' }
    )
  }
}

/**
 * Remove user from project (soft delete)
 */
export async function remove(db: Database, userId: string, projectId: string) {
  try {
    const result = await db
      .update(projectParticipantInIndustreeDb)
      .set({
        isactive: false,
      })
      .where(
        and(
          eq(projectParticipantInIndustreeDb.user, userId),
          eq(projectParticipantInIndustreeDb.project, projectId)
        )
      )
      .returning()

    if (!result || result.length === 0) {
      throw new AppError(
        ErrorCodes.NOT_FOUND,
        404,
        'Project assignment not found',
        { userId, projectId }
      )
    }

    return result[0]
  } catch (error) {
    if (error instanceof AppError) throw error

    throw new AppError(
      ErrorCodes.INTERNAL_SERVER_ERROR,
      500,
      'Failed to remove user from project',
      { userId, projectId, originalError: error instanceof Error ? error.message : 'Unknown error' }
    )
  }
}



