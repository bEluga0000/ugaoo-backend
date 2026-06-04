/**
 * Baseline Service
 *
 * Handles all baseline data operations: ref-data lookups, per-section
 * updates/gets, mobile-refresh bundle, farmer list, bulk update.
 *
 * Reuses existing model functions from:
 *   - models/baseline/*  (banking, assets, income, education, agriculture,
 *                         documents, plots, linkedEntity, otherText)
 *   - models/users/*     (userMaster, userProfile, userContact, userAddress)
 *   - utils/locationScope (getUserLocationScope)
 */

import {
  aliasedTable,
  and,
  desc,
  eq,
  ilike,
  inArray,
  or,
  sql,
} from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import { AppError, ErrorCodes } from '@/types/domain';
import { getUserLocationScope } from '@/utils/locationScope';
import { ADDRESS_TYPE_CODES } from '@/constants/masterData';
import { BASELINE_QUESTION_IDS } from '@/constants/baselineQuestionIds';

import {
  // user tables
  userMasterInIndustreeDb,
  userProfileInIndustreeDb,
  userContactInIndustreeDb,
  userAddressInIndustreeDb,
  userEducationInIndustreeDb,
  userIncomeSecurityInIndustreeDb,
  userAgricultureInIndustreeDb,
  userIdentifierInIndustreeDb,
  // baseline tables
  baselineLinkedEntityInIndustreeDb,
  // lookup tables
  masterDataInIndustreeDb,
  masterDataTranslationInIndustreeDb,
  dataClassInIndustreeDb,
  locationCodesInIndustreeDb,
  gramPanchayatInIndustreeDb,
  villageMasterInIndustreeDb,
  projectInIndustreeDb,
  projectParticipantInIndustreeDb,
  projectTranslationInIndustreeDb,
  // question tables
  baselineQuestionInIndustreeDb,
  baselineQuestionTranslationInIndustreeDb,
  baselineFieldRequirementConfigInIndustreeDb,
} from '@/models/schema';

// ── baseline model imports ─────────────────────────────────────────────────
import { upsertBanking, getBanking, partialUpdateBanking } from '@/models/baseline/bankingModel';
import { upsertAssets, getAssets, partialUpdateAssets } from '@/models/baseline/assetsModel';
import { upsertIncome, getIncome, partialUpdateIncome } from '@/models/baseline/incomeModel';
import { upsertEducation, partialUpdateEducation } from '@/models/baseline/educationModel';
import { upsertAgriculture, getAgriculture, partialUpdateAgriculture } from '@/models/baseline/agricultureModel';
import {
  getDocuments,
  upsertDocument,
  checkAadhaarDuplication,
  partialUpsertDocument,
} from '@/models/baseline/documentModel';
import {
  upsertPlot,
  deletePlot,
  getPlotIds,
  getPlot,
  findPlotByName,
  partialUpdatePlot,
} from '@/models/baseline/plotModel';
import {
  getLinkedEntitiesByType,
  getLinkedEntitiesByTypeAndPlot,
  insertLinkedEntities,
  deactivateLinkedEntities,
  activateLinkedEntities,
  deactivateLinkedEntitiesByTypes,
  type LinkedEntityInput,
} from '@/models/baseline/linkedEntityModel';
import {
  getOtherText,
  insertOtherText,
  updateOtherText,
  upsertOtherText,
  type OtherTextItem,
} from '@/models/baseline/otherTextModel';
import type {
  UpdateAssetsInput,
  UpdateIncomeInput,
  UpdateLocationInput,
  UpdateAgricultureInput,
  UpdatePlotInput,
  UpdateBankingInput,
  UpdateDocumentsInput,
  BaselineFarmerListInput,
  BulkUpdateInput,
  BulkUpdateRow,
} from '@/types/schemas/baseline/baselineSchema';
import { toTitleCase } from '@/utils/toTitleCase';

// ═══════════════════════════════════════════════════════════════════════════
// § HELPERS
// ═══════════════════════════════════════════════════════════════════════════

type RefItem = { value: string; label: string; [key: string]: string };

/**
 * Fetch master-data records for a list of data-group codes, including
 * all active translations. Returns a Map keyed by group code.
 *
 * Single JOIN query — no N+1 problem.
 */
async function getRefDataByGroups(
  db: DbOrTx,
  groupCodes: string[],
): Promise<Map<string, RefItem[]>> {
  const translAlias = aliasedTable(masterDataTranslationInIndustreeDb, 'mdt');

  const rows = await db
    .select({
      id: masterDataInIndustreeDb.id,
      description: masterDataInIndustreeDb.description,
      groupCode: dataClassInIndustreeDb.code,
      langCode: translAlias.languageCode,
      langDesc: translAlias.description,
    })
    .from(masterDataInIndustreeDb)
    .innerJoin(dataClassInIndustreeDb, eq(dataClassInIndustreeDb.id, masterDataInIndustreeDb.refclass))
    .leftJoin(
      translAlias,
      and(
        eq(translAlias.masterdataId, masterDataInIndustreeDb.refDataCode),
        eq(translAlias.isactive, true),
      ),
    )
    .where(
      and(
        eq(masterDataInIndustreeDb.isactive, true),
        inArray(dataClassInIndustreeDb.code, groupCodes),
      ),
    );

  // Aggregate translations per masterData item
  const items = new Map<
    string,
    { id: string; label: string; groupCode: string; extra: Record<string, string> }
  >();

  for (const row of rows) {
    if (!items.has(row.id)) {
      items.set(row.id, { id: row.id, label: row.description ?? '', groupCode: row.groupCode ?? '', extra: {} });
    }
    if (row.langCode) {
      const rawLang = row.langCode.split('.')[1] ?? '';
      const langKey = rawLang === 'MAL' ? 'ML' : rawLang.substring(0, 2);
      items.get(row.id)!.extra[`label${langKey}`] = row.langDesc!;
    }
  }

  // Group by dataClass code, sort by value (as numeric string)
  const result = new Map<string, RefItem[]>();
  for (const item of items.values()) {
    const arr = result.get(item.groupCode) ?? [];
    arr.push({ value: item.id, label: item.label, ...item.extra });
    result.set(item.groupCode, arr);
  }
  for (const arr of result.values()) {
    arr.sort((a, b) => a.value.localeCompare(b.value));
  }
  return result;
}

/** Helper: pick a code from the map (returns [] if not found). */
function pick(map: Map<string, RefItem[]>, code: string): RefItem[] {
  return map.get(code) ?? [];
}

/** Convert land area from any unit to acres. */
async function convertLandToAcres(
  db: DbOrTx,
  landUnitMasterDataId: string,
  agriLand?: string | null,
  barrenLand?: string | null,
): Promise<{ acresId: string; agriLand: number | null; barrenLand: number | null }> {
  const RATES: Record<string, number> = {
    'LAND_UNIT.GUNTHA': 0.025,
    'LAND_UNIT.BIGHA': 0.33,
    'LAND_UNIT.PURA': 1.32,
    'LAND_UNIT.KANI': 0.330579,
    'LAND_UNIT.ACRE': 1,
    'LAND_UNIT.GANDA': 0.02,
  };

  const [unitRow] = await db
    .select({ refDataCode: masterDataInIndustreeDb.refDataCode })
    .from(masterDataInIndustreeDb)
    .where(eq(masterDataInIndustreeDb.id, landUnitMasterDataId))
    .limit(1);

  if (!unitRow) throw new AppError(ErrorCodes.NOT_FOUND, 404, `Land unit ${landUnitMasterDataId} not found`);

  const rate = RATES[unitRow.refDataCode!];
  if (!rate)
    throw new AppError(ErrorCodes.VALIDATION_ERROR, 400, `Unsupported land unit: ${unitRow.refDataCode}`);

  const [acresRow] = await db
    .select({ id: masterDataInIndustreeDb.id })
    .from(masterDataInIndustreeDb)
    .where(and(eq(masterDataInIndustreeDb.refDataCode, 'LAND_UNIT.ACRE'), eq(masterDataInIndustreeDb.isactive, true)))
    .limit(1);

  if (!acresRow) throw new AppError(ErrorCodes.NOT_FOUND, 404, 'LAND_UNIT.ACRE master record not found');

  const convert = (val: string | null | undefined) => {
    if (!val || val.trim() === '') return null;
    const n = parseFloat(val);
    if (isNaN(n)) throw new AppError(ErrorCodes.VALIDATION_ERROR, 400, `Invalid land value: ${val}`);
    return Number((n * rate).toFixed(3));
  };

  return {
    acresId: acresRow.id,
    agriLand: convert(agriLand),
    barrenLand: convert(barrenLand),
  };
}

// ═══════════════════════════════════════════════════════════════════════════
// § REQUIRED REF-DATA ENDPOINTS
// ═══════════════════════════════════════════════════════════════════════════

export async function getIncomeRefData(db: DbOrTx) {
  const codes = [
    'INCOME_SOURCE',
    'SELF_HELP_GROUP_MEMBER',
    'HOUSEHOLD_INCOME_ANNUAL',
    'WOMAN_FARMER_INCOME_ANNUAL',
    'RATION_CARD_COLOR',
  ];
  const m = await getRefDataByGroups(db, codes);
  return {
    incomeSource: pick(m, 'INCOME_SOURCE'),
    selfGroup: pick(m, 'SELF_HELP_GROUP_MEMBER'),
    incomeAll: pick(m, 'HOUSEHOLD_INCOME_ANNUAL'),
    incomeIndividual: pick(m, 'WOMAN_FARMER_INCOME_ANNUAL'),
    rationCardColor: pick(m, 'RATION_CARD_COLOR'),
  };
}

export async function getAssetsRefData(db: DbOrTx) {
  const codes = [
    'SMARTPHONE_ACCESS_OWNER',
    'HOUSEHOLD_ASSETS',
    'TOILET_ACCESS',
    'TOILET_TYPE',
    'HOUSE_TYPE',
    'DRINKING_WATER_SOURCE',
    'COOKING_FUEL_TYPE',
    'HOUSE_OWNERSHIP_STATUS',
  ];
  const m = await getRefDataByGroups(db, codes);
  return {
    smartPhoneAccess: pick(m, 'SMARTPHONE_ACCESS_OWNER'),
    houseHoldAssests: pick(m, 'HOUSEHOLD_ASSETS'),
    toiletAccess: pick(m, 'TOILET_ACCESS'),
    toiletType: pick(m, 'TOILET_TYPE'),
    houseType: pick(m, 'HOUSE_TYPE'),
    waterSource: pick(m, 'DRINKING_WATER_SOURCE'),
    fuel: pick(m, 'COOKING_FUEL_TYPE'),
    houseOwnerShip: pick(m, 'HOUSE_OWNERSHIP_STATUS'),
  };
}

