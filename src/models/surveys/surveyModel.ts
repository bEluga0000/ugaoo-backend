import { randomUUID } from 'crypto';
import {
  aliasedTable, and, asc, desc, eq, ilike, inArray, isNull, ne, or, sql,
} from 'drizzle-orm';
import {
  dataClassInIndustreeDb,
  locationCodesInIndustreeDb,
  masterDataHierarchyInIndustreeDb,
  masterDataInIndustreeDb,
  projectInIndustreeDb,
  surveyConditionalQuestionInIndustreeDb,
  surveyDetailsInIndustreeDb,
  surveyInIndustreeDb,
  surveyInstanceInIndustreeDb,
  surveyLinkedEntityInIndustreeDb,
  surveyLocationInIndustreeDb,
  surveyOptionDetailsInIndustreeDb,
  surveyOptionInIndustreeDb,
  surveyProjectInIndustreeDb,
  surveyQuestionDetailsInIndustreeDb,
  surveyQuestionInIndustreeDb,
  surveySectionDetailsInIndustreeDb,
  surveySectionInIndustreeDb,
  surveyResponseInIndustreeDb,
  surveyUserInIndustreeDb,
  userMasterInIndustreeDb,
  userProfileInIndustreeDb,
} from '@/models/schema';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import type {
  SurveyListQuery,
  SurveyCountQuery,
  CreateSurveyInput,
  UpdateSurveyInput,
  CreateSurveySectionInput,
  UpdateSurveySectionInput,
  CreateSurveyQuestionInput,
  UpdateSurveyQuestionInput,
  UpdateSurveyOptionInput,
  CreateSurveyResponseInput,
} from '@/types/schemas/surveys/surveySchema';

// ── 1. Required ref-data for survey form ─────────────────────────────────────

export async function getSurveyRequiredRefdatas(db: DbOrTx, userInfo: UserInfo) {
  const [, locationStates, masterDataRaw, projectsRaw] = await Promise.all([
    db.select({ id: dataClassInIndustreeDb.id })
      .from(dataClassInIndustreeDb)
      .where(inArray(dataClassInIndustreeDb.code, ['REGION_STATE', 'LANGUAGE', 'USER_TYPE', 'SURVEY_QUESTION_TYPE'])),

    db.selectDistinct({
      state:     locationCodesInIndustreeDb.state,
      statecode: locationCodesInIndustreeDb.statecode,
    })
      .from(locationCodesInIndustreeDb)
      .where(eq(locationCodesInIndustreeDb.isActive, true)),

    db.select({
      id:          masterDataInIndustreeDb.id,
      description: masterDataInIndustreeDb.description,
      refDataCode: masterDataInIndustreeDb.refDataCode,
      classCode:   dataClassInIndustreeDb.code,
    })
      .from(masterDataInIndustreeDb)
      .innerJoin(dataClassInIndustreeDb, eq(dataClassInIndustreeDb.id, masterDataInIndustreeDb.refclass))
      .where(eq(masterDataInIndustreeDb.isactive, true))
      .orderBy(masterDataInIndustreeDb.description),

    db.select({ id: projectInIndustreeDb.id, projectname: projectInIndustreeDb.projectname })
      .from(projectInIndustreeDb)
      .where(and(eq(projectInIndustreeDb.tenant, userInfo.admin.tenantId!), eq(projectInIndustreeDb.isactive, true))),
  ]);

  const states        = locationStates.map(s => ({ label: s.state, value: s.statecode }));
  const languages:    { value: string; label: string }[] = [];
  const userTypes:    { value: string; label: string }[] = [];
  const questionsTypes:{ value: string; label: string }[] = [];

  for (const row of masterDataRaw) {
    const item = { value: row.id, label: row.description };
    if (row.classCode === 'LANGUAGE') languages.push(item);
    else if (row.classCode === 'USER_TYPE') userTypes.push({ value: row.refDataCode, label: row.description });
    else if (row.classCode === 'SURVEY_QUESTION_TYPE') questionsTypes.push(item);
  }

  return {
    states,
    languages,
    userTypes,
    questionsTypes,
    projects: projectsRaw.map(p => ({ value: p.id, label: p.projectname })),
  };
}

// ── 2. Survey list for admin table ───────────────────────────────────────────

export async function listSurveysForTable(db: DbOrTx, query: SurveyListQuery, userInfo: UserInfo) {
  const data = await db.execute(sql`
    WITH survey_languages AS (
      SELECT sd.survey, ARRAY_AGG(DISTINCT md.description) AS languages
      FROM industree_db."SurveyDetails" sd
      LEFT JOIN industree_db."MasterData" md ON md.id = sd.language
      WHERE sd."isActive" = true GROUP BY sd.survey
    ),
    survey_departments AS (
      SELECT survey, ARRAY_AGG(DISTINCT "entityValue") AS departments
      FROM industree_db."SurveyLinkedEntity"
      WHERE "entityType" = 'Department' AND "isActive" = true GROUP BY survey
    ),
    survey_states AS (
      SELECT survey, ARRAY_AGG(DISTINCT "entityValue") AS states
      FROM industree_db."SurveyLinkedEntity"
      WHERE "entityType" = 'State' AND "isActive" = true GROUP BY survey
    ),
    survey_response_counts AS (
      SELECT survey, COUNT(id)::integer AS responses
      FROM industree_db."SurveyInstance" WHERE isactive = true GROUP BY survey
    )
    SELECT
      a.id, a.name,
      m.description AS "targetUser",
      CASE WHEN c.project IN ('All','NA') THEN c.project ELSE i.projectname END AS project,
      CASE WHEN d.location IN ('ALL','NA') THEN d.location ELSE l.description END AS location,
      n.description AS language,
      a.startdate AS "startDate", a.enddate AS "endDate",
      a.createddatetime AS "createdAt", a."previousid" AS "isAutoPopulate",
      COALESCE(rc.responses, 0) AS responses,
      concat(a.id,'/',m.description) AS url,
      COALESCE(sl.languages,'{}') AS languages,
      COALESCE(sd.departments,'{}') AS departments,
      COALESCE(ss.states,'{}') AS states
    FROM industree_db."Survey" a
    LEFT JOIN industree_db."SurveyUser" b ON b.survey = a.id AND b.isactive = true
    LEFT JOIN industree_db."SurveyProject" c ON c.survey = a.id AND c.isactive = true
    LEFT JOIN industree_db."SurveyLocation" d ON d.survey = a.id AND d.isactive = true
    LEFT JOIN industree_db."Project" i ON i.id = c.project
    LEFT JOIN industree_db."MasterData" l ON l.id = d.location
    LEFT JOIN industree_db."MasterData" m ON m.id = b.surveyusertype
    LEFT JOIN industree_db."MasterData" n ON n.id = a.language
    LEFT JOIN survey_languages sl ON sl.survey = a.id
    LEFT JOIN survey_departments sd ON sd.survey = a.id
    LEFT JOIN survey_states ss ON ss.survey = a.id
    LEFT JOIN survey_response_counts rc ON rc.survey = a.id
    WHERE a.tenant = ${userInfo.admin.tenantId!} AND a.isactive = true
      ${query.name     && query.name     !== 'All' ? sql`AND a.name = ${query.name}` : sql``}
      ${query.userType && query.userType !== 'All' ? sql`AND b.surveyusertype = ${query.userType}` : sql``}
      ${query.language && query.language !== 'All' ? sql`AND a.language = ${query.language}` : sql``}
      ${query.project  && query.project  !== 'All' ? sql`AND c.project = ${query.project}` : sql``}
      ${query.location && query.location !== 'All' ? sql`AND d.location = ${query.location}` : sql``}
    ORDER BY a.order ASC, a.createddatetime DESC
  `);
  return data;
}

// ── 3. Survey list for non-admin table ───────────────────────────────────────

export async function listSurveysForNonAdmin(db: DbOrTx, query: SurveyListQuery, userInfo: UserInfo) {
  const data = await db.execute(sql`
    SELECT * FROM (
      SELECT
        e.id, e.name, f.description AS language, b.description AS "targetUser",
        CASE WHEN i.project IN ('All','NA') THEN i.project ELSE j.projectname END AS project,
        CASE WHEN k.location IN ('ALL','NA') THEN k.location ELSE l.description END AS location,
        date(e.startdate) AS "startDate", date(e.enddate) AS "endDate",
        e.note AS url, e.createddatetime AS "createdAt",
        count(g.id)::integer AS responses
      FROM industree_db."SurveyUser" a
      JOIN industree_db."MasterData" b ON b.id = a.surveyusertype AND b."refDataCode" = 'USER_TYPE.USER' AND a.variant = 'All'
      JOIN industree_db."Survey" e ON e.id = a.survey AND e.isactive = true
      JOIN industree_db."MasterData" f ON f.id = e.language
      LEFT JOIN industree_db."SurveyProject" i ON i.survey = e.id
      LEFT JOIN industree_db."Project" j ON j.id = i.project
      LEFT JOIN industree_db."SurveyLocation" k ON k.survey = e.id
      LEFT JOIN industree_db."MasterData" l ON l.id = k.location
      LEFT JOIN industree_db."SurveyInstance" g ON g.survey = e.id AND g.createduser = ${userInfo.userId}
      WHERE e.tenant = ${userInfo.admin.tenantId!} AND e.isactive = true
        AND (${query.name     || 'All'} = 'All' OR e.name             = ${query.name     || null})
        AND (${query.userType || 'All'} = 'All' OR a.surveyusertype   = ${query.userType || null})
        AND (${query.language || 'All'} = 'All' OR e.language         = ${query.language || null})
        AND (${query.project  || 'All'} = 'All' OR i.project          = ${query.project  || null})
        AND (${query.location || 'All'} = 'All' OR k.location         = ${query.location || null})
      GROUP BY e.id, e.name, f.description, i.project, j.projectname, k.location, l.description, b.description, startdate, enddate, url

      UNION ALL

      SELECT
        e.id, e.name, f.description AS language, b.description AS "targetUser",
        CASE WHEN i.project IN ('All','NA') THEN i.project ELSE j.projectname END AS project,
        CASE WHEN k.location IN ('ALL','NA') THEN k.location ELSE l.description END AS location,
        date(e.startdate) AS "startDate", date(e.enddate) AS "endDate",
        e.note AS url, e.createddatetime AS "createdAt",
        count(g.id)::integer AS responses
      FROM industree_db."SurveyUser" a
      JOIN industree_db."MasterData" b ON b.id = a.surveyusertype AND b."refDataCode" = 'USER_TYPE.USER' AND a.variant = 'List'
      JOIN industree_db."Survey" e ON e.id = a.survey AND e.isactive = true
      JOIN industree_db."MasterData" f ON f.id = e.language
      LEFT JOIN industree_db."SurveyProject" i ON i.survey = e.id
      LEFT JOIN industree_db."SurveyLocation" k ON k.survey = e.id
      LEFT JOIN industree_db."MasterData" l ON l.id = k.location
      LEFT JOIN industree_db."Project" j ON j.id = i.project
      JOIN industree_db."SurveyUserList" c ON c.surveyuser = a.id AND c.userid = ${userInfo.userId} AND c.isactive = true
      LEFT JOIN industree_db."SurveyInstance" g ON g.survey = e.id AND g.createduser = ${userInfo.userId}
      WHERE e.tenant = ${userInfo.admin.tenantId!} AND e.isactive = true
        AND (${query.name     || 'All'} = 'All' OR e.name           = ${query.name     || null})
        AND (${query.userType || 'All'} = 'All' OR a.surveyusertype = ${query.userType || null})
        AND (${query.language || 'All'} = 'All' OR e.language       = ${query.language || null})
        AND (${query.project  || 'All'} = 'All' OR i.project        = ${query.project  || null})
        AND (${query.location || 'All'} = 'All' OR k.location       = ${query.location || null})
      GROUP BY e.id, e.name, f.description, i.project, j.projectname, k.location, l.description, b.description, startdate, enddate, url
    ) t ORDER BY t."createdAt" DESC
  `);
  return data;
}

