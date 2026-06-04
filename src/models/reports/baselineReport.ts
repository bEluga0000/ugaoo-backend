import { and, eq, gte, ilike, inArray, lte, or, sql } from 'drizzle-orm';
import type { SQL } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { UserInfo } from '@/types/schemas/authSchema';
import type { BaselineReportQuery } from '@/types/schemas/reports/baselineReport';
import { getUserLocationScope } from '@/utils/locationScope';
import { baselineReportInIndustreeDb as t } from '@/models/schema';

function scopeFilter(column: Parameters<typeof eq>[0], values: string[] | null): SQL | null {
    if (!values || values.length === 0) return null;
    if (values.length === 1) return eq(column, values[0]);
    return inArray(column, values);
}

const BASE_SELECT = {
    submittedSystemID: t.createdSubmittedSystemid,
    submittedBy: t.createdSubmittedby,
    createddate: t.createddate,
    user_code: t.userCode,
    user_name: t.userName,
    user_active: t.userActive,
    contactNo: t.contactNo,
    gender: t.genderLabel,
    dateOfBirth: t.dateofbirth,
    age: t.age,
    baselineMonth: t.baselineMonth,
    project: t.projectLabel,
    state: t.stateLabel,
    district: t.districtLabel,
    block: t.blockLabel,
    mbt: t.mbt,
    panchayat: t.panchayatLabel,
    village: t.villageLabel,
    caste: t.casteLable,
    education: t.education,
    mgnregaStatus: t.mgnregaStatus,
    smartphoneAccess: t.smartphoneAccess,
    toiletAccess: t.toiletAccess,
    toiletType: t.toiletType,
    assests_Drinking_Water_Source: t.assestsDrinkingWaterSource,
    assests_Cooking_Fuel_Type: t.assestsCookingFuelType,
    assests_Household_Assets: t.assestsHouseholdAssets,
    housingOwnership: t.housingOwnership,
    houseType: t.houseType,
    isPartOfShg: t.isPartOfShg,
    shgInstitution: t.shgInstitution,
    shg_institution_translitrated: t.shgInstitutionNameT,
    totalFamilyMembers: t.totalFamilyMembers,
    totalHouseholdIncome: t.totalHouseholdIncomeLabel,
    individualIncome: t.individualIncome,
    income_Income_Source: t.incomeIncomeSource,
    rationCardColor: t.rationCardColor,
    landUnit: t.landUnit,
    agriLand: t.agriLand,
    barrenLand: t.barrenLand,
    totalLand: t.totalLand,
    hasLivestock: t.hasLivestock,
    agriculture_Livestock_Type: t.agricultureLivestockType,
    agriculture_Major_Crops: t.agricultureMajorCrops,
    agriculture_Crops_Cereals_Grains: t.agricultureCropsCerealsGrains,
    agriculture_Crops_Pulses_Legumes: t.agricultureCropsPulsesLegumes,
    agriculture_Crops_Millets: t.agricultureCropsMillets,
    agriculture_Crops_Oilseeds: t.agricultureCropsOilseeds,
    agriculture_Crops_Fruits: t.agricultureCropsFruits,
    agriculture_Crops_Vegetables: t.agricultureCropsVegetables,
    agriculture_Crops_Cash: t.agricultureCropsCash,
    agriculture_Crops_Spices: t.agricultureCropsSpices,
    agriculture_Crops_Plantation: t.agricultureCropsPlantation,
    agriculture_Agriculture_Machinery_Tools: t.agricultureAgricultureMachineryTools,
    landType: t.landType,
    previousCropCultivation: t.previousCropCultivation,
    previousCropDetails: t.previousCropDetails,
    previous_cultivated_crop_translitrated: t.priorCropCultivationT,
    plot_Agriculture_Fertilizer_Type: t.plotAgricultureFertilizerType,
    plot_Fertilizer_Chemical: t.plotFertilizerChemical,
    plot_Fertilizer_Organic_Manure: t.plotFertilizerOrganicManure,
    other_fertilizer_used: t.otherFertilizerUsed,
    other_fertilizer_used_translitrated: t.otherFertilizerUsedT,
    plot_Agriculture_Pesticide_Type: t.plotAgriculturePesticideType,
    plot_Pesticide_Chemical: t.plotPesticideChemical,
    plot_Pesticide_Botanical: t.plotPesticideBotanical,
    other_pesticides_used: t.otherPesticidesUsed,
    other_pesticides_used_translitrated: t.otherPesticidesUsedT,
    distanceFromHome: t.distanceFromHome,
    landholderNameAadhar: t.landholderNameAadhar,
    land_ownership_translitrated: t.landholderNameAadharT,
    relationshipWithLandholder: t.relationshipWithLandholder,
    landSurveyNumber: t.landSurveyNumber,
    geoLocation: t.geolocation,
    plotName: t.plotName,
    bankacc: t.bankacc,
    bank: t.bank,
    bank_name_translitrated: t.bankNameT,
    accname: t.accname,
    account_holder_name_tanslitrated: t.bankAccountHolderNameT,
    branch: t.branch,
    branch_name_translitrated: t.bankBranchNameT,
    brcode: t.brcode,
    passbookPhoto: t.iconpic,
    first_name_translitrated: t.fullNameT,
    aadhaarIdentifierNumbers: t.aadhaarIdentifiernumbers,
    aadhaar_attachment: t.aadhaarAttachment,
    rationcard_identifiernumbers: t.rationcardIdentifiernumbers,
    rationcard_attachment: t.rationcardAttachment,
    MGNREGA_identifiernumbers: t.mgnregaIdentifiernumbers,
    MGNREGA_attachment: t.mgnregaAttachment,
};