export async function getLocationRefData(db: DbOrTx) {
  const codes = ['COMMUNITY_CASTE', 'EDUCATION_QUALIFICATION', 'MGNREGA_STATUS'];
  const m = await getRefDataByGroups(db, codes);
  return {
    casteData: pick(m, 'COMMUNITY_CASTE'),
    educationData: pick(m, 'EDUCATION_QUALIFICATION'),
    mgnregaStatusData: pick(m, 'MGNREGA_STATUS'),
  };
}

export async function getAgricultureRefData(db: DbOrTx) {
  const codes = [
    'LAND_UNIT',
    'LIVESTOCK_OWNERSHIP',
    'LIVESTOCK_TYPE',
    'MAJOR_CROPS',
    'CROPS_CEREALS_GRAINS',
    'CROPS_PULSES_LEGUMES',
    'CROPS_MILLETS',
    'CROPS_OILSEEDS',
    'CROPS_FRUITS',
    'CROPS_VEGETABLES',
    'CROPS_CASH',
    'CROPS_PLANTATION',
    'AGRICULTURE_MACHINERY_TOOLS',
    'CROPS_SPICES',
  ];
  const m = await getRefDataByGroups(db, codes);
  return {
    landUnit: pick(m, 'LAND_UNIT'),
    haveLiveStock: pick(m, 'LIVESTOCK_OWNERSHIP'),
    liveStockType: pick(m, 'LIVESTOCK_TYPE'),
    majorlyCrops: pick(m, 'MAJOR_CROPS'),
    cerlyGrains: pick(m, 'CROPS_CEREALS_GRAINS'),
    pulsesLegumes: pick(m, 'CROPS_PULSES_LEGUMES'),
    millets: pick(m, 'CROPS_MILLETS'),
    oilSeeds: pick(m, 'CROPS_OILSEEDS'),
    fruits: pick(m, 'CROPS_FRUITS'),
    vegetables: pick(m, 'CROPS_VEGETABLES'),
    cashCrop: pick(m, 'CROPS_CASH'),
    spices: pick(m, 'CROPS_SPICES'),
    plantationCrops: pick(m, 'CROPS_PLANTATION'),
    machineTools: pick(m, 'AGRICULTURE_MACHINERY_TOOLS'),
  };
}

export async function getPlotRefData(db: DbOrTx) {
  const codes = [
    'BAMBOO_LAND_PREVIOUS_CROPS',
    'AGRICULTURE_FERTILIZER_TYPE',
    'FERTILIZER_CHEMICAL',
    'FERTILIZER_ORGANIC_MANURE',
    'AGRICULTURE_PESTICIDE_TYPE',
    'PESTICIDE_CHEMICAL',
    'PESTICIDE_BOTANICAL',
    'BASELINE_DISTANCE_PLANTATION_TO_HOME_KM',
    'BASELINE_FARMER_LANDHOLDER_RELATIONSHIP',
    'BAMBOO_LAND_TYPE',
    'LAND_OWNERSHIP_TYPE',
  ];
  const m = await getRefDataByGroups(db, codes);
  return {
    previouslyCultivated: pick(m, 'BAMBOO_LAND_PREVIOUS_CROPS'),
    fertilzerType: pick(m, 'AGRICULTURE_FERTILIZER_TYPE'),
    fertilizerChemical: pick(m, 'FERTILIZER_CHEMICAL'),
    organicmanure: pick(m, 'FERTILIZER_ORGANIC_MANURE'),
    pesticideType: pick(m, 'AGRICULTURE_PESTICIDE_TYPE'),
    pesticideChemical: pick(m, 'PESTICIDE_CHEMICAL'),
    botanical: pick(m, 'PESTICIDE_BOTANICAL'),
    distance: pick(m, 'BASELINE_DISTANCE_PLANTATION_TO_HOME_KM'),
    relationshipWithLandholder: pick(m, 'BASELINE_FARMER_LANDHOLDER_RELATIONSHIP'),
    landType: pick(m, 'BAMBOO_LAND_TYPE'),
    typeOfLandOwnerShip: pick(m, 'LAND_OWNERSHIP_TYPE'),
  };
}

// ═══════════════════════════════════════════════════════════════════════════
// § GET SECTION DATA
// ═══════════════════════════════════════════════════════════════════════════

export async function getIncomeData(db: DbOrTx, candidateId: string) {
  const income = await getIncome(db, candidateId);
  if (!income) return null;

  // Source-of-income multi-select (entityType 6030796)
  const sourcerIncomeData = await getLinkedEntitiesByType(db, '6030796', candidateId);

  return { ...income, sourcerIncomeData };
}

export async function getAssetsData(db: DbOrTx, candidateId: string) {
  const [assets, fuelUsed, houseHoldAssests, waterSource] = await Promise.all([
    getAssets(db, candidateId),
    getLinkedEntitiesByType(db, '6030790', candidateId),
    getLinkedEntitiesByType(db, '6030786', candidateId),
    getLinkedEntitiesByType(db, '6030789', candidateId),
  ]);

  const [otherWaterSource, otherStay] = await Promise.all([
    getOtherText(db, '9a2c3637-b8a7-45f3-a759-c79d12c1d371', candidateId),
    getOtherText(db, 'db1835f3-af90-49b5-9225-1fdbff7831f1', candidateId),
  ]);

  return {
    ...(assets ?? {}),
    fuelUsed,
    houseHoldAssests,
    waterSource,
    otherWaterSource: otherWaterSource[0] ?? null,
    otherStay: otherStay[0] ?? null,
  };
}

export async function getLocationData(db: DbOrTx, candidateId: string) {
  const mgnregaAlias = aliasedTable(masterDataInIndustreeDb, 'mngregaAlias');
  const educationAlias = aliasedTable(masterDataInIndustreeDb, 'educationAlias');

  const rows = await db
    .select({
      educationId: userEducationInIndustreeDb.id,
      education: userEducationInIndustreeDb.education,
      educationLabel: educationAlias.description,
      profileId: userProfileInIndustreeDb.id,
      baselineMonth: userProfileInIndustreeDb.baselineMonth,
      dob: userProfileInIndustreeDb.dateofbirth,
      caste: userProfileInIndustreeDb.caste,
      casteLabel: masterDataInIndustreeDb.description,
      mgnregaStatus: userProfileInIndustreeDb.mgnregaStatus,
      mgnregaStatusLabel: mgnregaAlias.description,
      age: userProfileInIndustreeDb.age,
    })
    .from(userProfileInIndustreeDb)
    .leftJoin(userEducationInIndustreeDb, eq(userEducationInIndustreeDb.userid, userProfileInIndustreeDb.userid))
    .leftJoin(mgnregaAlias, eq(mgnregaAlias.id, userProfileInIndustreeDb.mgnregaStatus))
    .leftJoin(educationAlias, eq(educationAlias.id, userEducationInIndustreeDb.education))
    .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, userProfileInIndustreeDb.caste))
    .where(eq(userProfileInIndustreeDb.userid, candidateId));

  if (!rows.length)
    throw new AppError(ErrorCodes.NOT_FOUND, 404, `User ${candidateId} does not have a complete profile`);

  return rows[0];
}

export async function getAgricultureData(db: DbOrTx, candidateId: string) {
  const agri = await getAgriculture(db, candidateId);
  if (!agri) return null;

  const [whichLiveStock, majorityCultivated, cereals, pulses, millets, oilSeeds,
    fruits, vegetables, cashCrops, spices, plantation, machineTools, otherLiveStock] =
    await Promise.all([
      getLinkedEntitiesByType(db, '6030800', candidateId),
      getLinkedEntitiesByType(db, '6030801', candidateId),
      getLinkedEntitiesByType(db, '6030802', candidateId),
      getLinkedEntitiesByType(db, '6030803', candidateId),
      getLinkedEntitiesByType(db, '6030804', candidateId),
      getLinkedEntitiesByType(db, '6030805', candidateId),
      getLinkedEntitiesByType(db, '6030806', candidateId),
      getLinkedEntitiesByType(db, '6030807', candidateId),
      getLinkedEntitiesByType(db, '6030808', candidateId),
      getLinkedEntitiesByType(db, '6030809', candidateId),
      getLinkedEntitiesByType(db, '6030810', candidateId),
      getLinkedEntitiesByType(db, '6030811', candidateId),
      getOtherText(db, BASELINE_QUESTION_IDS.otherLiveStock, candidateId),
    ]);

  // Sanitise NaN strings coming from old data
  const clean = (v: any) => (v && v !== 'NaN' ? v : null);

  return {
    ...agri,
    agriLandHold: clean(agri.agriLandHold),
    barrenLand: clean(agri.barrenLand),
    landHolding: clean(agri.landHolding),
    whichLiveStockData: whichLiveStock,
    majorityCultivatedCropsData: majorityCultivated,
    cereals, pulses, millets, oilSeeds, fruits, vegetables,
    crashCrops: cashCrops, spices, plantation, machineTools,
    otherLiveStock: otherLiveStock[0] ?? null,
  };
}

export async function getPlotsData(db: DbOrTx, candidateId: string, plotId: string) {
  const plot = await getPlot(db, candidateId, plotId);
  if (!plot) return null;

  const [otherFertilizer, otherPesticides, botanicalExtracts, chemicals,
    typesOfFertilizer, chemicalType, pesticides, organicManure] =
    await Promise.all([
      getOtherText(db, BASELINE_QUESTION_IDS.otherFertilizerUsed, candidateId, plotId),
      getOtherText(db, BASELINE_QUESTION_IDS.otherPesticideUsed, candidateId, plotId),
      getLinkedEntitiesByTypeAndPlot(db, '6030819', candidateId, plotId),
      getLinkedEntitiesByTypeAndPlot(db, '6030818', candidateId, plotId),
      getLinkedEntitiesByTypeAndPlot(db, '6030814', candidateId, plotId),
      getLinkedEntitiesByTypeAndPlot(db, '6030815', candidateId, plotId),
      getLinkedEntitiesByTypeAndPlot(db, '6030817', candidateId, plotId),
      getLinkedEntitiesByTypeAndPlot(db, '6030816', candidateId, plotId),
    ]);

  return {
    ...plot,
    otherFertilizerUsed: otherFertilizer[0] ?? null,
    otherPesticidesUsed: otherPesticides[0] ?? null,
    botanicalExtracts,
    chemicalsData: chemicals,
    typesOfFertilizer,
    chemicalType,
    pesticides,
    organicManure,
  };
}