// ── 4. Count surveys for admin ────────────────────────────────────────────────

export async function countSurveysForTable(db: DbOrTx, query: SurveyCountQuery, userInfo: UserInfo) {
  const data = await db.execute(sql`
    SELECT COUNT(*)::integer AS count FROM industree_db."Survey" a
    WHERE a.tenant = ${userInfo.admin.tenantId!} AND a.isactive = true
      ${query.name     && query.name     !== 'All' ? sql`AND a.name = ${query.name}` : sql``}
      ${query.language && query.language !== 'All' ? sql`AND a.language = ${query.language}` : sql``}
      ${query.userType && query.userType !== 'All' ? sql`
        AND EXISTS (SELECT 1 FROM industree_db."SurveyUser" b WHERE b.survey = a.id AND b.isactive = true AND b.surveyusertype = ${query.userType})
      ` : sql``}
      ${query.project  && query.project  !== 'All' ? sql`
        AND EXISTS (SELECT 1 FROM industree_db."SurveyProject" c WHERE c.survey = a.id AND c.isactive = true AND c.project = ${query.project})
      ` : sql``}
      ${query.location && query.location !== 'All' ? sql`
        AND EXISTS (SELECT 1 FROM industree_db."SurveyLocation" d WHERE d.survey = a.id AND d.isactive = true AND d.location = ${query.location})
      ` : sql``}
  `);
  return Number(data[0]?.count ?? 0);
}

// ── 5. Count surveys for non-admin ────────────────────────────────────────────

export async function countSurveysForNonAdmin(db: DbOrTx, query: SurveyCountQuery, userInfo: UserInfo) {
  const data = await db.execute(sql`
    SELECT COUNT(DISTINCT e.id)::int AS sum FROM industree_db."Survey" e
    WHERE e.tenant = ${userInfo.admin.tenantId!} AND e.isactive = true
      ${query.name     && query.name     !== 'All' ? sql`AND e.name = ${query.name}` : sql``}
      ${query.language && query.language !== 'All' ? sql`AND e.language = ${query.language}` : sql``}
      ${query.project  && query.project  !== 'All' ? sql`
        AND EXISTS (SELECT 1 FROM industree_db."SurveyProject" sp WHERE sp.survey = e.id AND sp.project = ${query.project} AND sp.isactive = true)
      ` : sql``}
      ${query.location && query.location !== 'All' ? sql`
        AND EXISTS (SELECT 1 FROM industree_db."SurveyLocation" sl WHERE sl.survey = e.id AND sl.location = ${query.location} AND sl.isactive = true)
      ` : sql``}
      AND EXISTS (
        SELECT 1 FROM industree_db."SurveyUser" su
        JOIN industree_db."MasterData" md ON md.id = su.surveyusertype AND md."refDataCode" = 'USER_TYPE.USER'
        WHERE su.survey = e.id AND su.isactive = true
          ${query.userType && query.userType !== 'All' ? sql`AND su.surveyusertype = ${query.userType}` : sql``}
          AND (su.variant = 'All' OR (su.variant = 'List' AND EXISTS (
            SELECT 1 FROM industree_db."SurveyUserList" sul
            WHERE sul.surveyuser = su.id AND sul.userid = ${userInfo.userId} AND sul.isactive = true
          )))
      )
  `);
  return Number(data[0]?.sum ?? 0);
}

// ── 6. Search surveys by name ─────────────────────────────────────────────────

export async function searchSurveyByName(db: DbOrTx, name: string, userInfo: UserInfo) {
  const rows = await db
    .select({ name: surveyInIndustreeDb.name })
    .from(surveyInIndustreeDb)
    .where(and(
      eq(surveyInIndustreeDb.isactive, true),
      eq(surveyInIndustreeDb.createdtenant, userInfo.admin.tenantId!),
      ilike(surveyInIndustreeDb.name, `%${name}%`),
    ))
    .limit(20);
  return rows.map(r => r.name);
}

// ── 7. Users list for survey form ─────────────────────────────────────────────

export async function getUsersListForSurveyForm(
  db: DbOrTx,
  query: { userType?: string; department?: string; project?: string; location?: string },
  userInfo: UserInfo,
) {
  const userTypeCode = `USER_TYPE.${(query.userType ?? '').toUpperCase()}`;
  const data = await db.execute(sql`
    SELECT u.id AS value, CONCAT(p.firstname, p.lastname) AS label
    FROM industree_db."UserMaster" u
    JOIN industree_db."MasterData" md ON md.id = u."userType" AND md."refDataCode" = ${userTypeCode}
    JOIN industree_db."UserProfile" p ON p.userid = u.id
    JOIN industree_db."UserRoleMap" rm ON rm."userMaster" = u.id
    JOIN industree_db."Role" r ON r.id = rm.role AND r.name = 'User'
    LEFT JOIN industree_db."ProjectParticipant" pp ON pp."user" = u.id AND ${userTypeCode} IN ('USER_TYPE.CANDIDATE','USER_TYPE.EMPLOYER','USER_TYPE.TRAINER')
    LEFT JOIN industree_db."UserAddress" ua ON ua."userMaster" = u.id AND ua."userAddressType" = '4483194' AND ${userTypeCode} IN ('USER_TYPE.CANDIDATE','USER_TYPE.EMPLOYER','USER_TYPE.TRAINER')
    WHERE u."isActive" = true AND u."createdTenant" = ${userInfo.admin.tenantId!}
      AND (${userTypeCode} <> 'USER_TYPE.USER' OR ${query.department || 'All'} = 'All' OR p.department = ${query.department || null})
      AND (${userTypeCode} = 'USER_TYPE.USER' OR ${query.project  || 'All'} = 'All' OR pp.project = ${query.project  || null})
      AND (${userTypeCode} = 'USER_TYPE.USER' OR ${query.location || 'All'} = 'All' OR ua.state   = ${query.location || null})
    ORDER BY label
  `);
  return data;
}

// ── 8. Survey list for mobile ─────────────────────────────────────────────────