const ADMIN_EXTRA = {
    basic_details_last_updated_by: t.basicDetailsLastUpdatedBy,
    basic_details_last_updated_date: t.basicDetailsLastUpdatedDate,
    assets_last_updated_by: t.assetLastUpdatedBy,
    assets_last_updated_date: t.assetLastUpdatedDate,
    income_last_updated_by: t.incomeLastUpdatedBy,
    income_last_updated_date: t.incomeLastUpdatedDate,
    aggriculture_last_updated_by: t.agricultureLastUpdatedBy,
    aggriculture_last_updated_date: t.agricultureLastUpdatedDate,
    plot_last_updated_by: t.plotLastUpdatedBy,
    plot_last_updated_date: t.plotLastUpdatedDate,
    bank_last_updated_by: t.bankLastUpdatedBy,
    bank_last_updated_date: t.bankLastUpdatedDate,
};

const WEB_SELECT = {
    submittedSystemID: t.createdSubmittedSystemid,
    submittedBy: t.createdSubmittedby,
    createddate: t.createddate,
    user_code: t.userCode,
    user_name: t.userName,
    user_active: t.userActive,
    contactNo: t.contactNo,
    project: t.projectLabel,
};

export async function getBaselineReportWeb(db: DbOrTx, input: BaselineReportQuery, userInfo: UserInfo) {
    const scope = await getUserLocationScope(db, userInfo);
    if (scope.isEmpty) return [];

    const conditions: SQL[] = [];

    if (scope.isAdmin) {
        if (input.project) conditions.push(eq(t.project, input.project));
    } else {
        if (userInfo.project) conditions.push(eq(t.project, userInfo.project));

        const scopeMap: [string[] | null, Parameters<typeof eq>[0]][] = [
            [scope.states, t.state],
            [scope.districts, t.district],
            [scope.blocks, t.block],
            [scope.mbts, t.mbt],
            [scope.panchayats, t.panchayat],
            [scope.villages, t.village],
        ];
        for (const [values, column] of scopeMap) {
            const f = scopeFilter(column, values);
            if (f) conditions.push(f);
        }
    }

    if (input.state) conditions.push(eq(t.stateLabel, input.state));
    if (input.district) conditions.push(eq(t.districtLabel, input.district));
    if (input.block) conditions.push(eq(t.blockLabel, input.block));
    if (input.panchayat) conditions.push(eq(t.panchayat, input.panchayat));
    if (input.village) conditions.push(eq(t.village, input.village));
    if (input.mbtCode) conditions.push(eq(t.mbt, input.mbtCode));

    if (input.status && input.status !== 'all') conditions.push(eq(t.userActive, input.status === 'active'));
    if (input.producerId) conditions.push(eq(t.userCode, input.producerId));
    if (input.name) conditions.push(ilike(t.userName, `%${input.name}%`));
    if (input.gender) conditions.push(eq(t.genderLabel, input.gender));
    if (input.income) conditions.push(eq(t.totalHouseholdIncomeLabel, input.income));

    if (input.startdate) conditions.push(gte(sql`DATE(${t.createddate})`, input.startdate));
    if (input.enddate) conditions.push(lte(sql`DATE(${t.createddate})`, input.enddate));
    if (input.year) {
        conditions.push(gte(t.createddate, `${input.year}-01-01`));
        conditions.push(lte(t.createddate, `${input.year}-12-31`));
    }

    if (input.search) {
        conditions.push(
            or(
                ilike(t.userName, `%${input.search}%`),
                ilike(t.userCode, `%${input.search}%`),
                ilike(t.createdSubmittedby, `%${input.search}%`),
                ilike(t.createdSubmittedSystemid, `%${input.search}%`),
                ilike(t.contactNo, `%${input.search}%`),
            ) as SQL,
        );
    }

    return db
        .select(WEB_SELECT)
        .from(t)
        .where(conditions.length > 0 ? and(...conditions) : undefined)
        .orderBy(t.createddate);
}