export async function getNumberOfPlotsData(db: DbOrTx, candidateId: string) {
  const plots = await getPlotIds(db, candidateId);
  return {
    candidateId,
    plotIds: plots.map((p) => p.id),
    plots:   plots.map((p) => ({ id: p.id, plotName: p.plotName ?? `Plot ${plots.indexOf(p) + 1}` })),
  };
}

export async function getBankingData(db: DbOrTx, candidateId: string) {
  return getBanking(db, candidateId);
}

export async function getDocumentsData(db: DbOrTx, candidateId: string) {
  const [docs, mgnregaStatus] = await Promise.all([
    getDocuments(db, candidateId),
    db
      .select({ id: userProfileInIndustreeDb.id })
      .from(userProfileInIndustreeDb)
      .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, userProfileInIndustreeDb.mgnregaStatus))
      .where(
        and(
          eq(masterDataInIndustreeDb.refDataCode, 'MGNREGA_STATUS.YES'),
          eq(userProfileInIndustreeDb.isactive, true),
          eq(userProfileInIndustreeDb.userid, candidateId),
        ),
      ),
  ]);

  return {
    document: docs.map((d, i) => ({ ...d, id: String(i + 1) })),
    mgnregaStatus: mgnregaStatus.length > 0,
  };
}

export async function getFarmerProfile(db: DbOrTx, candidateId: string) {
  const [masterRow, projectRows, contactRows, profileRows] = await Promise.all([
    db
      .select({ producerId: userMasterInIndustreeDb.usersystemid })
      .from(userMasterInIndustreeDb)
      .where(eq(userMasterInIndustreeDb.id, candidateId)),
    db
      .select({ id: projectInIndustreeDb.id, project: projectInIndustreeDb.projectname })
      .from(projectParticipantInIndustreeDb)
      .leftJoin(projectInIndustreeDb, eq(projectInIndustreeDb.id, projectParticipantInIndustreeDb.project))
      .leftJoin(userMasterInIndustreeDb, eq(projectParticipantInIndustreeDb.user, userMasterInIndustreeDb.id))
      .where(eq(userMasterInIndustreeDb.id, candidateId)),
    db
      .select({ phone: userContactInIndustreeDb.value })
      .from(userContactInIndustreeDb)
      .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, userContactInIndustreeDb.userContactType))
      .where(
        and(
          eq(userContactInIndustreeDb.userMaster, candidateId),
          eq(masterDataInIndustreeDb.refDataCode, 'CONTACT_TYPE.MOBILE'),
        ),
      ),
    db
      .select({
        firstName: userProfileInIndustreeDb.firstname,
        userLevel: userProfileInIndustreeDb.userLevel,
        userGender: userProfileInIndustreeDb.gender,
        mbt: locationCodesInIndustreeDb.mbt,
        mbtCode: locationCodesInIndustreeDb.mbtcode,
        mbtId: locationCodesInIndustreeDb.id,
        village: userAddressInIndustreeDb.village,
        panchayath: userAddressInIndustreeDb.panchayat,
        villageLabel: villageMasterInIndustreeDb.name,
        panchayathLabel: gramPanchayatInIndustreeDb.name,
        genderLabel: masterDataInIndustreeDb.description,
      })
      .from(userProfileInIndustreeDb)
      .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, userProfileInIndustreeDb.gender))
      .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userProfileInIndustreeDb.userid))
      .leftJoin(gramPanchayatInIndustreeDb, eq(gramPanchayatInIndustreeDb.id, userAddressInIndustreeDb.panchayat))
      .leftJoin(villageMasterInIndustreeDb, eq(villageMasterInIndustreeDb.id, userAddressInIndustreeDb.village))
      .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
      .where(eq(userProfileInIndustreeDb.userid, candidateId)),
  ]);

  if (!profileRows.length) return null;
  const p = profileRows[0];

  return {
    firstname: p.firstName,
    userLevel: p.userLevel,
    gender: p.userGender,
    genderLabel: p.genderLabel,
    project: projectRows[0]?.id ?? null,
    projectlabel: projectRows[0]?.project ?? null,
    mbt: p.mbtCode,
    mbtLabel: p.mbt,
    mbtId: p.mbtId,
    village: p.village,
    villageLabel: p.villageLabel,
    panchayat: p.panchayath,
    panchayathLabel: p.panchayathLabel,
    producerId: masterRow[0]?.producerId ?? null,
    phone: contactRows[0]?.phone ?? null,
  };
}

export async function getFarmerDetails(db: DbOrTx, candidateId: string) {
  const [profile, location, income, assets, agriculture, banking, numberOfPlots, documents] =
    await Promise.all([
      getFarmerProfile(db, candidateId).catch(() => null),
      getLocationData(db, candidateId).catch(() => null),
      getIncomeData(db, candidateId).catch(() => null),
      getAssetsData(db, candidateId).catch(() => null),
      getAgricultureData(db, candidateId).catch(() => null),
      getBankingData(db, candidateId).catch(() => null),
      getNumberOfPlotsData(db, candidateId).catch(() => null),
      getDocumentsData(db, candidateId).catch(() => null),
    ]);

  // Fetch core farmer row
  const genderAlias = aliasedTable(masterDataInIndustreeDb, 'genderAlias');
  const stateAlias = aliasedTable(masterDataInIndustreeDb, 'stateAlias');
  const districtAlias = aliasedTable(masterDataInIndustreeDb, 'districtAlias');

  const farmers = await db
    .select({
      id: userMasterInIndustreeDb.id,
      firstname: userProfileInIndustreeDb.firstname,
      gender: userProfileInIndustreeDb.gender,
      genderLabel: genderAlias.description,
      state: userAddressInIndustreeDb.state,
      stateLabel: stateAlias.description,
      district: userAddressInIndustreeDb.district,
      districtLabel: districtAlias.description,
      phone: userContactInIndustreeDb.value,
      createdtime: userMasterInIndustreeDb.createdDateTime,
      address: userAddressInIndustreeDb.addressLine1,
      familyMembers: userIncomeSecurityInIndustreeDb.totalFamilyMembers,
      totalLand: userAgricultureInIndustreeDb.totalLand,
      producerId: userMasterInIndustreeDb.usersystemid,
      dob: userProfileInIndustreeDb.dateofbirth,
      pincode: userAddressInIndustreeDb.pincode,
      panchayath: gramPanchayatInIndustreeDb.name,
      village: villageMasterInIndustreeDb.name,
      mbt: locationCodesInIndustreeDb.mbt,
      block: locationCodesInIndustreeDb.block,
      agriLand: userAgricultureInIndustreeDb.agriLand,
      barrenLand: userAgricultureInIndustreeDb.barrenLand,
      isActive: userMasterInIndustreeDb.isActive,
    })
    .from(userMasterInIndustreeDb)
    .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userMasterInIndustreeDb.id))
    .leftJoin(userProfileInIndustreeDb, eq(userProfileInIndustreeDb.userid, userMasterInIndustreeDb.id))
    .leftJoin(userContactInIndustreeDb, eq(userContactInIndustreeDb.userMaster, userMasterInIndustreeDb.id))
    .leftJoin(userAgricultureInIndustreeDb, eq(userAgricultureInIndustreeDb.userId, userMasterInIndustreeDb.id))
    .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userMasterInIndustreeDb.id))
    .leftJoin(villageMasterInIndustreeDb, eq(userAddressInIndustreeDb.village, villageMasterInIndustreeDb.id))
    .leftJoin(gramPanchayatInIndustreeDb, eq(userAddressInIndustreeDb.panchayat, gramPanchayatInIndustreeDb.id))
    .leftJoin(genderAlias, eq(genderAlias.id, userProfileInIndustreeDb.gender))
    .leftJoin(stateAlias, eq(stateAlias.id, userAddressInIndustreeDb.state))
    .leftJoin(districtAlias, eq(districtAlias.id, userAddressInIndustreeDb.district))
    .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, userProfileInIndustreeDb.location))
    .where(eq(userMasterInIndustreeDb.id, candidateId))
    .limit(1);

  if (!farmers.length) throw new AppError(ErrorCodes.NOT_FOUND, 404, `Farmer ${candidateId} not found`);
  const f = farmers[0];

  const [aadharRows, sourcerIncome, majorityCrops] = await Promise.all([
    db
      .select({ number: userIdentifierInIndustreeDb.identifiernumber })
      .from(userIdentifierInIndustreeDb)
      .where(
        and(
          eq(userIdentifierInIndustreeDb.userid, candidateId),
          ilike(userIdentifierInIndustreeDb.useridentifiertype, 'DOCUMENT_TYPE.AADHAAR'),
        ),
      ),
    db
      .select({ label: masterDataInIndustreeDb.description })
      .from(baselineLinkedEntityInIndustreeDb)
      .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, baselineLinkedEntityInIndustreeDb.entityValue))
      .where(
        and(
          eq(baselineLinkedEntityInIndustreeDb.entityType, '6030796'),
          eq(baselineLinkedEntityInIndustreeDb.userId, candidateId),
        ),
      ),
    db
      .select({ label: masterDataInIndustreeDb.description })
      .from(baselineLinkedEntityInIndustreeDb)
      .leftJoin(masterDataInIndustreeDb, eq(masterDataInIndustreeDb.id, baselineLinkedEntityInIndustreeDb.entityValue))
      .where(
        and(
          eq(baselineLinkedEntityInIndustreeDb.entityType, '6030765'),
          eq(baselineLinkedEntityInIndustreeDb.userId, candidateId),
        ),
      ),
  ]);

  return {
    id: f.id,
    firstname: f.firstname,
    gender: f.gender,
    genderLabel: f.genderLabel,
    state: f.state,
    stateLabel: f.stateLabel,
    district: f.district,
    districtLabel: f.districtLabel,
    phone: f.phone,
    createdtime: f.createdtime,
    address: f.address,
    familyMembers: String(f.familyMembers ?? ''),
    totalLand: f.totalLand,
    addhar: aadharRows[0]?.number ?? null,
    producerId: f.producerId,
    dob: f.dob,
    pincode: f.pincode,
    panchayath: f.panchayath,
    village: f.village,
    mbt: f.mbt,
    block: f.block,
    agriLand: f.agriLand,
    barrenLand: f.barrenLand,
    isActive: f.isActive,
    sourcerIncomeData: sourcerIncome.map((d) => d.label),
    majorityCultivatedCropsData: majorityCrops.map((d) => d.label),
    profile,
    location,
    income,
    assets,
    agriculture,
    banking,
    numberOfPlots,
    documents,
  };
}