export async function listSurveysForMobile(db: DbOrTx, userInfo: UserInfo) {
  const now = new Date();

  // Determine location-based filter for CS/MBTC/CRP
  const locationDesignations = ['Cluster Supervisor (CS)', 'MBT Coordinator', 'Community Resource Person (CRP)'];
  const needsStateFilter = locationDesignations.includes(userInfo.designation ?? '');

  // Build survey filter conditions
  const whereClauses: ReturnType<typeof eq>[] = [];
  if (userInfo.department) {
    whereClauses.push(
      sql`EXISTS (
        SELECT 1 FROM industree_db."SurveyLinkedEntity" sle
        WHERE sle.survey = ${surveyInIndustreeDb.id}
          AND sle."entityType" = 'Department'
          AND sle."entityValue" = ${userInfo.department}
          AND sle."isActive" = true
      )` as any,
    );
  }
  if (needsStateFilter && userInfo.state) {
    whereClauses.push(
      sql`EXISTS (
        SELECT 1 FROM industree_db."SurveyLinkedEntity" sle
        JOIN industree_db."LocationCodes" lc ON lc.statecode = sle."entityValue"
        WHERE sle.survey = ${surveyInIndustreeDb.id}
          AND sle."entityType" = 'State'
          AND lc.state = ${userInfo.state}
          AND sle."isActive" = true
      )` as any,
    );
  }

  const surveysRaw = await db
    .select({
      id:           surveyInIndustreeDb.id,
      name:         surveyInIndustreeDb.name,
      previousid:   surveyInIndustreeDb.previousid,
      note:         surveyInIndustreeDb.note,
      languageId:   surveyInIndustreeDb.language,
      startdate:    surveyInIndustreeDb.startdate,
      enddate:      surveyInIndustreeDb.enddate,
      order:        surveyInIndustreeDb.order,
      languageLabel:masterDataInIndustreeDb.description,
    })
    .from(surveyInIndustreeDb)
    .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, surveyInIndustreeDb.language))
    .where(and(
      eq(surveyInIndustreeDb.isactive, true),
      eq(surveyInIndustreeDb.createdtenant, userInfo.admin.tenantId!),
      sql`${surveyInIndustreeDb.startdate} <= ${now.toISOString()}`,
      sql`${surveyInIndustreeDb.enddate} >= ${now.toISOString()}`,
      ...whereClauses,
    ))
    .orderBy(surveyInIndustreeDb.order);

  const surveyIds = surveysRaw.map(s => s.id);
  if (!surveyIds.length) return [];

  // Fetch all related data in parallel
  const [
    surveyUsersRaw, surveyDetailsRaw, sectionsRaw,
  ] = await Promise.all([
    db.select({
      surveyId:     surveyUserInIndustreeDb.survey,
      userTypeId:   surveyUserInIndustreeDb.surveyusertype,
      userTypeLabel:masterDataInIndustreeDb.description,
    })
      .from(surveyUserInIndustreeDb)
      .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, surveyUserInIndustreeDb.surveyusertype))
      .where(and(inArray(surveyUserInIndustreeDb.survey, surveyIds), eq(surveyUserInIndustreeDb.isactive, true))),

    db.select({
      id:       surveyDetailsInIndustreeDb.id,
      title:    surveyDetailsInIndustreeDb.title,
      language: surveyDetailsInIndustreeDb.language,
      survey:   surveyDetailsInIndustreeDb.survey,
    })
      .from(surveyDetailsInIndustreeDb)
      .where(and(eq(surveyDetailsInIndustreeDb.isActive, true), inArray(surveyDetailsInIndustreeDb.survey, surveyIds))),

    db.select({
      id:     surveySectionInIndustreeDb.id,
      name:   surveySectionInIndustreeDb.name,
      order:  surveySectionInIndustreeDb.order,
      survey: surveySectionInIndustreeDb.survey,
    })
      .from(surveySectionInIndustreeDb)
      .where(and(eq(surveySectionInIndustreeDb.isactive, true), inArray(surveySectionInIndustreeDb.survey, surveyIds))),
  ]);

  const sectionIds = sectionsRaw.map(s => s.id);
  if (!sectionIds.length) return buildMobileResult(surveysRaw, surveyUsersRaw, surveyDetailsRaw, sectionsRaw, [], [], [], [], [], []);

  const [sectionDetailsRaw, questionsRaw] = await Promise.all([
    db.select({
      id:       surveySectionDetailsInIndustreeDb.id,
      title:    surveySectionDetailsInIndustreeDb.title,
      language: surveySectionDetailsInIndustreeDb.language,
      section:  surveySectionDetailsInIndustreeDb.surveysection,
    })
      .from(surveySectionDetailsInIndustreeDb)
      .where(and(
        inArray(surveySectionDetailsInIndustreeDb.surveysection, sectionIds),
        eq(surveySectionDetailsInIndustreeDb.isActive, true),
      )),

    db.select({
      id:              surveyQuestionInIndustreeDb.id,
      surveysection:   surveyQuestionInIndustreeDb.surveysection,
      order:           surveyQuestionInIndustreeDb.order,
      text:            surveyQuestionInIndustreeDb.text,
      questionTypeId:  masterDataInIndustreeDb.id,
      questionTypeLabel:masterDataInIndustreeDb.description,
      charlimit:       surveyQuestionInIndustreeDb.charlimit,
      minvalue:        surveyQuestionInIndustreeDb.minvalue,
      maxvalue:        surveyQuestionInIndustreeDb.maxvalue,
      optionof:        surveyQuestionInIndustreeDb.optionof,
      createdchannel:  surveyQuestionInIndustreeDb.createdchannel,
      isRequired:      surveyQuestionInIndustreeDb.isrequired,
      previousid:      surveyQuestionInIndustreeDb.previousid,
    })
      .from(surveyQuestionInIndustreeDb)
      .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, surveyQuestionInIndustreeDb.surveyquestiontype))
      .where(and(
        eq(surveyQuestionInIndustreeDb.isactive, true),
        inArray(surveyQuestionInIndustreeDb.surveysection, sectionIds),
        or(ne(surveyQuestionInIndustreeDb.previousid as any, 'C'), isNull(surveyQuestionInIndustreeDb.previousid)),
      )),
  ]);

  const questionIds = questionsRaw.map(q => q.id);
  if (!questionIds.length) return buildMobileResult(surveysRaw, surveyUsersRaw, surveyDetailsRaw, sectionsRaw, sectionDetailsRaw, [], [], [], [], []);

  const [questionDetailsRaw, optionsRaw] = await Promise.all([
    db.select({
      id:       surveyQuestionDetailsInIndustreeDb.id,
      title:    surveyQuestionDetailsInIndustreeDb.title,
      language: surveyQuestionDetailsInIndustreeDb.language,
      question: surveyQuestionDetailsInIndustreeDb.surveyquestion,
    })
      .from(surveyQuestionDetailsInIndustreeDb)
      .where(inArray(surveyQuestionDetailsInIndustreeDb.surveyquestion, questionIds)),

    db.select()
      .from(surveyOptionInIndustreeDb)
      .where(and(eq(surveyOptionInIndustreeDb.isactive, true), inArray(surveyOptionInIndustreeDb.question, questionIds))),
  ]);

  const optionIds = optionsRaw.map(o => o.id);
  const [optionDetailsRaw, conditionalRaw] = await Promise.all([
    optionIds.length
      ? db.select().from(surveyOptionDetailsInIndustreeDb).where(inArray(surveyOptionDetailsInIndustreeDb.option, optionIds))
      : Promise.resolve([]),
    optionIds.length
      ? db.select({
          optionId:         surveyConditionalQuestionInIndustreeDb.optionid,
          questionId:       surveyConditionalQuestionInIndustreeDb.questionid,
          questionTypeId:   masterDataInIndustreeDb.id,
          questionTypeLabel:masterDataInIndustreeDb.description,
          order:            surveyQuestionInIndustreeDb.order,
          text:             surveyQuestionInIndustreeDb.text,
          charlimit:        surveyQuestionInIndustreeDb.charlimit,
        })
          .from(surveyConditionalQuestionInIndustreeDb)
          .leftJoin(surveyQuestionInIndustreeDb, eq(surveyQuestionInIndustreeDb.id, surveyConditionalQuestionInIndustreeDb.questionid))
          .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, surveyQuestionInIndustreeDb.surveyquestiontype))
          .where(and(
            eq(surveyConditionalQuestionInIndustreeDb.isactive, true),
            inArray(surveyConditionalQuestionInIndustreeDb.optionid, optionIds),
          ))
      : Promise.resolve([]),
  ]);

  return buildMobileResult(
    surveysRaw, surveyUsersRaw, surveyDetailsRaw, sectionsRaw,
    sectionDetailsRaw, questionsRaw, questionDetailsRaw,
    optionsRaw, optionDetailsRaw, conditionalRaw,
  );
}

// Helper: assemble the mobile response tree from flat data
function buildMobileResult(
  surveys: any[],
  surveyUsers: any[],
  surveyDetails: any[],
  sections: any[],
  sectionDetails: any[],
  questions: any[],
  questionDetails: any[],
  options: any[],
  optionDetails: any[],
  conditionals: any[],
) {
  const langKeys = ['4738648','4738649','4738650','4738651','4739851','4739852','4739914','4739918','4739919'];
  const langFields = ['textHi','textKn','textTa','textTe','textMr','textGu','textBn','textOd','textMl'];
  const nameFields = ['nameHi','nameKn','nameTa','nameTe','nameMr','nameGu','nameBn','nameOd','nameMl'];

  // Build maps
  const surveyDetailsMap = new Map<string, any[]>();
  surveyDetails.forEach(d => { if (!surveyDetailsMap.has(d.survey)) surveyDetailsMap.set(d.survey, []); surveyDetailsMap.get(d.survey)!.push(d); });

  const surveyUsersMap = new Map<string, any[]>();
  surveyUsers.forEach(u => { if (!surveyUsersMap.has(u.surveyId)) surveyUsersMap.set(u.surveyId, []); surveyUsersMap.get(u.surveyId)!.push(u); });

  const sectionMap = new Map<string, any[]>();
  sections.forEach(s => { if (!sectionMap.has(s.survey)) sectionMap.set(s.survey, []); sectionMap.get(s.survey)!.push(s); });

  const sectionDetailsMap = new Map<string, any[]>();
  sectionDetails.forEach(d => { if (!sectionDetailsMap.has(d.section)) sectionDetailsMap.set(d.section, []); sectionDetailsMap.get(d.section)!.push(d); });

  const questionMap = new Map<string, any[]>();
  questions.forEach(q => { if (!questionMap.has(q.surveysection)) questionMap.set(q.surveysection, []); questionMap.get(q.surveysection)!.push(q); });

  const questionDetailsMap = new Map<string, any[]>();
  questionDetails.forEach(d => { if (!questionDetailsMap.has(d.question)) questionDetailsMap.set(d.question, []); questionDetailsMap.get(d.question)!.push(d); });

  const optionMap = new Map<string, any[]>();
  options.forEach(o => { if (!optionMap.has(o.question)) optionMap.set(o.question, []); optionMap.get(o.question)!.push(o); });

  const optionDetailsMap = new Map<string, any[]>();
  optionDetails.forEach(d => { if (!optionDetailsMap.has(d.option)) optionDetailsMap.set(d.option, []); optionDetailsMap.get(d.option)!.push(d); });

  const conditionalMap = new Map<string, any[]>();
  conditionals.forEach(c => { if (!conditionalMap.has(c.optionId)) conditionalMap.set(c.optionId, []); conditionalMap.get(c.optionId)!.push(c); });

  return surveys.map(survey => {
    const surveyTranslations = surveyDetailsMap.get(survey.id) ?? [];
    const surveyUser = surveyUsersMap.get(survey.id)?.[0];

    const secs = (sectionMap.get(survey.id) ?? []).map(section => {
      const sectionTrans = sectionDetailsMap.get(section.id) ?? [];
      const sectionLangData = langKeys.reduce((acc: any, lang, i) => {
        const t = sectionTrans.find(d => d.language === lang);
        if (t) acc[langFields[i]] = t.title;
        return acc;
      }, {});

      const qs = (questionMap.get(section.id) ?? []).map(q => {
        const qDetails = questionDetailsMap.get(q.id) ?? [];
        const qLangData = langKeys.reduce((acc: any, lang, i) => {
          const t = qDetails.find(d => d.language === lang);
          if (t) acc[langFields[i]] = t.title;
          return acc;
        }, {});

        const opts = (optionMap.get(q.id) ?? []).map(o => {
          const oDetails = optionDetailsMap.get(o.id) ?? [];
          const oLangData = langKeys.reduce((acc: any, lang, i) => {
            const t = oDetails.find(d => d.language === lang);
            if (t) acc[langFields[i]] = t.title;
            return acc;
          }, {});

          return {
            id: o.id, text: o.text, order: o.order,
            notes: o.notes,
            createdchannel: o.createdchannel,
            score: q.createdchannel === 'Y' ? Number(o.createdchannel) : undefined,
            imageUrl: q.optionof === 'Y' ? o.notes || 'blank' : undefined,
            ...oLangData,
            conditionalQuestions: (conditionalMap.get(o.id) ?? []).map(c => ({
              id: c.questionId, text: c.text, order: c.order,
              questionTypeId: c.questionTypeId, questionTypeLabel: c.questionTypeLabel,
              charlimit: c.charlimit,
            })),
          };
        });

        return {
          id: q.id, text: q.text, order: q.order,
          charlimit: q.charlimit, minvalue: q.minvalue, maxvalue: q.maxvalue,
          optionof: q.optionof, createdchannel: q.createdchannel,
          isRequired: q.isRequired, previousid: q.previousid,
          questionTypeId: q.questionTypeId, questionTypeLabel: q.questionTypeLabel,
          ...qLangData,
          options: opts,
        };
      });

      return { id: section.id, name: section.name, order: section.order, ...sectionLangData, questions: qs };
    });

    const surveyLangData = langKeys.reduce((acc: any, lang, i) => {
      const t = surveyTranslations.find(d => d.language === lang);
      if (t) acc[nameFields[i]] = t.title;
      return acc;
    }, {});

    return {
      id: survey.id, name: survey.name,
      isProducerSurvey: survey.previousid === 'AP',
      categoryLabel: survey.note,
      languageId: survey.languageId, languageLabel: survey.languageLabel,
      startDate: new Date(survey.startdate), endDate: new Date(survey.enddate),
      userTypeId: surveyUser?.userTypeId ?? '',
      userTypeLabel: surveyUser?.userTypeLabel ?? '',
      ...surveyLangData,
      sections: secs,
    };
  });
}