export async function getBaselineReport(
    db: DbOrTx,
    input: BaselineReportQuery,
    userInfo: UserInfo,
    { paginate: _paginate = true }: { paginate?: boolean } = {},
) {
    const scope = await getUserLocationScope(db, userInfo);
    if (scope.isEmpty) return [];

    const conditions: SQL[] = [];

    if (scope.isAdmin) {
        if (input.project) conditions.push(eq(t.project, input.project));
    } else {
        if (userInfo.project) conditions.push(eq(t.project, userInfo.project));

        const scopeMap: [string[] | null, Parameters<typeof eq>[0]][] = [
            [scope.states, t.state],
            [scope.districts, t.district],
            [scope.blocks, t.block],
            [scope.mbts, t.mbt],
            [scope.panchayats, t.panchayat],
            [scope.villages, t.village],
        ];
        for (const [values, column] of scopeMap) {
            const f = scopeFilter(column, values);
            if (f) conditions.push(f);
        }
    }

    // User-input location filters (label columns for human-readable filter values)
    if (input.state) conditions.push(eq(t.stateLabel, input.state));
    if (input.district) conditions.push(eq(t.districtLabel, input.district));
    if (input.block) conditions.push(eq(t.blockLabel, input.block));
    if (input.panchayat) conditions.push(eq(t.panchayat, input.panchayat));
    if (input.village) conditions.push(eq(t.village, input.village));
    if (input.mbtCode) conditions.push(eq(t.mbt, input.mbtCode));

    // Common filters
    if (input.status && input.status !== 'all') conditions.push(eq(t.userActive, input.status === 'active'));
    if (input.producerId) conditions.push(eq(t.userCode, input.producerId));
    if (input.name) conditions.push(ilike(t.userName, `%${input.name}%`));
    if (input.gender) conditions.push(eq(t.genderLabel, input.gender));
    if (input.income) conditions.push(eq(t.totalHouseholdIncomeLabel, input.income));

    // Date filters
    if (input.startdate) conditions.push(gte(sql`DATE(${t.createddate})`, input.startdate));
    if (input.enddate) conditions.push(lte(sql`DATE(${t.createddate})`, input.enddate));
    if (input.year) {
        conditions.push(gte(t.createddate, `${input.year}-01-01`));
        conditions.push(lte(t.createddate, `${input.year}-12-31`));
    }

    // Full-text search across key identifier fields
    if (input.search) {
        conditions.push(
            or(
                ilike(t.userName, `%${input.search}%`),
                ilike(t.userCode, `%${input.search}%`),
                ilike(t.createdSubmittedby, `%${input.search}%`),
                ilike(t.createdSubmittedSystemid, `%${input.search}%`),
                ilike(t.contactNo, `%${input.search}%`),
            ) as SQL,
        );
    }

    const selectFields = scope.isAdmin ? { ...BASE_SELECT, ...ADMIN_EXTRA } : BASE_SELECT;

    const query = db
        .select(selectFields)
        .from(t)
        .where(conditions.length > 0 ? and(...conditions) : undefined)
        .orderBy(t.createddate);

    return query;
}