// ═══════════════════════════════════════════════════════════════════════════
// § UPDATE SECTION SERVICES
// ═══════════════════════════════════════════════════════════════════════════

export async function updateBankingService(
  db: DbOrTx,
  input: UpdateBankingInput,
  userInfo: UserInfo,
) {
  const id = await upsertBanking(db, input.candidateId, input, userInfo);
  return { id, message: 'Producer banking details updated successfully' };
}

export async function updateAssetsService(
  db: DbOrTx,
  input: UpdateAssetsInput,
  userInfo: UserInfo,
) {
  return db.transaction(async (tsx) => {
    const assestId = await upsertAssets(tsx, input.candidateId, input, userInfo);

    // Split other texts into creates/updates
    const create: OtherTextItem[] = [];
    const update: OtherTextItem[] = [];
    for (const obj of input.otherTexts ?? []) {
      (obj.id ? update : create).push(obj);
    }
    await Promise.all([
      create.length ? insertOtherText(tsx, create, input.candidateId, userInfo) : Promise.resolve(),
      update.length ? updateOtherText(tsx, update, userInfo) : Promise.resolve(),
    ]);

    if (input.addNewMultiSelect?.length)
      await insertLinkedEntities(tsx, input.addNewMultiSelect as LinkedEntityInput[], input.candidateId, userInfo);
    if (input.inactiveMultiSelect?.length)
      await deactivateLinkedEntities(tsx, input.inactiveMultiSelect, userInfo.userId);
    if (input.activeMultiSelect?.length)
      await activateLinkedEntities(tsx, input.activeMultiSelect, userInfo.userId);

    return { assestId, candidateId: input.candidateId };
  });
}

export async function updateLocationService(
  db: DbOrTx,
  input: UpdateLocationInput,
  userInfo: UserInfo,
) {
  return db.transaction(async (tsx) => {
    const [educationId, profileRows] = await Promise.all([
      upsertEducation(tsx, input.candidateId, input.education, userInfo),
      db
        .select({ id: userProfileInIndustreeDb.id })
        .from(userProfileInIndustreeDb)
        .where(eq(userProfileInIndustreeDb.userid, input.candidateId)),
    ]);

    await tsx
      .update(userProfileInIndustreeDb)
      .set({
        caste: input.caste ?? null,
        baselineMonth: input.baselineMonth ? new Date(input.baselineMonth).toISOString() : null,
        dateofbirth: input.dob,
        updateduser: userInfo.userId,
        age: input.age,
        mgnregaStatus: input.mgnregaStatus,
        updateddatetime: sql`now()`,
      } as any)
      .where(eq(userProfileInIndustreeDb.id, profileRows[0].id));

    return { candidateId: input.candidateId, educationId, profileId: profileRows[0].id };
  });
}

export async function updateIncomeService(
  db: DbOrTx,
  input: UpdateIncomeInput,
  userInfo: UserInfo,
) {
  return db.transaction(async (tsx) => {
    const incomeId = await upsertIncome(tsx, input.candidateId, input, userInfo);

    if (input.addNewMultiSelect?.length)
      await insertLinkedEntities(tsx, input.addNewMultiSelect as LinkedEntityInput[], input.candidateId, userInfo);
    if (input.inactiveMultiSelect?.length)
      await deactivateLinkedEntities(tsx, input.inactiveMultiSelect, userInfo.userId);
    if (input.activeMultiSelect?.length)
      await activateLinkedEntities(tsx, input.activeMultiSelect, userInfo.userId);

    return { incomeId, candidateId: input.candidateId };
  });
}

export async function updateDocumentsService(
  db: DbOrTx,
  input: UpdateDocumentsInput,
  userInfo: UserInfo,
) {
  const errors: string[] = [];

  await db.transaction(async (tsx) => {
    for (const doc of input.document) {
      if (doc.docType === 'DOCUMENT_TYPE.AADHAAR') {
        try {
          await checkAadhaarDuplication(tsx, doc.docNumber, input.candidateId);
        } catch (e: any) {
          errors.push(e.message);
          continue;
        }
      }
      await upsertDocument(tsx, input.candidateId, doc, userInfo);
    }
  });

  if (errors.length > 0)
    throw new AppError(ErrorCodes.DUPLICATE_ENTRY, 409, errors[0]);

  return { candidateId: input.candidateId };
}

export async function updateAgricultureService(
  db: DbOrTx,
  input: UpdateAgricultureInput,
  userInfo: UserInfo,
) {
  return db.transaction(async (tsx) => {
    // Land unit conversion if provided
    let landUnit = input.landUnit ?? null;
    let agriLand: number | null = null;
    let barrenLand: number | null = null;

    if (input.landUnit && (input.totalAgricultureLandHolding || input.totalBarrenLand)) {
      const conv = await convertLandToAcres(
        tsx,
        input.landUnit,
        input.totalAgricultureLandHolding,
        input.totalBarrenLand,
      );
      landUnit = conv.acresId;
      agriLand = conv.agriLand;
      barrenLand = conv.barrenLand;
    } else {
      agriLand = input.totalAgricultureLandHolding ? parseFloat(input.totalAgricultureLandHolding) : null;
      barrenLand = input.totalBarrenLand ? parseFloat(input.totalBarrenLand) : null;
    }

    const agricultureId = await upsertAgriculture(
      tsx,
      input.candidateId,
      { landUnit, agriLand, barrenLand, hasLivestock: input.accessToLiveStack },
      userInfo,
    );

    const create: OtherTextItem[] = [];
    const update: OtherTextItem[] = [];
    for (const obj of input.otherTexts ?? []) {
      (obj.id ? update : create).push(obj);
    }
    await Promise.all([
      create.length ? insertOtherText(tsx, create, input.candidateId, userInfo) : Promise.resolve(),
      update.length ? updateOtherText(tsx, update, userInfo) : Promise.resolve(),
    ]);

    if (input.addNewMultiSelect?.length)
      await insertLinkedEntities(tsx, input.addNewMultiSelect as LinkedEntityInput[], input.candidateId, userInfo);
    if (input.inactiveMultiSelect?.length)
      await deactivateLinkedEntities(tsx, input.inactiveMultiSelect, userInfo.userId);
    if (input.activeMultiSelect?.length)
      await activateLinkedEntities(tsx, input.activeMultiSelect, userInfo.userId);

    return { candidateId: input.candidateId, agricultureId };
  });
}

export async function updatePlotService(
  db: DbOrTx,
  input: UpdatePlotInput,
  userInfo: UserInfo,
) {
  return db.transaction(async (tsx) => {
    const plotId = await upsertPlot(tsx, { ...input }, userInfo);

    const create: OtherTextItem[] = [];
    const update: OtherTextItem[] = [];
    for (const obj of input.otherTexts ?? []) {
      (obj.id ? update : create).push(obj);
    }
    await Promise.all([
      create.length ? insertOtherText(tsx, create, input.candidateId, userInfo, plotId) : Promise.resolve(),
      update.length ? updateOtherText(tsx, update, userInfo) : Promise.resolve(),
    ]);

    if (input.addNewMultiSelect?.length) {
      const entries = (input.addNewMultiSelect as LinkedEntityInput[]).map((d) => ({
        ...d,
        plotid: d.plotid ?? (d.section === 'plot' ? plotId : null),
      }));
      await insertLinkedEntities(tsx, entries, input.candidateId, userInfo);
    }
    if (input.inactiveMultiSelect?.length)
      await deactivateLinkedEntities(tsx, input.inactiveMultiSelect, userInfo.userId);
    if (input.activeMultiSelect?.length)
      await activateLinkedEntities(tsx, input.activeMultiSelect, userInfo.userId);

    return { plotId, candidateId: input.candidateId };
  });
}

export async function deletePlotService(
  db: DbOrTx,
  plotId: string,
  userInfo: UserInfo,
) {
  // Soft-delete linked entities first, then the plot
  await db
    .update(baselineLinkedEntityInIndustreeDb)
    .set({ isactive: false, updateduser: userInfo.userId, updateddatetime: sql`now()` } as any)
    .where(eq(baselineLinkedEntityInIndustreeDb.plotid, plotId));

  await deletePlot(db, plotId, userInfo);
  return { message: 'Successfully deleted Plot' };
}

// ═══════════════════════════════════════════════════════════════════════════
// § BASELINE FARMER LIST  (for report table)
// ═══════════════════════════════════════════════════════════════════════════