// ── 9. Baseline survey summary ────────────────────────────────────────────────

export async function getBaselineSurveySummary(db: DbOrTx) {
  const surveyIds  = ['0589de56-c9e2-4731-99da-d7be8b84edce','e8978ca8-a1a2-46e5-af81-683451154469','5533ecc4-1ae7-462f-af65-8c50aeb420be'];
  const stateQIds  = ['d5d0966d-6e3d-430e-95fa-09dc70337a55','47070f97-88bc-4739-acfa-079b6f7c9af9','ff1a9746-be12-4370-8b04-f7623ea8d733'];
  const unitQIds   = ['d5d779ab-7337-4b1f-8120-bb9439d02b30','634fb10c-1927-4b33-a332-88b299fc92e7','e6e943e2-8110-4a51-befa-faa59cd0bb96'];
  const allQIds    = [...stateQIds, ...unitQIds];

  const data = await db.execute(sql`
    SELECT state_response AS state, unit_response AS unit, count(*)::int AS count
    FROM (
      SELECT
        sr.surveyinstance,
        max(sr.response) FILTER (WHERE sr.question IN (${sql.join(stateQIds.map(id => sql`${id}`), sql`, `)})) AS state_response,
        max(sr.response) FILTER (WHERE sr.question IN (${sql.join(unitQIds.map(id => sql`${id}`), sql`, `)})) AS unit_response
      FROM industree_db."SurveyResponse" sr
      JOIN industree_db."SurveyInstance" si ON si.id = sr.surveyinstance
        AND si.survey IN (${sql.join(surveyIds.map(id => sql`${id}`), sql`, `)})
      WHERE sr.question IN (${sql.join(allQIds.map(id => sql`${id}`), sql`, `)})
      GROUP BY sr.surveyinstance
    ) t
    WHERE state_response IS NOT NULL AND unit_response IS NOT NULL
    GROUP BY state_response, unit_response ORDER BY state_response, unit_response
  `);
  return (data as any[]).map(r => ({ state: r.state, unit: r.unit, count: Number(r.count) }));
}

// ── 10. Raw material required ref-data ────────────────────────────────────────

export async function getRawMaterialRequiredRefdatas(db: DbOrTx) {
  const parentMd = aliasedTable(masterDataInIndustreeDb, 'parent');

  const [statesRaw, districtsRaw] = await Promise.all([
    db.select({ description: masterDataInIndustreeDb.description })
      .from(masterDataInIndustreeDb)
      .where(and(eq(masterDataInIndustreeDb.isactive, true), ilike(masterDataInIndustreeDb.refDataCode, 'REGION_STATE.%')))
      .orderBy(masterDataInIndustreeDb.description),

    db.select({
      districtName: masterDataInIndustreeDb.description,
      parentId:     masterDataHierarchyInIndustreeDb.parentrefdata,
      parentName:   parentMd.description,
    })
      .from(masterDataInIndustreeDb)
      .leftJoin(masterDataHierarchyInIndustreeDb, and(
        eq(masterDataHierarchyInIndustreeDb.refdata, masterDataInIndustreeDb.id),
        eq(masterDataHierarchyInIndustreeDb.isactive, true),
      ))
      .leftJoin(parentMd, eq(parentMd.id, masterDataHierarchyInIndustreeDb.parentrefdata))
      .where(and(eq(masterDataInIndustreeDb.isactive, true), ilike(masterDataInIndustreeDb.refDataCode, 'REGION_DISTRICT.%')))
      .orderBy(masterDataInIndustreeDb.description),
  ]);

  return {
    states:    statesRaw.map(s => ({ value: s.description, label: s.description })),
    districts: districtsRaw.map(d => ({
      value: d.districtName, label: d.districtName,
      parent: d.parentId ? { id: d.parentId, name: d.parentName } : undefined,
    })),
  };
}

// ── 11. Training summary ──────────────────────────────────────────────────────

export async function getTrainingSummary(db: DbOrTx) {
  const questionIds = [
    'c24fa60c-8868-41d7-a440-27accc3f5dc7','b26eb90e-cf82-4657-a062-cb69a73fbb60',
    '78d4548e-b6f9-4b0e-8fd0-bfc58d0f357a','ddfbc37b-6095-44cc-a568-0fe3005b2acf',
    '90788ab6-9918-4a66-aeaf-90ce21e43f35',
  ];
  const data = await db.execute(sql`
    SELECT sr.response AS state, s.name AS training, count(*)::int AS completed
    FROM industree_db."SurveyResponse" sr
    JOIN industree_db."SurveyInstance" si ON si.id = sr.surveyinstance
    JOIN industree_db."Survey" s ON s.id = si.survey
    WHERE sr.question IN (${sql.join(questionIds.map(id => sql`${id}`), sql`, `)})
    GROUP BY sr.response, s.name ORDER BY sr.response, s.name
  `);
  return (data as any[]).map(r => ({ state: r.state, training: r.training, completed: Number(r.completed) }));
}

// ── 12. Survey submitters list ────────────────────────────────────────────────

export async function getSurveyUsers(db: DbOrTx, surveyId: string) {
  const rows = await db
    .selectDistinctOn([surveyInstanceInIndustreeDb.createduser], {
      createduser: surveyInstanceInIndustreeDb.createduser,
      firstname:   userProfileInIndustreeDb.firstname,
      lastname:    userProfileInIndustreeDb.lastname,
    })
    .from(surveyInstanceInIndustreeDb)
    .leftJoin(userMasterInIndustreeDb, eq(userMasterInIndustreeDb.id, surveyInstanceInIndustreeDb.createduser))
    .leftJoin(userProfileInIndustreeDb, eq(userProfileInIndustreeDb.userid, userMasterInIndustreeDb.id))
    .where(eq(surveyInstanceInIndustreeDb.survey, surveyId))
    .orderBy(asc(surveyInstanceInIndustreeDb.createduser), asc(userProfileInIndustreeDb.firstname));
  return rows.map(r => ({ value: r.createduser, label: `${r.firstname ?? ''} ${r.lastname ?? ''}`.trim() }));
}

// ── 13. Find one survey (details) ─────────────────────────────────────────────

export async function findSurvey(db: DbOrTx, id: string, userInfo: UserInfo) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const survey = await (db as any).query.surveyInIndustreeDb.findFirst({
    where: and(eq(surveyInIndustreeDb.id, id), eq(surveyInIndustreeDb.createdtenant, userInfo.admin.tenantId!)) as any,
    with: {
      surveyUserInIndustreeDbs: {
        with: { surveyUserListInIndustreeDbs: { where: eq(surveyUserInIndustreeDb.isactive, true) as any } },
      },
      surveyLocationInIndustreeDbs:   true,
      surveyProjectInIndustreeDbs:    true,
      surveyDetailsInIndustreeDbs: {
        where: eq(surveyDetailsInIndustreeDb.isActive, true) as any,
        with:  { masterDataInIndustreeDb: true },
      },
      surveyLinkedEntityInIndustreeDbs: {
        where: eq(surveyLinkedEntityInIndustreeDb.isActive, true) as any,
      },
    },
  } as any);

  if (!survey) return null;

  const users      = survey.surveyUserInIndustreeDbs[0]?.surveyUserListInIndustreeDbs?.map((u: any) => u.userid) ?? [];
  const translation= survey.surveyDetailsInIndustreeDbs.map((d: any) => ({
    id: d.id, title: d.title, refdatacode: d.language, language: d.masterDataInIndustreeDb?.description,
  }));
  const languages  = survey.surveyDetailsInIndustreeDbs.map((d: any) => d.language);
  const states     = survey.surveyLinkedEntityInIndustreeDbs.filter((e: any) => e.entityType === 'State').map((e: any) => e.entityValue);
  const departments= survey.surveyLinkedEntityInIndustreeDbs.filter((e: any) => e.entityType === 'Department').map((e: any) => e.entityValue);
  const userType   = survey.surveyLinkedEntityInIndustreeDbs.filter((e: any) => e.entityType === 'UserType').map((e: any) => e.entityValue);

  return {
    id:              survey.id,
    name:            survey.name,
    description:     survey.description,
    category:        survey.note,
    language:        survey.language,
    userType:        userType[0] ?? null,
    startDate:       new Date(survey.startdate),
    endDate:         new Date(survey.enddate),
    project:         survey.surveyProjectInIndustreeDbs[0]?.project ?? null,
    location:        survey.surveyProjectInIndustreeDbs[0]?.location ?? null,
    userListVariant: survey.surveyUserInIndustreeDbs[0]?.variant ?? null,
    users,
    order:           survey.order,
    surveyData:      translation,
    languages,
    states,
    departments,
  };
}

// ── 14. Create survey ─────────────────────────────────────────────────────────

export async function createSurvey(db: DbOrTx, input: CreateSurveyInput, userInfo: UserInfo): Promise<string> {
  const surveyId = randomUUID();

  await db.transaction(async tx => {
    await tx.insert(surveyInIndustreeDb).values({
      id:              surveyId,
      name:            input.name,
      description:     input.description ?? null,
      startdate:       input.startDate,
      enddate:         input.endDate,
      order:           input.order ?? null,
      note:            input.category ?? null,
      tenant:          userInfo.admin.tenantId!,
      createduser:     userInfo.userId,
      createdtenant:   userInfo.admin.tenantId!,
      language:        '4738647',
      createddatetime: sql`now()`,
      isactive:        true,
    } as any);

    const ops: Promise<any>[] = [];

    if (input.project) {
      ops.push(tx.insert(surveyProjectInIndustreeDb).values({
        id: randomUUID(), survey: surveyId, project: input.project,
        isactive: true, createdtenant: userInfo.admin.tenantId!, createduser: userInfo.userId, createddatetime: sql`now()`,
      } as any));
    }

    if (input.location) {
      ops.push(tx.insert(surveyLocationInIndustreeDb).values({
        id: randomUUID(), survey: surveyId, location: input.location,
        isactive: true, createdtenant: userInfo.admin.tenantId!, createduser: userInfo.userId, createddatetime: sql`now()`,
      } as any));
    }

    if (input.languages?.length) {
      ops.push(tx.insert(surveyDetailsInIndustreeDb).values(
        input.languages.map(lang => ({
          id: randomUUID(), survey: surveyId, language: lang, createdUser: userInfo.userId,
        })),
      ));
    }

    const linkedEntities: any[] = [];
    if (input.states?.length) {
      linkedEntities.push(...input.states.map(state => ({
        id: randomUUID(), survey: surveyId, entityType: 'State', entityValue: state,
        createdUser: userInfo.userId, createdDateTime: sql`now()`, createdTenant: userInfo.admin.tenantId!,
      })));
    }
    if (input.departments?.length) {
      linkedEntities.push(...input.departments.map(dept => ({
        id: randomUUID(), survey: surveyId, entityType: 'Department', entityValue: dept,
        createdUser: userInfo.userId, createdDateTime: sql`now()`, createdTenant: userInfo.admin.tenantId!,
      })));
    }
    if (input.userType) {
      linkedEntities.push({
        id: randomUUID(), survey: surveyId, entityType: 'UserType', entityValue: input.userType,
        createdUser: userInfo.userId, createdDateTime: sql`now()`, createdTenant: userInfo.admin.tenantId!,
      });
    }
    if (linkedEntities.length) {
      ops.push(tx.insert(surveyLinkedEntityInIndustreeDb).values(linkedEntities as any));
    }

    ops.push(tx.insert(surveyUserInIndustreeDb).values({
      id: randomUUID(), survey: surveyId, surveyusertype: '4738652',
      isactive: true, createdtenant: userInfo.admin.tenantId!, createduser: userInfo.userId, createddatetime: sql`now()`,
    } as any));

    await Promise.all(ops);
  });

  return surveyId;
}

// ── 15. Update survey ─────────────────────────────────────────────────────────

export async function updateSurvey(db: DbOrTx, id: string, input: UpdateSurveyInput, userInfo: UserInfo) {
  await db.transaction(async tx => {
    const [existing] = await tx.select({ id: surveyInIndustreeDb.id, name: surveyInIndustreeDb.name })
      .from(surveyInIndustreeDb)
      .where(eq(surveyInIndustreeDb.id, id))
      .limit(1);

    const nameToUpdate = input.surveyData?.length
      ? input.surveyData.find(s => s.refdatacode === '4738647')?.title ?? existing?.name
      : existing?.name;

    await tx.update(surveyInIndustreeDb).set({
      name:            nameToUpdate,
      note:            input.category,
      description:     input.description,
      startdate:       input.startDate,
      enddate:         input.endDate,
      order:           input.order,
      updateduser:     userInfo.userId,
      updatedtenant:   userInfo.admin.tenantId!,
      updateddatetime: sql`now()`,
    } as any).where(eq(surveyInIndustreeDb.id, id));

    // Language management: deactivate removed languages
    if (input.languages?.length) {
      const presentLangs = await tx.select({ language: surveyDetailsInIndustreeDb.language, status: surveyDetailsInIndustreeDb.isActive })
        .from(surveyDetailsInIndustreeDb).where(eq(surveyDetailsInIndustreeDb.survey, id));

      const toRemove = presentLangs.filter(p => p.status && !input.languages!.includes(p.language)).map(p => p.language);
      if (toRemove.length) {
        await tx.update(surveyDetailsInIndustreeDb).set({ isActive: false, updatedDateTime: sql`now()`, updatedUser: userInfo.userId } as any)
          .where(and(eq(surveyDetailsInIndustreeDb.survey, id), inArray(surveyDetailsInIndustreeDb.language, toRemove)));
      }
    }

    // Update / insert surveyData translations
    if (input.surveyData?.length) {
      await Promise.all(input.surveyData.map(sd => {
        const isNew = sd.id.split('-')[0] === sd.refdatacode;
        return isNew
          ? tx.insert(surveyDetailsInIndustreeDb).values({
              id: randomUUID(), title: sd.title, survey: id,
              language: sd.refdatacode, createdUser: userInfo.userId, createdDateTime: sql`now()`,
            } as any)
          : tx.update(surveyDetailsInIndustreeDb).set({
              isActive: true, title: sd.title, updatedUser: userInfo.userId, updatedDateTime: sql`now()`,
            } as any).where(and(eq(surveyDetailsInIndustreeDb.id, sd.id), eq(surveyDetailsInIndustreeDb.survey, id)));
      }));
    }

    // Add/remove departments & states in parallel
    const softDelete = { isActive: false, updatedDateTime: sql`now()`, updatedUser: userInfo.userId };
    const ops: Promise<any>[] = [];

    if (input.newDepartments?.length) {
      ops.push(tx.insert(surveyLinkedEntityInIndustreeDb).values(
        input.newDepartments.map(d => ({
          id: randomUUID(), survey: id, entityType: 'Department', entityValue: d,
          createdUser: userInfo.userId, createdDateTime: sql`now()`,
        })),
      ));
    }
    if (input.newStates?.length) {
      ops.push(tx.insert(surveyLinkedEntityInIndustreeDb).values(
        input.newStates.map(s => ({
          id: randomUUID(), survey: id, entityType: 'State', entityValue: s,
          createdUser: userInfo.userId, createdDateTime: sql`now()`,
        })),
      ));
    }
    for (const dept of (input.removedDepartments ?? [])) {
      ops.push(tx.update(surveyLinkedEntityInIndustreeDb).set(softDelete as any)
        .where(and(eq(surveyLinkedEntityInIndustreeDb.entityValue, dept), eq(surveyLinkedEntityInIndustreeDb.entityType, 'Department'), eq(surveyLinkedEntityInIndustreeDb.isActive, true))));
    }
    for (const state of (input.removedStates ?? [])) {
      ops.push(tx.update(surveyLinkedEntityInIndustreeDb).set(softDelete as any)
        .where(and(eq(surveyLinkedEntityInIndustreeDb.entityValue, state), eq(surveyLinkedEntityInIndustreeDb.entityType, 'State'), eq(surveyLinkedEntityInIndustreeDb.isActive, true))));
    }

    // UserType upsert
    if (input.userType) {
      const [existing_ut] = await tx.select({ id: surveyLinkedEntityInIndustreeDb.id })
        .from(surveyLinkedEntityInIndustreeDb)
        .where(and(eq(surveyLinkedEntityInIndustreeDb.survey, id), eq(surveyLinkedEntityInIndustreeDb.entityType, 'UserType')))
        .limit(1);
      ops.push(existing_ut
        ? tx.update(surveyLinkedEntityInIndustreeDb).set({
            entityValue: input.userType, updatedUser: userInfo.userId,
            updatedDateTime: sql`now()`, updatedTenant: userInfo.admin.tenantId!,
          } as any).where(and(eq(surveyLinkedEntityInIndustreeDb.survey, id), eq(surveyLinkedEntityInIndustreeDb.entityType, 'UserType')))
        : tx.insert(surveyLinkedEntityInIndustreeDb).values({
            id: randomUUID(), survey: id, entityType: 'UserType', entityValue: input.userType,
            createdUser: userInfo.userId, createdDateTime: sql`now()`, createdTenant: userInfo.admin.tenantId!,
          } as any),
      );
    }

    await Promise.all(ops);
  });
}

// ── 16. Survey auto-populate / soft-delete ────────────────────────────────────

export async function setSurveyAutoPopulate(db: DbOrTx, id: string) {
  await db.update(surveyInIndustreeDb).set({ previousid: 'AP' } as any).where(eq(surveyInIndustreeDb.id, id));
}

export async function removeSurvey(db: DbOrTx, id: string) {
  await db.update(surveyInIndustreeDb).set({ isactive: false } as any).where(eq(surveyInIndustreeDb.id, id));
}

export async function getSurveyDepartments(db: DbOrTx, id: string) {
  const rows = await db.execute(sql`
    SELECT t1.department, count(t2.userid) AS count
    FROM (SELECT department, userid FROM industree_db."UserProfile" WHERE isactive = true AND department IS NOT NULL) t1
    LEFT JOIN (
      SELECT userid FROM industree_db."SurveyUserList"
      WHERE surveyuser IN (SELECT id FROM industree_db."SurveyUser" WHERE survey = ${id} AND isactive = true)
      AND isactive = true
    ) t2 ON t2.userid = t1.userid
    GROUP BY t1.department ORDER BY t1.department
  `);
  return (rows as any[])
    .filter(r => r.department)
    .map(r => {
      const count = Number(r.count) || 0;
      return { label: `${r.department}${count > 0 ? ` (${count})` : ''}`, value: r.department, isHighlight: count > 0 };
    });
}

// ── 17. Sections ──────────────────────────────────────────────────────────────

export async function listSurveySections(db: DbOrTx, surveyId: string, userInfo: UserInfo) {
  return db.select({
    id:    surveySectionInIndustreeDb.id,
    name:  surveySectionInIndustreeDb.name,
    order: surveySectionInIndustreeDb.order,
  })
    .from(surveySectionInIndustreeDb)
    .where(and(
      eq(surveySectionInIndustreeDb.survey,        surveyId),
      eq(surveySectionInIndustreeDb.isactive,      true),
      eq(surveySectionInIndustreeDb.createduser,   userInfo.userId),
      eq(surveySectionInIndustreeDb.createdtenant, userInfo.admin.tenantId!),
    ))
    .orderBy(asc(surveySectionInIndustreeDb.order));
}

export async function findSurveySection(db: DbOrTx, sectionId: string, userInfo: UserInfo) {
  return (db as any).query.surveySectionInIndustreeDb.findFirst({
    where: and(
      eq(surveySectionInIndustreeDb.id,           sectionId),
      eq(surveySectionInIndustreeDb.isactive,     true),
      eq(surveySectionInIndustreeDb.createduser,  userInfo.userId),
      eq(surveySectionInIndustreeDb.createdtenant,userInfo.admin.tenantId!),
    ) as any,
    with: { surveySectionDetailsInIndustreeDbs: true },
  } as any);
}