export async function getBaselineFarmerList(db: DbOrTx, input: BaselineFarmerListInput) {
  const refAlias1 = aliasedTable(masterDataInIndustreeDb, 'genderRefAlias');
  const refAlias2 = aliasedTable(masterDataInIndustreeDb, 'contactTypeAlias');
  const refAlias3 = aliasedTable(masterDataInIndustreeDb, 'userTypeAlias');
  const refAlias4 = aliasedTable(masterDataInIndustreeDb, 'stateAlias');
  const refAlias5 = aliasedTable(masterDataInIndustreeDb, 'districtAlias');
  const refAlias6 = aliasedTable(masterDataInIndustreeDb, 'incomeAlias');

  const conditions: any[] = [
    or(
      eq(refAlias2.refDataCode, 'CONTACT_TYPE.MOBILE'),
      eq(userAddressInIndustreeDb.userAddressType, ADDRESS_TYPE_CODES.CORRESPONDENCE.id),
    ),
    eq(refAlias3.refDataCode, 'USER_TYPE.CANDIDATE'),
  ];

  if (input.state && input.state !== 'all') conditions.push(eq(userAddressInIndustreeDb.state, input.state));
  if (input.district && input.district !== 'all') conditions.push(eq(userAddressInIndustreeDb.district, input.district));
  if (input.block && input.block !== 'all') conditions.push(eq(userAddressInIndustreeDb.taluk, input.block));
  if (input.mbt && input.mbt !== 'all') conditions.push(eq(locationCodesInIndustreeDb.id, input.mbt));
  if (input.panchayath && input.panchayath !== 'all') conditions.push(eq(userAddressInIndustreeDb.panchayat, input.panchayath));
  if (input.village && input.village !== 'all') conditions.push(eq(userAddressInIndustreeDb.village, input.village));
  if (input.gender && input.gender !== 'all') conditions.push(eq(userProfileInIndustreeDb.gender, input.gender));

  const farmers = await db
    .select({
      id: userMasterInIndustreeDb.id,
      farmerName: userProfileInIndustreeDb.firstname,
      farmerId: userMasterInIndustreeDb.usersystemid,
      gender: refAlias1.description,
      baselineMonth: userProfileInIndustreeDb.baselineMonth,
      age: userProfileInIndustreeDb.dateofbirth,
      contactNo: userContactInIndustreeDb.value,
      income: refAlias6.id,
      incomeLabel: refAlias6.description,
      state: userAddressInIndustreeDb.state,
      stateLabel: refAlias4.description,
      district: userAddressInIndustreeDb.district,
      districtLabel: refAlias5.description,
      block: userAddressInIndustreeDb.taluk,
      blockLabel: locationCodesInIndustreeDb.block,
      mbt: locationCodesInIndustreeDb.id,
      mbtLabel: locationCodesInIndustreeDb.mbt,
      village: userAddressInIndustreeDb.village,
      villageLabel: villageMasterInIndustreeDb.name,
      panchayath: userAddressInIndustreeDb.panchayat,
      panchayathLabel: gramPanchayatInIndustreeDb.name,
      project: projectInIndustreeDb.id,
      projectLabel: projectInIndustreeDb.projectname,
      isActive: userMasterInIndustreeDb.isActive,
      createdtime: userMasterInIndustreeDb.createdDateTime,
    })
    .from(userMasterInIndustreeDb)
    .leftJoin(userProfileInIndustreeDb, eq(userProfileInIndustreeDb.userid, userMasterInIndustreeDb.id))
    .leftJoin(userContactInIndustreeDb, eq(userContactInIndustreeDb.userMaster, userMasterInIndustreeDb.id))
    .leftJoin(userAddressInIndustreeDb, eq(userAddressInIndustreeDb.userMaster, userMasterInIndustreeDb.id))
    .leftJoin(villageMasterInIndustreeDb, eq(villageMasterInIndustreeDb.id, userAddressInIndustreeDb.village))
    .leftJoin(gramPanchayatInIndustreeDb, eq(gramPanchayatInIndustreeDb.id, userAddressInIndustreeDb.panchayat))
    .leftJoin(locationCodesInIndustreeDb, eq(userProfileInIndustreeDb.location, locationCodesInIndustreeDb.id))
    .leftJoin(userIncomeSecurityInIndustreeDb, eq(userIncomeSecurityInIndustreeDb.userId, userMasterInIndustreeDb.id))
    .leftJoin(projectParticipantInIndustreeDb, eq(projectParticipantInIndustreeDb.user, userMasterInIndustreeDb.id))
    .leftJoin(projectInIndustreeDb, eq(projectInIndustreeDb.id, projectParticipantInIndustreeDb.project))
    .leftJoin(refAlias1, eq(refAlias1.id, userProfileInIndustreeDb.gender))
    .leftJoin(refAlias2, eq(refAlias2.id, userContactInIndustreeDb.userContactType))
    .leftJoin(refAlias3, eq(refAlias3.id, userMasterInIndustreeDb.userType))
    .leftJoin(refAlias4, eq(refAlias4.id, userAddressInIndustreeDb.state))
    .leftJoin(refAlias5, eq(refAlias5.id, userAddressInIndustreeDb.district))
    .leftJoin(refAlias6, eq(refAlias6.id, userIncomeSecurityInIndustreeDb.totalHouseholdIncome))
    .where(and(...conditions))
    .orderBy(desc(userMasterInIndustreeDb.createdDateTime));

  return farmers.map((farmer) => ({
    ...farmer,
    age: farmer.age ? calcAge(farmer.age) : null,
    baselineMonth: farmer.baselineMonth ? formatMonthYear(farmer.baselineMonth) : null,
  }));
}

function calcAge(dob: string): number {
  const birth = new Date(dob);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age--;
  return age;
}