export async function createSurveySection(db: DbOrTx, input: CreateSurveySectionInput, userInfo: UserInfo): Promise<string> {
  const sectionId = await db.transaction(async tx => {
    const [sec] = await tx.insert(surveySectionInIndustreeDb).values({
      id: randomUUID(), survey: input.surveyId, name: input.name, order: input.order,
      createduser: userInfo.userId, createddatetime: sql`now()`, createdtenant: userInfo.admin.tenantId!, isactive: true,
    } as any).returning({ id: surveySectionInIndustreeDb.id });

    await tx.insert(surveySectionDetailsInIndustreeDb).values({
      id: randomUUID(), surveysection: sec.id, title: input.name,
      language: input.language, createdUser: userInfo.userId, createdDateTime: sql`now()`,
    } as any);

    return sec.id;
  });
  return sectionId;
}

export async function updateSurveySection(db: DbOrTx, input: UpdateSurveySectionInput, userInfo: UserInfo) {
  const [existing] = await db.select({ name: surveySectionInIndustreeDb.name })
    .from(surveySectionInIndustreeDb).where(eq(surveySectionInIndustreeDb.id, input.sectionId)).limit(1);

  await db.update(surveySectionInIndustreeDb).set({
    name:            input.language === '4738647' ? input.name : existing?.name,
    order:           input.order,
    updateduser:     userInfo.userId,
    updatedtenant:   userInfo.admin.tenantId!,
    updateddatetime: sql`now()`,
  } as any).where(eq(surveySectionInIndustreeDb.id, input.sectionId));

  if (input.sectionDetailId) {
    await db.update(surveySectionDetailsInIndustreeDb).set({
      title: input.name, updatedUser: userInfo.userId, updatedDateTime: sql`now()`,
    } as any).where(eq(surveySectionDetailsInIndustreeDb.id, input.sectionDetailId));
  } else {
    await db.insert(surveySectionDetailsInIndustreeDb).values({
      id: randomUUID(), surveysection: input.sectionId, title: input.name,
      language: input.language, createdUser: userInfo.userId, createdDateTime: sql`now()`,
    } as any);
  }
}

export async function removeSurveySection(db: DbOrTx, id: string) {
  await db.update(surveySectionInIndustreeDb).set({ isactive: false } as any).where(eq(surveySectionInIndustreeDb.id, id));
}

// ── 18. Questions ─────────────────────────────────────────────────────────────

export async function listSurveyQuestions(db: DbOrTx, sectionId: string, userInfo: UserInfo) {
  return db.select({ id: surveyQuestionInIndustreeDb.id, order: surveyQuestionInIndustreeDb.order })
    .from(surveyQuestionInIndustreeDb)
    .where(and(
      isNull(surveyQuestionInIndustreeDb.previousid),
      eq(surveyQuestionInIndustreeDb.isactive,       true),
      eq(surveyQuestionInIndustreeDb.surveysection,  sectionId),
      eq(surveyQuestionInIndustreeDb.createduser,    userInfo.userId),
      eq(surveyQuestionInIndustreeDb.createdtenant,  userInfo.admin.tenantId!),
    ))
    .orderBy(asc(surveyQuestionInIndustreeDb.order));
}

export async function listConditionalQuestions(db: DbOrTx, optionId: string, userInfo: UserInfo) {
  return db.select({ id: surveyQuestionInIndustreeDb.id, order: surveyQuestionInIndustreeDb.order })
    .from(surveyConditionalQuestionInIndustreeDb)
    .leftJoin(surveyQuestionInIndustreeDb, eq(surveyQuestionInIndustreeDb.id, surveyConditionalQuestionInIndustreeDb.questionid))
    .leftJoin(surveyOptionInIndustreeDb, eq(surveyOptionInIndustreeDb.id, surveyConditionalQuestionInIndustreeDb.optionid))
    .where(and(
      eq(surveyQuestionInIndustreeDb.previousid as any, 'C'),
      eq(surveyQuestionInIndustreeDb.isactive, true),
      eq(surveyConditionalQuestionInIndustreeDb.optionid, optionId),
      eq(surveyQuestionInIndustreeDb.createduser, userInfo.userId),
      eq(surveyQuestionInIndustreeDb.createdtenant, userInfo.admin.tenantId!),
    ))
    .orderBy(asc(surveyQuestionInIndustreeDb.order));
}

export async function findSurveyQuestion(db: DbOrTx, questionId: string, userInfo: UserInfo) {
  const [question, optionRows] = await Promise.all([
    (db as any).query.surveyQuestionInIndustreeDb.findFirst({
      where: and(
        eq(surveyQuestionInIndustreeDb.id,           questionId),
        eq(surveyQuestionInIndustreeDb.createduser,  userInfo.userId),
        eq(surveyQuestionInIndustreeDb.createdtenant,userInfo.admin.tenantId!),
        eq(surveyQuestionInIndustreeDb.isactive,     true),
      ) as any,
      with: { surveyQuestionDetailsInIndustreeDbs: { columns: { id: true, title: true, language: true } } },
    } as any),
    db.select({ id: surveyOptionInIndustreeDb.id, text: surveyOptionInIndustreeDb.text, order: surveyOptionInIndustreeDb.order, notes: surveyOptionInIndustreeDb.notes, previousid: surveyOptionInIndustreeDb.previousid, createdchannel: surveyOptionInIndustreeDb.createdchannel })
      .from(surveyOptionInIndustreeDb)
      .where(and(eq(surveyOptionInIndustreeDb.question, questionId), eq(surveyOptionInIndustreeDb.isactive, true))),
  ]);

  if (!question) return null;

  const options = await Promise.all(optionRows.map(async option => {
    const [optDetails, conditionals] = await Promise.all([
      db.select({ id: surveyOptionDetailsInIndustreeDb.id, language: surveyOptionDetailsInIndustreeDb.language, title: surveyOptionDetailsInIndustreeDb.title })
        .from(surveyOptionDetailsInIndustreeDb).where(eq(surveyOptionDetailsInIndustreeDb.option, option.id)),
      db.select({
        id: surveyConditionalQuestionInIndustreeDb.id,
        isactive: surveyConditionalQuestionInIndustreeDb.isactive,
        questionId: surveyQuestionInIndustreeDb.id,
        text: surveyQuestionInIndustreeDb.text,
        surveyquestiontype: surveyQuestionInIndustreeDb.surveyquestiontype,
        order: surveyQuestionInIndustreeDb.order,
      })
        .from(surveyConditionalQuestionInIndustreeDb)
        .leftJoin(surveyQuestionInIndustreeDb, eq(surveyQuestionInIndustreeDb.id, surveyConditionalQuestionInIndustreeDb.questionid))
        .where(eq(surveyConditionalQuestionInIndustreeDb.optionid, option.id))
        .orderBy(surveyQuestionInIndustreeDb.order),
    ]);

    return {
      id: option.id, text: option.text, order: option.order, previousId: option.previousid,
      notes: option.notes, createdchannel: option.createdchannel, optionData: optDetails,
      conditionalQuestions: conditionals.map(c => ({
        id: c.questionId, text: c.text, questionId: c.questionId,
        isactive: c.isactive, type: c.surveyquestiontype, order: c.order,
      })),
    };
  }));

  return {
    id: (question as any).id, text: (question as any).text, type: (question as any).surveyquestiontype,
    optionof: (question as any).optionof, order: (question as any).order, charlimit: (question as any).charlimit,
    createdchannel: (question as any).createdchannel, isRequired: (question as any).isrequired,
    questionDetails: (question as any).surveyQuestionDetailsInIndustreeDbs,
    options,
  };
}

export async function createSurveyQuestion(db: DbOrTx, input: CreateSurveyQuestionInput, userInfo: UserInfo): Promise<string> {
  // Determine order
  let latestOrder = 0;
  if (input.previousId === 'C' && input.optionId) {
    const [row] = await db.select({ order: surveyConditionalQuestionInIndustreeDb.order })
      .from(surveyConditionalQuestionInIndustreeDb)
      .where(eq(surveyConditionalQuestionInIndustreeDb.optionid, input.optionId))
      .orderBy(desc(surveyConditionalQuestionInIndustreeDb.order)).limit(1);
    latestOrder = row?.order ?? 0;
  } else {
    const [row] = await db.select({ order: surveyQuestionInIndustreeDb.order })
      .from(surveyQuestionInIndustreeDb)
      .where(and(eq(surveyQuestionInIndustreeDb.surveysection, input.sectionId), isNull(surveyQuestionInIndustreeDb.previousid)))
      .orderBy(desc(surveyQuestionInIndustreeDb.order)).limit(1);
    latestOrder = row?.order ?? 0;
  }

  const qId = await db.transaction(async tx => {
    const [q] = await tx.insert(surveyQuestionInIndustreeDb).values({
      id: randomUUID(), surveysection: input.sectionId, surveyquestiontype: input.type, text: input.text,
      order: latestOrder + 1, optionof: 'N', createdchannel: 'N', previousid: input.previousId ?? null,
      createduser: userInfo.userId, createdtenant: userInfo.admin.tenantId!, isactive: true, isrequired: input.isRequired ?? false,
      createddatetime: sql`now()`,
    } as any).returning({ id: surveyQuestionInIndustreeDb.id });

    await tx.insert(surveyQuestionDetailsInIndustreeDb).values({
      id: randomUUID(), surveyquestion: q.id, title: input.text, language: input.language, createdUser: userInfo.userId,
    });

    if (input.options?.length) {
      let idx = 1;
      for (const opt of input.options) {
        const [o] = await tx.insert(surveyOptionInIndustreeDb).values({
          id: randomUUID(), question: q.id, text: opt.text, order: idx++,
          createduser: userInfo.userId, createdtenant: userInfo.admin.tenantId!, isactive: true, createddatetime: sql`now()`,
        } as any).returning({ id: surveyOptionInIndustreeDb.id });
        await tx.insert(surveyOptionDetailsInIndustreeDb).values({
          id: randomUUID(), option: o.id, title: opt.text, language: input.language, createdUser: userInfo.userId,
        } as any);
      }
    }

    return q.id;
  });

  return qId;
}

export async function updateSurveyQuestion(db: DbOrTx, input: UpdateSurveyQuestionInput, userInfo: UserInfo) {
  const [existing] = await db.select({ text: surveyQuestionInIndustreeDb.text })
    .from(surveyQuestionInIndustreeDb).where(eq(surveyQuestionInIndustreeDb.id, input.questionId)).limit(1);

  const updatedText = input.language === '4738647' ? input.text ?? existing?.text : existing?.text;

  await db.update(surveyQuestionInIndustreeDb).set({
    text: updatedText, optionof: input.optionof, order: input.order, charlimit: input.charlimit,
    createdchannel: input.createdchannel, isrequired: input.isRequired,
    updateduser: userInfo.userId, updatedtenant: userInfo.admin.tenantId!, updateddatetime: sql`now()`,
  } as any).where(eq(surveyQuestionInIndustreeDb.id, input.questionId));

  if (input.questionDetailsId) {
    await db.update(surveyQuestionDetailsInIndustreeDb).set({
      title: input.text, updatedUser: userInfo.userId, updatedDateTime: sql`now()`,
    } as any).where(eq(surveyQuestionDetailsInIndustreeDb.id, input.questionDetailsId));
  } else {
    await db.insert(surveyQuestionDetailsInIndustreeDb).values({
      id: randomUUID(), title: input.text, surveyquestion: input.questionId,
      language: input.language, createdUser: userInfo.userId,
    } as any);
  }

  const existingOpts = (input.options ?? []).filter(o => !o.id.includes('____'));
  const newOpts      = (input.options ?? []).filter(o =>  o.id.includes('____'));
  const newOptIds: any[] = [];

  // Update existing options
  await Promise.all(existingOpts.map(async opt => {
    const [cur] = await db.select({ text: surveyOptionInIndustreeDb.text })
      .from(surveyOptionInIndustreeDb).where(eq(surveyOptionInIndustreeDb.id, opt.id)).limit(1);
    const text = input.language === '4738647' ? opt.text : cur?.text ?? null;
    await db.update(surveyOptionInIndustreeDb).set({
      text, createdchannel: opt.createdchannel?.toString() ?? null,
      updateduser: userInfo.userId, updatedtenant: userInfo.admin.tenantId!, updateddatetime: sql`now()`,
    } as any).where(eq(surveyOptionInIndustreeDb.id, opt.id));
    if (opt.optionDetailsId) {
      await db.update(surveyOptionDetailsInIndustreeDb).set({ title: opt.text, updatedUser: userInfo.userId, updatedDateTime: sql`now()` } as any)
        .where(eq(surveyOptionDetailsInIndustreeDb.id, opt.optionDetailsId));
    } else {
      await db.insert(surveyOptionDetailsInIndustreeDb).values({
        id: randomUUID(), option: opt.id, title: opt.text, language: input.language, createdUser: userInfo.userId,
      } as any);
    }
  }));

  // Insert new options
  for (const opt of newOpts) {
    const [o] = await db.transaction(async tx => {
      const [inserted] = await tx.insert(surveyOptionInIndustreeDb).values({
        id: randomUUID(), question: input.questionId, text: opt.text, order: opt.order,
        createdchannel: opt.createdchannel?.toString() ?? null,
        isactive: true, createduser: userInfo.userId, createddatetime: sql`now()`, createdtenant: userInfo.admin.tenantId!,
      } as any).returning({ id: surveyOptionInIndustreeDb.id, text: surveyOptionInIndustreeDb.text, order: surveyOptionInIndustreeDb.order, createdchannel: surveyOptionInIndustreeDb.createdchannel });
      await tx.insert(surveyOptionDetailsInIndustreeDb).values({
        id: randomUUID(), option: inserted.id, title: opt.text, language: input.language, createdUser: userInfo.userId,
      } as any);
      return [inserted];
    });
    newOptIds.push(o);
  }

  return newOptIds;
}

export async function removeSurveyQuestion(db: DbOrTx, questionId: string) {
  await db.update(surveyQuestionInIndustreeDb).set({ isactive: false } as any).where(eq(surveyQuestionInIndustreeDb.id, questionId));
  await db.update(surveyConditionalQuestionInIndustreeDb).set({ isactive: false } as any)
    .where(and(eq(surveyConditionalQuestionInIndustreeDb.questionid, questionId), eq(surveyConditionalQuestionInIndustreeDb.isactive, true)));
}

// ── 19. Options ───────────────────────────────────────────────────────────────

export async function removeSurveyOption(db: DbOrTx, optionId: string) {
  await db.update(surveyOptionInIndustreeDb).set({ isactive: false } as any).where(eq(surveyOptionInIndustreeDb.id, optionId));
}

export async function updateSurveyOption(db: DbOrTx, input: UpdateSurveyOptionInput, userInfo: UserInfo) {
  return db.update(surveyOptionInIndustreeDb).set({
    notes: input.optionImageUrl, createdchannel: input.createdchannel,
    updateduser: userInfo.userId, updatedtenant: userInfo.admin.tenantId!, updateddatetime: sql`now()`,
  } as any).where(eq(surveyOptionInIndustreeDb.id, input.id));
}

export async function createConditionalQuestion(db: DbOrTx, input: { id: string; questionId: string }, userInfo: UserInfo) {
  const [cur] = await db.select({ order: surveyConditionalQuestionInIndustreeDb.order })
    .from(surveyConditionalQuestionInIndustreeDb)
    .where(eq(surveyConditionalQuestionInIndustreeDb.optionid, input.id))
    .orderBy(desc(surveyConditionalQuestionInIndustreeDb.order)).limit(1);

  await db.insert(surveyConditionalQuestionInIndustreeDb).values({
    id: randomUUID(), optionid: input.id, questionid: input.questionId,
    order: (cur?.order ?? 0) + 1, isactive: true,
    createduser: userInfo.userId, createdtenant: userInfo.admin.tenantId!, createddatetime: sql`now()`,
  } as any);

  const [optionData] = await db.select({ id: surveyOptionInIndustreeDb.id, text: surveyOptionInIndustreeDb.text, notes: surveyOptionInIndustreeDb.notes, previousid: surveyOptionInIndustreeDb.previousid })
    .from(surveyOptionInIndustreeDb).where(eq(surveyOptionInIndustreeDb.id, input.id)).limit(1);

  const conditionals = await db.select({
    id: surveyConditionalQuestionInIndustreeDb.id, order: surveyConditionalQuestionInIndustreeDb.order,
    isactive: surveyConditionalQuestionInIndustreeDb.isactive,
    questionId: surveyQuestionInIndustreeDb.id, text: surveyQuestionInIndustreeDb.text,
    surveyquestiontype: surveyQuestionInIndustreeDb.surveyquestiontype,
  })
    .from(surveyConditionalQuestionInIndustreeDb)
    .leftJoin(surveyQuestionInIndustreeDb, eq(surveyQuestionInIndustreeDb.id, surveyConditionalQuestionInIndustreeDb.questionid))
    .where(and(eq(surveyConditionalQuestionInIndustreeDb.optionid, input.id), eq(surveyConditionalQuestionInIndustreeDb.isactive, true)));

  return { ...optionData, SurveyConditionalQuestion: conditionals };
}

// ── 20. Survey responses ──────────────────────────────────────────────────────

async function getSurveyQuestionMap(db: DbOrTx, surveyId: string): Promise<[string, string][]> {
  const rows = await db.execute(sql`
    WITH
    conditional_questions AS (
      SELECT cq."optionid" AS option, json_agg(json_build_object('id', cq."questionid", 'text', sq."text") ORDER BY cq."order") AS questions
      FROM industree_db."SurveyConditionalQuestion" cq
      INNER JOIN industree_db."SurveyQuestion" sq ON sq."isactive" = true AND sq."id" = cq."questionid"
      WHERE cq."isactive" = true GROUP BY cq."optionid"
    ),
    survey_options AS (
      SELECT so."question", json_agg(json_build_object('text', so."text", 'conditionalQuestions', cq."questions") ORDER BY so."order") AS options
      FROM industree_db."SurveyOption" so
      INNER JOIN conditional_questions cq ON cq."option" = so."id" AND cq."questions" IS NOT NULL
      WHERE so."isactive" = true GROUP BY so."question"
    ),
    survey_questions AS (
      SELECT sq."surveysection", json_agg(json_build_object('id', sq."id", 'text', sq."text", 'options', coalesce(so."options", '[]'::json)) ORDER BY sq."order") AS question
      FROM industree_db."SurveyQuestion" sq
      LEFT JOIN survey_options so ON so."question" = sq."id"
      WHERE sq."isactive" = true AND sq."previousid" IS NULL GROUP BY sq."surveysection"
    ),
    survey_sections AS (
      SELECT ss."survey", json_agg(json_build_object('questions', sq."question") ORDER BY ss."order") AS sections
      FROM industree_db."SurveySection" ss
      INNER JOIN survey_questions sq ON sq."surveysection" = ss."id"
      WHERE ss."isactive" = true GROUP BY ss."survey"
    )
    SELECT ss."sections"
    FROM industree_db."Survey" s
    INNER JOIN survey_sections ss ON ss."survey" = s."id"
    WHERE s."id" = ${surveyId} AND s."isactive" = true
  `);

  const [data] = rows as any[];
  if (!data) return [];

  const result: [string, string][] = [];
  data.sections?.forEach((s: any) => {
    s.questions?.forEach((q: any) => {
      result.push([q.id, q.text]);
      q.options?.forEach((o: any) => {
        o.conditionalQuestions?.forEach((cq: any) => result.push([cq.id, cq.text]));
      });
    });
  });
  return result;
}

export async function getResponseTableProps(db: DbOrTx, surveyId: string, userInfo: UserInfo) {
  const rows = await db.execute(sql`
    SELECT a."name", count(b."id") AS count
    FROM industree_db."Survey" a
    INNER JOIN industree_db."SurveyInstance" b ON b."survey" = a."id"
    WHERE a."id" = ${surveyId} AND a."isactive" = true AND b."isactive" = true AND a."tenant" = ${userInfo.admin.tenantId!}
    GROUP BY a."name"
  `);
  const [row] = rows as any[];
  return { count: Number(row?.count ?? 0), surveyName: row?.name ?? '' };
}