function formatMonthYear(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.toLocaleString('default', { month: 'short' })}, ${d.getFullYear()}`;
}

// ═══════════════════════════════════════════════════════════════════════════
// § MOBILE REFRESH
// ═══════════════════════════════════════════════════════════════════════════

const ALL_REFDATA_CODES = [
  'GENDER', 'FARMER_STATUS', 'EDUCATION_CATEGORY',
  'INCOME_SOURCE', 'SELF_HELP_GROUP_MEMBER', 'HOUSEHOLD_INCOME_ANNUAL',
  'WOMAN_FARMER_INCOME_ANNUAL', 'RATION_CARD_COLOR',
  'SMARTPHONE_ACCESS_OWNER', 'HOUSEHOLD_ASSETS', 'TOILET_ACCESS',
  'TOILET_TYPE', 'HOUSE_TYPE', 'DRINKING_WATER_SOURCE', 'COOKING_FUEL_TYPE',
  'HOUSE_OWNERSHIP_STATUS', 'COMMUNITY_CASTE', 'EDUCATION_QUALIFICATION',
  'LAND_UNIT', 'LIVESTOCK_OWNERSHIP', 'LIVESTOCK_TYPE', 'MAJOR_CROPS',
  'CROPS_CEREALS_GRAINS', 'CROPS_PULSES_LEGUMES', 'CROPS_MILLETS',
  'CROPS_OILSEEDS', 'CROPS_FRUITS', 'CROPS_VEGETABLES', 'CROPS_CASH',
  'CROPS_PLANTATION', 'AGRICULTURE_MACHINERY_TOOLS', 'CROPS_SPICES',
  'BAMBOO_LAND_PREVIOUS_CROPS', 'AGRICULTURE_FERTILIZER_TYPE',
  'FERTILIZER_CHEMICAL', 'FERTILIZER_ORGANIC_MANURE',
  'AGRICULTURE_PESTICIDE_TYPE', 'PESTICIDE_CHEMICAL', 'PESTICIDE_BOTANICAL',
  'BASELINE_DISTANCE_PLANTATION_TO_HOME_KM',
  'BASELINE_FARMER_LANDHOLDER_RELATIONSHIP', 'BAMBOO_LAND_TYPE',
  'MGNREGA_STATUS', 'LAND_OWNERSHIP_TYPE',
];

/** Build the full baseline ref-data bundle for mobile app refresh. */
export async function getAllBaselineRefData(db: DbOrTx, userInfo: UserInfo) {
  const scope = await getUserLocationScope(db, userInfo);

  // All ref data in one query
  const [refMap, projects, locationCodes, villages, panchayaths] = await Promise.all([
    getRefDataByGroups(db, ALL_REFDATA_CODES),
    getProjectsWithTranslations(db, userInfo),
    getLocationCodes(db, scope),
    getVillages(db, scope),
    getPanchayats(db, scope),
  ]);

  // Build location form lists from locationCodes dedup
  const statesForForm = dedupMap(locationCodes, (lc) => lc.state, (lc) => ({
    label: lc.state, value: lc.statecode,
  }));
  const districtsForForm = dedupMap(locationCodes, (lc) => `${lc.district}-${lc.districtcode}`, (lc) => ({
    label: lc.district, value: lc.districtcode, parent: lc.statecode,
  }));
  const blocksForForm = dedupMap(locationCodes, (lc) => `${lc.block}-${lc.blockcode}`, (lc) => ({
    label: lc.block, value: lc.blockcode, parent: lc.districtcode,
  }));
  const mbts = dedupMap(locationCodes, (lc) => `${lc.mbt}-${lc.mbtcode}`, (lc) => ({
    label: lc.mbt, value: lc.mbtcode, parent: lc.blockcode,
  }));

  return {
    Profile: {
      genders: pick(refMap, 'GENDER'),
      farmerStatus: pick(refMap, 'FARMER_STATUS'),
      projects,
      statesForForm,
      districtsForForm,
      blocksForForm,
      mbts,
    },
    Plots: {
      previouslyCultivated: pick(refMap, 'BAMBOO_LAND_PREVIOUS_CROPS'),
      fertilzerType: pick(refMap, 'AGRICULTURE_FERTILIZER_TYPE'),
      fertilizerChemical: pick(refMap, 'FERTILIZER_CHEMICAL'),
      organicmanure: pick(refMap, 'FERTILIZER_ORGANIC_MANURE'),
      pesticideType: pick(refMap, 'AGRICULTURE_PESTICIDE_TYPE'),
      pesticideChemical: pick(refMap, 'PESTICIDE_CHEMICAL'),
      botanical: pick(refMap, 'PESTICIDE_BOTANICAL'),
      distance: pick(refMap, 'BASELINE_DISTANCE_PLANTATION_TO_HOME_KM'),
      relationshipWithLandholder: pick(refMap, 'BASELINE_FARMER_LANDHOLDER_RELATIONSHIP'),
      landType: pick(refMap, 'BAMBOO_LAND_TYPE'),
      typeOfLandOwnerShip: pick(refMap, 'LAND_OWNERSHIP_TYPE'),
    },
    Income: {
      incomeSource: pick(refMap, 'INCOME_SOURCE'),
      incomeAll: pick(refMap, 'HOUSEHOLD_INCOME_ANNUAL'),
      incomeIndividual: pick(refMap, 'WOMAN_FARMER_INCOME_ANNUAL'),
      rationCardColor: pick(refMap, 'RATION_CARD_COLOR'),
      selfGroup: pick(refMap, 'SELF_HELP_GROUP_MEMBER'),
    },
    Assets: {
      houseType: pick(refMap, 'HOUSE_TYPE'),
      houseOwnerShip: pick(refMap, 'HOUSE_OWNERSHIP_STATUS'),
      fuel: pick(refMap, 'COOKING_FUEL_TYPE'),
      waterSource: pick(refMap, 'DRINKING_WATER_SOURCE'),
      toiletType: pick(refMap, 'TOILET_TYPE'),
      toiletAccess: pick(refMap, 'TOILET_ACCESS'),
      houseHoldAssests: pick(refMap, 'HOUSEHOLD_ASSETS'),
      smartPhoneAccess: pick(refMap, 'SMARTPHONE_ACCESS_OWNER'),
    },
    Location: {
      villages,
      panchayaths,
      casteData: pick(refMap, 'COMMUNITY_CASTE'),
      educationData: pick(refMap, 'EDUCATION_QUALIFICATION'),
      mgnregaStatus: pick(refMap, 'MGNREGA_STATUS'),
    },
    Agriculture: {
      landUnit: pick(refMap, 'LAND_UNIT'),
      haveLiveStock: pick(refMap, 'LIVESTOCK_OWNERSHIP'),
      liveStockType: pick(refMap, 'LIVESTOCK_TYPE'),
      majorlyCrops: pick(refMap, 'MAJOR_CROPS'),
      cerlyGrains: pick(refMap, 'CROPS_CEREALS_GRAINS'),
      pulsesLegumes: pick(refMap, 'CROPS_PULSES_LEGUMES'),
      millets: pick(refMap, 'CROPS_MILLETS'),
      oilSeeds: pick(refMap, 'CROPS_OILSEEDS'),
      fruits: pick(refMap, 'CROPS_FRUITS'),
      vegetables: pick(refMap, 'CROPS_VEGETABLES'),
      cashCrop: pick(refMap, 'CROPS_CASH'),
      spices: pick(refMap, 'CROPS_SPICES'),
      plantationCrops: pick(refMap, 'CROPS_PLANTATION'),
      machineTools: pick(refMap, 'AGRICULTURE_MACHINERY_TOOLS'),
    },
  };
}

/** Full mobile refresh bundle: ref-data + structured questions. */
export async function mobileRefresh(db: DbOrTx, userInfo: UserInfo) {
  const [refDatas, questions] = await Promise.all([
    getAllBaselineRefData(db, userInfo),
    buildStructuredQuestions(db),
  ]);
  return { questions, refDatas };
}

// ── mobile refresh helpers ─────────────────────────────────────────────────

async function getProjectsWithTranslations(db: DbOrTx, userInfo: UserInfo) {
  const isAdmin = !userInfo.designation || userInfo.designation.includes('ADMIN');
  const conditions: any[] = [eq(projectInIndustreeDb.isactive, true)];
  if (!isAdmin && userInfo.project) conditions.push(eq(projectInIndustreeDb.id, userInfo.project));

  const rows = await db
    .select({
      id: projectInIndustreeDb.id,
      projectname: projectInIndustreeDb.projectname,
      langCode: projectTranslationInIndustreeDb.languageCode,
      langDesc: projectTranslationInIndustreeDb.description,
    })
    .from(projectInIndustreeDb)
    .leftJoin(
      projectTranslationInIndustreeDb,
      and(
        eq(projectTranslationInIndustreeDb.projectId, projectInIndustreeDb.id),
        eq(projectTranslationInIndustreeDb.isactive, true),
      ),
    )
    .where(and(...conditions));

  // Aggregate translations
  const map = new Map<string, { id: string; label: string; extra: Record<string, string> }>();
  for (const row of rows) {
    if (!map.has(row.id)) map.set(row.id, { id: row.id, label: row.projectname ?? '', extra: {} });
    if (row.langCode) {
      const rawLang = row.langCode.split('.')[1] ?? '';
      const langKey = rawLang === 'MAL' ? 'ML' : rawLang.substring(0, 2);
      map.get(row.id)!.extra[`label${langKey}`] = row.langDesc ?? '';
    }
  }

  return [...map.values()]
    .map((p) => ({ value: p.id, label: p.label, ...p.extra }))
    .sort((a, b) => a.value.localeCompare(b.value));
}

async function getLocationCodes(db: DbOrTx, scope: Awaited<ReturnType<typeof getUserLocationScope>>) {
  const stateAlias = aliasedTable(masterDataInIndustreeDb, 'lcStateAlias');
  const distAlias = aliasedTable(masterDataInIndustreeDb, 'lcDistAlias');
  const blockAlias = aliasedTable(masterDataInIndustreeDb, 'lcBlockAlias');

  const conditions: any[] = [eq(locationCodesInIndustreeDb.isActive, true)];

  if (!scope.isAdmin) {
    // States are masterData IDs; they join locationCodes via name match
    if (scope.states?.length) conditions.push(inArray(stateAlias.id, scope.states));
    if (scope.districts?.length) conditions.push(inArray(distAlias.id, scope.districts));
    if (scope.blocks?.length) conditions.push(inArray(blockAlias.id, scope.blocks));
    if (scope.mbts?.length) conditions.push(inArray(locationCodesInIndustreeDb.mbt, scope.mbts));
  }

  return db
    .select({
      id: locationCodesInIndustreeDb.id,
      state: locationCodesInIndustreeDb.state,
      statecode: locationCodesInIndustreeDb.statecode,
      district: locationCodesInIndustreeDb.district,
      districtcode: locationCodesInIndustreeDb.districtcode,
      block: locationCodesInIndustreeDb.block,
      blockcode: locationCodesInIndustreeDb.blockcode,
      mbt: locationCodesInIndustreeDb.mbt,
      mbtcode: locationCodesInIndustreeDb.mbtcode,
    })
    .from(locationCodesInIndustreeDb)
    .leftJoin(stateAlias, eq(stateAlias.description, locationCodesInIndustreeDb.state))
    .leftJoin(distAlias, eq(distAlias.description, locationCodesInIndustreeDb.district))
    .leftJoin(blockAlias, eq(blockAlias.description, locationCodesInIndustreeDb.block))
    .where(and(...conditions));
}

async function getVillages(db: DbOrTx, scope: Awaited<ReturnType<typeof getUserLocationScope>>) {
  const conditions: any[] = [eq(villageMasterInIndustreeDb.isactive, true)];

  if (!scope.isAdmin) {
    if (scope.villages?.length) conditions.push(inArray(villageMasterInIndustreeDb.id, scope.villages));
    else if (scope.panchayats?.length)
      conditions.push(inArray(gramPanchayatInIndustreeDb.id, scope.panchayats));
    else if (scope.mbts?.length)
      conditions.push(inArray(locationCodesInIndustreeDb.mbt, scope.mbts));
  }

  return db
    .select({
      id: villageMasterInIndustreeDb.id,
      name: villageMasterInIndustreeDb.name,
      grampanchayat: gramPanchayatInIndustreeDb.name,
      grampanchayatId: gramPanchayatInIndustreeDb.id,
      block: locationCodesInIndustreeDb.block,
      blockCode: locationCodesInIndustreeDb.blockcode,
      state: locationCodesInIndustreeDb.state,
      stateCode: locationCodesInIndustreeDb.statecode,
      mbt: locationCodesInIndustreeDb.mbt,
      mbtCode: locationCodesInIndustreeDb.mbtcode,
      district: locationCodesInIndustreeDb.district,
      districtCode: locationCodesInIndustreeDb.districtcode,
    })
    .from(villageMasterInIndustreeDb)
    .leftJoin(gramPanchayatInIndustreeDb, eq(villageMasterInIndustreeDb.grampanchayat, gramPanchayatInIndustreeDb.id))
    .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, gramPanchayatInIndustreeDb.locationcode))
    .where(and(...conditions))
    .orderBy(desc(villageMasterInIndustreeDb.createdat));
}

async function getPanchayats(db: DbOrTx, scope: Awaited<ReturnType<typeof getUserLocationScope>>) {
  const conditions: any[] = [eq(gramPanchayatInIndustreeDb.isactive, true)];

  if (!scope.isAdmin) {
    if (scope.panchayats?.length) conditions.push(inArray(gramPanchayatInIndustreeDb.id, scope.panchayats));
    else if (scope.mbts?.length) conditions.push(inArray(locationCodesInIndustreeDb.mbt, scope.mbts));
  }

  const rows = await db
    .select({
      id: gramPanchayatInIndustreeDb.id,
      name: gramPanchayatInIndustreeDb.name,
      block: locationCodesInIndustreeDb.block,
      blockCode: locationCodesInIndustreeDb.blockcode,
      state: locationCodesInIndustreeDb.state,
      stateCode: locationCodesInIndustreeDb.statecode,
      mbt: locationCodesInIndustreeDb.mbt,
      mbtCode: locationCodesInIndustreeDb.mbtcode,
      district: locationCodesInIndustreeDb.district,
      districtCode: locationCodesInIndustreeDb.districtcode,
    })
    .from(gramPanchayatInIndustreeDb)
    .leftJoin(locationCodesInIndustreeDb, eq(locationCodesInIndustreeDb.id, gramPanchayatInIndustreeDb.locationcode))
    .where(and(...conditions))
    .orderBy(desc(gramPanchayatInIndustreeDb.createdat));

  return rows.map((d) => ({
    ...d,
    blockShow: `${d.block}/${d.blockCode}`,
    stateShow: `${d.state}/${d.stateCode}`,
    districtShow: `${d.district}/${d.districtCode}`,
    mbtShow: `${d.mbt}/${d.mbtCode}`,
  }));
}

function dedupMap<T, R>(items: T[], keyFn: (i: T) => string, valFn: (i: T) => R): R[] {
  return [...new Map(items.map((i) => [keyFn(i), valFn(i)])).values()];
}

/** Build structured question map grouped by section (for mobile). */
async function buildStructuredQuestions(db: DbOrTx) {
  const questions = await db
    .select({
      id: baselineQuestionInIndustreeDb.id,
      question: baselineQuestionInIndustreeDb.questiontext,
      section: baselineQuestionInIndustreeDb.section,
      questionOrder: baselineQuestionInIndustreeDb.questionorder,
      sectionOrder: baselineQuestionInIndustreeDb.sectionorder,
      options: baselineQuestionInIndustreeDb.questiongroup,
      parentQuestion: (baselineQuestionInIndustreeDb as any).parentQuestionId,
      parentQuestionValue: (baselineQuestionInIndustreeDb as any).parentValue,
    })
    .from(baselineQuestionInIndustreeDb)
    .where(eq(baselineQuestionInIndustreeDb.isactive, true))
    .orderBy(baselineQuestionInIndustreeDb.sectionorder, baselineQuestionInIndustreeDb.questionorder);

  if (!questions.length) return {};

  const qIds = questions.map((q) => q.id);

  const [translations, configs] = await Promise.all([
    db
      .select({
        questionId: baselineQuestionTranslationInIndustreeDb.questionId,
        languageCode: baselineQuestionTranslationInIndustreeDb.languageCode,
        translatedText: baselineQuestionTranslationInIndustreeDb.translatedText,
      })
      .from(baselineQuestionTranslationInIndustreeDb)
      .where(
        and(
          inArray(baselineQuestionTranslationInIndustreeDb.questionId, qIds),
          eq(baselineQuestionTranslationInIndustreeDb.isactive, true),
        ),
      ),
    db
      .select({
        questionId: baselineFieldRequirementConfigInIndustreeDb.questionId,
        required: baselineFieldRequirementConfigInIndustreeDb.isrequired,
        visibility: baselineFieldRequirementConfigInIndustreeDb.isvisible,
        stateLabel: masterDataInIndustreeDb.description,
      })
      .from(baselineFieldRequirementConfigInIndustreeDb)
      .leftJoin(
        masterDataInIndustreeDb,
        eq(baselineFieldRequirementConfigInIndustreeDb.locationcode, masterDataInIndustreeDb.refDataCode),
      )
      .where(
        and(
          inArray(baselineFieldRequirementConfigInIndustreeDb.questionId, qIds),
          eq(baselineFieldRequirementConfigInIndustreeDb.isactive, true),
        ),
      ),
  ]);

  const translMap = new Map<string, typeof translations>();
  const configMap = new Map<string, typeof configs>();
  for (const t of translations) {
    if (!translMap.has(t.questionId)) translMap.set(t.questionId, []);
    translMap.get(t.questionId)!.push(t);
  }
  for (const c of configs) {
    if (!configMap.has(c.questionId)) configMap.set(c.questionId, []);
    configMap.get(c.questionId)!.push(c);
  }

  const result: Record<string, any[]> = {};
  for (const q of questions) {
    const obj: any = {
      id: q.id,
      question: q.question,
      questionOrder: q.questionOrder,
      sectionOrder: q.sectionOrder,
      options: q.options,
      parentQuestion: q.parentQuestion,
      parentQuestionValue: q.parentQuestionValue,
    };
    for (const t of translMap.get(q.id) ?? []) {
      const rawLang = (t.languageCode ?? '').split('.')[1] ?? '';
      const langKey = rawLang === 'MAL' ? 'ML' : rawLang.substring(0, 2);
      obj[`question${langKey}`] = t.translatedText;
    }
    for (const c of configMap.get(q.id) ?? []) {
      if (c.stateLabel) obj[c.stateLabel] = { required: c.required, visibility: c.visibility };
    }
    if (!result[q.section]) result[q.section] = [];
    result[q.section].push(obj);
  }
  return result;
}

// ═══════════════════════════════════════════════════════════════════════════
// § BULK UPDATE
// ═══════════════════════════════════════════════════════════════════════════

// Maps bulk-update field names → (section, entityType)
const MULTI_SELECT_MAP: Record<string, { section: string; entityType: string }> = {
  sourceOfIncome:                    { section: 'income',       entityType: '6030796' },
  householdAssests:                  { section: 'assets',       entityType: '6030786' },
  fuelType:                          { section: 'assets',       entityType: '6030790' },
  sourceOfDrinkingWater:             { section: 'assets',       entityType: '6030789' },
  typesOfLiveStock:                  { section: 'agriculture',  entityType: '6030800' },
  majorlyCultivatedCrops:            { section: 'agriculture',  entityType: '6030801' },
  cerealsGrainsCrops:                { section: 'agriculture',  entityType: '6030802' },
  pulsesLegumesCrops:                { section: 'agriculture',  entityType: '6030803' },
  milletCrops:                       { section: 'agriculture',  entityType: '6030804' },
  oilSeedsCrops:                     { section: 'agriculture',  entityType: '6030805' },
  fruitsCrops:                       { section: 'agriculture',  entityType: '6030806' },
  vegetableCrops:                    { section: 'agriculture',  entityType: '6030807' },
  cashCrops:                         { section: 'agriculture',  entityType: '6030808' },
  spicesCrops:                       { section: 'agriculture',  entityType: '6030809' },
  plantationCrops:                   { section: 'agriculture',  entityType: '6030810' },
  machinesToolsUsedForAgriculture:   { section: 'agriculture',  entityType: '6030811' },
  typesOfFetilizerUsed:              { section: 'plot',         entityType: '6030814' },
  chemicalFetilizers:                { section: 'plot',         entityType: '6030815' },
  organicManureFertilizers:          { section: 'plot',         entityType: '6030816' },
  typesOfPesticiedsUsedForAgriculture:{ section: 'plot',        entityType: '6030817' },
  checmicalPesticides:               { section: 'plot',         entityType: '6030818' },
  botanicalPesticides:               { section: 'plot',         entityType: '6030819' },
};

export async function bulkUpdate(db: DbOrTx, input: BulkUpdateInput, userInfo: UserInfo) {
  // Pre-fetch the MOBILE contact type ID once (reused across all rows)
  const [phoneContactTypeRow] = await db
    .select({ id: masterDataInIndustreeDb.id })
    .from(masterDataInIndustreeDb)
    .where(eq(masterDataInIndustreeDb.refDataCode, 'CONTACT_TYPE.MOBILE'))
    .limit(1);

  const results = [];

  for (const row of input.rows) {
    if (row.__uiStatus === 'INVALID') {
      results.push({ __rowNumber: row.__rowNumber, __status: 'INVALID', __error: row.__uiError ?? 'Frontend validation failed' });
      continue;
    }
    try {
      const farmerId = await singleFarmerUpdate(db, row, userInfo, phoneContactTypeRow.id);
      results.push({ __rowNumber: row.__rowNumber, __status: 'UPLOADED', __error: '', farmerId });
    } catch (err: any) {
      results.push({
        __rowNumber: row.__rowNumber,
        __status: 'INVALID',
        __error: err?.message ?? 'Backend validation failed',
      });
    }
  }

  const success = results.filter((r) => r.__status === 'UPLOADED').length;
  return { rows: results, summary: { total: input.rows.length, success, failed: input.rows.length - success } };
}

async function singleFarmerUpdate(
  db: DbOrTx,
  input: BulkUpdateRow,
  userInfo: UserInfo,
  phoneContactTypeId: string,
) {
  // ── 1. Resolve farmer ────────────────────────────────────────────────────
  const [farmerRow] = await db
    .select({ id: userMasterInIndustreeDb.id })
    .from(userMasterInIndustreeDb)
    .where(eq(userMasterInIndustreeDb.usersystemid, input.farmerId));

  if (!farmerRow) throw new AppError(ErrorCodes.NOT_FOUND, 404, `Farmer ${input.farmerId} not found`);
  const farmerId = farmerRow.id;

  // ── 2. Resolve current address/location for hierarchy validation ─────────
  const [addrRow] = await db
    .select({
      state: userAddressInIndustreeDb.state,
      district: userAddressInIndustreeDb.district,
      block: userAddressInIndustreeDb.taluk,
      mbt: userProfileInIndustreeDb.location,
      panchayat: userAddressInIndustreeDb.panchayat,
    })
    .from(userAddressInIndustreeDb)
    .leftJoin(userProfileInIndustreeDb, eq(userProfileInIndustreeDb.userid, userAddressInIndustreeDb.userMaster))
    .where(
      and(
        eq(userAddressInIndustreeDb.userMaster, farmerId),
        eq(userAddressInIndustreeDb.userAddressType, ADDRESS_TYPE_CODES.CORRESPONDENCE.id),
      ),
    )
    .limit(1);

  if (!addrRow) throw new AppError(ErrorCodes.NOT_FOUND, 404, `Address not found for farmer ${input.farmerId}`);

  // ── 3. Resolve panchayat / village by name ───────────────────────────────
  let panchayatId: string | null = addrRow.panchayat;
  if (input.panchayath) {
    const [pan] = await db
      .select({ id: gramPanchayatInIndustreeDb.id })
      .from(gramPanchayatInIndustreeDb)
      .leftJoin(locationCodesInIndustreeDb, eq(gramPanchayatInIndustreeDb.locationcode, locationCodesInIndustreeDb.id))
      .where(
        and(
          ilike(sql`trim(${gramPanchayatInIndustreeDb.name})`, input.panchayath.trim()),
          eq(locationCodesInIndustreeDb.id, addrRow.mbt!),
        ),
      );
    if (!pan) throw new AppError(ErrorCodes.NOT_FOUND, 404, `Panchayath "${input.panchayath}" not found in farmer's MBT`);
    panchayatId = pan.id;
  }

  let villageId: string | null = null;
  if (input.village) {
    const [vil] = await db
      .select({ id: villageMasterInIndustreeDb.id })
      .from(villageMasterInIndustreeDb)
      .where(
        and(
          ilike(sql`trim(${villageMasterInIndustreeDb.name})`, input.village.trim()),
          eq(villageMasterInIndustreeDb.grampanchayat, panchayatId!),
        ),
      );
    if (!vil) throw new AppError(ErrorCodes.NOT_FOUND, 404, `Village "${input.village}" not found in panchayat`);
    villageId = vil.id;
  }

  // ── 4. Resolve plot by name ──────────────────────────────────────────────
  const plotRow = input.plotName ? await findPlotByName(db, farmerId, input.plotName) : null;
  if (input.plotName && !plotRow)
    throw new AppError(ErrorCodes.NOT_FOUND, 404, `Plot "${input.plotName}" not found for farmer ${input.farmerId}`);

  // ── 5. Land unit conversion ──────────────────────────────────────────────
  let convertedLandUnit = input.landUnit ?? null;
  let convertedAgriLand: number | null = input.agricultureLand ?? null;
  let convertedBarrenLand: number | null = input.barrenLand ?? null;

  if (input.landUnit && (input.agricultureLand || input.barrenLand)) {
    const conv = await convertLandToAcres(
      db,
      input.landUnit,
      input.agricultureLand?.toString(),
      input.barrenLand?.toString(),
    );
    convertedLandUnit = conv.acresId;
    convertedAgriLand = conv.agriLand;
    convertedBarrenLand = conv.barrenLand;
  }

  // ── 6. Build per-table partial payloads ──────────────────────────────────
  const profilePayload: Record<string, any> = {};
  if (input.farmerName) profilePayload.firstname = toTitleCase(input.farmerName);
  if (input.baselineMonth) profilePayload.baselineMonth = new Date(input.baselineMonth).toISOString();
  if (input.dob) profilePayload.dateofbirth = new Date(input.dob).toISOString();
  if (input.caste) profilePayload.caste = input.caste;

  const masterPayload: Record<string, any> = {};
  if (input.status !== undefined) masterPayload.isActive = input.status;

  const contactPayload: Record<string, any> = {};
  if (input.phone) contactPayload.value = input.phone;

  const addressPayload: Record<string, any> = {};
  if (panchayatId && input.panchayath) addressPayload.panchayat = panchayatId;
  if (villageId && input.village) addressPayload.village = villageId;

  const educationPayload: Record<string, any> = {};
  if (input.education) educationPayload.education = input.education;

  const assetsPayload: Record<string, any> = {};
  if (input.smartphoneAccess) assetsPayload.smartphoneAccess = input.smartphoneAccess;
  if (input.toiletAccess) assetsPayload.toiletAccess = input.toiletAccess;
  if (input.toiletType) assetsPayload.toiletType = input.toiletType;
  if (input.houseOwnedBy) assetsPayload.housingOwnership = input.houseOwnedBy;
  if (input.houseType) assetsPayload.houseType = input.houseType;

  const incomePayload: Record<string, any> = {};
  if (input.partOfAnyShg) incomePayload.isPartOfShg = input.partOfAnyShg;
  if (input.shgInstiution) incomePayload.shgInstitution = toTitleCase(input.shgInstiution);
  if (input.numberOfFamilyMembers) incomePayload.totalFamilyMembers = input.numberOfFamilyMembers;
  if (input.totalHouseHoldIncome) incomePayload.totalHouseholdIncome = input.totalHouseHoldIncome;
  if (input.individualFarmerIncome) incomePayload.individualIncome = input.individualFarmerIncome;
  if (input.rationCardColor) incomePayload.rationCardColor = input.rationCardColor;

  const agriPayload: Record<string, any> = {};
  if (input.landUnit) agriPayload.landUnit = convertedLandUnit;
  if (input.agricultureLand) agriPayload.agriLand = convertedAgriLand;
  if (input.barrenLand) agriPayload.barrenLand = convertedBarrenLand;
  if (input.haveLiveStock) agriPayload.hasLivestock = input.haveLiveStock;

  const bankPayload: Record<string, any> = {};
  if (input.bankaccounholdername) bankPayload.accname = toTitleCase(input.bankaccounholdername);
  if (input.bankName) bankPayload.bank = toTitleCase(input.bankName);
  if (input.bankAccountNumber) bankPayload.bankacc = input.bankAccountNumber;
  if (input.ifscCode) bankPayload.brcode = input.ifscCode.toUpperCase();
  if (input.branchName) bankPayload.branch = toTitleCase(input.branchName);

  const plotPayload: Record<string, any> = {};
  if (input.typeOfLand) plotPayload.landType = input.typeOfLand;
  if (input.previouslyCultivated) plotPayload.previousCropCultivation = input.previouslyCultivated;
  if (input.previousCropsDetails) plotPayload.previousCropDetails = toTitleCase(input.previousCropsDetails);
  if (input.distanceBWLandAndHome) plotPayload.distanceFromHome = input.distanceBWLandAndHome;
  if (input.ownerOfLandAsPerAdhaarCard) plotPayload.landholderNameAadhar = toTitleCase(input.ownerOfLandAsPerAdhaarCard);
  if (input.relationWithLandOwner) plotPayload.relationshipWithLandholder = input.relationWithLandOwner;
  if (input.landSurveyNumber) plotPayload.landSurveyNumber = input.landSurveyNumber;
  if (input.typeOfLandOwnership) plotPayload.landOwnershipType = input.typeOfLandOwnership;

  // Reset previousid if plot section data changed (old server logic)
  const plotSectionChanged =
    input.previousCropsDetails || input.typesOfFetilizerUsed ||
    input.chemicalFetilizers || input.organicManureFertilizers ||
    input.typesOfPesticiedsUsedForAgriculture || input.checmicalPesticides || input.botanicalPesticides;
  if (plotSectionChanged) plotPayload.previousid = null;

  // ── 7. Aadhaar duplication check ─────────────────────────────────────────
  if (input.aadharNumber) await checkAadhaarDuplication(db, input.aadharNumber, farmerId);

  // ── 8. Execute transaction ───────────────────────────────────────────────
  await db.transaction(async (tsx) => {
    // Parallel: all simple table updates
    await Promise.all([
      Object.keys(masterPayload).length
        ? tsx.update(userMasterInIndustreeDb).set({ ...masterPayload, updatedUser: userInfo.userId, updatedDateTime: sql`now()` } as any).where(eq(userMasterInIndustreeDb.id, farmerId))
        : null,
      Object.keys(profilePayload).length
        ? tsx.update(userProfileInIndustreeDb).set({ ...profilePayload, updateduser: userInfo.userId, updateddatetime: sql`now()` } as any).where(eq(userProfileInIndustreeDb.userid, farmerId))
        : null,
      Object.keys(contactPayload).length
        ? tsx.update(userContactInIndustreeDb).set({ ...contactPayload, updatedUser: userInfo.userId, updatedDateTime: sql`now()` } as any).where(and(eq(userContactInIndustreeDb.userMaster, farmerId), eq(userContactInIndustreeDb.userContactType, phoneContactTypeId)))
        : null,
      Object.keys(addressPayload).length
        ? tsx.update(userAddressInIndustreeDb).set({ ...addressPayload, updatedUser: userInfo.userId, updatedDateTime: sql`now()` } as any).where(and(eq(userAddressInIndustreeDb.userMaster, farmerId), eq(userAddressInIndustreeDb.userAddressType, ADDRESS_TYPE_CODES.CORRESPONDENCE.id)))
        : null,
    ].filter(Boolean));

    // Sequential: each section upserts
    if (Object.keys(educationPayload).length)
      await partialUpdateEducation(tsx, farmerId, educationPayload, userInfo);
    if (Object.keys(assetsPayload).length)
      await partialUpdateAssets(tsx, farmerId, assetsPayload, userInfo);
    if (Object.keys(incomePayload).length)
      await partialUpdateIncome(tsx, farmerId, incomePayload, userInfo);
    if (Object.keys(agriPayload).length)
      await partialUpdateAgriculture(tsx, farmerId, agriPayload, userInfo);
    if (Object.keys(bankPayload).length)
      await partialUpdateBanking(tsx, farmerId, bankPayload, userInfo);

    // Documents
    if (input.aadharNumber)
      await partialUpsertDocument(tsx, farmerId, 'DOCUMENT_TYPE.AADHAAR', input.aadharNumber, userInfo);
    if (input.mgnregaCardNumber)
      await partialUpsertDocument(tsx, farmerId, 'DOCUMENT_TYPE.MGNREGA_CARD', input.mgnregaCardNumber, userInfo);

    // Plot
    let resolvedPlotId = plotRow?.id ?? null;
    if (Object.keys(plotPayload).length) {
      resolvedPlotId = await partialUpdatePlot(tsx, resolvedPlotId!, plotPayload, farmerId, userInfo);
    }

    // Multi-select: deactivate old values then insert new ones
    const toInsert: LinkedEntityInput[] = [];
    const nonPlotTypes = new Set<string>();
    const plotTypes = new Set<string>();

    for (const [field, meta] of Object.entries(MULTI_SELECT_MAP)) {
      const values = (input as any)[field];
      if (!Array.isArray(values) || values.length === 0) continue;
      const isPlot = meta.section === 'plot';
      if (isPlot) plotTypes.add(meta.entityType);
      else nonPlotTypes.add(meta.entityType);
      for (const v of values) {
        toInsert.push({
          entityType: v.entityType ?? meta.entityType,
          entityValue: v.entityValue,
          section: meta.section,
          plotid: isPlot ? resolvedPlotId : null,
        });
      }
    }

    if (nonPlotTypes.size > 0)
      await deactivateLinkedEntitiesByTypes(tsx, farmerId, [...nonPlotTypes], userInfo.userId);
    if (plotTypes.size > 0 && resolvedPlotId)
      await deactivateLinkedEntitiesByTypes(tsx, farmerId, [...plotTypes], userInfo.userId, resolvedPlotId);
    if (toInsert.length)
      await insertLinkedEntities(tsx, toInsert, farmerId, userInfo);

    // Other texts
    const otherTexts: OtherTextItem[] = [];
    if (input.otherLiveStock)
      otherTexts.push({ questionId: BASELINE_QUESTION_IDS.otherLiveStock, response: input.otherLiveStock });
    if (input.otherFetilizerUsed) {
      if (!resolvedPlotId) throw new AppError(ErrorCodes.VALIDATION_ERROR, 400, 'Plot info required for fertilizer "other" text');
      otherTexts.push({ questionId: BASELINE_QUESTION_IDS.otherFertilizerUsed, response: input.otherFetilizerUsed, plotid: resolvedPlotId });
    }
    if (input.otherPesticideUsed) {
      if (!resolvedPlotId) throw new AppError(ErrorCodes.VALIDATION_ERROR, 400, 'Plot info required for pesticide "other" text');
      otherTexts.push({ questionId: BASELINE_QUESTION_IDS.otherPesticideUsed, response: input.otherPesticideUsed, plotid: resolvedPlotId });
    }
    if (otherTexts.length)
      await upsertOtherText(tsx, otherTexts, farmerId, userInfo, resolvedPlotId);
  });

  return farmerId;
}