export async function listSurveyResponses(db: DbOrTx, surveyId: string, page: number | null, limit: number | null, userInfo: UserInfo) {
  const questions = await getSurveyQuestionMap(db, surveyId);
  const data = await db.execute(sql`
    WITH survey_response AS (
      SELECT rs."surveyinstance" AS instance,
        json_agg(json_build_object(
          'questionId', sq."id", 'question', sq."text",
          'response', CASE WHEN sq."surveyquestiontype" = '4739886' THEN 'Geolocation' WHEN sq."surveyquestiontype" = '4739892' AND rs."response" IS NOT NULL THEN 'Path' ELSE rs."response" END
        )) AS responses
      FROM industree_db."SurveyResponse" rs
      JOIN industree_db."SurveyQuestion" sq ON sq."id" = rs."question" AND sq."isactive" = true
      WHERE rs."isactive" = true GROUP BY rs."surveyinstance"
    )
    SELECT si."id" AS "instanceId", concat_ws(' ', f."firstname", f."middlename", f."lastname") AS "submittedBy",
      f."crpid" AS "crpId", si."createddatetime" AS "createdAt", rs."responses"
    FROM industree_db."Survey" s
    JOIN industree_db."SurveyInstance" si ON si."survey" = s."id" AND si."isactive" = true
    JOIN survey_response rs ON rs."instance" = si."id"
    JOIN industree_db."UserMaster" e ON e."id" = si."createduser" AND e."isActive" = true
    JOIN industree_db."UserProfile" f ON f."userid" = e."id" AND f."isactive" = true
    WHERE s."id" = ${surveyId} AND s."isactive" = true AND s."tenant" = ${userInfo.admin.tenantId!}
    ORDER BY si."createddatetime" ASC
    ${page && limit ? sql`LIMIT ${limit}` : sql``}
    ${page && limit ? sql`OFFSET ${(page - 1) * limit}` : sql``}
  `);
  return transformToTable(data as any[], questions);
}

export async function getNonAdminResponseProps(db: DbOrTx, surveyId: string, userInfo: UserInfo) {
  const rows = await db.execute(sql`
    SELECT a."name", count(b."id") AS count
    FROM industree_db."Survey" a JOIN industree_db."SurveyInstance" b ON b."survey" = a."id"
    WHERE a."id" = ${surveyId} AND a."tenant" = ${userInfo.admin.tenantId!}
      AND a."isactive" = true AND b."createduser" = ${userInfo.userId} AND b."isactive" = true
    GROUP BY a."name"
  `);
  const [row] = rows as any[];
  return { count: Number(row?.count ?? 0), surveyName: row?.name ?? '' };
}

export async function listNonAdminSurveyResponses(db: DbOrTx, surveyId: string, page: number | null, limit: number | null, userInfo: UserInfo) {
  const questions = await getSurveyQuestionMap(db, surveyId);
  const data = await db.execute(sql`
    WITH survey_response AS (
      SELECT rs."surveyinstance" AS instance,
        json_agg(json_build_object(
          'questionId', sq."id", 'question', sq."text",
          'response', CASE WHEN sq."surveyquestiontype" = '4739886' THEN 'Geolocation' WHEN sq."surveyquestiontype" = '4739892' AND rs."response" IS NOT NULL THEN 'Path' ELSE rs."response" END
        )) AS responses
      FROM industree_db."SurveyResponse" rs
      JOIN industree_db."SurveyQuestion" sq ON sq."id" = rs."question" AND sq."isactive" = true
      WHERE rs."isactive" = true GROUP BY rs."surveyinstance"
    )
    SELECT si."id" AS "instanceId", concat_ws(' ', f."firstname", f."middlename", f."lastname") AS "submittedBy",
      f."crpid" AS "crpId", si."createddatetime" AS "createdAt", rs."responses"
    FROM industree_db."Survey" s
    JOIN industree_db."SurveyInstance" si ON si."survey" = s."id" AND si."isactive" = true AND si."createduser" = ${userInfo.userId}
    JOIN survey_response rs ON rs."instance" = si."id"
    JOIN industree_db."UserMaster" e ON e."id" = si."createduser" AND e."isActive" = true
    JOIN industree_db."UserProfile" f ON f."userid" = e."id" AND f."isactive" = true
    WHERE s."id" = ${surveyId} AND s."isactive" = true AND s."tenant" = ${userInfo.admin.tenantId!}
    ORDER BY si."createddatetime" ASC
    ${page && limit ? sql`LIMIT ${limit}` : sql``}
    ${page && limit ? sql`OFFSET ${(page - 1) * limit}` : sql``}
  `);
  return transformToTable(data as any[], questions);
}

export async function createSurveyResponse(db: DbOrTx, input: CreateSurveyResponseInput, userInfo: UserInfo): Promise<string> {
  const instanceId = await db.transaction(async tx => {
    const [instance] = await tx.insert(surveyInstanceInIndustreeDb).values({
      id: randomUUID(), survey: input.surveyId, createduser: userInfo.userId,
      createdtenant: userInfo.admin.tenantId!, isactive: false, createddatetime: sql`now()`,
    } as any).returning({ id: surveyInstanceInIndustreeDb.id });

    await tx.insert(surveyResponseInIndustreeDb).values(
      input.responses.map(r => ({
        id: randomUUID(), question: r.questionId, isactive: true,
        createduser: userInfo.userId, createdtenant: userInfo.admin.tenantId!,
        createddatetime: r.createdDateTime ?? sql`now()`,
        response: r.response, surveyinstance: instance.id,
      })),
    );

    await tx.update(surveyInstanceInIndustreeDb).set({ isactive: true } as any).where(eq(surveyInstanceInIndustreeDb.id, instance.id));
    return instance.id;
  });
  return instanceId;
}

export async function getSurveyResponseRefdata(db: DbOrTx, surveyId: string) {
  const instanceIds = (await db.select({ id: surveyInstanceInIndustreeDb.id })
    .from(surveyInstanceInIndustreeDb)
    .where(and(eq(surveyInstanceInIndustreeDb.survey, surveyId), eq(surveyInstanceInIndustreeDb.isactive, true))))
    .map(r => r.id);

  if (!instanceIds.length) return { districts: [], states: [], blocks: [] };

  const [districtQIds, stateQIds, blockQIds] = await Promise.all([
    db.select({ id: surveyQuestionInIndustreeDb.id }).from(surveyQuestionInIndustreeDb)
      .where(and(eq(surveyQuestionInIndustreeDb.isactive, true), ilike(surveyQuestionInIndustreeDb.text, '%District%'))),
    db.select({ id: surveyQuestionInIndustreeDb.id }).from(surveyQuestionInIndustreeDb)
      .where(and(eq(surveyQuestionInIndustreeDb.isactive, true), ilike(surveyQuestionInIndustreeDb.text, '%State%'))),
    db.select({ id: surveyQuestionInIndustreeDb.id }).from(surveyQuestionInIndustreeDb)
      .where(and(eq(surveyQuestionInIndustreeDb.isactive, true), ilike(surveyQuestionInIndustreeDb.text, '%Block%'))),
  ]);

  const buildFilter = (qIds: string[]) =>
    !qIds.length ? Promise.resolve([]) :
    db.select({ response: surveyResponseInIndustreeDb.response })
      .from(surveyResponseInIndustreeDb)
      .where(and(eq(surveyResponseInIndustreeDb.isactive, true), inArray(surveyResponseInIndustreeDb.question, qIds), inArray(surveyResponseInIndustreeDb.surveyinstance, instanceIds)))
      .groupBy(surveyResponseInIndustreeDb.response);

  const [districts, states, blocks] = await Promise.all([
    buildFilter(districtQIds.map(q => q.id)),
    buildFilter(stateQIds.map(q => q.id)),
    buildFilter(blockQIds.map(q => q.id)),
  ]);

  const toOptions = (rows: { response: string | null }[]) => rows.map(r => ({ label: r.response, value: r.response }));
  return { districts: toOptions(districts), states: toOptions(states), blocks: toOptions(blocks) };
}

export async function listSurveyResponsesPivot(db: DbOrTx, surveyId: string) {
  const tableName = surveyId.replace(/-/g, '_');
  const [exists] = await db.execute(sql`SELECT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = ${`srp_${tableName}`}) AS "exists"`);
  if (!(exists as any)?.exists) return { headers: [], body: [] };

  const rows = await db.execute(sql.raw(`SELECT * FROM industree_db.srp_${tableName};`));
  if (!(rows as any[]).length) return { headers: [], body: [] };

  const responseHeaders = Object.keys((rows as any[])[0]);
  const staticHeaders   = responseHeaders.slice(0, 4);
  const questionUUIDs   = responseHeaders.slice(4);

  const questionRows = questionUUIDs.length
    ? await db.select({ id: surveyQuestionInIndustreeDb.id, text: surveyQuestionInIndustreeDb.text })
        .from(surveyQuestionInIndustreeDb).where(inArray(surveyQuestionInIndustreeDb.id, questionUUIDs))
    : [];

  const uuidToText = new Map(questionRows.map(q => [q.id, q.text]));
  const textToUUIDs = new Map<string, string[]>();
  for (const uuid of questionUUIDs) {
    const text = uuidToText.get(uuid) ?? uuid;
    if (!textToUUIDs.has(text)) textToUUIDs.set(text, []);
    textToUUIDs.get(text)!.push(uuid);
  }

  const questionHeaders = Array.from(textToUUIDs.keys());
  const headers = [...staticHeaders, ...questionHeaders];

  const body = (rows as any[]).map(row => [
    ...staticHeaders.map(k => row[k] ?? null),
    ...questionHeaders.map(text => {
      const uuids = textToUUIDs.get(text) ?? [];
      return uuids.map(u => row[u]).find(v => v !== undefined && v !== null && v !== 'Not Available' && v !== 'NA') ?? '';
    }),
  ]);

  return { headers, body };
}

// ── Transform helper ──────────────────────────────────────────────────────────

function transformToTable(responses: any[], questionsMap: [string, string][]) {
  try {
    responses.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    const mapped = responses.map(r => ({
      instanceId:  r.instanceId,
      submittedBy: r.submittedBy,
      crpId:       r.crpId,
      createdAt:   r.createdAt,
      responses:   (r.responses as any[]).reduce((acc: Record<string, string>, curr: any) => {
        acc[curr.questionId] = curr.response;
        return acc;
      }, {}),
    }));
    return {
      headers: ['Submitted By', 'CRP ID', 'Submitted At', 'Response Id', ...questionsMap.map(q => q[1])],
      body: mapped.map(r => [
        r.submittedBy,
        r.crpId,
        new Date(r.createdAt).toLocaleString('en-GB', { timeZone: 'Asia/Kolkata', hour12: true }),
        r.instanceId,
        ...questionsMap.map(q => r.responses[q[0]] ?? 'NULL'),
      ]),
    };
  } catch {
    return { headers: ['Submitted By', 'CRP ID', 'Submitted At', 'Response Id', ...questionsMap.map(q => q[1])], body: [] };
  }
}
