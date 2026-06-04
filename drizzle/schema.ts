import { pgTable, pgSchema, uniqueIndex, foreignKey, text, boolean, integer, timestamp, uuid, index, unique, date, smallint, numeric, check, doublePrecision, time, jsonb, type AnyPgColumn } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

export const industreeDb = pgSchema("industree_db");

export const courseMetaDataSequenceSeqInIndustreeDb = industreeDb.sequence("CourseMetaData_sequence_seq", {  startWith: "1", increment: "1", minValue: "1", maxValue: "2147483647", cache: "1", cycle: false })

export const assessmentInIndustreeDb = industreeDb.table("Assessment", {
	id: text().primaryKey().notNull(),
	name: text().notNull(),
	description: text().notNull(),
	tenant: text().notNull(),
	language: text().notNull(),
	assessmentCode: text().notNull(),
	assessmentType: text(),
	assessmentLevel: text().notNull(),
	hasSectionCutOff: boolean().default(false).notNull(),
	assessmentCutOff: integer(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
}, (table) => [
	uniqueIndex("uk_aname").using("btree", table.name.asc().nullsLast().op("text_ops"), table.tenant.asc().nullsLast().op("text_ops"), table.isActive.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.assessmentLevel],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "Assessment_assessmentLevel_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.assessmentType],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "Assessment_assessmentType_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "Assessment_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Assessment_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.language],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "Assessment_language_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.tenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "Assessment_tenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "Assessment_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Assessment_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const assessmentQuestionInIndustreeDb = industreeDb.table("AssessmentQuestion", {
	id: text().primaryKey().notNull(),
	assessmentSection: text().notNull(),
	text: text().notNull(),
	sequence: integer().notNull(),
	noOfOption: integer().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.assessmentSection],
			foreignColumns: [assessmentSectionInIndustreeDb.id],
			name: "AssessmentQuestion_assessmentSection_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "AssessmentQuestion_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "AssessmentQuestion_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "AssessmentQuestion_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "AssessmentQuestion_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const assessmentOptionInIndustreeDb = industreeDb.table("AssessmentOption", {
	id: text().primaryKey().notNull(),
	assessmentQuestion: text().notNull(),
	text: text().notNull(),
	weightage: integer().notNull(),
	sequence: integer().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.assessmentQuestion],
			foreignColumns: [assessmentQuestionInIndustreeDb.id],
			name: "AssessmentOption_assessmentQuestion_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "AssessmentOption_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "AssessmentOption_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "AssessmentOption_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "AssessmentOption_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const assessmentSectionInIndustreeDb = industreeDb.table("AssessmentSection", {
	id: text().primaryKey().notNull(),
	assessment: text().notNull(),
	name: text().notNull(),
	description: text().notNull(),
	sequence: integer().notNull(),
	cutOffScore: integer(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.assessment],
			foreignColumns: [assessmentInIndustreeDb.id],
			name: "AssessmentSection_assessment_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "AssessmentSection_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "AssessmentSection_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "AssessmentSection_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "AssessmentSection_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const assessmentResponseInIndustreeDb = industreeDb.table("AssessmentResponse", {
	id: text().primaryKey().notNull(),
	tenant: text().notNull(),
	assessmentInstance: text().notNull(),
	section: text().notNull(),
	question: text().notNull(),
	option: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.assessmentInstance],
			foreignColumns: [assessmentInstanceInIndustreeDb.id],
			name: "AssessmentResponse_assessmentInstance_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "AssessmentResponse_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "AssessmentResponse_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.option],
			foreignColumns: [assessmentOptionInIndustreeDb.id],
			name: "AssessmentResponse_option_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.question],
			foreignColumns: [assessmentQuestionInIndustreeDb.id],
			name: "AssessmentResponse_question_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.section],
			foreignColumns: [assessmentSectionInIndustreeDb.id],
			name: "AssessmentResponse_section_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.tenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "AssessmentResponse_tenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "AssessmentResponse_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "AssessmentResponse_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const assessmentSectionInstanceInIndustreeDb = industreeDb.table("AssessmentSectionInstance", {
	id: text().primaryKey().notNull(),
	assessmentInstance: text().notNull(),
	assessmentSection: text().notNull(),
	userMaster: text().notNull(),
	mark: integer().notNull(),
	result: text(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
	markInPc: integer().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.assessmentInstance],
			foreignColumns: [assessmentInstanceInIndustreeDb.id],
			name: "AssessmentSectionInstance_assessmentInstance_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.assessmentSection],
			foreignColumns: [assessmentSectionInIndustreeDb.id],
			name: "AssessmentSectionInstance_assessmentSection_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "AssessmentSectionInstance_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "AssessmentSectionInstance_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "AssessmentSectionInstance_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "AssessmentSectionInstance_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.userMaster],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "AssessmentSectionInstance_userMaster_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
]);

export const baselineConditionalResponseInIndustreeDb = industreeDb.table("BaselineConditionalResponse", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	questionId: uuid("question_id").notNull(),
	userId: text("user_id").notNull(),
	responseOption: text("response_option"),
	response: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
	plotId: uuid("plot_id"),
}, (table) => [
	foreignKey({
			columns: [table.plotId],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "BaselineConditionalResponse_plot_id"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [baselineQuestionInIndustreeDb.id],
			name: "BaselineConditionalResponse_question_id_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.responseOption],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "BaselineConditionalResponse_response_option_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "BaselineConditionalResponse_user_id_fkey"
		}).onUpdate("cascade").onDelete("cascade"),
]);

export const baselineQuestionInIndustreeDb = industreeDb.table("BaselineQuestion", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	section: text().notNull(),
	sectionorder: integer().notNull(),
	questionorder: integer().notNull(),
	questiontext: text().notNull(),
	questiongroup: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
	submodule: text(),
	submoduleorder: integer(),
	isConditional: boolean("is_conditional").default(false),
	parentValue: text("parent_value"),
	parentQuestionId: uuid("parent_question_id"),
}, (table) => [
	index("idx_baselinequestion_isactive_section").using("btree", table.isactive.asc().nullsLast().op("text_ops"), table.section.asc().nullsLast().op("bool_ops")),
	foreignKey({
			columns: [table.parentQuestionId],
			foreignColumns: [table.id],
			name: "BaselineQuestion_parent_question_id_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.parentValue],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "BaselineQuestion_parent_value_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	unique("uq_baselinequestion_text_section").on(table.questiontext, table.section),
]);

export const baselineLinkedEntityInIndustreeDb = industreeDb.table("BaselineLinkedEntity", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	section: text().notNull(),
	entityType: text().notNull(),
	entityValue: text().notNull(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	plotid: uuid(),
}, (table) => [
	index("idx_baselinelinkedentity_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.entityType],
			foreignColumns: [dataClassInIndustreeDb.id],
			name: "BaselineLinkedEntity_entityType_fkey"
		}),
	foreignKey({
			columns: [table.entityValue],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "BaselineLinkedEntity_entityValue_fkey"
		}),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "BaselineLinkedEntity_user_id_fkey"
		}),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "Baselineplotid_plotid_id_fkey"
		}),
]);

export const baselineFieldRequirementConfigInIndustreeDb = industreeDb.table("BaselineFieldRequirementConfig", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	locationcode: text().notNull(),
	questionId: uuid("question_id").notNull(),
	isrequired: boolean().default(false),
	isvisible: boolean().default(true),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("idx_baselinefieldrequirementconfig_isactive_locationcode").using("btree", table.isactive.asc().nullsLast().op("text_ops"), table.locationcode.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.locationcode],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "fk_fieldreqconfig_locationcode"
		}),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [baselineQuestionInIndustreeDb.id],
			name: "fk_fieldreqconfig_question_id"
		}),
]);

export const baselineReportInIndustreeDb = industreeDb.table("BaselineReport", {
	createdSubmittedUserid: text("created_submitted_userid"),
	updatedSubmittedUserid: text("updated_submitted_userid"),
	createdSubmittedSystemid: text("created_submitted_systemid"),
	updatedSubmittedSystemid: text("updated_submitted_systemid"),
	createdSubmittedby: text("created_submittedby"),
	updatedSubmittedby: text("updated_submittedby"),
	createddate: timestamp({ mode: 'string' }),
	tenant: text(),
	userCode: text("user_code"),
	userName: text("user_name"),
	userActive: boolean("user_active"),
	contactNo: text("contact no"),
	gender: text(),
	genderLabel: text("gender_label"),
	dateofbirth: date(),
	age: integer(),
	baselineMonth: date("baseline_month"),
	project: text(),
	projectLabel: text("project_label"),
	locationId: text("location_id"),
	state: text(),
	district: text(),
	block: text(),
	mbt: text(),
	panchayat: text(),
	village: text(),
	stateLabel: text("state_label"),
	districtLabel: text("district_label"),
	blockLabel: text("block_label"),
	mbtLable: text("mbt_lable"),
	panchayatLabel: text("panchayat_label"),
	villageLabel: text("village_label"),
	caste: text(),
	casteLable: text("caste_lable"),
	mgnregaStatus: text("mgnrega_status"),
	education: text(),
	smartphoneAccess: text("smartphone_access"),
	toiletAccess: text("toilet_access"),
	toiletType: text("toilet_type"),
	assestsCookingFuelType: text("assests_cooking_fuel_type"),
	assestsDrinkingWaterSource: text("assests_drinking_water_source"),
	assestsHouseholdAssets: text("assests_household_assets"),
	housingOwnership: text("housing_ownership"),
	houseType: text("house_type"),
	isPartOfShg: text("is_part_of_shg"),
	shgInstitution: text("shg_institution"),
	totalFamilyMembers: smallint("total_family_members"),
	totalHouseholdIncome: text("total_household_income"),
	totalHouseholdIncomeLabel: text("total_household_income_label"),
	individualIncome: text("individual_income"),
	incomeIncomeSource: text("income_income_source"),
	rationCardColor: text("ration_card_color"),
	landUnit: text("land_unit"),
	agriLand: numeric("agri_land"),
	barrenLand: numeric("barren_land"),
	totalLand: numeric("total_land"),
	hasLivestock: text("has_livestock"),
	agricultureLivestockType: text("agriculture_livestock_type"),
	agricultureMajorCrops: text("agriculture_major_crops"),
	agricultureCropsCerealsGrains: text("agriculture_crops_cereals_grains"),
	agricultureCropsPulsesLegumes: text("agriculture_crops_pulses_legumes"),
	agricultureCropsMillets: text("agriculture_crops_millets"),
	agricultureCropsOilseeds: text("agriculture_crops_oilseeds"),
	agricultureCropsFruits: text("agriculture_crops_fruits"),
	agricultureCropsVegetables: text("agriculture_crops_vegetables"),
	agricultureCropsCash: text("agriculture_crops_cash"),
	agricultureCropsSpices: text("agriculture_crops_spices"),
	agricultureCropsPlantation: text("agriculture_crops_plantation"),
	agricultureAgricultureMachineryTools: text("agriculture_agriculture_machinery_tools"),
	landType: text("land_type"),
	previousCropCultivation: text("previous_crop_cultivation"),
	previousCropDetails: text("previous_crop_details"),
	plotAgricultureFertilizerType: text("plot_agriculture_fertilizer_type"),
	plotAgriculturePesticideType: text("plot_agriculture_pesticide_type"),
	plotFertilizerChemical: text("plot_fertilizer_chemical"),
	plotFertilizerOrganicManure: text("plot_fertilizer_organic_manure"),
	plotPesticideBotanical: text("plot_pesticide_botanical"),
	plotPesticideChemical: text("plot_pesticide_chemical"),
	distanceFromHome: text("distance_from_home"),
	landholderNameAadhar: text("landholder_name_aadhar"),
	relationshipWithLandholder: text("relationship_with_landholder"),
	landSurveyNumber: text("land_survey_number"),
	geolocation: text(),
	plotName: text("plot_name"),
	bankacc: text(),
	bank: text(),
	accname: text(),
	branch: text(),
	brcode: text(),
	iconpic: text(),
	aadhaarIdentifiernumbers: text("aadhaar_identifiernumbers"),
	aadhaarAttachment: text("aadhaar_attachment"),
	rationcardIdentifiernumbers: text("rationcard_identifiernumbers"),
	rationcardAttachment: text("rationcard_attachment"),
	mgnregaIdentifiernumbers: text("mgnrega_identifiernumbers"),
	mgnregaAttachment: text("mgnrega_attachment"),
	designation: text(),
	basicDetailsLastUpdatedDate: timestamp("basic_details_last_updated_date", { mode: 'string' }),
	basicDetailsLastUpdatedById: text("basic_details_last_updated_by_id"),
	basicDetailsLastUpdatedBy: text("basic_details_last_updated_by"),
	assetLastUpdatedDate: timestamp("asset_last_updated_date", { mode: 'string' }),
	assetLastUpdatedById: text("asset_last_updated_by_id"),
	assetLastUpdatedBy: text("asset_last_updated_by"),
	incomeLastUpdatedDate: timestamp("income_last_updated_date", { mode: 'string' }),
	incomeLastUpdatedById: text("income_last_updated_by_id"),
	incomeLastUpdatedBy: text("income_last_updated_by"),
	agricultureLastUpdatedDate: timestamp("agriculture_last_updated_date", { mode: 'string' }),
	agricultureLastUpdatedById: text("agriculture_last_updated_by_id"),
	agricultureLastUpdatedBy: text("agriculture_last_updated_by"),
	plotLastUpdatedDate: timestamp("plot_last_updated_date", { mode: 'string' }),
	plotLastUpdatedById: text("plot_last_updated_by_id"),
	plotLastUpdatedBy: text("plot_last_updated_by"),
	bankLastUpdatedDate: timestamp("bank_last_updated_date", { mode: 'string' }),
	bankLastUpdatedById: text("bank_last_updated_by_id"),
	bankLastUpdatedBy: text("bank_last_updated_by"),
	otherFertilizerUsed: text("other_fertilizer_used"),
	otherPesticidesUsed: text("other_pesticides_used"),
	fullNameT: text("full_name_t"),
	shgInstitutionNameT: text("shg_institution_name_t"),
	priorCropCultivationT: text("prior_crop_cultivation_t"),
	otherFertilizerUsedT: text("other_fertilizer_used_t"),
	otherPesticidesUsedT: text("other_pesticides_used_t"),
	landholderNameAadharT: text("landholder_name_aadhar_t"),
	bankAccountHolderNameT: text("bank_account_holder_name_t"),
	bankNameT: text("bank_name_t"),
	bankBranchNameT: text("bank_branch_name_t"),
}, (table) => [
	index("idx_baselinereport_createddate").using("btree", sql`user_active`, sql`date(createddate)`),
]);

export const batchAttendeesInIndustreeDb = industreeDb.table("BatchAttendees", {
	id: text().primaryKey().notNull(),
	batchsession: text().notNull(),
	tenant: text().notNull(),
	name: text(),
	gender: text(),
	age: integer(),
	contact: text(),
	location: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text().notNull(),
}, (table) => [
	index("indx_batchattendees_batchsession").using("btree", table.batchsession.asc().nullsLast().op("text_ops")),
	index("indx_batchattendees_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_batchattendees_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_batchattendees_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_batchattendees_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_batchattendees_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_batchattendees_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.batchsession],
			foreignColumns: [batchSessionInIndustreeDb.id],
			name: "fk_batchattendees_batchsession_batchsession"
		}),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_batchattendees_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_batchattendees_createduser_user"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_batchattendees_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_batchattendees_updateduser_user"
		}),
]);

export const baselineTransliteratedEntityInIndustreeDb = industreeDb.table("BaselineTransliteratedEntity", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	questionid: uuid().notNull(),
	orgvalue: text().notNull(),
	transliteratedvalue: text().notNull(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: uuid(),
	plotid: uuid(),
	plantationid: uuid(),
}, (table) => [
	foreignKey({
			columns: [table.plantationid],
			foreignColumns: [plantationFollowUpDetailsInIndustreeDb.id],
			name: "fk_transliteratedentity_plantation"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "fk_transliteratedentity_plot"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.questionid],
			foreignColumns: [baselineQuestionInIndustreeDb.id],
			name: "fk_transliteratedentity_question"
		}).onUpdate("cascade").onDelete("cascade"),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_transliteratedentity_user"
		}).onUpdate("cascade").onDelete("cascade"),
]);

export const batchSessionInIndustreeDb = industreeDb.table("BatchSession", {
	id: text().primaryKey().notNull(),
	batch: text().notNull(),
	starttime: timestamp({ mode: 'string' }).notNull(),
	endtime: timestamp({ mode: 'string' }).notNull(),
	duration: integer(),
	timetrackfor: integer(),
	isapproved: boolean().default(false),
	approver: integer(),
	location: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	sessionname: text().notNull(),
	recordingurl: text(),
	attendancesheet: text(),
}, (table) => [
	index("indx_batchsession_batch").using("btree", table.batch.asc().nullsLast().op("text_ops")),
	index("indx_batchsession_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_batchsession_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_batchsession_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_batchsession_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_batchsession_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.batch],
			foreignColumns: [trainingBatchInIndustreeDb.id],
			name: "fk_batchsession_batch_batch"
		}),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_batchsession_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_batchsession_createduser_user"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_batchsession_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_batchsession_updateduser_user"
		}),
]);

export const batchUserApprovalInIndustreeDb = industreeDb.table("BatchUserApproval", {
	id: text().primaryKey().notNull(),
	tenant: text().notNull(),
	batch: text().notNull(),
	userid: text().notNull(),
	isapproved: boolean().default(false),
	approveddatetime: timestamp({ mode: 'string' }),
	batchstudentapprovalcol: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text().notNull(),
}, (table) => [
	index("indx_batchuserapproval_batch").using("btree", table.batch.asc().nullsLast().op("text_ops")),
	index("indx_batchuserapproval_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_batchuserapproval_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_batchuserapproval_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_batchuserapproval_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_batchuserapproval_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_batchuserapproval_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.batch],
			foreignColumns: [trainingBatchInIndustreeDb.id],
			name: "fk_batchuserapproval_batch_batch"
		}),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_batchuserapproval_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_batchuserapproval_createduser_user"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_batchuserapproval_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_batchuserapproval_updateduser_user"
		}),
]);

export const communityProfileInIndustreeDb = industreeDb.table("CommunityProfile", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	location: text(),
	village: text(),
	gramPanchayat: text("gram_panchayat"),
	totalHouseholds: integer("total_households"),
	womenInShgs: integer("women_in_shgs"),
	castesOfSelectedCommunity: text("castes_of_selected_community"),
	majorCommunities: text("major_communities"),
	landRightsStatus: text("land_rights_status"),
	landholdingMinAcres: numeric("landholding_min_acres", { precision: 6, scale:  2 }),
	landholdingMaxAcres: numeric("landholding_max_acres", { precision: 6, scale:  2 }),
	distanceToMandal: numeric("distance_to_mandal", { precision: 6, scale:  2 }),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("idx_communityprofile_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.location],
			foreignColumns: [locationCodesInIndustreeDb.id],
			name: "CommunityProfile_location_fkey"
		}),
	check("CommunityProfile_distance_to_mandal_check", sql`(distance_to_mandal >= (1)::numeric) AND (distance_to_mandal <= (2)::numeric)`),
	check("CommunityProfile_landholding_max_acres_check", sql`(landholding_max_acres >= (1)::numeric) AND (landholding_max_acres <= (4)::numeric)`),
	check("CommunityProfile_landholding_min_acres_check", sql`(landholding_min_acres >= (1)::numeric) AND (landholding_min_acres <= (4)::numeric)`),
	check("CommunityProfile_total_households_check", sql`(total_households >= 2) AND (total_households <= 4)`),
	check("CommunityProfile_women_in_shgs_check", sql`(women_in_shgs >= 2) AND (women_in_shgs <= 4)`),
]);

export const contentInIndustreeDb = industreeDb.table("Content", {
	id: text().primaryKey().notNull(),
	tenant: text().notNull(),
	title: text().notNull(),
	description: text().notNull(),
	url: text().notNull(),
	publishedBy: text().notNull(),
	contentType: text().notNull(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	createdUser: text().notNull(),
	updatedUser: text(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	notes: text(),
	iconPic: text(),
	previousId: text(),
	contentSubType: text().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.contentType],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "Content_contentType_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.contentSubType],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "Content_contentsubType_fkey"
		}),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "Content_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Content_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.tenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "Content_tenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "Content_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Content_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const courseInIndustreeDb = industreeDb.table("Course", {
	id: text().primaryKey().notNull(),
	tenant: text().notNull(),
	name: text().notNull(),
	code: text(),
	language: text().notNull(),
	description: text().notNull(),
	ownedBy: text().notNull(),
	endorsedBy: text().notNull(),
	isAssessmentRequired: boolean().default(false).notNull(),
	isPaid: boolean().notNull(),
	price: integer().default(0).notNull(),
	currency: text().notNull(),
	level: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
	duration: integer().default(0).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	discount: integer().default(0).notNull(),
	couponCode: text(),
}, (table) => [
	uniqueIndex("uk_cname").using("btree", table.name.asc().nullsLast().op("text_ops"), table.tenant.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "Course_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Course_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.currency],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "Course_currency_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.language],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "Course_language_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.level],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "Course_level_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.tenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "Course_tenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "Course_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Course_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const contractInIndustreeDb = industreeDb.table("Contract", {
	id: text().primaryKey().notNull(),
	contracttype: text().notNull(),
	domain: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text().notNull(),
}, (table) => [
	index("indx_contract_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_contract_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_contract_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_contract_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_contract_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_contract_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_contract_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_contract_createduser_user"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_contract_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_contract_updateduser_user"
		}),
]);

export const contractVersionInIndustreeDb = industreeDb.table("ContractVersion", {
	id: text().primaryKey().notNull(),
	contract: text().notNull(),
	version: integer().notNull(),
	contractvalue: integer(),
	effectivefrom: timestamp({ mode: 'string' }),
	effectiveto: timestamp({ mode: 'string' }),
	terminateddate: timestamp({ mode: 'string' }),
	satge: text(),
	tenant: text().notNull(),
	terminatedby: integer(),
	terminationnotes: text(),
	signedby: integer(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text().notNull(),
}, (table) => [
	index("indx_contractversion_contract").using("btree", table.contract.asc().nullsLast().op("text_ops")),
	index("indx_contractversion_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_contractversion_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_contractversion_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_contractversion_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_contractversion_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_contractversion_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.contract],
			foreignColumns: [contractInIndustreeDb.id],
			name: "fk_contractversion_contract_contract"
		}),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_contractversion_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_contractversion_createduser_user"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_contractversion_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_contractversion_updateduser_user"
		}),
]);

export const contractProductPriceInIndustreeDb = industreeDb.table("ContractProductPrice", {
	id: text().primaryKey().notNull(),
	contractproduct: text().notNull(),
	pricingtype: text(),
	billingperiod: text(),
	minrange: integer(),
	maxrange: integer(),
	unitprice: integer(),
	currency: text(),
	percentshare: numeric({ precision: 3, scale:  2 }),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text().notNull(),
}, (table) => [
	index("indx_contractproductprice_contractproduct").using("btree", table.contractproduct.asc().nullsLast().op("text_ops")),
	index("indx_contractproductprice_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_contractproductprice_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_contractproductprice_currency").using("btree", table.currency.asc().nullsLast().op("text_ops")),
	index("indx_contractproductprice_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_contractproductprice_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_contractproductprice_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_contractproductprice_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.contractproduct],
			foreignColumns: [contractProductInIndustreeDb.id],
			name: "fk_contractproductprice_contractproduct_contractproduct"
		}),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_contractproductprice_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_contractproductprice_createduser_user"
		}),
	foreignKey({
			columns: [table.currency],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_contractproductprice_currency_refdata"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_contractproductprice_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_contractproductprice_updateduser_user"
		}),
]);

export const contractProductInIndustreeDb = industreeDb.table("ContractProduct", {
	id: text().primaryKey().notNull(),
	contractversion: text().notNull(),
	productsku: text().notNull(),
	tenant: text().notNull(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text().notNull(),
}, (table) => [
	index("indx_contractproduct_contractversion").using("btree", table.contractversion.asc().nullsLast().op("text_ops")),
	index("indx_contractproduct_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_contractproduct_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_contractproduct_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_contractproduct_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_contractproduct_productsku").using("btree", table.productsku.asc().nullsLast().op("text_ops")),
	index("indx_contractproduct_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_contractproduct_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.contractversion],
			foreignColumns: [contractVersionInIndustreeDb.id],
			name: "fk_contractproduct_contractversion_contractversion"
		}),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_contractproduct_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_contractproduct_createduser_user"
		}),
	foreignKey({
			columns: [table.productsku],
			foreignColumns: [productSkuInIndustreeDb.id],
			name: "fk_contractproduct_productsku_productsku"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_contractproduct_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_contractproduct_updateduser_user"
		}),
]);

export const complianceVerificationInIndustreeDb = industreeDb.table("ComplianceVerification", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	fallsUnderProtectedArea: text("falls_under_protected_area"),
	protectedAreaName: text("protected_area_name"),
	heritageSiteNearby: text("heritage_site_nearby"),
	heritageSiteNames: text("heritage_site_names"),
	heritageSiteDistance: text("heritage_site_distance"),
	adjoiningForestArea: text("adjoining_forest_area"),
	forestDistance: text("forest_distance"),
	adjoiningWaterBody: text("adjoining_water_body"),
	adjoiningThreatenedEcosystem: text("adjoining_threatened_ecosystem"),
	threatenedEcosystemNames: text("threatened_ecosystem_names"),
	retSpeciesFound: text("ret_species_found"),
	retSpeciesPlants: text("ret_species_plants"),
	retSpeciesAnimals: text("ret_species_animals"),
	retSpeciesBirds: text("ret_species_birds"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	plotid: uuid(),
	waterBodyDistance: text("water_body_distance"),
	plantationid: uuid(),
}, (table) => [
	index("idx_complianceverification_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ComplianceVerification_user_id_fkey"
		}),
	foreignKey({
			columns: [table.forestDistance],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_complianceverification_forest_distance"
		}),
	foreignKey({
			columns: [table.heritageSiteDistance],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_complianceverification_heritage_site_distance"
		}),
	foreignKey({
			columns: [table.plantationid],
			foreignColumns: [plantationDetailsInIndustreeDb.id],
			name: "fk_complianceverification_plantationid"
		}),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "fk_complianceverification_plotid"
		}),
	foreignKey({
			columns: [table.waterBodyDistance],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_complianceverification_water_body_distance"
		}),
]);

export const courseMetaDataInIndustreeDb = industreeDb.table("CourseMetaData", {
	id: text().primaryKey().notNull(),
	course: text().notNull(),
	entityType: text().notNull(),
	primaryValue: text().notNull(),
	secondaryValue: text(),
	sequence: integer().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
}, (table) => [
	foreignKey({
			columns: [table.course],
			foreignColumns: [courseInIndustreeDb.id],
			name: "CourseMetaData_course_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "CourseMetaData_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "CourseMetaData_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.entityType],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "CourseMetaData_entityType_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "CourseMetaData_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "CourseMetaData_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const courseModuleContentInIndustreeDb = industreeDb.table("CourseModuleContent", {
	id: text().primaryKey().notNull(),
	courseModule: text().notNull(),
	content: text().notNull(),
	sequence: integer().default(0).notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.content],
			foreignColumns: [contentInIndustreeDb.id],
			name: "CourseModuleContent_content_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.courseModule],
			foreignColumns: [courseModuleInIndustreeDb.id],
			name: "CourseModuleContent_courseModule_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "CourseModuleContent_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "CourseModuleContent_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "CourseModuleContent_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "CourseModuleContent_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const crpSelfRegistrationInIndustreeDb = industreeDb.table("CrpSelfRegistration", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	location: text(),
	gramPanchayat: text("gram_panchayat"),
	village: text(),
	firstName: text("first_name"),
	lastName: text("last_name"),
	contactNumber: text("contact_number"),
	aadhaarNumber: text("aadhaar_number"),
	education: text(),
	maritalStatus: text("marital_status"),
	hasSmartphone: text("has_smartphone"),
	accname: text(),
	bankacc: text(),
	bank: text(),
	branch: text(),
	brcode: text(),
	passbookAttachment: text("passbook_attachment"),
	aadhaarAttachment: text("aadhaar_attachment"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("idx_crpselfregistration_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.location],
			foreignColumns: [locationCodesInIndustreeDb.id],
			name: "CrpSelfRegistration_location_fkey"
		}),
	check("CrpSelfRegistration_aadhaar_number_check", sql`aadhaar_number ~ '^[0-9]{12}$'::text`),
	check("CrpSelfRegistration_contact_number_check", sql`contact_number ~ '^[0-9]{10}$'::text`),
]);

export const courseModuleInIndustreeDb = industreeDb.table("CourseModule", {
	id: text().primaryKey().notNull(),
	course: text().notNull(),
	name: text().notNull(),
	description: text().notNull(),
	minPassScore: integer().default(0).notNull(),
	sequence: integer().default(0).notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
	assessment: text(),
}, (table) => [
	foreignKey({
			columns: [table.assessment],
			foreignColumns: [assessmentInIndustreeDb.id],
			name: "CourseModule_assessment_fkey"
		}),
	foreignKey({
			columns: [table.course],
			foreignColumns: [courseInIndustreeDb.id],
			name: "CourseModule_course_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "CourseModule_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "CourseModule_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "CourseModule_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "CourseModule_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const cronStatusInIndustreeDb = industreeDb.table("CronStatus", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	jobName: text("job_name").notNull(),
	jobType: text("job_type").notNull(),
	module: text().notNull(),
	windowStart: timestamp("window_start", { withTimezone: true, mode: 'string' }).notNull(),
	windowEnded: timestamp("window_ended", { withTimezone: true, mode: 'string' }).notNull(),
	duration: text().notNull(),
	nextRunAt: timestamp("next_run_at", { withTimezone: true, mode: 'string' }),
	records: integer().default(0),
	status: text().notNull(),
	errorMessage: text("error_message"),
	errorCode: text("error_code"),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	check("CronStatus_job_type_check", sql`job_type = ANY (ARRAY['Manual'::text, 'Cron'::text])`),
	check("CronStatus_module_check", sql`module = ANY (ARRAY['Baseline'::text, 'LandVerfication'::text, 'SoilSampleCollection'::text, 'PlantationEvaluation'::text, 'PlantationMonitoring'::text])`),
	check("CronStatus_status_check", sql`status = ANY (ARRAY['Running'::text, 'Success'::text, 'Failed'::text])`),
]);

export const courseLinkedEntityInIndustreeDb = industreeDb.table("CourseLinkedEntity", {
	id: text().primaryKey().notNull(),
	course: text().notNull(),
	entityType: text().notNull(),
	entityValue: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.course],
			foreignColumns: [courseInIndustreeDb.id],
			name: "CourseLinkedEntity_course_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "CourseLinkedEntity_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "CourseLinkedEntity_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.entityType],
			foreignColumns: [dataClassInIndustreeDb.code],
			name: "CourseLinkedEntity_entityType_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.entityValue],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "CourseLinkedEntity_entityValue_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "CourseLinkedEntity_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "CourseLinkedEntity_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const crpTrainingDetailsInIndustreeDb = industreeDb.table("CrpTrainingDetails", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	location: text(),
	gramPanchayat: text("gram_panchayat"),
	village: text(),
	trainingDate: date("training_date"),
	totalCrps: integer("total_crps"),
	crpsAttended: integer("crps_attended"),
	trainingPhoto: text("training_photo"),
	attendanceSheetPhoto: text("attendance_sheet_photo"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	trainingType: text("training_type"),
}, (table) => [
	index("idx_crptrainingdetails_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.trainingType],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "CrpTrainingDetails_training_type_fkey"
		}),
	check("CrpTrainingDetails_crps_attended_check", sql`(crps_attended >= 1) AND (crps_attended <= 3)`),
	check("CrpTrainingDetails_total_crps_check", sql`(total_crps >= 1) AND (total_crps <= 3)`),
]);

export const customerInIndustreeDb = industreeDb.table("Customer", {
	id: text().primaryKey().notNull(),
	name: text(),
	type: text().notNull(),
	gstCategory: text("gst_category").notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
	sourceId: text("source_id").notNull(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Customer_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Customer_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	unique("customer_sourceid_key").on(table.sourceId),
]);

export const deliveryNoteItemInIndustreeDb = industreeDb.table("DeliveryNoteItem", {
	id: text().primaryKey().notNull(),
	item: text().notNull(),
	deliverynote: text(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
	rate: doublePrecision().notNull(),
	quantity: integer().notNull(),
	uom: text(),
	amount: doublePrecision(),
	taxesAndCharges: doublePrecision(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "DeliveryNoteItem_createdUser_fkey"
		}),
	foreignKey({
			columns: [table.deliverynote],
			foreignColumns: [deliveryNoteInIndustreeDb.id],
			name: "DeliveryNoteItem_deliveryNote_fkey"
		}),
	foreignKey({
			columns: [table.item],
			foreignColumns: [itemInIndustreeDb.id],
			name: "DeliveryNoteItem_item_fkey"
		}),
	foreignKey({
			columns: [table.uom],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "DeliveryNoteItem_uom_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "DeliveryNote_updatedUser_fkey"
		}),
]);

export const dataClassHierarchyInIndustreeDb = industreeDb.table("DataClassHierarchy", {
	id: text().primaryKey().notNull(),
	refclass: text().notNull(),
	parentrefclass: text().notNull(),
	isactive: boolean().default(false).notNull(),
	previousid: text().notNull(),
}, (table) => [
	index("indx_refclasshierarchy_parentrefclass").using("btree", table.parentrefclass.asc().nullsLast().op("text_ops")),
	index("indx_refclasshierarchy_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_refclasshierarchy_refclass").using("btree", table.refclass.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.parentrefclass],
			foreignColumns: [dataClassInIndustreeDb.id],
			name: "fk_refclasshierarchy_parentrefclass_refclass"
		}),
	foreignKey({
			columns: [table.refclass],
			foreignColumns: [dataClassInIndustreeDb.id],
			name: "fk_refclasshierarchy_refclass_refclass"
		}),
]);

export const deliveryNoteInIndustreeDb = industreeDb.table("DeliveryNote", {
	id: text().primaryKey().notNull(),
	date: date().notNull(),
	company: text().notNull(),
	postingTime: time().notNull(),
	customer: text().notNull(),
	warehouse: text().notNull(),
	salesAndTaxTemplate: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
	amount: doublePrecision().notNull(),
	taxesAndCharges: doublePrecision(),
	totalQuantity: integer(),
	valuechain: text(),
	series: text(),
	sequence: integer(),
}, (table) => [
	foreignKey({
			columns: [table.company],
			foreignColumns: [companyInIndustreeDb.id],
			name: "DeliveryNote_company_fkey"
		}),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "DeliveryNote_createdUser_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "DeliveryNote_updatedUser_fkey"
		}),
	foreignKey({
			columns: [table.warehouse],
			foreignColumns: [warehouseInIndustreeDb.id],
			name: "DeliveryNote_warehouse_fkey"
		}),
	foreignKey({
			columns: [table.customer],
			foreignColumns: [customerInIndustreeDb.id],
			name: "PurchaseInvoice_customer_fkey"
		}),
	foreignKey({
			columns: [table.salesAndTaxTemplate],
			foreignColumns: [salesTaxesInIndustreeDb.id],
			name: "PurchaseInvoice_salesAndTaxTemplate_fkey"
		}),
	foreignKey({
			columns: [table.valuechain],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PurchaseInvoice_valuechain_fkey"
		}),
]);

export const eventMltInIndustreeDb = industreeDb.table("EventMlt", {
	id: text().primaryKey().notNull(),
	event: text().notNull(),
	text: text(),
	language: text().notNull(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("indx_eventmlt_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_eventmlt_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_eventmlt_event").using("btree", table.event.asc().nullsLast().op("text_ops")),
	index("indx_eventmlt_language").using("btree", table.language.asc().nullsLast().op("text_ops")),
	index("indx_eventmlt_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_eventmlt_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
]);

export const farmerDairyLinkedEntityInIndustreeDb = industreeDb.table("FarmerDairyLinkedEntity", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	section: text().notNull(),
	entityType: text().notNull(),
	entityValue: text().notNull(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	plotid: uuid(),
	plantationid: uuid(),
}, (table) => [
	index("idx_farmerdairylinkedentity_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.entityType],
			foreignColumns: [dataClassInIndustreeDb.id],
			name: "FarmerDairyLinkedEntity_entityType_fkey"
		}),
	foreignKey({
			columns: [table.entityValue],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "FarmerDairyLinkedEntity_entityValue_fkey"
		}),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "FarmerDairyLinkedEntity_user_id_fkey"
		}),
	foreignKey({
			columns: [table.plantationid],
			foreignColumns: [plantationDetailsInIndustreeDb.id],
			name: "fk_farmerdairylinked_plantationid"
		}),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "fk_farmerdairylinked_plotid"
		}),
]);

export const invoiceInIndustreeDb = industreeDb.table("Invoice", {
	id: text().primaryKey().notNull(),
	invoicenumber: text(),
	invoicemajortype: text(),
	billingfromdate: date().notNull(),
	binnlingtodate: date().notNull(),
	generateddate: date().notNull(),
	order: text().notNull(),
	contractversion: text().notNull(),
	subtotal: doublePrecision().notNull(),
	amountafterdiscount: doublePrecision(),
	totaltaxamount: doublePrecision().notNull(),
	totalcurrentcharge: doublePrecision().notNull(),
	grandtotalpayable: doublePrecision().notNull(),
	documenttype: text(),
	invoicetemplate: text(),
	parentinvoicenumber: text(),
	tenant: text(),
	declarationrcm: integer(),
	paymentstaus: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text().notNull(),
}, (table) => [
	index("indx_invoice_contractversion").using("btree", table.contractversion.asc().nullsLast().op("text_ops")),
	index("indx_invoice_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_invoice_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_invoice_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_invoice_invoicemajortype").using("btree", table.invoicemajortype.asc().nullsLast().op("text_ops")),
	index("indx_invoice_invoicetemplate").using("btree", table.invoicetemplate.asc().nullsLast().op("text_ops")),
	index("indx_invoice_order").using("btree", table.order.asc().nullsLast().op("text_ops")),
	index("indx_invoice_paymentstaus").using("btree", table.paymentstaus.asc().nullsLast().op("text_ops")),
	index("indx_invoice_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_invoice_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_invoice_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.contractversion],
			foreignColumns: [contractVersionInIndustreeDb.id],
			name: "fk_invoice_contractversion_contractversion"
		}),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_invoice_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_invoice_createduser_user"
		}),
	foreignKey({
			columns: [table.invoicemajortype],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_invoice_invoicemajortype_refdata"
		}),
	foreignKey({
			columns: [table.invoicetemplate],
			foreignColumns: [invoiceTemplateInIndustreeDb.id],
			name: "fk_invoice_invoicetemplate_invoicetemplate"
		}),
	foreignKey({
			columns: [table.order],
			foreignColumns: [orderInIndustreeDb.id],
			name: "fk_invoice_order_order"
		}),
	foreignKey({
			columns: [table.paymentstaus],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_invoice_paymentstaus_refdata"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_invoice_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_invoice_updateduser_user"
		}),
]);

export const farmerDairyQuestionTranslationInIndustreeDb = industreeDb.table("FarmerDairyQuestionTranslation", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	questionId: uuid("question_id").notNull(),
	languageCode: text("language_code").notNull(),
	translatedText: text("translated_text").notNull(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
}, (table) => [
	index("idx_farmerdairyquestiontranslation_isactive_lang_question").using("btree", table.isactive.asc().nullsLast().op("uuid_ops"), table.languageCode.asc().nullsLast().op("uuid_ops"), table.questionId.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.languageCode],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "FarmerDairyQuestionTranslation_language_code_fkey"
		}),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [farmerDairyQuestionInIndustreeDb.id],
			name: "fk_question_translation"
		}).onUpdate("cascade").onDelete("restrict"),
	unique("uq_farmerdairyquestiontrans_questionid_lang").on(table.languageCode, table.questionId),
]);

export const farmerDiaryPlantationDetailsInIndustreeDb = industreeDb.table("FarmerDiaryPlantationDetails", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	yearOfPlantation: integer("year_of_plantation"),
	alivePlantCount: integer("alive_plant_count"),
	plantSpacing: numeric("plant_spacing", { precision: 4, scale:  2 }),
	avgCulmCount: integer("avg_culm_count"),
	avgCulmHeight: numeric("avg_culm_height", { precision: 4, scale:  2 }),
	otherFertilizerName: text("other_fertilizer_name"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	plotid: uuid(),
	plantationid: uuid(),
}, (table) => [
	index("idx_farmerdiaryplantationdetails_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "FarmerDiaryPlantationDetails_user_id_fkey"
		}),
	foreignKey({
			columns: [table.plantationid],
			foreignColumns: [plantationDetailsInIndustreeDb.id],
			name: "fk_farmerdiary_plantationid"
		}),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "fk_farmerdiary_plotid"
		}),
	check("FarmerDiaryPlantationDetails_alive_plant_count_check", sql`(alive_plant_count >= 1) AND (alive_plant_count <= 999)`),
	check("FarmerDiaryPlantationDetails_avg_culm_count_check", sql`(avg_culm_count >= 1) AND (avg_culm_count <= 999)`),
]);

export const farmerDocumentationInIndustreeDb = industreeDb.table("FarmerDocumentation", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	fscDeclarationFormSubmitted: text("fsc_declaration_form_submitted"),
	mbtMembershipCertificateReceived: text("mbt_membership_certificate_received"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	plotid: uuid(),
	plantationid: uuid(),
}, (table) => [
	index("idx_farmerdocumentation_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "FarmerDocumentation_user_id_fkey"
		}),
	foreignKey({
			columns: [table.plantationid],
			foreignColumns: [plantationDetailsInIndustreeDb.id],
			name: "fk_farmerdocumentation_plantationid"
		}),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "fk_farmerdocumentation_plotid"
		}),
]);

export const farmerLandMappingInIndustreeDb = industreeDb.table("FarmerLandMapping", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	landAreaAcres: numeric("land_area_acres", { precision: 6, scale:  2 }),
	geofence: text(),
	location: text(),
	altitude: numeric({ precision: 6, scale:  2 }),
	landPhoto: text("land_photo"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	plotid: uuid(),
	plantationid: uuid(),
}, (table) => [
	index("idx_farmerlandmapping_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "FarmerLandMapping_user_id_fkey"
		}),
	foreignKey({
			columns: [table.plantationid],
			foreignColumns: [plantationDetailsInIndustreeDb.id],
			name: "fk_farmerlandmapping_plantationid"
		}),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "fk_farmerlandmapping_plotid"
		}),
]);

export const farmerTrainingDetailsInIndustreeDb = industreeDb.table("FarmerTrainingDetails", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	location: text(),
	gramPanchayat: text("gram_panchayat"),
	village: text(),
	trainingDate: date("training_date"),
	totalSelectedFarmers: integer("total_selected_farmers"),
	participantsAttended: integer("participants_attended"),
	trainingPhoto: text("training_photo"),
	attendanceSheetPhoto: text("attendance_sheet_photo"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	trainingType: text("training_type"),
}, (table) => [
	index("idx_farmertrainingdetails_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.trainingType],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "FarmerTrainingDetails_training_type_fkey"
		}),
	check("FarmerTrainingDetails_participants_attended_check", sql`(participants_attended >= 1) AND (participants_attended <= 3)`),
	check("FarmerTrainingDetails_total_selected_farmers_check", sql`(total_selected_farmers >= 1) AND (total_selected_farmers <= 3)`),
]);

export const geographicalConditionsInIndustreeDb = industreeDb.table("GeographicalConditions", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	location: text(),
	village: text(),
	gramPanchayat: text("gram_panchayat"),
	topography: text(),
	landform: text(),
	soilType: text("soil_type"),
	soilColor: text("soil_color"),
	soilCondition: text("soil_condition"),
	barrenLandAvailable: text("barren_land_available"),
	altitude: numeric({ precision: 6, scale:  2 }),
	communityInterest: text("community_interest"),
	suitableForBamboo: text("suitable_for_bamboo"),
	additionalRemarks: text("additional_remarks"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("idx_geographicalconditions_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.location],
			foreignColumns: [locationCodesInIndustreeDb.id],
			name: "GeographicalConditions_location_fkey"
		}),
]);

export const gramPanchayatInIndustreeDb = industreeDb.table("GramPanchayat", {
	id: text().default(gen_random_uuid()).primaryKey().notNull(),
	name: text().notNull(),
	description: text(),
	locationcode: text().notNull(),
	createdby: text().notNull(),
	createdat: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updatedby: text(),
	updatedat: timestamp({ mode: 'string' }),
	isactive: boolean().default(true),
}, (table) => [
	foreignKey({
			columns: [table.locationcode],
			foreignColumns: [locationCodesInIndustreeDb.id],
			name: "GramPanchayat_locationcode_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
]);

export const employeeDataInIndustreeDb = industreeDb.table("EmployeeData", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	firstName: text("first_name").notNull(),
	fullName: text("full_name").notNull(),
	gender: text(),
	dateOfBirth: date("date_of_birth"),
	dateOfJoining: date("date_of_joining").notNull(),
	employeeNumber: text("employee_number").notNull(),
	status: text().default('Active').notNull(),
	companyId: text("company_id"),
	isactive: boolean().default(true).notNull(),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	createduser: text(),
	updateduser: text(),
	previousid: uuid(),
	notes: text(),
}, (table) => [
	index("idx_employee_company").using("btree", table.companyId.asc().nullsLast().op("text_ops")),
	index("idx_employee_status").using("btree", table.status.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_employee_createduser"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_employee_updateduser"
		}).onUpdate("cascade").onDelete("set null"),
	unique("uq_employee_number").on(table.employeeNumber),
	check("EmployeeData_status_check", sql`status = ANY (ARRAY['Active'::text, 'Inactive'::text, 'Suspended'::text, 'Left'::text])`),
]);

export const farmerDairyFieldRequirementConfigInIndustreeDb = industreeDb.table("FarmerDairyFieldRequirementConfig", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	locationcode: text().notNull(),
	questionId: uuid("question_id").notNull(),
	isrequired: boolean().default(false),
	isvisible: boolean().default(true),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("idx_farmerdairyfieldrequirementconfig_isactive_locationcode").using("btree", table.isactive.asc().nullsLast().op("text_ops"), table.locationcode.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.locationcode],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "fk_farmerdairyfieldreqconfig_locationcode"
		}),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [farmerDairyQuestionInIndustreeDb.id],
			name: "fk_farmerdairyfieldreqconfig_question_id"
		}),
]);

export const invoiceItemsInIndustreeDb = industreeDb.table("InvoiceItems", {
	id: text().primaryKey().notNull(),
	invoice: text().notNull(),
	productsku: text().notNull(),
	itemtext: text(),
	itemmajortype: text(),
	itemsequence: integer(),
	contractterm: text(),
	price: doublePrecision().notNull(),
	quantity: doublePrecision().notNull(),
	cgst: numeric({ precision: 10, scale:  2 }),
	igst: numeric({ precision: 10, scale:  2 }),
	sgst: numeric({ precision: 10, scale:  2 }),
	disciunttype: integer(),
	discountvalue: numeric({ precision: 10, scale:  2 }),
	penaltytype: text(),
	penaltyvalue: numeric({ precision: 10, scale:  2 }),
	amountbeforetax: doublePrecision(),
	totalamount: doublePrecision().notNull(),
	tenant: text().notNull(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text().notNull(),
}, (table) => [
	index("indx_invoiceitems_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_invoiceitems_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_invoiceitems_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_invoiceitems_invoice").using("btree", table.invoice.asc().nullsLast().op("text_ops")),
	index("indx_invoiceitems_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_invoiceitems_productsku").using("btree", table.productsku.asc().nullsLast().op("text_ops")),
	index("indx_invoiceitems_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_invoiceitems_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_invoiceitems_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_invoiceitems_createduser_user"
		}),
	foreignKey({
			columns: [table.invoice],
			foreignColumns: [invoiceInIndustreeDb.id],
			name: "fk_invoiceitems_invoice_invoice"
		}),
	foreignKey({
			columns: [table.productsku],
			foreignColumns: [productSkuInIndustreeDb.id],
			name: "fk_invoiceitems_productsku_productsku"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_invoiceitems_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_invoiceitems_updateduser_user"
		}),
]);

export const farmerDairyQuestionInIndustreeDb = industreeDb.table("FarmerDairyQuestion", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	section: text().notNull(),
	sectionorder: integer().notNull(),
	questionorder: integer().notNull(),
	questiontext: text().notNull(),
	questiongroup: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
	submodule: text(),
	submoduleorder: integer(),
	isConditional: boolean("is_conditional").default(false),
	parentValue: text("parent_value"),
	otherParentValue: text("other_parent_value"),
	parentQuestionId: uuid("parent_question_id"),
}, (table) => [
	index("idx_farmerdairyquestion_isactive_section").using("btree", table.isactive.asc().nullsLast().op("text_ops"), table.section.asc().nullsLast().op("bool_ops")),
	foreignKey({
			columns: [table.otherParentValue],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "FarmerDairyQuestion_other_parent_value_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.parentQuestionId],
			foreignColumns: [table.id],
			name: "FarmerDairyQuestion_parent_question_id_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.parentValue],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "FarmerDairyQuestion_parent_value_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	unique("uq_farmerdairyquestion_text_section").on(table.questiontext, table.section),
]);

export const itemPriceInIndustreeDb = industreeDb.table("ItemPrice", {
	id: text().primaryKey().notNull(),
	uom: text().notNull(),
	itemcode: text().notNull(),
	pricelist: text().notNull(),
	rate: doublePrecision().notNull(),
	currency: text().notNull(),
	sourceid: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ItemPrice_createdUser_fkey"
		}),
	foreignKey({
			columns: [table.itemcode],
			foreignColumns: [itemInIndustreeDb.id],
			name: "ItemPrice_itemCode_fkey"
		}),
	foreignKey({
			columns: [table.pricelist],
			foreignColumns: [priceListInIndustreeDb.id],
			name: "ItemPrice_priceList_fkey"
		}),
	foreignKey({
			columns: [table.uom],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "ItemPrice_uom_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ItemPrice_updatedUser_fkey"
		}),
	unique("itemprice_sourceid_key").on(table.sourceid),
]);

export const itemTaxesChargesInIndustreeDb = industreeDb.table("ItemTaxesCharges", {
	id: text().primaryKey().notNull(),
	account: text().notNull(),
	rate: doublePrecision().notNull(),
	itemtaxtemplate: text().notNull(),
	sourceId: text("source_id").notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.account],
			foreignColumns: [accountInIndustreeDb.id],
			name: "ItemTaxesCharges_account_fkey"
		}),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ItemTaxesCharges_createdUser_fkey"
		}),
	foreignKey({
			columns: [table.itemtaxtemplate],
			foreignColumns: [itemTaxesInIndustreeDb.id],
			name: "ItemTaxesCharges_itemTaxTemplate_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ItemTaxesCharges_updatedUser_fkey"
		}),
	unique("itemtaxescharges_sourceid_key").on(table.sourceId),
]);

export const itemTaxesListInIndustreeDb = industreeDb.table("ItemTaxesList", {
	id: text().primaryKey().notNull(),
	itemtaxtemplate: text().notNull(),
	item: text().notNull(),
	sourceId: text("source_id").notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ItemTaxesList_createdUser_fkey"
		}),
	foreignKey({
			columns: [table.itemtaxtemplate],
			foreignColumns: [itemTaxesInIndustreeDb.id],
			name: "ItemTaxesList_itemTaxTemplate_fkey"
		}),
	foreignKey({
			columns: [table.item],
			foreignColumns: [itemInIndustreeDb.id],
			name: "ItemTaxesList_item_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ItemTaxesList_updatedUser_fkey"
		}),
	unique("ItemTaxesList_source_id_key").on(table.sourceId),
]);

export const itemTaxesInIndustreeDb = industreeDb.table("ItemTaxes", {
	id: text().primaryKey().notNull(),
	title: text().notNull(),
	company: text().notNull(),
	sourceId: text("source_id").notNull(),
	gstTreatment: text("gst_treatment").notNull(),
	gstRate: doublePrecision("gst_rate"),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.company],
			foreignColumns: [companyInIndustreeDb.id],
			name: "ItemTaxes_company_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ItemTaxes_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ItemTaxes_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	unique("itemtaxes_sourceid_key").on(table.sourceId),
]);

export const landAssessmentResultInIndustreeDb = industreeDb.table("LandAssessmentResult", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	totalScore: text("total_score"),
	suitableForBamboo: text("suitable_for_bamboo"),
	remarks: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	plotid: uuid(),
}, (table) => [
	index("idx_landassessmentresult_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "LandAssessmentResult_plotid_fkey"
		}),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "LandAssessmentResult_user_id_fkey"
		}),
]);

export const landMappingInIndustreeDb = industreeDb.table("LandMapping", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	landAreaAcres: numeric("land_area_acres"),
	geoFence: text("geo_fence"),
	location: text(),
	altitude: numeric(),
	landPhotoUrl: text("land_photo_url"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	plotid: uuid(),
}, (table) => [
	index("idx_landmapping_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "LandMapping_plotid_fkey"
		}),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "LandMapping_user_id_fkey"
		}),
]);

export const landAssessmentInIndustreeDb = industreeDb.table("LandAssessment", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	topography: text(),
	landform: text(),
	soilType: text("soil_type"),
	soilColor: text("soil_color"),
	soilCondition: text("soil_condition"),
	irrigationAvailable: text("irrigation_available"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	plotid: uuid(),
	plantationLandUnit: text("plantation_land_unit"),
	howMuchPlantationLandSelected: text("how_much_plantation_land_selected"),
	villageOrganisationStatus: text("village_organisation_status"),
	villageOrganisationName: text("village_organisation_name"),
	landOwnershipType: text("land_ownership_type"),
	plantationLandType: text("plantation_land_type"),
}, (table) => [
	index("idx_landassessment_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.landOwnershipType],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "LandAssessment_land_ownership_type_fkey"
		}),
	foreignKey({
			columns: [table.plantationLandType],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "LandAssessment_plantation_land_type_fkey"
		}),
	foreignKey({
			columns: [table.plantationLandUnit],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "LandAssessment_plantation_land_unit_fkey"
		}),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "LandAssessment_plotid_fkey"
		}),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "LandAssessment_user_id_fkey"
		}),
	foreignKey({
			columns: [table.villageOrganisationStatus],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "LandAssessment_village_organisation_status_fkey"
		}),
]);

export const landPreparationInIndustreeDb = industreeDb.table("LandPreparation", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	landCleaned: text("land_cleaned"),
	landLevelledOrTerraced: text("land_levelled_or_terraced"),
	pitSpacingAsPerGuidelines: text("pit_spacing_as_per_guidelines"),
	pitSpacingDistance: numeric("pit_spacing_distance", { precision: 5, scale:  2 }),
	pitDiggingMethod: text("pit_digging_method"),
	pitDiggingMonth: text("pit_digging_month"),
	preparedLandPhoto: text("prepared_land_photo"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	plotid: uuid(),
}, (table) => [
	index("idx_landpreparation_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "LandPreparation_user_id_fkey"
		}),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "fk_landpreparation_plotid"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const landVerificationConditionalResponseInIndustreeDb = industreeDb.table("LandVerificationConditionalResponse", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	questionId: uuid("question_id").notNull(),
	userId: text("user_id").notNull(),
	responseOption: text("response_option"),
	response: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
	plotId: uuid("plot_id"),
}, (table) => [
	foreignKey({
			columns: [table.plotId],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "LandVerificationConditionalResponse_plot_id"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [landVerificationQuestionInIndustreeDb.id],
			name: "LandVerificationConditionalResponse_question_id_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.responseOption],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "LandVerificationConditionalResponse_response_option_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "LandVerificationConditionalResponse_user_id_fkey"
		}).onUpdate("cascade").onDelete("cascade"),
]);

export const invoiceTemplateInIndustreeDb = industreeDb.table("InvoiceTemplate", {
	id: text().primaryKey().notNull(),
	tenant: text(),
	template: text(),
	templatetype: text(),
	transaction: text(),
	transactiontype: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text().notNull(),
}, (table) => [
	index("indx_invoicetemplate_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_invoicetemplate_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_invoicetemplate_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_invoicetemplate_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_invoicetemplate_templatetype").using("btree", table.templatetype.asc().nullsLast().op("text_ops")),
	index("indx_invoicetemplate_transactiontype").using("btree", table.transactiontype.asc().nullsLast().op("text_ops")),
	index("indx_invoicetemplate_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_invoicetemplate_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_invoicetemplate_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_invoicetemplate_createduser_user"
		}),
	foreignKey({
			columns: [table.templatetype],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_invoicetemplate_templatetype_refdata"
		}),
	foreignKey({
			columns: [table.transactiontype],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_invoicetemplate_transactiontype_refdata"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_invoicetemplate_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_invoicetemplate_updateduser_user"
		}),
]);

export const landVerificationQuestionInIndustreeDb = industreeDb.table("LandVerificationQuestion", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	section: text().notNull(),
	sectionorder: integer().notNull(),
	questionorder: integer().notNull(),
	questiontext: text().notNull(),
	questiongroup: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
	submodule: text(),
	submoduleorder: integer(),
	isConditional: boolean("is_conditional").default(false),
	parentValue: text("parent_value"),
	parentQuestionId: uuid("parent_question_id"),
}, (table) => [
	index("idx_landverificationquestion_isactive_section").using("btree", table.isactive.asc().nullsLast().op("text_ops"), table.section.asc().nullsLast().op("bool_ops")),
	foreignKey({
			columns: [table.parentQuestionId],
			foreignColumns: [table.id],
			name: "LandVerificationQuestion_parent_question_id_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.parentValue],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "LandVerificationQuestion_parent_value_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	unique("uq_landverificationquestion_text_section").on(table.questiontext, table.section),
]);

export const landVerificationInIndustreeDb = industreeDb.table("LandVerification", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	distanceToHome: text("distance_to_home"),
	landholderName: text("landholder_name"),
	farmerLandholderRelationship: text("farmer_landholder_relationship"),
	landSurveyNumber: text("land_survey_number"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	plotid: uuid(),
}, (table) => [
	index("idx_landverification_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "LandVerification_plotid_fkey"
		}),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "LandVerification_user_id_fkey"
		}),
]);

export const landVerificationLinkedEntityInIndustreeDb = industreeDb.table("LandVerificationLinkedEntity", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	section: text().notNull(),
	entityType: text().notNull(),
	entityValue: text().notNull(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	plotid: uuid(),
}, (table) => [
	index("idx_landverificationlinkedentity_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.entityType],
			foreignColumns: [dataClassInIndustreeDb.id],
			name: "LandVerificationLinkedEntity_entityType_fkey"
		}),
	foreignKey({
			columns: [table.entityValue],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "LandVerificationLinkedEntity_entityValue_fkey"
		}),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "LandVerificationLinkedEntity_plotid_fkey"
		}),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "LandVerificationLinkedEntity_user_id_fkey"
		}),
]);

export const itemInIndustreeDb = industreeDb.table("Item", {
	id: text().primaryKey().notNull(),
	code: text().notNull(),
	uom: text().notNull(),
	sourceid: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
	name: text().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Item_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.uom],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "Item_uom_key"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Item_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	unique("item_sourceid_key").on(table.sourceid),
]);

export const landVerificationFieldRequirementConfigInIndustreeDb = industreeDb.table("LandVerificationFieldRequirementConfig", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	locationcode: text().notNull(),
	questionId: uuid("question_id").notNull(),
	isrequired: boolean().default(false),
	isvisible: boolean().default(true),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("idx_landverificationfieldrequirementconfig_isactive_locationcod").using("btree", table.isactive.asc().nullsLast().op("text_ops"), table.locationcode.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.locationcode],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "fk_landverificationfieldreqconfig_locationcode"
		}),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [landVerificationQuestionInIndustreeDb.id],
			name: "fk_landverificationfieldreqconfig_question_id"
		}),
]);

export const learningPlanLinkedEntityInIndustreeDb = industreeDb.table("LearningPlanLinkedEntity", {
	id: text().primaryKey().notNull(),
	learningPlan: text().notNull(),
	entityType: text().notNull(),
	entityValue: text().notNull(),
	sequence: integer().default(0).notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "LearningPlanLinkedEntity_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "LearningPlanLinkedEntity_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.entityType],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "LearningPlanLinkedEntity_entityType_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.learningPlan],
			foreignColumns: [learningPlanInIndustreeDb.id],
			name: "LearningPlanLinkedEntity_learningPlan_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "LearningPlanLinkedEntity_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "LearningPlanLinkedEntity_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const learningPlanInIndustreeDb = industreeDb.table("LearningPlan", {
	id: text().primaryKey().notNull(),
	tenant: text().notNull(),
	name: text().notNull(),
	description: text().notNull(),
	isMandatory: boolean().default(false).notNull(),
	dueDate: timestamp({ precision: 3, mode: 'string' }).notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "LearningPlan_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "LearningPlan_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.tenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "LearningPlan_tenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "LearningPlan_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "LearningPlan_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const learningPlanUserListInIndustreeDb = industreeDb.table("LearningPlanUserList", {
	id: text().primaryKey().notNull(),
	learningPlanAssignment: text().notNull(),
	userMaster: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "LearningPlanUserList_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "LearningPlanUserList_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.learningPlanAssignment],
			foreignColumns: [learningPlanAssignmentInIndustreeDb.id],
			name: "LearningPlanUserList_learningPlanAssignment_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "LearningPlanUserList_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "LearningPlanUserList_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.userMaster],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fkUserMaster"
		}),
]);

export const makeProductDetailsInIndustreeDb = industreeDb.table("MakeProductDetails", {
	id: text().primaryKey().notNull(),
	item: text().notNull(),
	productionbom: text().notNull(),
	quantity: integer().notNull(),
	cost: doublePrecision().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
	make: text().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "MakeProductDetails_createdUser_fkey"
		}),
	foreignKey({
			columns: [table.item],
			foreignColumns: [itemInIndustreeDb.id],
			name: "MakeProductDetails_item_fkey"
		}),
	foreignKey({
			columns: [table.make],
			foreignColumns: [makeInIndustreeDb.id],
			name: "MakeProductDetails_make_fkey"
		}),
	foreignKey({
			columns: [table.productionbom],
			foreignColumns: [productionBomInIndustreeDb.id],
			name: "MakeProductDetails_productionBom_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "MakeProductDetails_updatedUser_fkey"
		}),
]);

export const landVerificationQuestionTranslationInIndustreeDb = industreeDb.table("LandVerificationQuestionTranslation", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	questionId: uuid("question_id").notNull(),
	languageCode: text("language_code").notNull(),
	translatedText: text("translated_text").notNull(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
}, (table) => [
	index("idx_landverificationquestiontranslation_isactive_lang_question").using("btree", table.isactive.asc().nullsLast().op("uuid_ops"), table.languageCode.asc().nullsLast().op("uuid_ops"), table.questionId.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.languageCode],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "LandVerificationQuestionTranslation_language_code_fkey"
		}),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [landVerificationQuestionInIndustreeDb.id],
			name: "fk_question_translation"
		}).onUpdate("cascade").onDelete("restrict"),
	unique("uq_landverificationquestiontrans_questionid_lang").on(table.languageCode, table.questionId),
]);

export const makeWagesDetailsInIndustreeDb = industreeDb.table("MakeWagesDetails", {
	id: text().primaryKey().notNull(),
	producerid: text().notNull(),
	item: text().notNull(),
	productionbom: text().notNull(),
	operation: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
	make: text().notNull(),
	quantity: integer().notNull(),
	income: doublePrecision().default(0),
	hourly: jsonb().default({}),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "MakeWagesDetails_createdUser_fkey"
		}),
	foreignKey({
			columns: [table.item],
			foreignColumns: [itemInIndustreeDb.id],
			name: "MakeWagesDetails_item_fkey"
		}),
	foreignKey({
			columns: [table.make],
			foreignColumns: [makeInIndustreeDb.id],
			name: "MakeWagesDetails_make_fkey"
		}),
	foreignKey({
			columns: [table.operation],
			foreignColumns: [productionBomOperationsInIndustreeDb.id],
			name: "MakeWagesDetails_operation_fkey"
		}),
	foreignKey({
			columns: [table.productionbom],
			foreignColumns: [productionBomInIndustreeDb.id],
			name: "MakeWagesDetails_productionBom_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "MakeWagesDetails_updatedUser_fkey"
		}),
]);

export const makeInIndustreeDb = industreeDb.table("Make", {
	id: text().primaryKey().notNull(),
	date: date().notNull(),
	company: text().notNull(),
	location: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
	totalpiece: integer().notNull(),
	totalIncome: doublePrecision().notNull(),
	totalCost: doublePrecision().notNull(),
	time: time(),
	series: text(),
	valuechain: text(),
	sequence: integer(),
}, (table) => [
	foreignKey({
			columns: [table.company],
			foreignColumns: [companyInIndustreeDb.id],
			name: "Make_company_fkey"
		}),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Make_createdUser_fkey"
		}),
	foreignKey({
			columns: [table.location],
			foreignColumns: [unitLocationInIndustreeDb.id],
			name: "Make_location_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Make_updatedUser_fkey"
		}),
	foreignKey({
			columns: [table.valuechain],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "make_valuechain_fkey"
		}),
]);

export const masterDataTranslationInIndustreeDb = industreeDb.table("MasterDataTranslation", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	masterdataId: text("masterdata_id"),
	languageCode: text("language_code"),
	description: text().notNull(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("idx_masterdatatranslation_isactive_lang_refcode").using("btree", table.isactive.asc().nullsLast().op("text_ops"), table.languageCode.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.languageCode],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "MasterDataTranslation_language_code_fkey"
		}),
	foreignKey({
			columns: [table.masterdataId],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "MasterDataTranslation_masterdata_id_fkey"
		}),
]);

export const locationCodesInIndustreeDb = industreeDb.table("LocationCodes", {
	id: text().primaryKey().notNull(),
	state: text().notNull(),
	statecode: text().notNull(),
	district: text().notNull(),
	districtcode: text().notNull(),
	block: text().notNull(),
	blockcode: text().notNull(),
	mbt: text().notNull(),
	mbtcode: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "LocationCodes_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "LocationCodes_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	unique("mbtuniq").on(table.mbt),
]);

export const masterDataStateConfigInIndustreeDb = industreeDb.table("MasterDataStateConfig", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	statecode: text().notNull(),
	masterdatacode: text().notNull(),
	isvisible: boolean().default(true),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	foreignKey({
			columns: [table.masterdatacode],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "fk_smdc_refdatacode"
		}).onUpdate("cascade").onDelete("restrict"),
	unique("uq_state_masterdata").on(table.masterdatacode, table.statecode),
]);

export const landVerificationTransliteratedEntityInIndustreeDb = industreeDb.table("LandVerificationTransliteratedEntity", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	questionid: uuid().notNull(),
	orgvalue: text().notNull(),
	transliteratedvalue: text().notNull(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: uuid(),
	plotid: uuid(),
	plantationid: uuid(),
}, (table) => [
	foreignKey({
			columns: [table.plantationid],
			foreignColumns: [plantationFollowUpDetailsInIndustreeDb.id],
			name: "fk_transliteratedentity_plantation"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "fk_transliteratedentity_plot"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.questionid],
			foreignColumns: [landVerificationQuestionInIndustreeDb.id],
			name: "fk_transliteratedentity_question"
		}).onUpdate("cascade").onDelete("cascade"),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_transliteratedentity_user"
		}).onUpdate("cascade").onDelete("cascade"),
]);

export const masterDataHierarchyInIndustreeDb = industreeDb.table("MasterDataHierarchy", {
	id: text().primaryKey().notNull(),
	refdata: text().notNull(),
	parentrefdata: text().notNull(),
	isactive: boolean().default(false).notNull(),
	previousid: text(),
}, (table) => [
	index("indx_refdatahierarchy_parentrefdata").using("btree", table.parentrefdata.asc().nullsLast().op("text_ops")),
	index("indx_refdatahierarchy_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_refdatahierarchy_refdata").using("btree", table.refdata.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.parentrefdata],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_refdatahierarchy_parentrefdata_refdata"
		}),
	foreignKey({
			columns: [table.refdata],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_refdatahierarchy_refdata_refdata"
		}),
]);

export const learningPlanAssignmentInIndustreeDb = industreeDb.table("LearningPlanAssignment", {
	id: text().primaryKey().notNull(),
	learningPlan: text().notNull(),
	assignedType: text().notNull(),
	assignedValue: text().notNull(),
	userFlag: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "LearningPlanAssignment_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "LearningPlanAssignment_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.learningPlan],
			foreignColumns: [learningPlanInIndustreeDb.id],
			name: "LearningPlanAssignment_learningPlan_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "LearningPlanAssignment_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "LearningPlanAssignment_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.assignedType],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "fkAssignedType"
		}),
	foreignKey({
			columns: [table.assignedValue],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "fkAssignedValue"
		}),
]);

export const monitoringQuestionInIndustreeDb = industreeDb.table("MonitoringQuestion", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	section: text().notNull(),
	sectionorder: integer().notNull(),
	questionorder: integer().notNull(),
	questiontext: text().notNull(),
	questiongroup: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
	submodule: text(),
	submoduleorder: integer(),
	isConditional: boolean("is_conditional").default(false),
	parentValue: text("parent_value"),
	parentQuestionId: uuid("parent_question_id"),
}, (table) => [
	index("idx_monitoringquestion_isactive_section").using("btree", table.isactive.asc().nullsLast().op("text_ops"), table.section.asc().nullsLast().op("bool_ops")),
	foreignKey({
			columns: [table.parentQuestionId],
			foreignColumns: [table.id],
			name: "MonitoringQuestion_parent_question_id_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.parentValue],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "MonitoringQuestion_parent_value_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	unique("uq_monitoringquestion_text_section").on(table.questiontext, table.section),
]);

export const notificationInIndustreeDb = industreeDb.table("Notification", {
	id: text().primaryKey().notNull(),
	name: text(),
	code: text(),
	actiontype: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text().notNull(),
}, (table) => [
	index("indx_notification_actiontype").using("btree", table.actiontype.asc().nullsLast().op("text_ops")),
	index("indx_notification_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_notification_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_notification_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_notification_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_notification_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	uniqueIndex("indx_unq_notification_code").using("btree", table.code.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.actiontype],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_notification_actiontype_refdata"
		}),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_notification_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_notification_createduser_user"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_notification_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_notification_updateduser_user"
		}),
]);

export const monitoringQuestionTranslationInIndustreeDb = industreeDb.table("MonitoringQuestionTranslation", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	questionId: uuid("question_id").notNull(),
	languageCode: text("language_code").notNull(),
	translatedText: text("translated_text").notNull(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
}, (table) => [
	index("idx_monitoringquestiontranslation_isactive_lang_question").using("btree", table.isactive.asc().nullsLast().op("uuid_ops"), table.languageCode.asc().nullsLast().op("uuid_ops"), table.questionId.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.languageCode],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "MonitoringQuestionTranslation_language_code_fkey"
		}),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [monitoringQuestionInIndustreeDb.id],
			name: "fk_question_translation"
		}).onUpdate("cascade").onDelete("restrict"),
	unique("uq_monitoringquestiontrans_questionid_lang").on(table.languageCode, table.questionId),
]);

export const operationInIndustreeDb = industreeDb.table("Operation", {
	id: text().primaryKey().notNull(),
	name: text().notNull(),
	company: text().notNull(),
	sourceId: text("source_id").notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.company],
			foreignColumns: [companyInIndustreeDb.id],
			name: "Operation_company_fkey"
		}),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Operation_createdUser_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Operation_updatedUser_fkey"
		}),
	unique("operation_sourceid_key").on(table.sourceId),
]);

export const notificationTemplateInIndustreeDb = industreeDb.table("NotificationTemplate", {
	id: text().primaryKey().notNull(),
	templatename: text(),
	contenttype: text(),
	templatedata: text(),
	language: text().notNull(),
	tenant: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text().notNull(),
}, (table) => [
	index("indx_notificationtemplate_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_notificationtemplate_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_notificationtemplate_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_notificationtemplate_language").using("btree", table.language.asc().nullsLast().op("text_ops")),
	index("indx_notificationtemplate_tenant").using("btree", table.tenant.asc().nullsLast().op("text_ops")),
	index("indx_notificationtemplate_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_notificationtemplate_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	uniqueIndex("indx_unq_notificationtemplate_templatename").using("btree", table.templatename.asc().nullsLast().op("text_ops"), table.tenant.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_notificationtemplate_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_notificationtemplate_createduser_user"
		}),
	foreignKey({
			columns: [table.language],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_notificationtemplate_language_refdata"
		}),
	foreignKey({
			columns: [table.tenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_notificationtemplate_tenant_tenant"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_notificationtemplate_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_notificationtemplate_updateduser_user"
		}),
]);

export const paymentInIndustreeDb = industreeDb.table("Payment", {
	id: text().primaryKey().notNull(),
	invoice: text(),
	amount: doublePrecision(),
	paymentdatetime: timestamp({ mode: 'string' }),
	tenant: text(),
	transactionid: text(),
	transactionreference: text(),
	fromactor: text(),
	toactor: text(),
	remarks: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text().notNull(),
}, (table) => [
	index("indx_payment_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_payment_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_payment_fromactor").using("btree", table.fromactor.asc().nullsLast().op("text_ops")),
	index("indx_payment_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_payment_invoice").using("btree", table.invoice.asc().nullsLast().op("text_ops")),
	index("indx_payment_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_payment_toactor").using("btree", table.toactor.asc().nullsLast().op("text_ops")),
	index("indx_payment_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_payment_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_payment_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_payment_createduser_user"
		}),
	foreignKey({
			columns: [table.invoice],
			foreignColumns: [invoiceInIndustreeDb.id],
			name: "fk_payment_invoice_invoice"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_payment_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_payment_updateduser_user"
		}),
]);

export const plantationConditionalResponseInIndustreeDb = industreeDb.table("PlantationConditionalResponse", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	questionId: uuid("question_id").notNull(),
	userId: text("user_id").notNull(),
	responseOption: text("response_option"),
	response: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
}, (table) => [
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [plantationQuestionInIndustreeDb.id],
			name: "PlantationConditionalResponse_question_id_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.responseOption],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PlantationConditionalResponse_response_option_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PlantationConditionalResponse_user_id_fkey"
		}).onUpdate("cascade").onDelete("cascade"),
]);

export const monitoringFieldRequirementConfigInIndustreeDb = industreeDb.table("MonitoringFieldRequirementConfig", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	locationcode: text().notNull(),
	questionId: uuid("question_id").notNull(),
	isrequired: boolean().default(false),
	isvisible: boolean().default(true),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("idx_monitoringfieldrequirementconfig_isactive_locationcode").using("btree", table.isactive.asc().nullsLast().op("text_ops"), table.locationcode.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.locationcode],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "fk_monitoringfieldreqconfig_locationcode"
		}),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [monitoringQuestionInIndustreeDb.id],
			name: "fk_monitoringfieldreqconfig_question_id"
		}),
]);

export const plantationFieldRequirementConfigInIndustreeDb = industreeDb.table("PlantationFieldRequirementConfig", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	locationcode: text().notNull(),
	questionId: uuid("question_id").notNull(),
	isrequired: boolean().default(false),
	isvisible: boolean().default(true),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("idx_plantationfieldrequirementconfig_isactive_locationcode").using("btree", table.isactive.asc().nullsLast().op("text_ops"), table.locationcode.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.locationcode],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "fk_plantationfieldreqconfig_locationcode"
		}),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [plantationQuestionInIndustreeDb.id],
			name: "fk_plantationfieldreqconfig_question_id"
		}),
]);

export const plantationDetailsInIndustreeDb = industreeDb.table("PlantationDetails", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	numberOfSaplingsPlanted: integer("number_of_saplings_planted"),
	fertilizerPerSapling: numeric("fertilizer_per_sapling"),
	plantSpacing: numeric("plant_spacing"),
	plantationDate: date("plantation_date"),
	plantationPhoto: text("plantation_photo"),
	plantationRating: text("plantation_rating"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	plotid: uuid(),
	saplingsReceived: integer("saplings_received"),
	plantationCompleted: text("plantation_completed"),
	plantationNotCompletedReason: text("plantation_not_completed_reason"),
	saplingsAlive: integer("saplings_alive"),
	fertilizerApplied: text("fertilizer_applied"),
	fertilizerType: text("fertilizer_type"),
	chemicalName: text("chemical_name"),
	vermicompostQuantityKg: numeric("vermicompost_quantity_kg"),
	cowDungManureQuantityKg: numeric("cow_dung_manure_quantity_kg"),
	jeevamrutamQuantityKg: numeric("jeevamrutam_quantity_kg"),
	chemicalQuantityKg: numeric("chemical_quantity_kg"),
	bambooPlantationType: text("bamboo_plantation_type"),
	plantationStartDate: date("plantation_start_date"),
	plantationEndDate: date("plantation_end_date"),
	plantationLocation: text("plantation_location"),
	farmerStatus: text("farmer_status"),
	farmerDropoutReason: text("farmer_dropout_reason"),
}, (table) => [
	index("idx_plantationdetails_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.bambooPlantationType],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PlantationDetails_bamboo_plantation_type_fkey"
		}),
	foreignKey({
			columns: [table.farmerStatus],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PlantationDetails_farmer_status_fkey"
		}),
	foreignKey({
			columns: [table.fertilizerApplied],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PlantationDetails_fertilizer_applied_fkey"
		}),
	foreignKey({
			columns: [table.fertilizerType],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PlantationDetails_fertilizer_type_fkey"
		}),
	foreignKey({
			columns: [table.plantationCompleted],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PlantationDetails_plantation_completed_fkey"
		}),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PlantationDetails_user_id_fkey"
		}),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "fk_plantationdetails_plotid"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const orderInIndustreeDb = industreeDb.table("Order", {
	id: text().primaryKey().notNull(),
	totalamount: integer(),
	orderbyuser: text(),
	orderbytenant: text(),
	orderfortenant: text(),
	ordersource: text(),
	sourceid: text(),
	sourceorderid: text(),
	sourceorderby: text(),
	paymentmode: text(),
	paymentnotes: text(),
	receivername: text(),
	transactiondate: timestamp({ mode: 'string' }),
	gstnumber: text(),
	ordertype: text(),
	ordertypestatus: text(),
	createdforactor: text(),
	validuntil: date(),
	packageinfo: text(),
	baddressline1: text(),
	baddressline2: text(),
	bcity: text(),
	bdistrict: text(),
	bstate: text(),
	bcountry: text(),
	bpincode: text(),
	saddressline1: text(),
	saddressline2: text(),
	scity: text(),
	sdistrict: text(),
	sstate: text(),
	scountry: text(),
	spincode: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("indx_order_createdforactor").using("btree", table.createdforactor.asc().nullsLast().op("text_ops")),
	index("indx_order_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_order_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_order_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_order_orderbyuser").using("btree", table.orderbyuser.asc().nullsLast().op("text_ops")),
	index("indx_order_ordersource").using("btree", table.ordersource.asc().nullsLast().op("text_ops")),
	index("indx_order_ordertypestatus").using("btree", table.ordertypestatus.asc().nullsLast().op("text_ops")),
	index("indx_order_paymentmode").using("btree", table.paymentmode.asc().nullsLast().op("text_ops")),
	index("indx_order_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_order_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_order_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_order_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_order_createduser_user"
		}),
	foreignKey({
			columns: [table.orderbyuser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_order_orderbyuser_user"
		}),
	foreignKey({
			columns: [table.ordersource],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_order_ordersource_refdata"
		}),
	foreignKey({
			columns: [table.ordertypestatus],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_order_ordertypestatus_refdata"
		}),
	foreignKey({
			columns: [table.paymentmode],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_order_paymentmode_refdata"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_order_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_order_updateduser_user"
		}),
	foreignKey({
			columns: [table.bcity],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_orderbcity"
		}),
	foreignKey({
			columns: [table.bcountry],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_orderbcoun"
		}),
	foreignKey({
			columns: [table.bdistrict],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_orderbdist"
		}),
	foreignKey({
			columns: [table.bstate],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_orderbstat"
		}),
	foreignKey({
			columns: [table.scity],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_orderscity"
		}),
	foreignKey({
			columns: [table.scountry],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_orderscoun"
		}),
	foreignKey({
			columns: [table.sdistrict],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_ordersdist"
		}),
	foreignKey({
			columns: [table.sstate],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_ordersstat"
		}),
]);

export const monitoringTransliteratedEntityInIndustreeDb = industreeDb.table("MonitoringTransliteratedEntity", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	questionid: uuid().notNull(),
	orgvalue: text().notNull(),
	transliteratedvalue: text().notNull(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: uuid(),
	plotid: uuid(),
	plantationid: uuid(),
}, (table) => [
	foreignKey({
			columns: [table.plantationid],
			foreignColumns: [plantationDetailsInIndustreeDb.id],
			name: "fk_plantationfollowupdetails_plantationid"
		}),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "fk_transliteratedentity_plot"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.questionid],
			foreignColumns: [monitoringQuestionInIndustreeDb.id],
			name: "fk_transliteratedentity_question"
		}).onUpdate("cascade").onDelete("cascade"),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_transliteratedentity_user"
		}).onUpdate("cascade").onDelete("cascade"),
]);

export const monitoringConditionalResponseInIndustreeDb = industreeDb.table("MonitoringConditionalResponse", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	questionId: uuid("question_id").notNull(),
	userId: text("user_id").notNull(),
	responseOption: text("response_option"),
	response: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
	plotId: uuid("plot_id"),
	monitoringId: uuid("monitoring_id"),
}, (table) => [
	foreignKey({
			columns: [table.plotId],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "MonitoringConditionalResponse_plot_id"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [monitoringQuestionInIndustreeDb.id],
			name: "MonitoringConditionalResponse_question_id_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.responseOption],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "MonitoringConditionalResponse_response_option_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "MonitoringConditionalResponse_user_id_fkey"
		}).onUpdate("cascade").onDelete("cascade"),
	foreignKey({
			columns: [table.monitoringId],
			foreignColumns: [plantationFollowUpDetailsInIndustreeDb.id],
			name: "fk_monitoringconditionalresponse_monitoringid"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const plantationManagementInIndustreeDb = industreeDb.table("PlantationManagement", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	waterDrainageAvailable: text("water_drainage_available"),
	diseasesObserved: text("diseases_observed"),
	diseaseControlMeasures: text("disease_control_measures"),
	fireIncidentOccurred: text("fire_incident_occurred"),
	fireControlMeasures: text("fire_control_measures"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	plotid: uuid(),
	plantationid: uuid(),
}, (table) => [
	index("idx_plantationmanagement_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PlantationManagement_user_id_fkey"
		}),
	foreignKey({
			columns: [table.plantationid],
			foreignColumns: [plantationDetailsInIndustreeDb.id],
			name: "fk_plantationmanagement_plantationid"
		}),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "fk_plantationmanagement_plotid"
		}),
]);

export const plantationQuestionTranslationInIndustreeDb = industreeDb.table("PlantationQuestionTranslation", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	questionId: uuid("question_id").notNull(),
	languageCode: text("language_code").notNull(),
	translatedText: text("translated_text").notNull(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
}, (table) => [
	index("idx_plantationquestiontranslation_isactive_lang_question").using("btree", table.isactive.asc().nullsLast().op("uuid_ops"), table.languageCode.asc().nullsLast().op("uuid_ops"), table.questionId.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.languageCode],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "PlantationQuestionTranslation_language_code_fkey"
		}),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [plantationQuestionInIndustreeDb.id],
			name: "fk_question_translation"
		}).onUpdate("cascade").onDelete("restrict"),
	unique("uq_plantationquestiontrans_questionid_lang").on(table.languageCode, table.questionId),
]);

export const plantationFollowUpDetailsInIndustreeDb = industreeDb.table("PlantationFollowUpDetails", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	yearOfPlantation: integer("year_of_plantation"),
	visitDate: date("visit_date"),
	avgSaplingHeight: numeric("avg_sapling_height", { precision: 7, scale:  2 }),
	newShootsAppeared: text("new_shoots_appeared"),
	avgNewShootsCount: numeric("avg_new_shoots_count", { precision: 5, scale:  2 }),
	plantsSurvived: integer("plants_survived"),
	saplingMortality: text("sapling_mortality"),
	mortalityCount: integer("mortality_count"),
	mortalityReasons: text("mortality_reasons"),
	receivedReplacementSaplings: text("received_replacement_saplings"),
	replacementSaplingsCount: integer("replacement_saplings_count"),
	plantationCondition: text("plantation_condition"),
	plantationFollowupPhoto: text("plantation_followup_photo"),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	plantationid: uuid(),
	farmerInterested: text("farmer_interested"),
	performanceRating: text("performance_rating"),
	irrigationSupport: text("irrigation_support"),
	intercropAvailable: text("intercrop_available"),
	plantProtectionAction: text("plant_protection_action"),
	monitoringLocation: text("monitoring_location"),
	farmerStatus: text("farmer_status"),
	farmerDropoutReason: text("farmer_dropout_reason"),
}, (table) => [
	index("idx_plantationfollowupdetails_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.farmerStatus],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PlantationFollowUpDetails_farmer_status_fkey"
		}),
	foreignKey({
			columns: [table.intercropAvailable],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PlantationFollowUpDetails_intercrop_available_fkey"
		}),
	foreignKey({
			columns: [table.irrigationSupport],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PlantationFollowUpDetails_irrigation_support_fkey"
		}),
	foreignKey({
			columns: [table.plantProtectionAction],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PlantationFollowUpDetails_plant_protection_action_fkey"
		}),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PlantationFollowUpDetails_user_id_fkey"
		}),
	foreignKey({
			columns: [table.plantationid],
			foreignColumns: [plantationDetailsInIndustreeDb.id],
			name: "fk_plantationfollowupdetails_plantationid"
		}).onUpdate("cascade").onDelete("set null"),
	check("chk_avg_new_shoots_count", sql`((avg_new_shoots_count)::double precision >= (0)::double precision) AND ((avg_new_shoots_count)::double precision <= (999)::double precision)`),
	check("chk_avg_sapling_height", sql`((avg_sapling_height)::double precision >= (0)::double precision) AND ((avg_sapling_height)::double precision <= (99999)::double precision)`),
	check("chk_mortality_count", sql`(mortality_count >= 0) AND (mortality_count <= 999)`),
	check("chk_plants_survived", sql`(plants_survived >= 0) AND (plants_survived <= 999)`),
	check("chk_replacement_saplings_count", sql`(replacement_saplings_count >= 0) AND (replacement_saplings_count <= 999)`),
]);

export const playlistContentInIndustreeDb = industreeDb.table("PlaylistContent", {
	id: text().primaryKey().notNull(),
	resourcePlaylist: text().notNull(),
	contentId: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
	sequence: integer().default(0).notNull(),
}, (table) => [
	foreignKey({
			columns: [table.contentId],
			foreignColumns: [contentInIndustreeDb.id],
			name: "PlaylistContent_contentId_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PlaylistContent_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.resourcePlaylist],
			foreignColumns: [resourcePlaylistInIndustreeDb.id],
			name: "PlaylistContent_resourcePlaylist_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PlaylistContent_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const projectInIndustreeDb = industreeDb.table("Project", {
	id: text().primaryKey().notNull(),
	tenant: text().notNull(),
	projecttype: text(),
	location: text(),
	status: text(),
	referenceentityid: text(),
	referenceentitytype: text(),
	fromdatetime: timestamp({ mode: 'string' }).notNull(),
	todatetime: timestamp({ mode: 'string' }).notNull(),
	isallday: boolean().default(false),
	creatorid: text(),
	reminder: timestamp({ mode: 'string' }),
	facilitator: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	projectname: text(),
}, (table) => [
	index("indx_project_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_project_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_project_creatorid").using("btree", table.creatorid.asc().nullsLast().op("text_ops")),
	index("indx_project_facilitator").using("btree", table.facilitator.asc().nullsLast().op("text_ops")),
	index("indx_project_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_project_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_project_status").using("btree", table.status.asc().nullsLast().op("text_ops")),
	index("indx_project_type").using("btree", table.projecttype.asc().nullsLast().op("text_ops")),
	index("indx_project_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_project_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_project_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_project_createduser_user"
		}),
	foreignKey({
			columns: [table.creatorid],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_project_creatorid_user"
		}),
	foreignKey({
			columns: [table.facilitator],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_project_facilitator_tenant"
		}),
	foreignKey({
			columns: [table.status],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_project_status_refdata"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_project_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_project_updateduser_user"
		}),
]);

export const priceListInIndustreeDb = industreeDb.table("PriceList", {
	id: text().primaryKey().notNull(),
	name: text().notNull(),
	currency: text().notNull(),
	isbuying: boolean().default(false).notNull(),
	isselling: boolean().default(false).notNull(),
	sourceid: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PriceList_createdUser_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PriceList_updatedUser_fkey"
		}),
	unique("pricelist_sourceid_key").on(table.sourceid),
]);

export const productionBomInIndustreeDb = industreeDb.table("ProductionBOM", {
	id: text().primaryKey().notNull(),
	name: text().notNull(),
	company: text().notNull(),
	item: text().notNull(),
	sourceId: text("source_id").notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.item],
			foreignColumns: [itemInIndustreeDb.id],
			name: "ProductionBOM_account_fkey"
		}),
	foreignKey({
			columns: [table.company],
			foreignColumns: [companyInIndustreeDb.id],
			name: "ProductionBOM_company_fkey"
		}),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ProductionBOM_createdUser_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ProductionBOM_updatedUser_fkey"
		}),
	unique("productionbom_sourceid_key").on(table.sourceId),
]);

export const projectAddressInIndustreeDb = industreeDb.table("ProjectAddress", {
	id: text().primaryKey().notNull(),
	project: text().notNull(),
	addressline1: text(),
	addressline2: text(),
	village: text(),
	town: text(),
	city: text(),
	district: text(),
	state: text().notNull(),
	country: text().notNull(),
	pincode: text(),
	taluk: text(),
	isverified: boolean().default(false),
	verifiedby: text(),
	verifieddatetime: timestamp({ mode: 'string' }),
	lattitude: numeric({ precision: 10, scale:  8 }),
	longitude: numeric({ precision: 10, scale:  8 }),
	landmark: text(),
	panchayat: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("indx_projectaddress_city").using("btree", table.city.asc().nullsLast().op("text_ops")),
	index("indx_projectaddress_country").using("btree", table.country.asc().nullsLast().op("text_ops")),
	index("indx_projectaddress_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_projectaddress_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_projectaddress_district").using("btree", table.district.asc().nullsLast().op("text_ops")),
	index("indx_projectaddress_project").using("btree", table.project.asc().nullsLast().op("text_ops")),
	index("indx_projectaddress_state").using("btree", table.state.asc().nullsLast().op("text_ops")),
	index("indx_projectaddress_taluk").using("btree", table.taluk.asc().nullsLast().op("text_ops")),
	index("indx_projectaddress_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_projectaddress_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	index("indx_projectaddress_verifiedby").using("btree", table.verifiedby.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.city],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_projectaddress_city_refdata"
		}),
	foreignKey({
			columns: [table.country],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_projectaddress_country_refdata"
		}),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_projectaddress_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_projectaddress_createduser_user"
		}),
	foreignKey({
			columns: [table.district],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_projectaddress_district_refdata"
		}),
	foreignKey({
			columns: [table.project],
			foreignColumns: [projectInIndustreeDb.id],
			name: "fk_projectaddress_project_project"
		}),
	foreignKey({
			columns: [table.state],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_projectaddress_state_refdata"
		}),
	foreignKey({
			columns: [table.taluk],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_projectaddress_taluk_refdata"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_projectaddress_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_projectaddress_updateduser_user"
		}),
	foreignKey({
			columns: [table.verifiedby],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_projectaddress_verifiedby_user"
		}),
]);

export const productInIndustreeDb = industreeDb.table("Product", {
	id: text().primaryKey().notNull(),
	name: text(),
	code: text(),
	tenant: text().notNull(),
	description: text(),
	longdescription: text(),
	hsnorsac: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text().notNull(),
}, (table) => [
	index("indx_product_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_product_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_product_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_product_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_product_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_product_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	uniqueIndex("indx_unq_product_code").using("btree", table.code.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_product_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_product_createduser_user"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_product_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_product_updateduser_user"
		}),
]);

export const productionBomOperationsInIndustreeDb = industreeDb.table("ProductionBOMOperations", {
	id: text().primaryKey().notNull(),
	description: text().notNull(),
	operation: text().notNull(),
	time: integer().notNull(),
	rate: doublePrecision().notNull(),
	sourceId: text("source_id").notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
	productionBom: text(),
}, (table) => [
	foreignKey({
			columns: [table.productionBom],
			foreignColumns: [productionBomInIndustreeDb.id],
			name: "ProductionBOMOperations_ProductionBOM_fkey"
		}),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ProductionBOMOperations_createdUser_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ProductionBOMOperations_updatedUser_fkey"
		}),
	unique("productionbomoperations_sourceid_key").on(table.sourceId),
]);

export const plantationQuestionInIndustreeDb = industreeDb.table("PlantationQuestion", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	section: text().notNull(),
	sectionorder: integer().notNull(),
	questionorder: integer().notNull(),
	questiontext: text().notNull(),
	questiongroup: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
	submodule: text(),
	submoduleorder: integer(),
	isConditional: boolean("is_conditional").default(false),
	parentValue: text("parent_value"),
	otherParentValue: text("other_parent_value"),
	parentQuestionId: uuid("parent_question_id"),
}, (table) => [
	index("idx_plantationquestion_isactive_section").using("btree", table.isactive.asc().nullsLast().op("text_ops"), table.section.asc().nullsLast().op("bool_ops")),
	foreignKey({
			columns: [table.otherParentValue],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PlantationQuestion_other_parent_value_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.parentQuestionId],
			foreignColumns: [table.id],
			name: "PlantationQuestion_parent_question_id_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.parentValue],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PlantationQuestion_parent_value_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	unique("uq_plantationquestion_text_section").on(table.questiontext, table.section),
]);

export const productSkuInIndustreeDb = industreeDb.table("ProductSku", {
	id: text().primaryKey().notNull(),
	product: text().notNull(),
	cost: integer(),
	tenant: text().notNull(),
	skucode: text(),
	leadtime: integer(),
	description: text(),
	longdescription: text(),
	minorderquantity: integer(),
	quantity: integer(),
	isbuy: boolean().default(false),
	issell: boolean().default(false),
	isprocess: boolean().default(false),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text().notNull(),
}, (table) => [
	index("indx_productsku_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_productsku_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_productsku_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_productsku_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_productsku_product").using("btree", table.product.asc().nullsLast().op("text_ops")),
	index("indx_productsku_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_productsku_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	uniqueIndex("indx_unq_productsku_skucode").using("btree", table.skucode.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_productsku_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_productsku_createduser_user"
		}),
	foreignKey({
			columns: [table.product],
			foreignColumns: [productInIndustreeDb.id],
			name: "fk_productsku_product_product"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_productsku_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_productsku_updateduser_user"
		}),
]);

export const plantationTransliteratedEntityInIndustreeDb = industreeDb.table("PlantationTransliteratedEntity", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	questionid: uuid().notNull(),
	orgvalue: text().notNull(),
	transliteratedvalue: text().notNull(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: uuid(),
	plotid: uuid(),
	plantationid: uuid(),
}, (table) => [
	foreignKey({
			columns: [table.plantationid],
			foreignColumns: [plantationFollowUpDetailsInIndustreeDb.id],
			name: "fk_transliteratedentity_plantation"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "fk_transliteratedentity_plot"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.questionid],
			foreignColumns: [plantationQuestionInIndustreeDb.id],
			name: "fk_transliteratedentity_question"
		}).onUpdate("cascade").onDelete("cascade"),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_transliteratedentity_user"
		}).onUpdate("cascade").onDelete("cascade"),
]);

export const plotMasterInIndustreeDb = industreeDb.table("PlotMaster", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	landType: text("land_type"),
	previousCropCultivation: text("previous_crop_cultivation"),
	previousCropDetails: text("previous_crop_details"),
	distanceFromHome: text("distance_from_home"),
	landholderNameAadhar: text("landholder_name_aadhar"),
	relationshipWithLandholder: text("relationship_with_landholder"),
	landSurveyNumber: text("land_survey_number"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	userId: text("user_id").notNull(),
	plotName: text("plot_name"),
	geolocation: text(),
	landOwnershipType: text("land_ownership_type"),
}, (table) => [
	index("idx_plotmaster_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.distanceFromHome],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PlotMaster_distance_from_home_fkey"
		}),
	foreignKey({
			columns: [table.landOwnershipType],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PlotMaster_land_ownership_type_fkey"
		}),
	foreignKey({
			columns: [table.landType],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PlotMaster_land_type_fkey"
		}),
	foreignKey({
			columns: [table.previousCropCultivation],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PlotMaster_previous_crop_cultivation_fkey"
		}),
	foreignKey({
			columns: [table.relationshipWithLandholder],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PlotMaster_relationship_with_landholder_fkey"
		}),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PlotMaster_user_id_fkey"
		}),
]);

export const plantationLinkedEntityInIndustreeDb = industreeDb.table("PlantationLinkedEntity", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	section: text().notNull(),
	entityType: text().notNull(),
	entityValue: text().notNull(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	plotid: uuid(),
	plantationdetailsid: uuid(),
	monitoringId: uuid("monitoring_id"),
}, (table) => [
	index("idx_plantationlinkedentity_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.entityType],
			foreignColumns: [dataClassInIndustreeDb.id],
			name: "PlantationLinkedEntity_entityType_fkey"
		}),
	foreignKey({
			columns: [table.entityValue],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PlantationLinkedEntity_entityValue_fkey"
		}),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PlantationLinkedEntity_user_id_fkey"
		}),
	foreignKey({
			columns: [table.monitoringId],
			foreignColumns: [plantationFollowUpDetailsInIndustreeDb.id],
			name: "fk_plantationlinkedentity_monitoringid"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.plantationdetailsid],
			foreignColumns: [plantationDetailsInIndustreeDb.id],
			name: "fk_plantationlinkedentity_plantationdetailsid"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "fk_plantationlinkedentity_plotid"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const purchaseInvoiceItemInIndustreeDb = industreeDb.table("PurchaseInvoiceItem", {
	id: text().primaryKey().notNull(),
	item: text().notNull(),
	purchaseinvoice: text(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
	rate: doublePrecision().notNull(),
	acceptedQuantity: integer().notNull(),
	amount: doublePrecision(),
	taxesAndCharges: doublePrecision(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PurchaseInvoiceItem_createdUser_fkey"
		}),
	foreignKey({
			columns: [table.item],
			foreignColumns: [itemInIndustreeDb.id],
			name: "PurchaseInvoiceItem_item_fkey"
		}),
	foreignKey({
			columns: [table.purchaseinvoice],
			foreignColumns: [purchaseInvoiceInIndustreeDb.id],
			name: "PurchaseInvoiceItem_purchaseReciept_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PurchaseInvoiceItem_updatedUser_fkey"
		}),
]);

export const purchaseTaxesInIndustreeDb = industreeDb.table("PurchaseTaxes", {
	id: text().primaryKey().notNull(),
	title: text().notNull(),
	company: text().notNull(),
	sourceId: text("source_id").notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.company],
			foreignColumns: [companyInIndustreeDb.id],
			name: "PurchaseTaxes_company_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PurchaseTaxes_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PurchaseTaxes_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	unique("purchasetaxes_sourceid_key").on(table.sourceId),
]);

export const purchaseInvoiceInIndustreeDb = industreeDb.table("PurchaseInvoice", {
	id: text().primaryKey().notNull(),
	date: date().notNull(),
	company: text().notNull(),
	supplier: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
	amount: doublePrecision().notNull(),
	purchaseAndTaxTemplate: text().notNull(),
	taxesAndCharges: doublePrecision(),
	time: time().notNull(),
	isPaid: boolean(),
	totalQuantity: integer(),
	valuechain: text(),
	series: text(),
	sequence: integer(),
}, (table) => [
	foreignKey({
			columns: [table.company],
			foreignColumns: [companyInIndustreeDb.id],
			name: "PurchaseInvoice_company_fkey"
		}),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PurchaseInvoice_createdUser_fkey"
		}),
	foreignKey({
			columns: [table.purchaseAndTaxTemplate],
			foreignColumns: [purchaseTaxesInIndustreeDb.id],
			name: "PurchaseInvoice_purchaseTax_fkey"
		}),
	foreignKey({
			columns: [table.supplier],
			foreignColumns: [supplierInIndustreeDb.id],
			name: "PurchaseInvoice_supplier_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PurchaseInvoice_updatedUser_fkey"
		}),
	foreignKey({
			columns: [table.valuechain],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PurchaseInvoice_valuechain_fkey"
		}),
]);

export const purchaseRecieptItemInIndustreeDb = industreeDb.table("PurchaseRecieptItem", {
	id: text().primaryKey().notNull(),
	item: text().notNull(),
	purchasereciept: text(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
	rate: doublePrecision().notNull(),
	acceptedQuantity: integer().notNull(),
	rejectedQuantity: integer().notNull(),
	amount: doublePrecision(),
	taxesAndCharges: doublePrecision(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PurchaseRecieptItem_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.item],
			foreignColumns: [itemInIndustreeDb.id],
			name: "PurchaseRecieptItem_item_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.purchasereciept],
			foreignColumns: [purchaseRecieptInIndustreeDb.id],
			name: "PurchaseRecieptItem_purchaseReciept_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PurchaseRecieptItem_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const purchaseOrderInIndustreeDb = industreeDb.table("PurchaseOrder", {
	id: text().primaryKey().notNull(),
	valuechain: text(),
	date: date().notNull(),
	company: text().notNull(),
	requiredby: date().notNull(),
	supplier: text().notNull(),
	warehouse: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
	amount: doublePrecision().notNull(),
	purchaseAndTaxTemplate: text().notNull(),
	taxesAndCharges: doublePrecision(),
	totalQuantity: integer(),
	series: text(),
	sequence: integer(),
}, (table) => [
	foreignKey({
			columns: [table.company],
			foreignColumns: [companyInIndustreeDb.id],
			name: "PurchaseOrder_company_fkey"
		}),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PurchaseOrder_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.purchaseAndTaxTemplate],
			foreignColumns: [purchaseTaxesInIndustreeDb.id],
			name: "PurchaseOrder_purchaseTax_fkey"
		}),
	foreignKey({
			columns: [table.supplier],
			foreignColumns: [supplierInIndustreeDb.id],
			name: "PurchaseOrder_supplier_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PurchaseOrder_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.valuechain],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PurchaseOrder_valuechain_fkey"
		}),
	foreignKey({
			columns: [table.warehouse],
			foreignColumns: [warehouseInIndustreeDb.id],
			name: "PurchaseOrder_warehouse_fkey"
		}),
]);

export const purchaseOrderItemInIndustreeDb = industreeDb.table("PurchaseOrderItem", {
	id: text().primaryKey().notNull(),
	item: text().notNull(),
	purchaseorder: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
	quantity: integer().notNull(),
	rate: doublePrecision().notNull(),
	requiredBy: date(),
	amount: doublePrecision(),
	uom: text(),
	taxesAndCharges: doublePrecision(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PurchaseOrderItem_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.item],
			foreignColumns: [itemInIndustreeDb.id],
			name: "PurchaseOrderItem_item_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.purchaseorder],
			foreignColumns: [purchaseOrderInIndustreeDb.id],
			name: "PurchaseOrderItem_parchaseOrder_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.uom],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PurchaseOrderItem_uom_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PurchaseOrderItem_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const purchaseTaxesChargesInIndustreeDb = industreeDb.table("PurchaseTaxesCharges", {
	id: text().primaryKey().notNull(),
	type: text().notNull(),
	account: text().notNull(),
	amount: integer().notNull(),
	rate: doublePrecision().notNull(),
	purchasetaxtemplate: text().notNull(),
	sourceId: text("source_id").notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.account],
			foreignColumns: [accountInIndustreeDb.id],
			name: "PurchaseTaxesCharges_account_fkey"
		}),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PurchaseTaxesCharges_createdUser_fkey"
		}),
	foreignKey({
			columns: [table.purchasetaxtemplate],
			foreignColumns: [purchaseTaxesInIndustreeDb.id],
			name: "PurchaseTaxesCharges_purchaseTaxTemplate_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PurchaseTaxesCharges_updatedUser_fkey"
		}),
	unique("purchasetaxescharges_sourceid_key").on(table.sourceId),
]);

export const salesTaxesInIndustreeDb = industreeDb.table("SalesTaxes", {
	id: text().primaryKey().notNull(),
	title: text().notNull(),
	company: text().notNull(),
	sourceId: text("source_id").notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.company],
			foreignColumns: [companyInIndustreeDb.id],
			name: "SalesTaxes_company_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "SalesTaxes_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "SalesTaxes_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	unique("salestaxes_sourceid_key").on(table.sourceId),
]);

export const resourceCommentInIndustreeDb = industreeDb.table("ResourceComment", {
	id: text().primaryKey().notNull(),
	comment: text().notNull(),
	contentId: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.contentId],
			foreignColumns: [contentInIndustreeDb.id],
			name: "ResourceComment_contentId_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ResourceComment_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ResourceComment_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const salesTaxesChargesInIndustreeDb = industreeDb.table("SalesTaxesCharges", {
	id: text().primaryKey().notNull(),
	type: text().notNull(),
	account: text().notNull(),
	amount: integer().notNull(),
	rate: doublePrecision().notNull(),
	salestaxtemplate: text().notNull(),
	sourceId: text("source_id").notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.account],
			foreignColumns: [accountInIndustreeDb.id],
			name: "SalesTaxesCharges_account_fkey"
		}),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "SalesTaxesCharges_createdUser_fkey"
		}),
	foreignKey({
			columns: [table.salestaxtemplate],
			foreignColumns: [salesTaxesInIndustreeDb.id],
			name: "SalesTaxesCharges_purchaseTaxTemplate_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "SalesTaxesCharges_updatedUser_fkey"
		}),
	unique("salestaxescharges_sourceid_key").on(table.sourceId),
]);

export const projectTranslationInIndustreeDb = industreeDb.table("ProjectTranslation", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	projectId: text("project_id"),
	languageCode: text("language_code"),
	description: text().notNull(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("idx_projecttranslation_createddate").using("btree", table.isactive.asc().nullsLast().op("text_ops"), table.languageCode.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.languageCode],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "ProjectTranslation_language_code_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.projectId],
			foreignColumns: [projectInIndustreeDb.id],
			name: "ProjectTranslation_masterdata_id_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
]);

export const purchaseRecieptInIndustreeDb = industreeDb.table("PurchaseReciept", {
	id: text().primaryKey().notNull(),
	date: date().notNull(),
	company: text().notNull(),
	dateandtime: timestamp({ mode: 'string' }).notNull(),
	supplier: text().notNull(),
	acceptedwarehouse: text().notNull(),
	rejectedwarehouse: text(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
	amount: doublePrecision().notNull(),
	taxesAndCharges: doublePrecision(),
	time: time().notNull(),
	totalQuantity: integer(),
	purchaseAndTaxesTemplate: text().notNull(),
	valuechain: text(),
	series: text(),
	sequence: integer(),
}, (table) => [
	foreignKey({
			columns: [table.valuechain],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "PurchaseInvoice_valuechain_fkey"
		}),
	foreignKey({
			columns: [table.acceptedwarehouse],
			foreignColumns: [warehouseInIndustreeDb.id],
			name: "PurchaseReciept_acceptedwarehouse_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.company],
			foreignColumns: [companyInIndustreeDb.id],
			name: "PurchaseReciept_company_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PurchaseReciept_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.purchaseAndTaxesTemplate],
			foreignColumns: [purchaseTaxesInIndustreeDb.id],
			name: "PurchaseReciept_purchaseAndTaxesTemplate_fkey"
		}),
	foreignKey({
			columns: [table.rejectedwarehouse],
			foreignColumns: [warehouseInIndustreeDb.id],
			name: "PurchaseReciept_rejectedwarehouse_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.supplier],
			foreignColumns: [supplierInIndustreeDb.id],
			name: "PurchaseReciept_supplier_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "PurchaseReciept_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const projectParticipantInIndustreeDb = industreeDb.table("ProjectParticipant", {
	id: text().primaryKey().notNull(),
	tenant: text().notNull(),
	project: text().notNull(),
	user: text().notNull(),
	attended: integer(),
	reminder: timestamp({ mode: 'string' }),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("indx_projectparticipant_actor").using("btree", table.user.asc().nullsLast().op("text_ops")),
	index("indx_projectparticipant_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_projectparticipant_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_projectparticipant_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_projectparticipant_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_projectparticipant_project").using("btree", table.project.asc().nullsLast().op("text_ops")),
	index("indx_projectparticipant_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_projectparticipant_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_projectparticipant_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_projectparticipant_createduser_user"
		}),
	foreignKey({
			columns: [table.project],
			foreignColumns: [projectInIndustreeDb.id],
			name: "fk_projectparticipant_project_project"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_projectparticipant_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_projectparticipant_updateduser_user"
		}),
	foreignKey({
			columns: [table.user],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_projectparticipant_user_user"
		}),
]);

export const resourcePlaylistInIndustreeDb = industreeDb.table("ResourcePlaylist", {
	id: text().primaryKey().notNull(),
	name: text().notNull(),
	description: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ResourcePlaylist_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ResourcePlaylist_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const roleInIndustreeDb = industreeDb.table("Role", {
	id: text().primaryKey().notNull(),
	tenant: text().notNull(),
	name: text().notNull(),
	code: text(),
	roletype: text(),
	description: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false),
	createddatetime: timestamp({ mode: 'string' }),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("indx_role_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_role_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_role_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_role_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_role_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_role_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_role_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_role_createduser_user"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_role_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_role_updateduser_user"
		}),
	unique("indx_unq_role_code").on(table.code),
]);

export const soilSampleQuestionInIndustreeDb = industreeDb.table("SoilSampleQuestion", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	section: text().notNull(),
	sectionorder: integer().notNull(),
	questionorder: integer().notNull(),
	questiontext: text().notNull(),
	questiongroup: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
	submodule: text(),
	submoduleorder: integer(),
	isConditional: boolean("is_conditional").default(false),
	parentValue: text("parent_value"),
	parentQuestionId: uuid("parent_question_id"),
}, (table) => [
	index("idx_soilsamplequestion_isactive_section").using("btree", table.isactive.asc().nullsLast().op("text_ops"), table.section.asc().nullsLast().op("bool_ops")),
	foreignKey({
			columns: [table.parentQuestionId],
			foreignColumns: [table.id],
			name: "SoilSampleQuestion_parent_question_id_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.parentValue],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "SoilSampleQuestion_parent_value_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	unique("uq_soilsamplequestion_text_section").on(table.questiontext, table.section),
]);

export const surveyConditionalQuestionInIndustreeDb = industreeDb.table("SurveyConditionalQuestion", {
	id: text().primaryKey().notNull(),
	optionid: text().notNull(),
	questionid: text(),
	order: integer().notNull(),
	notes: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
}, (table) => [
	index("indx_surveyconditionalquestion_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_surveyconditionalquestion_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_surveyconditionalquestion_option").using("btree", table.optionid.asc().nullsLast().op("text_ops")),
	index("indx_surveyconditionalquestion_question").using("btree", table.questionid.asc().nullsLast().op("text_ops")),
	index("indx_surveyconditionalquestion_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_surveyconditionalquestion_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_surveyconditionalquestion_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_surveyconditionalquestion_createduser_user"
		}),
	foreignKey({
			columns: [table.optionid],
			foreignColumns: [surveyOptionInIndustreeDb.id],
			name: "fk_surveyconditionalquestion_question_surveyoption"
		}),
	foreignKey({
			columns: [table.questionid],
			foreignColumns: [surveyQuestionInIndustreeDb.id],
			name: "fk_surveyconditionalquestion_question_surveyquestion"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_surveyconditionalquestion_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_surveyconditionalquestion_updateduser_user"
		}),
]);

export const soilSampleQuestionTranslationInIndustreeDb = industreeDb.table("SoilSampleQuestionTranslation", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	questionId: uuid("question_id").notNull(),
	languageCode: text("language_code").notNull(),
	translatedText: text("translated_text").notNull(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
}, (table) => [
	index("idx_soilsamplequestiontranslation_isactive_lang_question").using("btree", table.isactive.asc().nullsLast().op("uuid_ops"), table.languageCode.asc().nullsLast().op("uuid_ops"), table.questionId.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.languageCode],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "SoilSampleQuestionTranslation_language_code_fkey"
		}),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [soilSampleQuestionInIndustreeDb.id],
			name: "fk_question_translation"
		}).onUpdate("cascade").onDelete("restrict"),
	unique("uq_soilsamplequestiontrans_questionid_lang").on(table.languageCode, table.questionId),
]);

export const soilTestReportInIndustreeDb = industreeDb.table("SoilTestReport", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	landSurveyNumber: text("land_survey_number"),
	aboveGroundBiomass: numeric("above_ground_biomass", { precision: 7, scale:  3 }),
	belowGroundBiomass: numeric("below_ground_biomass", { precision: 7, scale:  3 }),
	soilOrganicCarbonLongterm: numeric("soil_organic_carbon_longterm", { precision: 7, scale:  3 }),
	netPrimaryProductivity: numeric("net_primary_productivity", { precision: 7, scale:  3 }),
	phLevel: numeric("ph_level", { precision: 7, scale:  3 }),
	soilMoisture: numeric("soil_moisture", { precision: 7, scale:  3 }),
	organicMatter: numeric("organic_matter", { precision: 7, scale:  3 }),
	nitrogen: numeric({ precision: 7, scale:  3 }),
	phosphorous: numeric({ precision: 7, scale:  3 }),
	potassium: numeric({ precision: 7, scale:  3 }),
	soc: numeric({ precision: 7, scale:  3 }),
	soilTestReportPhoto: text("soil_test_report_photo"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	plotid: uuid(),
}, (table) => [
	index("idx_soiltestreport_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "SoilTestReport_user_id_fkey"
		}),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "fk_soiltestreport_plotid"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const surveyInIndustreeDb = industreeDb.table("Survey", {
	id: text().primaryKey().notNull(),
	name: text(),
	description: text(),
	language: text().notNull(),
	startdate: timestamp({ mode: 'string' }).notNull(),
	enddate: timestamp({ mode: 'string' }).notNull(),
	tenant: text().notNull(),
	note: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	previousid: text(),
	order: integer(),
}, (table) => [
	index("indx_survey_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_survey_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_survey_language").using("btree", table.language.asc().nullsLast().op("text_ops")),
	index("indx_survey_tenant").using("btree", table.tenant.asc().nullsLast().op("text_ops")),
	index("indx_survey_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_survey_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_survey_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_survey_createduser_user"
		}),
	foreignKey({
			columns: [table.language],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_survey_language_refdata"
		}),
	foreignKey({
			columns: [table.tenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_survey_tenant_tenant"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_survey_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_survey_updateduser_user"
		}),
]);

export const surveyDetailsInIndustreeDb = industreeDb.table("SurveyDetails", {
	id: text().primaryKey().notNull(),
	survey: text().notNull(),
	title: text(),
	language: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ResourcePlaylist_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ResourcePlaylist_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.language],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "SurveyDetails_language_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.survey],
			foreignColumns: [surveyInIndustreeDb.id],
			name: "SurveyDetails_survey_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
]);

export const surveyLinkedEntityInIndustreeDb = industreeDb.table("SurveyLinkedEntity", {
	survey: text().notNull(),
	entityType: text().notNull(),
	entityValue: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	id: text().primaryKey().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "SurveyLinkedEntity_createdUser_fkey"
		}),
	foreignKey({
			columns: [table.survey],
			foreignColumns: [surveyInIndustreeDb.id],
			name: "SurveyLinkedEntity_surveyt_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "SurveyLinkedEntity_updatedUser_fkey"
		}),
]);

export const surveyLocationInIndustreeDb = industreeDb.table("SurveyLocation", {
	id: text().primaryKey().notNull(),
	survey: text().notNull(),
	location: text().notNull(),
	notes: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	previousid: text(),
}, (table) => [
	index("indx_surveylocation_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_surveylocation_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_surveylocation_location").using("btree", table.location.asc().nullsLast().op("text_ops")),
	index("indx_surveylocation_survey").using("btree", table.survey.asc().nullsLast().op("text_ops")),
	index("indx_surveylocation_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_surveylocation_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_surveylocation_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_surveylocation_createduser_user"
		}),
	foreignKey({
			columns: [table.survey],
			foreignColumns: [surveyInIndustreeDb.id],
			name: "fk_surveylocation_survey_survey"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_surveylocation_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_surveylocation_updateduser_user"
		}),
]);

export const soilSampleCollectionInIndustreeDb = industreeDb.table("SoilSampleCollection", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	landSurveyNumber: text("land_survey_number"),
	soilColor: text("soil_color"),
	sampleCollectionDate: date("sample_collection_date"),
	cropGrownLastSeason: text("crop_grown_last_season"),
	cropName: text("crop_name"),
	soilSamplePhoto: text("soil_sample_photo"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	plotid: uuid(),
}, (table) => [
	index("idx_soilsamplecollection_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "SoilSampleCollection_user_id_fkey"
		}),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "fk_soilsamplecollection_plotid"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const soilSampleFieldRequirementConfigInIndustreeDb = industreeDb.table("SoilSampleFieldRequirementConfig", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	locationcode: text().notNull(),
	questionId: uuid("question_id").notNull(),
	isrequired: boolean().default(false),
	isvisible: boolean().default(true),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("idx_soilsamplefieldrequirementconfig_isactive_locationcode").using("btree", table.isactive.asc().nullsLast().op("text_ops"), table.locationcode.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.locationcode],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "fk_soilsamplefieldreqconfig_locationcode"
		}),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [soilSampleQuestionInIndustreeDb.id],
			name: "fk_soilsamplefieldreqconfig_question_id"
		}),
]);

export const surveyInstanceInIndustreeDb = industreeDb.table("SurveyInstance", {
	id: text().primaryKey().notNull(),
	survey: text().notNull(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	previousid: text(),
}, (table) => [
	index("idx_surveyinstance_surveyid_createddate").using("btree", table.survey.asc().nullsLast().op("text_ops"), table.createddatetime.asc().nullsLast().op("text_ops")).where(sql`(isactive = true)`),
	index("indx_survey_sin").using("btree", table.survey.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_si_ctenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_si_cuser"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_si_utenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_si_uuser"
		}),
	foreignKey({
			columns: [table.survey],
			foreignColumns: [surveyInIndustreeDb.id],
			name: "fk_surveyinstance"
		}),
]);

export const soilSampleTransliteratedEntityInIndustreeDb = industreeDb.table("SoilSampleTransliteratedEntity", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	questionid: uuid().notNull(),
	orgvalue: text().notNull(),
	transliteratedvalue: text().notNull(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: uuid(),
	plotid: uuid(),
	plantationid: uuid(),
}, (table) => [
	foreignKey({
			columns: [table.plantationid],
			foreignColumns: [plantationFollowUpDetailsInIndustreeDb.id],
			name: "fk_transliteratedentity_plantation"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.plotid],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "fk_transliteratedentity_plot"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.questionid],
			foreignColumns: [soilSampleQuestionInIndustreeDb.id],
			name: "fk_transliteratedentity_question"
		}).onUpdate("cascade").onDelete("cascade"),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_transliteratedentity_user"
		}).onUpdate("cascade").onDelete("cascade"),
]);

export const supplierInIndustreeDb = industreeDb.table("Supplier", {
	id: text().primaryKey().notNull(),
	name: text(),
	type: text().notNull(),
	gstCategory: text("gst_category").notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
	sourceId: text("source_id").notNull(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Supplier_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Supplier_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	unique("supplier_sourceid_key").on(table.sourceId),
]);

export const soilSampleConditionalResponseInIndustreeDb = industreeDb.table("SoilSampleConditionalResponse", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	questionId: uuid("question_id").notNull(),
	userId: text("user_id").notNull(),
	responseOption: text("response_option"),
	response: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
	plotId: uuid("plot_id"),
}, (table) => [
	foreignKey({
			columns: [table.plotId],
			foreignColumns: [plotMasterInIndustreeDb.id],
			name: "SoilSampleConditionalResponse_plot_id"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [soilSampleQuestionInIndustreeDb.id],
			name: "SoilSampleConditionalResponse_question_id_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.responseOption],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "SoilSampleConditionalResponse_response_option_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "SoilSampleConditionalResponse_user_id_fkey"
		}).onUpdate("cascade").onDelete("cascade"),
]);

export const surveyOptionInIndustreeDb = industreeDb.table("SurveyOption", {
	id: text().primaryKey().notNull(),
	question: text().notNull(),
	text: text(),
	order: integer().notNull(),
	language: text(),
	notes: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	createdchannel: text(),
	previousid: text(),
}, (table) => [
	index("indx_surveyoption_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_surveyoption_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_surveyoption_language").using("btree", table.language.asc().nullsLast().op("text_ops")),
	index("indx_surveyoption_question").using("btree", table.question.asc().nullsLast().op("text_ops")),
	index("indx_surveyoption_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_surveyoption_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_surveyoption_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_surveyoption_createduser_user"
		}),
	foreignKey({
			columns: [table.language],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_surveyoption_language_refdata"
		}),
	foreignKey({
			columns: [table.question],
			foreignColumns: [surveyQuestionInIndustreeDb.id],
			name: "fk_surveyoption_question_surveyquestion"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_surveyoption_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_surveyoption_updateduser_user"
		}),
]);

export const surveyUserInIndustreeDb = industreeDb.table("SurveyUser", {
	id: text().primaryKey().notNull(),
	survey: text().notNull(),
	surveyusertype: text().notNull(),
	variant: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	previousid: text(),
}, (table) => [
	index("indx_surveyuser_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_surveyuser_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_surveyuser_survey").using("btree", table.survey.asc().nullsLast().op("text_ops")),
	index("indx_surveyuser_type").using("btree", table.surveyusertype.asc().nullsLast().op("text_ops")),
	index("indx_surveyuser_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_surveyuser_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_surveyuser_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_surveyuser_createduser_user"
		}),
	foreignKey({
			columns: [table.survey],
			foreignColumns: [surveyInIndustreeDb.id],
			name: "fk_surveyuser_survey_survey"
		}),
	foreignKey({
			columns: [table.surveyusertype],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_surveyuser_type_refdata"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_surveyuser_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_surveyuser_updateduser_user"
		}),
]);

export const surveySectionDetailsInIndustreeDb = industreeDb.table("SurveySectionDetails", {
	id: text().primaryKey().notNull(),
	surveysection: text().notNull(),
	title: text().notNull(),
	language: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "SurveySectionDetails_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.language],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "SurveySectionDetails_language_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.surveysection],
			foreignColumns: [surveySectionInIndustreeDb.id],
			name: "SurveySectionDetails_survey_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "SurveySectionDetails_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const surveyQuestionInIndustreeDb = industreeDb.table("SurveyQuestion", {
	id: text().primaryKey().notNull(),
	surveysection: text().notNull(),
	order: integer().notNull(),
	text: text(),
	surveyquestiontype: text(),
	language: text(),
	optionof: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	createdchannel: text(),
	previousid: text(),
	charlimit: integer(),
	minvalue: integer(),
	maxvalue: integer(),
	isrequired: boolean(),
}, (table) => [
	index("indx_surveyquestion_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_surveyquestion_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_surveyquestion_language").using("btree", table.language.asc().nullsLast().op("text_ops")),
	index("indx_surveyquestion_surveysection").using("btree", table.surveysection.asc().nullsLast().op("text_ops")),
	index("indx_surveyquestion_type").using("btree", table.surveyquestiontype.asc().nullsLast().op("text_ops")),
	index("indx_surveyquestion_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_surveyquestion_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_surveyquestion_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_surveyquestion_createduser_user"
		}),
	foreignKey({
			columns: [table.language],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_surveyquestion_language_refdata"
		}),
	foreignKey({
			columns: [table.surveysection],
			foreignColumns: [surveySectionInIndustreeDb.id],
			name: "fk_surveyquestion_surveysection_surveysection"
		}),
	foreignKey({
			columns: [table.surveyquestiontype],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_surveyquestion_type_refdata"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_surveyquestion_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_surveyquestion_updateduser_user"
		}),
]);

export const surveyProjectInIndustreeDb = industreeDb.table("SurveyProject", {
	id: text().primaryKey().notNull(),
	survey: text().notNull(),
	project: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	previousid: text(),
}, (table) => [
	index("indx_surveyproject_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_surveyproject_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_surveyproject_survey").using("btree", table.survey.asc().nullsLast().op("text_ops")),
	index("indx_surveyproject_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_surveyproject_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_surveyproject_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_surveyproject_createduser_user"
		}),
	foreignKey({
			columns: [table.survey],
			foreignColumns: [surveyInIndustreeDb.id],
			name: "fk_surveyproject_survey_survey"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_surveyproject_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_surveyproject_updateduser_user"
		}),
]);

export const surveyResponseInIndustreeDb = industreeDb.table("SurveyResponse", {
	id: text().primaryKey().notNull(),
	question: text().notNull(),
	response: text(),
	notes: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	previousid: text(),
	surveyinstance: text(),
}, (table) => [
	index("idx_surveyresponse_surveyinstance_active").using("btree", table.surveyinstance.asc().nullsLast().op("text_ops")).where(sql`(isactive = true)`),
	index("indx_survey_respins").using("btree", table.surveyinstance.asc().nullsLast().op("text_ops")),
	index("indx_surveyresponse_question").using("btree", table.question.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.surveyinstance],
			foreignColumns: [surveyInstanceInIndustreeDb.id],
			name: "fk_su_ins"
		}),
	foreignKey({
			columns: [table.question],
			foreignColumns: [surveyQuestionInIndustreeDb.id],
			name: "fk_surveyresponse_question_surveyquestion"
		}),
]);

export const surveySectionInIndustreeDb = industreeDb.table("SurveySection", {
	id: text().primaryKey().notNull(),
	survey: text().notNull(),
	name: text(),
	description: text(),
	order: integer().notNull(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	previousid: text(),
}, (table) => [
	index("indx_surveysection_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_surveysection_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_surveysection_survey").using("btree", table.survey.asc().nullsLast().op("text_ops")),
	index("indx_surveysection_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_surveysection_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_surveysection_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_surveysection_createduser_user"
		}),
	foreignKey({
			columns: [table.survey],
			foreignColumns: [surveyInIndustreeDb.id],
			name: "fk_surveysection_survey_survey"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_surveysection_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_surveysection_updateduser_user"
		}),
]);

export const surveyUserListInIndustreeDb = industreeDb.table("SurveyUserList", {
	id: text().primaryKey().notNull(),
	surveyuser: text().notNull(),
	userid: text().notNull(),
	notes: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	previousid: text(),
}, (table) => [
	index("indx_surveyuserl").using("btree", table.userid.asc().nullsLast().op("text_ops")),
	index("indx_surveyuserl_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_surveyuserl_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_surveyuserl_survey").using("btree", table.surveyuser.asc().nullsLast().op("text_ops")),
	index("indx_surveyuserl_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_surveyuserl_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_surveyuser_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_surveyuser_updateduser_user"
		}),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_surveyuserl_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_surveyuserl_createduser_user"
		}),
	foreignKey({
			columns: [table.surveyuser],
			foreignColumns: [surveyUserInIndustreeDb.id],
			name: "fk_surveyuserl_survey_survey"
		}),
	foreignKey({
			columns: [table.userid],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_surveyuserl_user_user"
		}),
]);

export const taxInformationInIndustreeDb = industreeDb.table("TaxInformation", {
	id: text().primaryKey().notNull(),
	name: text(),
	code: text(),
	cgst: numeric({ precision: 10, scale:  2 }),
	sgst: numeric({ precision: 10, scale:  2 }),
	igst: numeric({ precision: 10, scale:  2 }),
	hsnorsac: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text().notNull(),
}, (table) => [
	index("indx_taxinformation_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_taxinformation_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_taxinformation_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_taxinformation_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_taxinformation_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_taxinformation_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_taxinformation_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_taxinformation_createduser_user"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_taxinformation_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_taxinformation_updateduser_user"
		}),
]);

export const tenantAddressInIndustreeDb = industreeDb.table("TenantAddress", {
	id: text().primaryKey().notNull(),
	tenant: text().notNull(),
	addressline1: text(),
	addressline2: text(),
	village: text(),
	town: text(),
	city: text(),
	district: text(),
	taluk: text(),
	state: text().notNull(),
	country: text().notNull(),
	pincode: text(),
	isverified: boolean().default(false),
	verifiedby: text(),
	verifieddatetime: timestamp({ mode: 'string' }),
	lattitude: numeric({ precision: 10, scale:  8 }),
	longitude: numeric({ precision: 10, scale:  8 }),
	landmark: text(),
	panchayat: text(),
	tenantaddresstype: text(),
	isprimary: boolean().default(false).notNull(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("indx_tenantaddress_city").using("btree", table.city.asc().nullsLast().op("text_ops")),
	index("indx_tenantaddress_country").using("btree", table.country.asc().nullsLast().op("text_ops")),
	index("indx_tenantaddress_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_tenantaddress_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_tenantaddress_district").using("btree", table.district.asc().nullsLast().op("text_ops")),
	index("indx_tenantaddress_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_tenantaddress_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_tenantaddress_state").using("btree", table.state.asc().nullsLast().op("text_ops")),
	index("indx_tenantaddress_taluk").using("btree", table.taluk.asc().nullsLast().op("text_ops")),
	index("indx_tenantaddress_tenant").using("btree", table.tenant.asc().nullsLast().op("text_ops")),
	index("indx_tenantaddress_type").using("btree", table.tenantaddresstype.asc().nullsLast().op("text_ops")),
	index("indx_tenantaddress_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_tenantaddress_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.city],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_tenantaddress_city_refdata"
		}),
	foreignKey({
			columns: [table.country],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_tenantaddress_country_refdata"
		}),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_tenantaddress_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_tenantaddress_createduser_user"
		}),
	foreignKey({
			columns: [table.district],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_tenantaddress_district_refdata"
		}),
	foreignKey({
			columns: [table.state],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_tenantaddress_state_refdata"
		}),
	foreignKey({
			columns: [table.tenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_tenantaddress_tenant_tenant"
		}),
	foreignKey({
			columns: [table.tenantaddresstype],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_tenantaddress_type_refdata"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_tenantaddress_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_tenantaddress_updateduser_user"
		}),
]);

export const surveyOptionDetailsInIndustreeDb = industreeDb.table("SurveyOptionDetails", {
	id: text().primaryKey().notNull(),
	option: text().notNull(),
	title: text(),
	language: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "SurveyOptionDetails_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.language],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "SurveyOptionDetails_language_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.option],
			foreignColumns: [surveyOptionInIndustreeDb.id],
			name: "SurveyOptionDetails_survey_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "SurveyOptionDetails_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const tenantContactInIndustreeDb = industreeDb.table("TenantContact", {
	id: text().primaryKey().notNull(),
	tenant: text().notNull(),
	tenantcontacttype: text().notNull(),
	value: text(),
	isverified: boolean().default(false),
	verifiedby: text(),
	verifieddatetime: timestamp({ mode: 'string' }),
	modkey: integer(),
	isprimarycontact: boolean().default(false),
	name: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("indx_tenantcontact_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_tenantcontact_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_tenantcontact_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_tenantcontact_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_tenantcontact_tenant").using("btree", table.tenant.asc().nullsLast().op("text_ops")),
	index("indx_tenantcontact_type").using("btree", table.tenantcontacttype.asc().nullsLast().op("text_ops")),
	index("indx_tenantcontact_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_tenantcontact_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_tenantcontact_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_tenantcontact_createduser_user"
		}),
	foreignKey({
			columns: [table.tenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_tenantcontact_tenant_tenant"
		}),
	foreignKey({
			columns: [table.tenantcontacttype],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_tenantcontact_type_refdata"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_tenantcontact_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_tenantcontact_updateduser_user"
		}),
]);

export const tenantHierarchyInIndustreeDb = industreeDb.table("TenantHierarchy", {
	id: text().primaryKey().notNull(),
	tenant: text().notNull(),
	parenttenant: text().notNull(),
	businessowner: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }),
	previousid: text().notNull(),
}, (table) => [
	index("indx_tenanthierarchy_parenttenant").using("btree", table.parenttenant.asc().nullsLast().op("text_ops")),
	index("indx_tenanthierarchy_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_tenanthierarchy_tenant").using("btree", table.tenant.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.parenttenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_tenanthierarchy_parenttenant_tenant"
		}),
	foreignKey({
			columns: [table.tenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_tenanthierarchy_tenant_tenant"
		}),
]);

export const tenantInIndustreeDb = industreeDb.table("Tenant", {
	id: text().primaryKey().notNull(),
	name: text().notNull(),
	loginname: text().notNull(),
	status: text(),
	userlimit: integer(),
	description: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
}, (table) => [
	index("indx_tenant_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_tenant_status").using("btree", table.status.asc().nullsLast().op("text_ops")),
	uniqueIndex("indx_unq_tenant_loginname").using("btree", table.loginname.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.status],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_tenant_status_refdata"
		}),
]);

export const surveyQuestionDetailsInIndustreeDb = industreeDb.table("SurveyQuestionDetails", {
	id: text().primaryKey().notNull(),
	surveyquestion: text().notNull(),
	title: text().notNull(),
	language: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "SurveyQuestionDetails_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.language],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "SurveyQuestionDetails_language_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.surveyquestion],
			foreignColumns: [surveyQuestionInIndustreeDb.id],
			name: "SurveyQuestionDetails_surveyquestion_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "SurveyQuestionDetails_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const trainingFieldRequirementConfigInIndustreeDb = industreeDb.table("TrainingFieldRequirementConfig", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	locationcode: text().notNull(),
	questionId: uuid("question_id").notNull(),
	isrequired: boolean().default(false),
	isvisible: boolean().default(true),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("idx_trainingfieldrequirementconfig_isactive_locationcode").using("btree", table.isactive.asc().nullsLast().op("text_ops"), table.locationcode.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.locationcode],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "fk_trainingfieldreqconfig_locationcode"
		}),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [trainingQuestionInIndustreeDb.id],
			name: "fk_trainingfieldreqconfig_question_id"
		}),
]);

export const unitLocationInIndustreeDb = industreeDb.table("UnitLocation", {
	id: text().primaryKey().notNull(),
	name: text().notNull(),
	company: text().notNull(),
	sourceId: text("source_id").notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.company],
			foreignColumns: [companyInIndustreeDb.id],
			name: "UnitLocation_company_fkey"
		}),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "UnitLocation_createdUser_fkey"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "UnitLocation_updatedUser_fkey"
		}),
	unique("unitlocation_sourceid_key").on(table.sourceId),
]);

export const userAddressInIndustreeDb = industreeDb.table("UserAddress", {
	id: text().primaryKey().notNull(),
	userMaster: text().notNull(),
	addressLine1: text(),
	addressLine2: text(),
	village: text(),
	town: text(),
	city: text(),
	district: text(),
	state: text(),
	country: text().notNull(),
	pincode: text(),
	isVerified: boolean().default(false),
	verifiedBy: text(),
	verifiedDateTime: timestamp({ mode: 'string' }),
	lattitude: numeric({ precision: 10, scale:  8 }),
	longitude: numeric({ precision: 10, scale:  8 }),
	landmark: text(),
	panchayat: text(),
	taluk: text(),
	userAddressType: text().notNull(),
	isPrimary: boolean().default(false),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	createdUser: text(),
	updatedUser: text(),
	isActive: boolean().default(false).notNull(),
	createdDateTime: timestamp({ mode: 'string' }).notNull(),
	updatedDateTime: timestamp({ mode: 'string' }),
	notes: text(),
	iconPic: text(),
	previousId: text(),
}, (table) => [
	index("indx_useraddress_city").using("btree", table.city.asc().nullsLast().op("text_ops")),
	index("indx_useraddress_country").using("btree", table.country.asc().nullsLast().op("text_ops")),
	index("indx_useraddress_createdtenant").using("btree", table.createdTenant.asc().nullsLast().op("text_ops")),
	index("indx_useraddress_createduser").using("btree", table.createdUser.asc().nullsLast().op("text_ops")),
	index("indx_useraddress_district").using("btree", table.district.asc().nullsLast().op("text_ops")),
	index("indx_useraddress_iconpic").using("btree", table.iconPic.asc().nullsLast().op("text_ops")),
	index("indx_useraddress_previousid").using("btree", table.previousId.asc().nullsLast().op("text_ops")),
	index("indx_useraddress_state").using("btree", table.state.asc().nullsLast().op("text_ops")),
	index("indx_useraddress_taluk").using("btree", table.taluk.asc().nullsLast().op("text_ops")),
	index("indx_useraddress_type").using("btree", table.userAddressType.asc().nullsLast().op("text_ops")),
	index("indx_useraddress_updatedtenant").using("btree", table.updatedTenant.asc().nullsLast().op("text_ops")),
	index("indx_useraddress_updateduser").using("btree", table.updatedUser.asc().nullsLast().op("text_ops")),
	index("indx_useraddress_user").using("btree", table.userMaster.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.city],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_useraddress_city_refdata"
		}),
	foreignKey({
			columns: [table.country],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_useraddress_country_refdata"
		}),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_useraddress_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_useraddress_createduser_user"
		}),
	foreignKey({
			columns: [table.userAddressType],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_useraddress_type_refdata"
		}),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_useraddress_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_useraddress_updateduser_user"
		}),
	foreignKey({
			columns: [table.userMaster],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_useraddress_user_user"
		}),
	foreignKey({
			columns: [table.state],
			foreignColumns: [masterDataInIndustreeDb.descriptionCode],
			name: "fk_useraddress_state_descriptioncode"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.district],
			foreignColumns: [masterDataInIndustreeDb.descriptionCode],
			name: "fk_useraddress_district_descriptioncode"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.taluk],
			foreignColumns: [masterDataInIndustreeDb.descriptionCode],
			name: "fk_useraddress_taluk_descriptioncode"
		}).onUpdate("cascade").onDelete("restrict"),
]);

export const trainingInIndustreeDb = industreeDb.table("Training", {
	id: text().primaryKey().notNull(),
	tenant: text().notNull(),
	name: text().notNull(),
	code: text(),
	language: text().notNull(),
	description: text().notNull(),
	trainingType: text().notNull(),
	ownedBy: text().notNull(),
	endorsedBy: text().notNull(),
	isAssessmentRequired: boolean().default(false).notNull(),
	isPaid: boolean().notNull(),
	price: integer().default(0).notNull(),
	currency: text().notNull(),
	level: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
	duration: integer().default(0),
	updatedDateTime: time(),
	discount: integer().default(0),
	couponCode: text(),
	assessment: text(),
}, (table) => [
	uniqueIndex("Training_code_key").using("btree", table.code.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.assessment],
			foreignColumns: [assessmentInIndustreeDb.id],
			name: "Training_assessment_fkey"
		}),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "Training_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Training_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.currency],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "Training_currency_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.language],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "Training_language_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.level],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "Training_level_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.tenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "Training_tenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.trainingType],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "Training_trainingType_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "Training_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Training_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	unique("uk_tname").on(table.name, table.tenant),
]);

export const trainingQuestionTranslationInIndustreeDb = industreeDb.table("TrainingQuestionTranslation", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	questionId: uuid("question_id").notNull(),
	languageCode: text("language_code").notNull(),
	translatedText: text("translated_text").notNull(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
}, (table) => [
	index("idx_trainingquestiontranslation_isactive_lang_question").using("btree", table.isactive.asc().nullsLast().op("uuid_ops"), table.languageCode.asc().nullsLast().op("uuid_ops"), table.questionId.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.languageCode],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "TrainingQuestionTranslation_language_code_fkey"
		}),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [trainingQuestionInIndustreeDb.id],
			name: "fk_question_translation"
		}).onUpdate("cascade").onDelete("restrict"),
	unique("uq_trainingquestiontrans_questionid_lang").on(table.languageCode, table.questionId),
]);

export const trainingAttachmentInIndustreeDb = industreeDb.table("TrainingAttachment", {
	id: text().primaryKey().notNull(),
	training: text().notNull(),
	attachment: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("indx_trainingattachment_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_trainingattachment_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_trainingattachment_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_trainingattachment_training").using("btree", table.training.asc().nullsLast().op("text_ops")),
	index("indx_trainingattachment_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_trainingattachment_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_trainingattachment_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_trainingattachment_createduser_user"
		}),
	foreignKey({
			columns: [table.training],
			foreignColumns: [trainingInIndustreeDb.id],
			name: "fk_trainingattachment_training_training"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_trainingattachment_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_trainingattachment_updateduser_user"
		}),
]);

export const userAgricultureInIndustreeDb = industreeDb.table("UserAgriculture", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	landUnit: text("land_unit"),
	agriLand: numeric("agri_land"),
	barrenLand: numeric("barren_land"),
	hasLivestock: text("has_livestock"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	totalLand: numeric("total_land").generatedAlwaysAs(sql`(agri_land + barren_land)`),
}, (table) => [
	index("idx_useragriculture_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.hasLivestock],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "UserAgriculture_has_livestock_fkey"
		}),
	foreignKey({
			columns: [table.landUnit],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "UserAgriculture_land_unit_fkey"
		}),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "UserAgriculture_user_id_fkey"
		}),
]);

export const trainingLinkedEntityInIndustreeDb = industreeDb.table("TrainingLinkedEntity", {
	id: text().primaryKey().notNull(),
	training: text().notNull(),
	entityValue: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
	entityType: text().notNull(),
	updatedDateTime: time(),
}, (table) => [
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "TrainingLinkedEntity_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "TrainingLinkedEntity_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.entityType],
			foreignColumns: [dataClassInIndustreeDb.code],
			name: "TrainingLinkedEntity_entityType_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.entityValue],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "TrainingLinkedEntity_entityValue_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.training],
			foreignColumns: [trainingInIndustreeDb.id],
			name: "TrainingLinkedEntity_training_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "TrainingLinkedEntity_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "TrainingLinkedEntity_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const userBankingInIndustreeDb = industreeDb.table("UserBanking", {
	id: text().primaryKey().notNull(),
	userid: text().notNull(),
	bankacc: text(),
	bank: text(),
	accname: text(),
	branch: text(),
	brcode: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("indx_userbanking_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_userbanking_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_userbanking_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_userbanking_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	index("indx_userbanking_user").using("btree", table.userid.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_userbanking_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_userbanking_createduser_user"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_userbanking_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_userbanking_updateduser_user"
		}),
	foreignKey({
			columns: [table.userid],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_userbanking_user_user"
		}),
]);

export const userAssetsInIndustreeDb = industreeDb.table("UserAssets", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	smartphoneAccess: text("smartphone_access"),
	toiletAccess: text("toilet_access"),
	toiletType: text("toilet_type"),
	housingOwnership: text("housing_ownership"),
	houseType: text("house_type"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("idx_userassets_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.houseType],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "UserAssets_house_type_fkey"
		}),
	foreignKey({
			columns: [table.housingOwnership],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "UserAssets_housing_ownership_fkey"
		}),
	foreignKey({
			columns: [table.smartphoneAccess],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "UserAssets_smartphone_access_fkey"
		}),
	foreignKey({
			columns: [table.toiletAccess],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "UserAssets_toilet_access_fkey"
		}),
	foreignKey({
			columns: [table.toiletType],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "UserAssets_toilet_type_fkey"
		}),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "UserAssets_user_id_fkey"
		}),
]);

export const userAssignmentListInIndustreeDb = industreeDb.table("UserAssignmentList", {
	id: text().default(gen_random_uuid()).primaryKey().notNull(),
	userassignment: text().notNull(),
	district: text(),
	block: text(),
	mbt: text(),
	panchayat: text(),
	village: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	state: text(),
}, (table) => [
	foreignKey({
			columns: [table.panchayat],
			foreignColumns: [gramPanchayatInIndustreeDb.id],
			name: "UserAssignmentList_panchayat_fkey"
		}),
	foreignKey({
			columns: [table.userassignment],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "UserAssignmentList_userassignment_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.village],
			foreignColumns: [villageMasterInIndustreeDb.id],
			name: "UserAssignmentList_village_fkey"
		}),
	foreignKey({
			columns: [table.mbt],
			foreignColumns: [locationCodesInIndustreeDb.mbt],
			name: "UserAssignment_mbt_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.state],
			foreignColumns: [masterDataInIndustreeDb.descriptionCode],
			name: "fk_userassignmentlist_state_descriptioncode"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.district],
			foreignColumns: [masterDataInIndustreeDb.descriptionCode],
			name: "fk_userassignmentlist_district_descriptioncode"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.block],
			foreignColumns: [masterDataInIndustreeDb.descriptionCode],
			name: "fk_userassignmentlist_block_descriptioncode"
		}).onUpdate("cascade").onDelete("restrict"),
]);

export const trainingQuestionInIndustreeDb = industreeDb.table("TrainingQuestion", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	section: text().notNull(),
	sectionorder: integer().notNull(),
	questionorder: integer().notNull(),
	questiontext: text().notNull(),
	questiongroup: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
	submodule: text(),
	submoduleorder: integer(),
}, (table) => [
	index("idx_trainingquestion_isactive_section").using("btree", table.isactive.asc().nullsLast().op("text_ops"), table.section.asc().nullsLast().op("bool_ops")),
	unique("uq_trainingquestion_text_section").on(table.questiontext, table.section),
]);

export const userAssignmentInIndustreeDb = industreeDb.table("UserAssignment", {
	id: text().default(gen_random_uuid()).primaryKey().notNull(),
	userid: text().notNull(),
	assigment: text().notNull(),
	state: text(),
	district: text(),
	block: text(),
	mbt: text(),
	panchayat: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	foreignKey({
			columns: [table.block],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "UserAssignment_block_fkey"
		}),
	foreignKey({
			columns: [table.district],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "UserAssignment_district_fkey"
		}),
	foreignKey({
			columns: [table.mbt],
			foreignColumns: [locationCodesInIndustreeDb.mbt],
			name: "UserAssignment_mbt_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.panchayat],
			foreignColumns: [gramPanchayatInIndustreeDb.id],
			name: "UserAssignment_panchayat_fkey"
		}),
	foreignKey({
			columns: [table.state],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "UserAssignment_state_fkey"
		}),
	foreignKey({
			columns: [table.userid],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "UserAssignment_userid_fkey"
		}),
]);

export const trainingBatchInIndustreeDb = industreeDb.table("TrainingBatch", {
	id: text().primaryKey().notNull(),
	training: text().notNull(),
	batchstatus: text(),
	trainer: text(),
	ispaid: boolean().default(false),
	dailydurationofbatch: integer(),
	startdate: date(),
	enddate: date(),
	starttime: timestamp({ mode: 'string' }),
	endtime: timestamp({ mode: 'string' }),
	capacity: integer(),
	endregistrationdate: date(),
	academicyear: text(),
	batchtype: text(),
	tenant: text().notNull(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text().notNull(),
	description: text(),
	name: text().notNull(),
	trainer2: text(),
	trainer3: text(),
}, (table) => [
	index("indx_batch_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_batch_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_batch_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_batch_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_batch_trainer").using("btree", table.trainer.asc().nullsLast().op("text_ops")),
	index("indx_batch_training").using("btree", table.training.asc().nullsLast().op("text_ops")),
	index("indx_batch_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_batch_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.batchstatus],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "fkBatchStatus"
		}),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_batch_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_batch_createduser_user"
		}),
	foreignKey({
			columns: [table.trainer],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_batch_trainer"
		}),
	foreignKey({
			columns: [table.trainer2],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_batch_trainer2"
		}),
	foreignKey({
			columns: [table.trainer3],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_batch_trainer3"
		}),
	foreignKey({
			columns: [table.training],
			foreignColumns: [trainingInIndustreeDb.id],
			name: "fk_batch_training_training"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_batch_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_batch_updateduser_user"
		}),
	unique("uc_batchname").on(table.isactive, table.name, table.training),
]);

export const trainingMetaDataInIndustreeDb = industreeDb.table("TrainingMetaData", {
	id: text().primaryKey().notNull(),
	training: text().notNull(),
	entitiType: text().notNull(),
	primaryValue: text().notNull(),
	secondaryValue: text(),
	sequence: integer().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
}, (table) => [
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "TrainingMetaData_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "TrainingMetaData_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.entitiType],
			foreignColumns: [dataClassInIndustreeDb.code],
			name: "TrainingMetaData_entitiType_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.training],
			foreignColumns: [trainingInIndustreeDb.id],
			name: "TrainingMetaData_training_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "TrainingMetaData_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "TrainingMetaData_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const userFeedbackInIndustreeDb = industreeDb.table("UserFeedback", {
	id: text().primaryKey().notNull(),
	tenant: text().notNull(),
	userMaster: text().notNull(),
	training: text(),
	course: text(),
	rating: integer().default(1).notNull(),
	scale: integer().notNull(),
	comment: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.course],
			foreignColumns: [courseInIndustreeDb.id],
			name: "UserFeedback_course_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "UserFeedback_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "UserFeedback_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.tenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "UserFeedback_tenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.training],
			foreignColumns: [trainingInIndustreeDb.id],
			name: "UserFeedback_training_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "UserFeedback_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "UserFeedback_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.userMaster],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "UserFeedback_userMaster_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
]);

export const userIdentifierInIndustreeDb = industreeDb.table("UserIdentifier", {
	id: text().primaryKey().notNull(),
	userid: text().notNull(),
	useridentifiertype: text().notNull(),
	identifiernumber: text(),
	isavailable: boolean().default(false),
	status: text(),
	isverified: boolean().default(false),
	attachment: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("indx_useridentifier_attachment").using("btree", table.attachment.asc().nullsLast().op("text_ops")),
	index("indx_useridentifier_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_useridentifier_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_useridentifier_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_useridentifier_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_useridentifier_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_useridentifier_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	index("indx_useridentifier_user").using("btree", table.userid.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_useridentifier_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_useridentifier_createduser_user"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_useridentifier_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_useridentifier_updateduser_user"
		}),
	foreignKey({
			columns: [table.userid],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_useridentifier_user_user"
		}),
]);

export const userIncomeSecurityInIndustreeDb = industreeDb.table("UserIncomeSecurity", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	isPartOfShg: text("is_part_of_shg"),
	shgInstitution: text("shg_institution"),
	totalFamilyMembers: smallint("total_family_members"),
	totalHouseholdIncome: text("total_household_income"),
	individualIncome: text("individual_income"),
	rationCardColor: text("ration_card_color"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("idx_userincomesecurity_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.individualIncome],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "UserIncomeSecurity_individual_income_fkey"
		}),
	foreignKey({
			columns: [table.isPartOfShg],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "UserIncomeSecurity_is_part_of_shg_fkey"
		}),
	foreignKey({
			columns: [table.rationCardColor],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "UserIncomeSecurity_ration_card_color_fkey"
		}),
	foreignKey({
			columns: [table.totalHouseholdIncome],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "UserIncomeSecurity_total_household_income_fkey"
		}),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "UserIncomeSecurity_user_id_fkey"
		}),
	check("UserIncomeSecurity_total_family_members_check", sql`(total_family_members >= 1) AND (total_family_members <= 99)`),
]);

export const userProfessionalHistoryInIndustreeDb = industreeDb.table("UserProfessionalHistory", {
	id: text().primaryKey().notNull(),
	userid: text().notNull(),
	worktype: text().notNull(),
	fromdate: date().notNull(),
	todate: date(),
	workplace: text(),
	workid: text(),
	currentctc: numeric({ precision: 8, scale:  2 }),
	designation: text(),
	employername: text(),
	jobsector: text(),
	reasonforleaving: text(),
	durationinmonths: integer(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text().notNull(),
}, (table) => [
	index("indx_userprofessionalhistory_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_userprofessionalhistory_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_userprofessionalhistory_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_userprofessionalhistory_jobsector").using("btree", table.jobsector.asc().nullsLast().op("text_ops")),
	index("indx_userprofessionalhistory_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_userprofessionalhistory_reasonforleaving").using("btree", table.reasonforleaving.asc().nullsLast().op("text_ops")),
	index("indx_userprofessionalhistory_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_userprofessionalhistory_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	index("indx_userprofessionalhistory_user").using("btree", table.userid.asc().nullsLast().op("text_ops")),
	index("indx_userprofessionalhistory_worktype").using("btree", table.worktype.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_userprofessionalhistory_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_userprofessionalhistory_createduser_user"
		}),
	foreignKey({
			columns: [table.jobsector],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_userprofessionalhistory_jobsector_refdata"
		}),
	foreignKey({
			columns: [table.reasonforleaving],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_userprofessionalhistory_reasonforleaving_refdata"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_userprofessionalhistory_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_userprofessionalhistory_updateduser_user"
		}),
	foreignKey({
			columns: [table.userid],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_userprofessionalhistory_user_user"
		}),
	foreignKey({
			columns: [table.worktype],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_userprofessionalhistory_worktype_refdata"
		}),
]);

export const userLinkedEntityInIndustreeDb = industreeDb.table("UserLinkedEntity", {
	id: text().notNull(),
	entitytype: text().notNull(),
	entityvalue: text().notNull(),
	createddatetime: timestamp({ mode: 'string' }),
	updateddatetime: timestamp({ mode: 'string' }),
	isactive: boolean().notNull(),
	notes: text(),
	createduser: text(),
	updateduser: text(),
	createdtenant: text(),
	updatedtenant: text(),
	userid: text().notNull(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	foreignKey({
			columns: [table.userid],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "UserLinkedEntity_userid_fkey"
		}),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_userlinkedentity_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.entitytype],
			foreignColumns: [dataClassInIndustreeDb.id],
			name: "fk_userlinkedentity_entitytype_"
		}),
	foreignKey({
			columns: [table.entityvalue],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_userlinkedentity_entityvalue_"
		}),
]);

export const userProfileInIndustreeDb = industreeDb.table("UserProfile", {
	id: text().primaryKey().notNull(),
	userid: text().notNull(),
	firstname: text(),
	middlename: text(),
	lastname: text(),
	age: integer(),
	landArea: numeric("land_area", { precision: 10, scale:  2 }),
	bambooArea: numeric("bamboo_area", { precision: 10, scale:  2 }),
	saplings: numeric({ precision: 10, scale:  2 }),
	orgtype: text(),
	gender: text(),
	plantationType: text("plantation_type"),
	irrigationType: text("irrigation_type"),
	dateofbirth: date(),
	maritialstatus: text(),
	userLevel: text("user_level"),
	caste: text(),
	noofchildren: text(),
	disabilitystatus: text(),
	disabilitydetails: text(),
	department: text(),
	religion: text(),
	avgmonthlyincome: integer(),
	designation: text(),
	entName: text("ent_name"),
	mothertongue: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }),
	updateddatetime: timestamp({ mode: 'string' }),
	crpid: text(),
	updatedchannel: text(),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	landType: text("land_type"),
	baselineMonth: date("baseline_month"),
	location: text(),
	mgnregaStatus: text("mgnrega_status"),
	farmerstatus: text(),
}, (table) => [
	index("idx_userprofile_createddate").using("btree", sql`isactive`, sql`date(createddatetime)`),
	index("indx_userprofile_caste").using("btree", table.caste.asc().nullsLast().op("text_ops")),
	index("indx_userprofile_category").using("btree", table.entName.asc().nullsLast().op("text_ops")),
	index("indx_userprofile_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_userprofile_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_userprofile_disabilitystatus").using("btree", table.disabilitystatus.asc().nullsLast().op("text_ops")),
	index("indx_userprofile_gender").using("btree", table.gender.asc().nullsLast().op("text_ops")),
	index("indx_userprofile_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_userprofile_maritialstatus").using("btree", table.maritialstatus.asc().nullsLast().op("text_ops")),
	index("indx_userprofile_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_userprofile_religion").using("btree", table.religion.asc().nullsLast().op("text_ops")),
	index("indx_userprofile_salutation").using("btree", table.userLevel.asc().nullsLast().op("text_ops")),
	index("indx_userprofile_source").using("btree", table.plantationType.asc().nullsLast().op("text_ops")),
	index("indx_userprofile_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_userprofile_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	index("indx_userprofile_user").using("btree", table.userid.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.farmerstatus],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "UserProfile_farmerstatus_fkey"
		}),
	foreignKey({
			columns: [table.location],
			foreignColumns: [locationCodesInIndustreeDb.id],
			name: "UserProfile_location_fkey"
		}),
	foreignKey({
			columns: [table.mgnregaStatus],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "UserProfile_mgnrega_status_fkey"
		}),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_userprofile_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_userprofile_createduser_user"
		}),
	foreignKey({
			columns: [table.disabilitystatus],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_userprofile_disabilitystatus_refdata"
		}),
	foreignKey({
			columns: [table.gender],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_userprofile_gender_refdata"
		}),
	foreignKey({
			columns: [table.maritialstatus],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_userprofile_maritialstatus_refdata"
		}),
	foreignKey({
			columns: [table.orgtype],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_userprofile_orgtype"
		}),
	foreignKey({
			columns: [table.religion],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_userprofile_religion_refdata"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_userprofile_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_userprofile_updateduser_user"
		}),
	foreignKey({
			columns: [table.userid],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_userprofile_user_user"
		}),
	foreignKey({
			columns: [table.designation],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_designation"
		}),
	foreignKey({
			columns: [table.department],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_department"
		}),
	unique("userprofile_crpid_unique").on(table.crpid),
]);

export const villageMasterInIndustreeDb = industreeDb.table("VillageMaster", {
	id: text().default(gen_random_uuid()).primaryKey().notNull(),
	name: text().notNull(),
	grampanchayat: text().notNull(),
	createdby: text().notNull(),
	createdat: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updatedby: text(),
	updatedat: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	isactive: boolean().default(true),
}, (table) => [
	foreignKey({
			columns: [table.grampanchayat],
			foreignColumns: [gramPanchayatInIndustreeDb.id],
			name: "VillageMaster_grampanchayat_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
]);

export const userRoleMapInIndustreeDb = industreeDb.table("UserRoleMap", {
	id: text().primaryKey().notNull(),
	userMaster: text().notNull(),
	role: text().notNull(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	createdUser: text().notNull(),
	updatedUser: text(),
	isActive: boolean().default(false).notNull(),
	createdDateTime: timestamp({ mode: 'string' }),
	updatedDateTime: timestamp({ mode: 'string' }),
	notes: text(),
	iconPic: text(),
	previousId: text(),
}, (table) => [
	index("indx_userrolemap_createdtenant").using("btree", table.createdTenant.asc().nullsLast().op("text_ops")),
	index("indx_userrolemap_createduser").using("btree", table.createdUser.asc().nullsLast().op("text_ops")),
	index("indx_userrolemap_iconpic").using("btree", table.iconPic.asc().nullsLast().op("text_ops")),
	index("indx_userrolemap_previousid").using("btree", table.previousId.asc().nullsLast().op("text_ops")),
	index("indx_userrolemap_role").using("btree", table.role.asc().nullsLast().op("text_ops")),
	index("indx_userrolemap_updatedtenant").using("btree", table.updatedTenant.asc().nullsLast().op("text_ops")),
	index("indx_userrolemap_updateduser").using("btree", table.updatedUser.asc().nullsLast().op("text_ops")),
	index("indx_userrolemap_user").using("btree", table.userMaster.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_userrolemap_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_userrolemap_createduser_user"
		}),
	foreignKey({
			columns: [table.role],
			foreignColumns: [roleInIndustreeDb.id],
			name: "fk_userrolemap_role_role"
		}),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_userrolemap_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_userrolemap_updateduser_user"
		}),
	foreignKey({
			columns: [table.userMaster],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_userrolemap_user_user"
		}),
]);

export const userRatingInIndustreeDb = industreeDb.table("UserRating", {
	id: text().primaryKey().notNull(),
	appName: text().notNull(),
	rating: integer().notNull(),
	feedback: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "UserRating_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "UserRating_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const villageScopeLinkedEntityInIndustreeDb = industreeDb.table("VillageScopeLinkedEntity", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	location: text(),
	village: text(),
	gramPanchayat: text("gram_panchayat"),
	section: text().notNull(),
	entityType: text().notNull(),
	entityValue: text().notNull(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("idx_villagescopelinkedentity_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.entityType],
			foreignColumns: [dataClassInIndustreeDb.id],
			name: "VillageScopeLinkedEntity_entityType_fkey"
		}),
	foreignKey({
			columns: [table.entityValue],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "VillageScopeLinkedEntity_entityValue_fkey"
		}),
	foreignKey({
			columns: [table.location],
			foreignColumns: [locationCodesInIndustreeDb.id],
			name: "VillageScopeLinkedEntity_location_fkey"
		}),
]);

export const userContentInIndustreeDb = industreeDb.table("UserContent", {
	id: text().primaryKey().notNull(),
	content: text().notNull(),
	userMaster: text().notNull(),
	isCompleted: boolean().default(false).notNull(),
	completePercentage: integer().default(0).notNull(),
	viewCount: integer().default(0).notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
}, (table) => [
	uniqueIndex("UserContent_content_userMaster_key").using("btree", table.content.asc().nullsLast().op("text_ops"), table.userMaster.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.content],
			foreignColumns: [contentInIndustreeDb.id],
			name: "UserContent_content_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "UserContent_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "UserContent_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "UserContent_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "UserContent_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.userMaster],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "UserContent_userMaster_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
]);

export const userContactInIndustreeDb = industreeDb.table("UserContact", {
	id: text().primaryKey().notNull(),
	userMaster: text().notNull(),
	userContactType: text().notNull(),
	value: text().notNull(),
	isVerified: boolean().default(false).notNull(),
	verifiedBy: text(),
	verifiedDateTime: timestamp({ mode: 'string' }),
	isPrimaryContact: boolean().default(false),
	createdTenant: text(),
	updatedTenant: text(),
	createdUser: text(),
	updatedUser: text(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ mode: 'string' }),
	updatedDateTime: timestamp({ mode: 'string' }),
	notes: text(),
	iconPic: text(),
	previousId: text(),
}, (table) => [
	index("indx_usercontact_createdtenant").using("btree", table.createdTenant.asc().nullsLast().op("text_ops")),
	index("indx_usercontact_createduser").using("btree", table.createdUser.asc().nullsLast().op("text_ops")),
	index("indx_usercontact_iconpic").using("btree", table.iconPic.asc().nullsLast().op("text_ops")),
	index("indx_usercontact_previousid").using("btree", table.previousId.asc().nullsLast().op("text_ops")),
	index("indx_usercontact_type").using("btree", table.userContactType.asc().nullsLast().op("text_ops")),
	index("indx_usercontact_updatedtenant").using("btree", table.updatedTenant.asc().nullsLast().op("text_ops")),
	index("indx_usercontact_updateduser").using("btree", table.updatedUser.asc().nullsLast().op("text_ops")),
	index("indx_usercontact_user").using("btree", table.userMaster.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_usercontact_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_usercontact_createduser_user"
		}),
	foreignKey({
			columns: [table.userContactType],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_usercontact_type_refdata"
		}),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_usercontact_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_usercontact_updateduser_user"
		}),
	foreignKey({
			columns: [table.userMaster],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_usercontact_user_user"
		}),
]);

export const userMasterInIndustreeDb = industreeDb.table("UserMaster", {
	id: text().primaryKey().notNull(),
	usersystemid: text(),
	tenant: text().notNull(),
	login: text().notNull(),
	password: text().notNull(),
	userType: text().notNull(),
	status: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	createdUser: text().notNull(),
	updatedUser: text(),
	isActive: boolean().default(false).notNull(),
	createdDateTime: timestamp({ mode: 'string' }).notNull(),
	updatedDateTime: timestamp({ mode: 'string' }),
	source: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
}, (table) => [
	uniqueIndex("indx_unq_user_login").using("btree", table.login.asc().nullsLast().op("text_ops"), table.tenant.asc().nullsLast().op("text_ops"), table.userType.asc().nullsLast().op("text_ops")),
	index("indx_user_createdtenant").using("btree", table.createdTenant.asc().nullsLast().op("text_ops")),
	index("indx_user_createduser").using("btree", table.createdUser.asc().nullsLast().op("text_ops")),
	index("indx_user_previousid").using("btree", table.previousId.asc().nullsLast().op("text_ops")),
	index("indx_user_status").using("btree", table.status.asc().nullsLast().op("text_ops")),
	index("indx_user_type").using("btree", table.userType.asc().nullsLast().op("text_ops")),
	index("indx_user_updatedtenant").using("btree", table.updatedTenant.asc().nullsLast().op("text_ops")),
	index("indx_user_updateduser").using("btree", table.updatedUser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_user_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [table.id],
			name: "fk_user_createduser_user"
		}),
	foreignKey({
			columns: [table.source],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_user_source_refdatum"
		}),
	foreignKey({
			columns: [table.status],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_user_status_refdata"
		}),
	foreignKey({
			columns: [table.userType],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_user_type_refdata"
		}),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_user_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [table.id],
			name: "fk_user_updateduser_user"
		}),
	unique("uq_login").on(table.login),
	unique("usermaster_usersystemid_unique").on(table.usersystemid),
]);

export const userEducationInIndustreeDb = industreeDb.table("UserEducation", {
	id: text().primaryKey().notNull(),
	userid: text().notNull(),
	education: text(),
	isprimary: boolean().default(false),
	yearofpassing: integer(),
	institution: text(),
	percentage: numeric({ precision: 5, scale:  2 }),
	isdropout: boolean().default(false),
	dropoutreason: text(),
	subject: text(),
	stream: text(),
	educationcategory: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }).notNull(),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("indx_usereducation_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_usereducation_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_usereducation_education").using("btree", table.education.asc().nullsLast().op("text_ops")),
	index("indx_usereducation_educationcategory").using("btree", table.educationcategory.asc().nullsLast().op("text_ops")),
	index("indx_usereducation_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_usereducation_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_usereducation_stream").using("btree", table.stream.asc().nullsLast().op("text_ops")),
	index("indx_usereducation_subject").using("btree", table.subject.asc().nullsLast().op("text_ops")),
	index("indx_usereducation_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_usereducation_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	index("indx_usereducation_user").using("btree", table.userid.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_usereducation_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_usereducation_createduser_user"
		}),
	foreignKey({
			columns: [table.education],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_usereducation_education_refdata"
		}),
	foreignKey({
			columns: [table.educationcategory],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_usereducation_educationcategory_refdata"
		}),
	foreignKey({
			columns: [table.stream],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_usereducation_stream_refdata"
		}),
	foreignKey({
			columns: [table.subject],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "fk_usereducation_subject_refdata"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_usereducation_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_usereducation_updateduser_user"
		}),
	foreignKey({
			columns: [table.userid],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_usereducation_user_user"
		}),
]);

export const villageScopingFieldRequirementConfigInIndustreeDb = industreeDb.table("VillageScopingFieldRequirementConfig", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	locationcode: text().notNull(),
	questionId: uuid("question_id").notNull(),
	isrequired: boolean().default(false),
	isvisible: boolean().default(true),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("idx_villagescopingfieldrequirementconfig_isactive_locationcode").using("btree", table.isactive.asc().nullsLast().op("text_ops"), table.locationcode.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.locationcode],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "fk_villagescopingfieldreqconfig_locationcode"
		}),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [villageScopingQuestionInIndustreeDb.id],
			name: "fk_villagescopingfieldreqconfig_question_id"
		}),
]);

export const crpassignmentInIndustreeDb = industreeDb.table("crpassignment", {
	id: uuid().primaryKey().notNull(),
	farmerid: text(),
	crpid: text(),
	csid: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	crpuserid: text(),
	csiduserid: text(),
	farmeruserid: text(),
}, (table) => [
	foreignKey({
			columns: [table.crpid],
			foreignColumns: [userProfileInIndustreeDb.crpid],
			name: "fk_crpassignment_crp"
		}),
	foreignKey({
			columns: [table.crpuserid],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_crpassignment_crp_userid"
		}),
	foreignKey({
			columns: [table.csid],
			foreignColumns: [userProfileInIndustreeDb.crpid],
			name: "fk_crpassignment_csp"
		}),
	foreignKey({
			columns: [table.csiduserid],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_crpassignment_csp_userid"
		}),
	foreignKey({
			columns: [table.farmerid],
			foreignColumns: [userMasterInIndustreeDb.usersystemid],
			name: "fk_crpassignment_farmer"
		}),
	foreignKey({
			columns: [table.farmeruserid],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_crpassignment_farmer_userid"
		}),
]);

export const villageScopingQuestionTranslationInIndustreeDb = industreeDb.table("VillageScopingQuestionTranslation", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	questionId: uuid("question_id").notNull(),
	languageCode: text("language_code").notNull(),
	translatedText: text("translated_text").notNull(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
}, (table) => [
	index("idx_villagescopingquestiontranslation_isactive_lang_question").using("btree", table.isactive.asc().nullsLast().op("uuid_ops"), table.languageCode.asc().nullsLast().op("uuid_ops"), table.questionId.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.languageCode],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "VillageScopingQuestionTranslation_language_code_fkey"
		}),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [villageScopingQuestionInIndustreeDb.id],
			name: "fk_question_translation"
		}).onUpdate("cascade").onDelete("restrict"),
	unique("uq_villagescopingquestiontrans_questionid_lang").on(table.languageCode, table.questionId),
]);

export const villageScopingQuestionInIndustreeDb = industreeDb.table("VillageScopingQuestion", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	section: text().notNull(),
	sectionorder: integer().notNull(),
	questionorder: integer().notNull(),
	questiontext: text().notNull(),
	questiongroup: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
	submodule: text(),
	submoduleorder: integer(),
}, (table) => [
	index("idx_villagescopingquestion_isactive_section").using("btree", table.isactive.asc().nullsLast().op("text_ops"), table.section.asc().nullsLast().op("bool_ops")),
	unique("uq_villagescopingquestion_text_section").on(table.questiontext, table.section),
]);

export const srp0001321DDcea404FA525Fd69965F5E9EInIndustreeDb = industreeDb.table("srp_0001321d_dcea_404f_a525_fd69965f5e9e", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"94988332B77D4D638842C80F55Ad0F34": text("94988332-b77d-4d63-8842-c80f55ad0f34"),
	"4C85C0139954482F96D55F51A796C9D1": text("4c85c013-9954-482f-96d5-5f51a796c9d1"),
	f985C6E176C54A59Ad2BDa904F75F71D: text("f985c6e1-76c5-4a59-ad2b-da904f75f71d"),
	"9Dc67EcaFfbb444D93B1Bf33686Cbd74": text("9dc67eca-ffbb-444d-93b1-bf33686cbd74"),
	"5Aa2B4F660984Ee983FaC2973F7Bfb09": text("5aa2b4f6-6098-4ee9-83fa-c2973f7bfb09"),
	"98Fc554ADbdb462EA4Ff65Fb8A0Ae5A1": text("98fc554a-dbdb-462e-a4ff-65fb8a0ae5a1"),
	"24651D7543444C3EBd5A043692626A4D": text("24651d75-4344-4c3e-bd5a-043692626a4d"),
	f116A0Ae02B3453E94D77A9D65F6339A: text("f116a0ae-02b3-453e-94d7-7a9d65f6339a"),
	"04Cdcf65D6884F71918DE1514E239266": text("04cdcf65-d688-4f71-918d-e1514e239266"),
	b67D79A4902442F5A263A9838Ea2142B: text("b67d79a4-9024-42f5-a263-a9838ea2142b"),
	"705E151C1D7148C59937E48683B1Eb6B": text("705e151c-1d71-48c5-9937-e48683b1eb6b"),
	"48Cc2141B43B42C292F8A7E374C8Ee50": text("48cc2141-b43b-42c2-92f8-a7e374c8ee50"),
	"6E60DabdD1C04765A263B9D6F62C1895": text("6e60dabd-d1c0-4765-a263-b9d6f62c1895"),
	e08C5075657049A4Aa467F537Cee0B4C: text("e08c5075-6570-49a4-aa46-7f537cee0b4c"),
	"84D9E46D73474D6DA5B111F235720244": text("84d9e46d-7347-4d6d-a5b1-11f235720244"),
	dfc8028CC1C04D6291F4E94Dae27E7A6: text("dfc8028c-c1c0-4d62-91f4-e94dae27e7a6"),
	ec87Ad284Bb940C592C518F5C97Eb5C5: text("ec87ad28-4bb9-40c5-92c5-18f5c97eb5c5"),
	"8Dc5F71E3E6847459De92Aaf0E3F99C3": text("8dc5f71e-3e68-4745-9de9-2aaf0e3f99c3"),
	"2900518D9630418BA4E409422B84Fb67": text("2900518d-9630-418b-a4e4-09422b84fb67"),
	"22A3070AF1Ab4F7880C86Fa3Cca225E0": text("22a3070a-f1ab-4f78-80c8-6fa3cca225e0"),
	"77Dd227AA77649D189B6Bdb9B928F186": text("77dd227a-a776-49d1-89b6-bdb9b928f186"),
	"981C9C35F42C4Ab8Bd6969B46017B71B": text("981c9c35-f42c-4ab8-bd69-69b46017b71b"),
	"3747461693D5420F836DCd76820Ddf61": text("37474616-93d5-420f-836d-cd76820ddf61"),
	"63C7A390565744Ba9Ac968F8A43E8Ca2": text("63c7a390-5657-44ba-9ac9-68f8a43e8ca2"),
	"5400796919Cf43F79Ab5Af0Ff9A0109C": text("54007969-19cf-43f7-9ab5-af0ff9a0109c"),
	"2E1066C7B97E4Ae29584089E02257B1C": text("2e1066c7-b97e-4ae2-9584-089e02257b1c"),
	"6A92Af5B277B494FAe2C9A8F24A12F99": text("6a92af5b-277b-494f-ae2c-9a8f24a12f99"),
	"0070192932E64Cb696374Da0B0Baeb2B": text("00701929-32e6-4cb6-9637-4da0b0baeb2b"),
	"3A2C242C214541B382D869B6Eee511Bb": text("3a2c242c-2145-41b3-82d8-69b6eee511bb"),
	"968Dc424163641C48EafB2B9Cbed7356": text("968dc424-1636-41c4-8eaf-b2b9cbed7356"),
	"5Db5E48C6Aa54A5F98F9502Dc8F913C3": text("5db5e48c-6aa5-4a5f-98f9-502dc8f913c3"),
	ce7C00Fe5B6C41B1870BB2Feb298A24A: text("ce7c00fe-5b6c-41b1-870b-b2feb298a24a"),
	"48C7F80BA44C47Ea8D50011B0Da5A8Af": text("48c7f80b-a44c-47ea-8d50-011b0da5a8af"),
	"3D14C408C6564Bd1963E8A401035Fbfb": text("3d14c408-c656-4bd1-963e-8a401035fbfb"),
	"5B1Ade1EB8Db4775813924573737783E": text("5b1ade1e-b8db-4775-8139-24573737783e"),
	"8A83554455Ad455BAd224F9005Dfbd02": text("8a835544-55ad-455b-ad22-4f9005dfbd02"),
	"5B9E7D209207454194E22F0B21B6F647": text("5b9e7d20-9207-4541-94e2-2f0b21b6f647"),
	ecd4Ae8E4Bc043459Fe50C2C753D924A: text("ecd4ae8e-4bc0-4345-9fe5-0c2c753d924a"),
	"09Fa6Bc0094F4927Bdbc572Ad111Bfed": text("09fa6bc0-094f-4927-bdbc-572ad111bfed"),
	d1Dd330400D046819CecCd0Aca090832: text("d1dd3304-00d0-4681-9cec-cd0aca090832"),
	"3Df0757F52284136A60A15102942F857": text("3df0757f-5228-4136-a60a-15102942f857"),
	b962E28032B2409581B639543C15C9D1: text("b962e280-32b2-4095-81b6-39543c15c9d1"),
	"733C2245B82F468C81D2Fe9Cccabf1A6": text("733c2245-b82f-468c-81d2-fe9cccabf1a6"),
	cc9F63E596F54D9F95D905F68860Da60: text("cc9f63e5-96f5-4d9f-95d9-05f68860da60"),
	"916Cfee291854D2594F53Dc7381471Ae": text("916cfee2-9185-4d25-94f5-3dc7381471ae"),
	"2C027Abb82B04164Bdf32Ff3Dcc4E4B0": text("2c027abb-82b0-4164-bdf3-2ff3dcc4e4b0"),
	"18727Fde71D14D2D808D4C53B93B723A": text("18727fde-71d1-4d2d-808d-4c53b93b723a"),
	"51E59A976Ead4B09A359F8Fadc25Be52": text("51e59a97-6ead-4b09-a359-f8fadc25be52"),
	f3141C15Cdda4D11800A197E8453Fa75: text("f3141c15-cdda-4d11-800a-197e8453fa75"),
	"609D523BE57E461F86F0Aeef3D3C25Db": text("609d523b-e57e-461f-86f0-aeef3d3c25db"),
	"6D2866E6837B487080886B3Bf91A4694": text("6d2866e6-837b-4870-8088-6b3bf91a4694"),
	ac62C7Ae311B47FeB62355Fb4B4D25E4: text("ac62c7ae-311b-47fe-b623-55fb4b4d25e4"),
	aa9Fd1Ee21Ac4Da2895AC60794271236: text("aa9fd1ee-21ac-4da2-895a-c60794271236"),
	"9D2C61F3385E4C2A8158Ccccf1Fbbe24": text("9d2c61f3-385e-4c2a-8158-ccccf1fbbe24"),
	"0538E4C42Ea845E4B6652C3D93A5Bb15": text("0538e4c4-2ea8-45e4-b665-2c3d93a5bb15"),
	"15012F7AA4F24A0C994C8E7D6Df8Ea25": text("15012f7a-a4f2-4a0c-994c-8e7d6df8ea25"),
	a5Bb86Ea5D8C4A38B6Ad29B5A66D7941: text("a5bb86ea-5d8c-4a38-b6ad-29b5a66d7941"),
	"2Ff4C550719043E39204070B129Af105": text("2ff4c550-7190-43e3-9204-070b129af105"),
	"327B53C3Ce2A442F8F3FB20E635Eaa44": text("327b53c3-ce2a-442f-8f3f-b20e635eaa44"),
	d320E1618A3B4C28A81E86083Edd0428: text("d320e161-8a3b-4c28-a81e-86083edd0428"),
	"00D049303E0240Ae99661950620F996C": text("00d04930-3e02-40ae-9966-1950620f996c"),
	eb42A5640D304077Afc578Ae783F8494: text("eb42a564-0d30-4077-afc5-78ae783f8494"),
	f3Adfbde677D4F6AA015Faba8Ca203B9: text("f3adfbde-677d-4f6a-a015-faba8ca203b9"),
	"517251E2C5274Cd1A3F4A78F7915Dfe9": text("517251e2-c527-4cd1-a3f4-a78f7915dfe9"),
	"693D9D495D9542Ba8924Ceaa06141A4D": text("693d9d49-5d95-42ba-8924-ceaa06141a4d"),
	ca2198Ac057347208126B55Ad4138Ed1: text("ca2198ac-0573-4720-8126-b55ad4138ed1"),
	b8D746C489F643A5B4A217423Fd99899: text("b8d746c4-89f6-43a5-b4a2-17423fd99899"),
	"4B72405C28B5446E823A3F2De16A04A2": text("4b72405c-28b5-446e-823a-3f2de16a04a2"),
	"2F61Ba82Ce994Eba94BaF7Fbc542Bcbc": text("2f61ba82-ce99-4eba-94ba-f7fbc542bcbc"),
	"015F5Da2B62D441FB503Dde18C12Fd61": text("015f5da2-b62d-441f-b503-dde18c12fd61"),
	"8554Cdb503534F759Dcc4Eb10E159574": text("8554cdb5-0353-4f75-9dcc-4eb10e159574"),
	a3Aa3D52Fb1A4A95A9701F1E933E26A7: text("a3aa3d52-fb1a-4a95-a970-1f1e933e26a7"),
	"1A1Da69CDb214Dff81Ab875C5Bd66Abe": text("1a1da69c-db21-4dff-81ab-875c5bd66abe"),
	"38D560222C154F14B772D79D2B57D4D5": text("38d56022-2c15-4f14-b772-d79d2b57d4d5"),
	"852E400F1E3646D5B00665A082Dc63A3": text("852e400f-1e36-46d5-b006-65a082dc63a3"),
	"7D9E1Bb233D64AaeA505Faa2742C1Cd1": text("7d9e1bb2-33d6-4aae-a505-faa2742c1cd1"),
	"036B40A543A34497Afc91478Fd0E8055": text("036b40a5-43a3-4497-afc9-1478fd0e8055"),
	a62A78B67Fa64344995717Ed9C662986: text("a62a78b6-7fa6-4344-9957-17ed9c662986"),
	"7019Cb2045014674Bf527E0005196881": text("7019cb20-4501-4674-bf52-7e0005196881"),
	"09Ca6264Fefe4Ebd835548E255E14E5E": text("09ca6264-fefe-4ebd-8355-48e255e14e5e"),
	"05Faae255Cba44A9B08524Abbcb5Ca9D": text("05faae25-5cba-44a9-b085-24abbcb5ca9d"),
	"8B7132115E9F4D6C89Bf5B06648E1F42": text("8b713211-5e9f-4d6c-89bf-5b06648e1f42"),
	bdb44266158C40D498B165Cdcfa357C2: text("bdb44266-158c-40d4-98b1-65cdcfa357c2"),
	"0174917DB148422C80A6Cc52048549Bb": text("0174917d-b148-422c-80a6-cc52048549bb"),
	f481579D1Ffc4876B0CeB516809C7053: text("f481579d-1ffc-4876-b0ce-b516809c7053"),
	c2D5C53BB79F45Ff826B0Ff7Da6700Eb: text("c2d5c53b-b79f-45ff-826b-0ff7da6700eb"),
	"39D7303AAfd046FeA6D5Daca6Db0198F": text("39d7303a-afd0-46fe-a6d5-daca6db0198f"),
	"58Cc9C4C3Cb041F28F1310Beca798919": text("58cc9c4c-3cb0-41f2-8f13-10beca798919"),
	"8Aabd334F39942BeB1B5175Ae582D8Bd": text("8aabd334-f399-42be-b1b5-175ae582d8bd"),
	"3D3B5Ab42A27410CA35728E00Bffa27D": text("3d3b5ab4-2a27-410c-a357-28e00bffa27d"),
	fb889A7FFd7B4Fd5B23F28245D565Fa0: text("fb889a7f-fd7b-4fd5-b23f-28245d565fa0"),
	"43F83389Dce343C485C9Cb263F4795A4": text("43f83389-dce3-43c4-85c9-cb263f4795a4"),
	"2133A47B2Dbf44E18260Cd38E52B52D4": text("2133a47b-2dbf-44e1-8260-cd38e52b52d4"),
	"983Cb1648Fc14D2C90A1Ce59De35335C": text("983cb164-8fc1-4d2c-90a1-ce59de35335c"),
});

export const srp00Bcac4636574Ff1978324A231Ab3D36InIndustreeDb = industreeDb.table("srp_00bcac46_3657_4ff1_9783_24a231ab3d36", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	cf31B18A5Ca14Ed5885469D58C038B48: text("cf31b18a-5ca1-4ed5-8854-69d58c038b48"),
	"7C33861A5F984A628882Eac29D81E8C6": text("7c33861a-5f98-4a62-8882-eac29d81e8c6"),
	"801E8E3046044452948E1E577A1Cf430": text("801e8e30-4604-4452-948e-1e577a1cf430"),
	"36211A889D0048B68Eae65Ceba87C5E9": text("36211a88-9d00-48b6-8eae-65ceba87c5e9"),
	"6C6C4433C4964C62Bc994Dfeee8Fd97E": text("6c6c4433-c496-4c62-bc99-4dfeee8fd97e"),
	f7Cc7D89Dd964D30Ab684Da9Aa900C51: text("f7cc7d89-dd96-4d30-ab68-4da9aa900c51"),
	bf5Cad822E4B478FA3AcB862194Db205: text("bf5cad82-2e4b-478f-a3ac-b862194db205"),
	"1A50Aacd74Bd479A9187F55E4A00293E": text("1a50aacd-74bd-479a-9187-f55e4a00293e"),
	ab076637Ff724Cb4B274Dfa861D638E2: text("ab076637-ff72-4cb4-b274-dfa861d638e2"),
	ada96D832Ef54A59A60581B7Ffc2E906: text("ada96d83-2ef5-4a59-a605-81b7ffc2e906"),
	"563C0Ed253D441A2B4F61F481B2B8107": text("563c0ed2-53d4-41a2-b4f6-1f481b2b8107"),
	c829Ce7A6Cc4415086685F3Ff6B77C4D: text("c829ce7a-6cc4-4150-8668-5f3ff6b77c4d"),
	abe9A5D1B1C94EaeA686B35152F2809A: text("abe9a5d1-b1c9-4eae-a686-b35152f2809a"),
	"68Ca348EC34C4CbaBcfd634292B05003": text("68ca348e-c34c-4cba-bcfd-634292b05003"),
	"9Ee00B72E62140579A6150Afdfde2290": text("9ee00b72-e621-4057-9a61-50afdfde2290"),
	"4Bcac90741174888Ae09Bfcf83Bd6161": text("4bcac907-4117-4888-ae09-bfcf83bd6161"),
	"77Afab7A0A904A0A887EC6D5F687F3C3": text("77afab7a-0a90-4a0a-887e-c6d5f687f3c3"),
	"22294199Bbc742D4805836Bc424De8B1": text("22294199-bbc7-42d4-8058-36bc424de8b1"),
	"0A895200093F4944885A7Cbe073C9262": text("0a895200-093f-4944-885a-7cbe073c9262"),
	bdf787C12385405899981F66D6966811: text("bdf787c1-2385-4058-9998-1f66d6966811"),
	"31F9D0AeB0D64CdfB54BF14C4B2Ddc10": text("31f9d0ae-b0d6-4cdf-b54b-f14c4b2ddc10"),
	e36A18F505C5459E876BD6Ee540448C8: text("e36a18f5-05c5-459e-876b-d6ee540448c8"),
	d72B7738680D4835B04C1Eb57B31F69F: text("d72b7738-680d-4835-b04c-1eb57b31f69f"),
	"24F0535E3Cb04Fa4B3D8595Ad4B819E7": text("24f0535e-3cb0-4fa4-b3d8-595ad4b819e7"),
	"153Dda0F392642B9A8Ad15907D50F3Bd": text("153dda0f-3926-42b9-a8ad-15907d50f3bd"),
	cc2Fb2Ab668E4AedAac79020E1B2A18E: text("cc2fb2ab-668e-4aed-aac7-9020e1b2a18e"),
	"0D8De0E04B6846C2A0AeA7A02Dd49F58": text("0d8de0e0-4b68-46c2-a0ae-a7a02dd49f58"),
	f6B3A1A4D0824EecAa7D053Bc500E4Af: text("f6b3a1a4-d082-4eec-aa7d-053bc500e4af"),
	"6Acbc8E06A06479C9D22171Fe6E1E639": text("6acbc8e0-6a06-479c-9d22-171fe6e1e639"),
	b1F00608E2D34063818939Ec803Ffbcd: text("b1f00608-e2d3-4063-8189-39ec803ffbcd"),
	"53D920Ed43E54F4497004Ede8Ffde54A": text("53d920ed-43e5-4f44-9700-4ede8ffde54a"),
	"0550898373Bc44F8A4686D6Ba46E4Ffc": text("05508983-73bc-44f8-a468-6d6ba46e4ffc"),
	"2430C8D7B89B471D8E1C3D46015A47Bf": text("2430c8d7-b89b-471d-8e1c-3d46015a47bf"),
	"1Cf06E8A81Ed47179E88384937F489Ee": text("1cf06e8a-81ed-4717-9e88-384937f489ee"),
	"3F209958135D472386E2A26Ab19Ae91B": text("3f209958-135d-4723-86e2-a26ab19ae91b"),
	d5116C7CAb1E4Ac5A7Ef130108D360Db: text("d5116c7c-ab1e-4ac5-a7ef-130108d360db"),
	b6E0607078454610A03955825Ad8F0Fd: text("b6e06070-7845-4610-a039-55825ad8f0fd"),
	da9B4C0F0Ac14A94Bb3DA314E1B1Bd13: text("da9b4c0f-0ac1-4a94-bb3d-a314e1b1bd13"),
	"8A862820E4184C5FB4Ef9Db9927Db506": text("8a862820-e418-4c5f-b4ef-9db9927db506"),
	a3Dfc866746D4C81Bb1178Ec8C5Ca8A3: text("a3dfc866-746d-4c81-bb11-78ec8c5ca8a3"),
	e555874A509C4Af597Ee25Af61B8F0Db: text("e555874a-509c-4af5-97ee-25af61b8f0db"),
	"21C474F6Dfea4E7BAd8BEc5Baf521168": text("21c474f6-dfea-4e7b-ad8b-ec5baf521168"),
	"796Fc31D984F4E37AecfFec73B46D720": text("796fc31d-984f-4e37-aecf-fec73b46d720"),
	ba565549497244Cc829DBcd6Fb91D244: text("ba565549-4972-44cc-829d-bcd6fb91d244"),
	"68Acf5E6E14F4B80914FFf08C76Bfc02": text("68acf5e6-e14f-4b80-914f-ff08c76bfc02"),
	c88234278Ce343B9A76FDb33C8724625: text("c8823427-8ce3-43b9-a76f-db33c8724625"),
	"6D83Cb301F9D424CA8Ac1810A5F5Eb28": text("6d83cb30-1f9d-424c-a8ac-1810a5f5eb28"),
	"85A08Baa261E47Dd9B6056D6Ab8Dea63": text("85a08baa-261e-47dd-9b60-56d6ab8dea63"),
	"2323Ab323B504Ac8B501F7Ba811Cf97A": text("2323ab32-3b50-4ac8-b501-f7ba811cf97a"),
	e4Ad76C32Fd9406AA11EC2E5Da8Cec39: text("e4ad76c3-2fd9-406a-a11e-c2e5da8cec39"),
	bd862C64679C41CfB1C3Fb5Ca7Aa5C9D: text("bd862c64-679c-41cf-b1c3-fb5ca7aa5c9d"),
	ad2Bc82E571C4056A8C0Ad46Ee3402F3: text("ad2bc82e-571c-4056-a8c0-ad46ee3402f3"),
});

export const srp00C2A8EcE7884Ee097007786487DdfcaInIndustreeDb = industreeDb.table("srp_00c2a8ec_e788_4ee0_9700_7786487ddfca", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"60D4994C5Ccc43CfA700065Ec59088Ce": text("60d4994c-5ccc-43cf-a700-065ec59088ce"),
	"2De3841C426D4D6DB79C0Ef4Bde525A8": text("2de3841c-426d-4d6d-b79c-0ef4bde525a8"),
	"604977236Bc148De80805F5D28102Eeb": text("60497723-6bc1-48de-8080-5f5d28102eeb"),
	bd92368583Fa433BBcff3Cf3F0D2Dfd5: text("bd923685-83fa-433b-bcff-3cf3f0d2dfd5"),
	"17222234529846F4846BF8E11Edd68B6": text("17222234-5298-46f4-846b-f8e11edd68b6"),
	a63C78Bb83Cd42Ff917A8E110D9Ac202: text("a63c78bb-83cd-42ff-917a-8e110d9ac202"),
	b34B31Be6Db64F57Acda5Ab0B6Db5358: text("b34b31be-6db6-4f57-acda-5ab0b6db5358"),
	"010Edbe772254Cc99E2265B94Ba3Ce70": text("010edbe7-7225-4cc9-9e22-65b94ba3ce70"),
	fd984F919B38411E8709Ffe3Bff2515E: text("fd984f91-9b38-411e-8709-ffe3bff2515e"),
	"45Ab1B007132435A9544077B45325Aa5": text("45ab1b00-7132-435a-9544-077b45325aa5"),
	"506311Bd61E842099D393F82B612B0F8": text("506311bd-61e8-4209-9d39-3f82b612b0f8"),
	"6D0Ddba2596D4D7281626D377Ff18Faa": text("6d0ddba2-596d-4d72-8162-6d377ff18faa"),
	b25079160F7C4Feb9B24D520900Bc5C8: text("b2507916-0f7c-4feb-9b24-d520900bc5c8"),
	"48C0072F21B845D4A661Ce56Ccc5596D": text("48c0072f-21b8-45d4-a661-ce56ccc5596d"),
	fec567959Dc34938Bd96C2D53De307F6: text("fec56795-9dc3-4938-bd96-c2d53de307f6"),
	"140B3D5796Ee474588Bc3814559C448D": text("140b3d57-96ee-4745-88bc-3814559c448d"),
	"589C4Db8Afca48A1Be7810C75F642130": text("589c4db8-afca-48a1-be78-10c75f642130"),
	"7336E709D47145D697012Efde635F143": text("7336e709-d471-45d6-9701-2efde635f143"),
});

export const srp03979294C371415488662C9C8D6Ed1AaInIndustreeDb = industreeDb.table("srp_03979294_c371_4154_8866_2c9c8d6ed1aa", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	dd9Fc92C673D427A95Cb3B9B934Ad7Ec: text("dd9fc92c-673d-427a-95cb-3b9b934ad7ec"),
	"53E09Ee9390443058Cc6F49996Bae43C": text("53e09ee9-3904-4305-8cc6-f49996bae43c"),
	b4Ee112AFf5C445CAe7622Ea975A5215: text("b4ee112a-ff5c-445c-ae76-22ea975a5215"),
	"1E1D6A2A5B78426280970F13131Ee252": text("1e1d6a2a-5b78-4262-8097-0f13131ee252"),
	ae5Bac3A5F274F29Ab24Be80Bfece7Cb: text("ae5bac3a-5f27-4f29-ab24-be80bfece7cb"),
	ecc01E63F2E246DcB784Fdaee0127Cfd: text("ecc01e63-f2e2-46dc-b784-fdaee0127cfd"),
	"7Ed13815A36A480BBfa94E5019123B1A": text("7ed13815-a36a-480b-bfa9-4e5019123b1a"),
	"2Af5Bea4Dfc04D03A28AFe6D34E51160": text("2af5bea4-dfc0-4d03-a28a-fe6d34e51160"),
	"4552Cfdc16294Bd7809448A1De9Caa94": text("4552cfdc-1629-4bd7-8094-48a1de9caa94"),
	"1635976C31424C1CB65AD1B876Cfbf24": text("1635976c-3142-4c1c-b65a-d1b876cfbf24"),
	"20Be7A25Ae224FacBbaeB7E6E7839060": text("20be7a25-ae22-4fac-bbae-b7e6e7839060"),
	a93E317F17Ae418FB11A147C10B7F517: text("a93e317f-17ae-418f-b11a-147c10b7f517"),
	be4D31340F184612B592D779D236F06E: text("be4d3134-0f18-4612-b592-d779d236f06e"),
	"8Ca726433Dc04992983671A0C222C109": text("8ca72643-3dc0-4992-9836-71a0c222c109"),
	"3Ed3Be233008489EA6D86C18Be10Cbaa": text("3ed3be23-3008-489e-a6d8-6c18be10cbaa"),
	"2Bfccfa31053484387F19D8Db2621C55": text("2bfccfa3-1053-4843-87f1-9d8db2621c55"),
	"7Cda32475405479A8Fd3F0334A78Cbe1": text("7cda3247-5405-479a-8fd3-f0334a78cbe1"),
});

export const srp0558Dc3C13F548F48Efc1F32Eb05C486InIndustreeDb = industreeDb.table("srp_0558dc3c_13f5_48f4_8efc_1f32eb05c486", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	def1Fdcf0De0418A9Ff63A28E0F54A4D: text("def1fdcf-0de0-418a-9ff6-3a28e0f54a4d"),
	"77F6D7300De44615B097Bf752F66C683": text("77f6d730-0de4-4615-b097-bf752f66c683"),
	"5Df5Befa334041288A7DC86D40B4C397": text("5df5befa-3340-4128-8a7d-c86d40b4c397"),
	e0C3733EB3724De68748A776809F9F1B: text("e0c3733e-b372-4de6-8748-a776809f9f1b"),
	"210B5Ad4853742EcB6B99Fba7Ddaa315": text("210b5ad4-8537-42ec-b6b9-9fba7ddaa315"),
	"20Fb2FbfAa0D42899192Adbc5962437A": text("20fb2fbf-aa0d-4289-9192-adbc5962437a"),
	"2Fc54Ea6C37B4Ac4B8347A989D20F07F": text("2fc54ea6-c37b-4ac4-b834-7a989d20f07f"),
	"455B7501265646119Fd302A348A39Ba1": text("455b7501-2656-4611-9fd3-02a348a39ba1"),
	e3E192D0124745399E2B1C91B7F8C19A: text("e3e192d0-1247-4539-9e2b-1c91b7f8c19a"),
	c337E3598Ea24F2AAbb58A648888708B: text("c337e359-8ea2-4f2a-abb5-8a648888708b"),
	"8Bc96327Ae9A41A0Bf80128C08364C04": text("8bc96327-ae9a-41a0-bf80-128c08364c04"),
	"788B0D6A90754674A3Ee8Fa8D6E1Cf74": text("788b0d6a-9075-4674-a3ee-8fa8d6e1cf74"),
	efb40Afb132E4D2984Dd62E25A7A1Bcd: text("efb40afb-132e-4d29-84dd-62e25a7a1bcd"),
	"26882Bd3233F4695B43E66962158E8D3": text("26882bd3-233f-4695-b43e-66962158e8d3"),
	"5925D7EbA8Ca4F10B46E2Af85Faaf86B": text("5925d7eb-a8ca-4f10-b46e-2af85faaf86b"),
	"180319F614134Ec2B441Da63Ed80409C": text("180319f6-1413-4ec2-b441-da63ed80409c"),
	"5A4A57F21206405196AdB1Aa09506281": text("5a4a57f2-1206-4051-96ad-b1aa09506281"),
	"86C72B72E4164E12Bd9928Db1E8E3Eee": text("86c72b72-e416-4e12-bd99-28db1e8e3eee"),
	bbdb610A56884439B5BcAdff62A76F2E: text("bbdb610a-5688-4439-b5bc-adff62a76f2e"),
	"17E3Ce42Bacd49Aa8724Ae54E7Af6D2B": text("17e3ce42-bacd-49aa-8724-ae54e7af6d2b"),
	"46Aee2Da693140CeBf85Cf7E490B09Ce": text("46aee2da-6931-40ce-bf85-cf7e490b09ce"),
	"1E29FcdcD90F4847844C681390Afa5Ab": text("1e29fcdc-d90f-4847-844c-681390afa5ab"),
	"34D7C0B579324C9B88285Cc0C151Bcd2": text("34d7c0b5-7932-4c9b-8828-5cc0c151bcd2"),
	"324Bb7EcC5Ee4E1981Fe295263B2Eee3": text("324bb7ec-c5ee-4e19-81fe-295263b2eee3"),
	"45A2892AF61E4582Ba1FD87D416E456A": text("45a2892a-f61e-4582-ba1f-d87d416e456a"),
	"7Ebf81D0Bb64498DAa563D33417D738A": text("7ebf81d0-bb64-498d-aa56-3d33417d738a"),
	"0D09D6A3B1414Ef590397C195Acae6Ff": text("0d09d6a3-b141-4ef5-9039-7c195acae6ff"),
	add780Ee0Ee54Cd5Bca4Ce7317A32Bfe: text("add780ee-0ee5-4cd5-bca4-ce7317a32bfe"),
	c4Eed9Bc35E742E18C911B4C99B1128A: text("c4eed9bc-35e7-42e1-8c91-1b4c99b1128a"),
	"69C97E5FF9534123Ab531Daa8F2F4E87": text("69c97e5f-f953-4123-ab53-1daa8f2f4e87"),
	"12Fd92D864304863B2EfB82288Adc9F1": text("12fd92d8-6430-4863-b2ef-b82288adc9f1"),
	cac6A2Fa7D3448F989549B296675Ea88: text("cac6a2fa-7d34-48f9-8954-9b296675ea88"),
});

export const srp0589De56C9E2473199DaD7Be8B84EdceInIndustreeDb = industreeDb.table("srp_0589de56_c9e2_4731_99da_d7be8b84edce", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"634Fb10C19274B33A33288B299Fc92E7": text("634fb10c-1927-4b33-a332-88b299fc92e7"),
	"2D2E71EdAb5F4E9EA91AC4D2B9443Af5": text("2d2e71ed-ab5f-4e9e-a91a-c4d2b9443af5"),
	a087363544Bb4B1EAdbbE9Ac14931337: text("a0873635-44bb-4b1e-adbb-e9ac14931337"),
	eef9F1E8A9A3447DAb40Cb39A250C64A: text("eef9f1e8-a9a3-447d-ab40-cb39a250c64a"),
	"6Efa4A8E098A4AefB36F0654A65E3C84": text("6efa4a8e-098a-4aef-b36f-0654a65e3c84"),
	"1467C31BEce04173A8Fc39A952257D57": text("1467c31b-ece0-4173-a8fc-39a952257d57"),
	"3Ea55C66Bbbb40F18F5BE5708A4F489D": text("3ea55c66-bbbb-40f1-8f5b-e5708a4f489d"),
	d7B6Bf6FD3C04E50A81A036805879727: text("d7b6bf6f-d3c0-4e50-a81a-036805879727"),
	"47070F9788Bc4739Acfa079B6F7C9Af9": text("47070f97-88bc-4739-acfa-079b6f7c9af9"),
	be41C5676Da14A1AA07C2B50Dfe96A8C: text("be41c567-6da1-4a1a-a07c-2b50dfe96a8c"),
	"2C0Faf0EE14342B59969007B7Beb1920": text("2c0faf0e-e143-42b5-9969-007b7beb1920"),
	"2Ec622Fe11Ee46958234A8656Ad08064": text("2ec622fe-11ee-4695-8234-a8656ad08064"),
	dcc0Fd37E7Bb49448Db2B1Fcec043C6F: text("dcc0fd37-e7bb-4944-8db2-b1fcec043c6f"),
	e879Ae0E4F3241C69D451685F952A901: text("e879ae0e-4f32-41c6-9d45-1685f952a901"),
	edc20Ce3Ef4849B3B4805B9Efa502D74: text("edc20ce3-ef48-49b3-b480-5b9efa502d74"),
	eb10289844Ee4214A5D4Aaff320E2D0D: text("eb102898-44ee-4214-a5d4-aaff320e2d0d"),
	d2F9A5B3A22249A1863E8Ee8Cf8F4023: text("d2f9a5b3-a222-49a1-863e-8ee8cf8f4023"),
	"5Fd8F151A7Da49BcAa2A9B69D6880Aca": text("5fd8f151-a7da-49bc-aa2a-9b69d6880aca"),
	"5Ca72857Ccc144728A28C00507567E9A": text("5ca72857-ccc1-4472-8a28-c00507567e9a"),
	"6C4Fdae7D2544E33Be55B09Cc33117B5": text("6c4fdae7-d254-4e33-be55-b09cc33117b5"),
	"38134E02354A456AB98B3167E068Eced": text("38134e02-354a-456a-b98b-3167e068eced"),
	b8Be63B4830E4Eb7Af193B24Dbb2F54E: text("b8be63b4-830e-4eb7-af19-3b24dbb2f54e"),
	"077581Ea6F04454F99E825D94Bfe01B3": text("077581ea-6f04-454f-99e8-25d94bfe01b3"),
	ef8BeaaaCffe4Ab5B838418100771285: text("ef8beaaa-cffe-4ab5-b838-418100771285"),
	c4Fd1F768C124452B4E76799Ad59E3Da: text("c4fd1f76-8c12-4452-b4e7-6799ad59e3da"),
	"6A3E7301Df414132A4Ad9Fc52D0940C9": text("6a3e7301-df41-4132-a4ad-9fc52d0940c9"),
	"2C4C7C74302D41Fa933B41Aaa9250127": text("2c4c7c74-302d-41fa-933b-41aaa9250127"),
	"188B155A507D4Aba880CEd6499F63698": text("188b155a-507d-4aba-880c-ed6499f63698"),
	"4D7Edeae3B3D4Cb29958723A4F0C16F9": text("4d7edeae-3b3d-4cb2-9958-723a4f0c16f9"),
	"60Fe581F729549D9Ae23D7B5E09Ece00": text("60fe581f-7295-49d9-ae23-d7b5e09ece00"),
	f6E42B44109C4876802936Be103D0A36: text("f6e42b44-109c-4876-8029-36be103d0a36"),
	ef97Ecb2B0484332Ac1AA424Ec9463Ad: text("ef97ecb2-b048-4332-ac1a-a424ec9463ad"),
	b3774Ad8Bbb74De2Bbcc6A7B155D2F6B: text("b3774ad8-bbb7-4de2-bbcc-6a7b155d2f6b"),
	b26Efef388D94F81Ad4823C56F95Cfae: text("b26efef3-88d9-4f81-ad48-23c56f95cfae"),
	ab564D42Aeae44E1B750Aadbc3Fc8Afa: text("ab564d42-aeae-44e1-b750-aadbc3fc8afa"),
	c61B8A35Ad504199Ba31B89Ec63Cbe8D: text("c61b8a35-ad50-4199-ba31-b89ec63cbe8d"),
	"0A2547C152Aa419D85489F3057D38Fdf": text("0a2547c1-52aa-419d-8548-9f3057d38fdf"),
	aa7Fd1B3Dc8642D0Aa199B7Da69C90F6: text("aa7fd1b3-dc86-42d0-aa19-9b7da69c90f6"),
	"08Ef011D0Fa0460087E636D696De4274": text("08ef011d-0fa0-4600-87e6-36d696de4274"),
	"458Ceac80Bd944F984Fb8E44380390D7": text("458ceac8-0bd9-44f9-84fb-8e44380390d7"),
	"4243Da465Aaf484A9C0EFf635766300E": text("4243da46-5aaf-484a-9c0e-ff635766300e"),
	be0A7B049Af04831Ac8AA947B5D058C8: text("be0a7b04-9af0-4831-ac8a-a947b5d058c8"),
	"509286D6C3E0467EB72659D52C076Bed": text("509286d6-c3e0-467e-b726-59d52c076bed"),
	db6194D55A0A4476B876047305F7B6Ae: text("db6194d5-5a0a-4476-b876-047305f7b6ae"),
	"572E2C82304A47E7B63EE0F33565Cc1A": text("572e2c82-304a-47e7-b63e-e0f33565cc1a"),
	"5A0A73C8Fef547Cb8E397D24C8Bc6933": text("5a0a73c8-fef5-47cb-8e39-7d24c8bc6933"),
	"8B64A2784Dcf480CAaf0C275A9Ea8165": text("8b64a278-4dcf-480c-aaf0-c275a9ea8165"),
	ecf0186C841140BfBa78265699443E98: text("ecf0186c-8411-40bf-ba78-265699443e98"),
	"31B4Faff37Be405D8C910F9544039D27": text("31b4faff-37be-405d-8c91-0f9544039d27"),
	"7C2E1815888C4Bc0Ae684E3Aa88F5781": text("7c2e1815-888c-4bc0-ae68-4e3aa88f5781"),
	d60634D82E7540089Aa58Fc7F7156Eef: text("d60634d8-2e75-4008-9aa5-8fc7f7156eef"),
	"44Aae9F7362A45Bf9Fba83Bb66399498": text("44aae9f7-362a-45bf-9fba-83bb66399498"),
	eba71E7C3F734D118B22F5B98Bd45C09: text("eba71e7c-3f73-4d11-8b22-f5b98bd45c09"),
	e38C9Fd694264F2C9Ae0D7471B266Df5: text("e38c9fd6-9426-4f2c-9ae0-d7471b266df5"),
	e36373A05A454Ff2Baf72F66666C0115: text("e36373a0-5a45-4ff2-baf7-2f66666c0115"),
	fab7Ef1B6A2745E5Ab8ED7D667Ea8B0C: text("fab7ef1b-6a27-45e5-ab8e-d7d667ea8b0c"),
	ed8B17EbB5994A979Eac5C84D84Eb839: text("ed8b17eb-b599-4a97-9eac-5c84d84eb839"),
	"359777341Cc94E108E216B298B1C5B7C": text("35977734-1cc9-4e10-8e21-6b298b1c5b7c"),
	df2049Be2Aab43Df9759F9390263Df98: text("df2049be-2aab-43df-9759-f9390263df98"),
	e64E7548C926467B80F9584B11Fb1Be7: text("e64e7548-c926-467b-80f9-584b11fb1be7"),
	"3F6C6Ab58443475491066Bd447E0A704": text("3f6c6ab5-8443-4754-9106-6bd447e0a704"),
	c1F8131AAdf1466AA470D883C83785Fb: text("c1f8131a-adf1-466a-a470-d883c83785fb"),
	eddac209938E4CcfB9E780Dd67990C83: text("eddac209-938e-4ccf-b9e7-80dd67990c83"),
	"699Afcab87874A94A2B71E136621E1Bd": text("699afcab-8787-4a94-a2b7-1e136621e1bd"),
	"8Eb66C2AE9Cf4Be4Bb417C31007C056B": text("8eb66c2a-e9cf-4be4-bb41-7c31007c056b"),
	ccd6Ccd2Eba5412E89AeB6230Ac24Cf9: text("ccd6ccd2-eba5-412e-89ae-b6230ac24cf9"),
	b4F2E09BA092470D9Ac21E6481Afa957: text("b4f2e09b-a092-470d-9ac2-1e6481afa957"),
	"2727F13440874889B1E697C07Eb5E359": text("2727f134-4087-4889-b1e6-97c07eb5e359"),
	d7Ba5Bf179Bd4F91A2Ba6F14E30A2Fd8: text("d7ba5bf1-79bd-4f91-a2ba-6f14e30a2fd8"),
	"20Ecd0865D574130B8C68Acfea906478": text("20ecd086-5d57-4130-b8c6-8acfea906478"),
	c004D8Cf8F2C49BdA3505F5E37392C59: text("c004d8cf-8f2c-49bd-a350-5f5e37392c59"),
	"2D5454956Fb247Fc8DbcFb23Fb17F95D": text("2d545495-6fb2-47fc-8dbc-fb23fb17f95d"),
	b4Fe814E552246BbA5D64Ce7E007Ac6F: text("b4fe814e-5522-46bb-a5d6-4ce7e007ac6f"),
	eb6F08Da572A4237A8033Abe9C3A4D72: text("eb6f08da-572a-4237-a803-3abe9c3a4d72"),
	"2Dfc8474E7A54Ce59D9848E100111F2F": text("2dfc8474-e7a5-4ce5-9d98-48e100111f2f"),
	"65909E7C0Eb94791Bb51E3D268A5812A": text("65909e7c-0eb9-4791-bb51-e3d268a5812a"),
	a90526654697407AA5D9F03097Dfc621: text("a9052665-4697-407a-a5d9-f03097dfc621"),
	e33448Ed08384De7A5F60Cff18916A2D: text("e33448ed-0838-4de7-a5f6-0cff18916a2d"),
	"4Eb5E4B14A8E4E09A9Ef643365875947": text("4eb5e4b1-4a8e-4e09-a9ef-643365875947"),
	"547Be5F21F98480D925488Bfe65D30D3": text("547be5f2-1f98-480d-9254-88bfe65d30d3"),
	"69F3D11E8C2E44Ee8165012Aa3F98D95": text("69f3d11e-8c2e-44ee-8165-012aa3f98d95"),
	"4F9E19554Eea4Aef95Ed0848B14362F0": text("4f9e1955-4eea-4aef-95ed-0848b14362f0"),
});

export const srp0Ff633E2E5Ea4637B491D829469Bf3AfInIndustreeDb = industreeDb.table("srp_0ff633e2_e5ea_4637_b491_d829469bf3af", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"6005000C90Ad435888151211Dbecaa26": text("6005000c-90ad-4358-8815-1211dbecaa26"),
	"9C0F237423D744069566Ba963532B788": text("9c0f2374-23d7-4406-9566-ba963532b788"),
	cfd4Ae2B4E61435496B9635Ac8532A89: text("cfd4ae2b-4e61-4354-96b9-635ac8532a89"),
	"6421Fa45573B4F14A9396D8Eb79Db088": text("6421fa45-573b-4f14-a939-6d8eb79db088"),
	fc6D1F61439D4Faf8906F7B72D9Bb878: text("fc6d1f61-439d-4faf-8906-f7b72d9bb878"),
	"0D90862F56B646D989F8897Ec1Ebe349": text("0d90862f-56b6-46d9-89f8-897ec1ebe349"),
	"11D4Bfa6126348A3844C11239570Bd30": text("11d4bfa6-1263-48a3-844c-11239570bd30"),
	"6532483544D14Ad69D9DC4Bfccba917B": text("65324835-44d1-4ad6-9d9d-c4bfccba917b"),
	"26D541900Cb4472FAedb421F678B251F": text("26d54190-0cb4-472f-aedb-421f678b251f"),
	"61C0755338194F999Fc547D07Afc7C3A": text("61c07553-3819-4f99-9fc5-47d07afc7c3a"),
	"6D0A024D719B4852B6E52F6C1D152792": text("6d0a024d-719b-4852-b6e5-2f6c1d152792"),
	a0A318345058457187Ba57E01C55775D: text("a0a31834-5058-4571-87ba-57e01c55775d"),
	ac512734D08449D58B170Cb58C700621: text("ac512734-d084-49d5-8b17-0cb58c700621"),
	b47C2A9E59534C6E83A477Ef999243E7: text("b47c2a9e-5953-4c6e-83a4-77ef999243e7"),
	d49D974483B9472A81BdD840F26086C4: text("d49d9744-83b9-472a-81bd-d840f26086c4"),
	"2F383D4D1C314E33BcdaBee3Bbeaec2D": text("2f383d4d-1c31-4e33-bcda-bee3bbeaec2d"),
	"9Eab268922664A70Bc2A0Cd9B77682B6": text("9eab2689-2266-4a70-bc2a-0cd9b77682b6"),
	"59B98E5BA93043B5B67D21F7B9Ce2A01": text("59b98e5b-a930-43b5-b67d-21f7b9ce2a01"),
	"5Ec186D6C3044407B6Ce819088A36Bfe": text("5ec186d6-c304-4407-b6ce-819088a36bfe"),
	a50292D0F6Fe42B9Af2F543E3A8Df56F: text("a50292d0-f6fe-42b9-af2f-543e3a8df56f"),
	c73F1AacAae047EdAa5EB24326Dfb22F: text("c73f1aac-aae0-47ed-aa5e-b24326dfb22f"),
	"057A4F5CDc144625B34674Ba3517Cc45": text("057a4f5c-dc14-4625-b346-74ba3517cc45"),
	"818Fce7E180E4D31870EE221C8D42E5A": text("818fce7e-180e-4d31-870e-e221c8d42e5a"),
	f5C0680237F1497E8Cb6885F3004Bbff: text("f5c06802-37f1-497e-8cb6-885f3004bbff"),
	"7Ef407B581004C72A1B3B3341B8E91B2": text("7ef407b5-8100-4c72-a1b3-b3341b8e91b2"),
	"33Cc5934A0Ec4D8885E3B714C30E898E": text("33cc5934-a0ec-4d88-85e3-b714c30e898e"),
});

export const srp16F3Baa231664C3A8170965F1B642EddInIndustreeDb = industreeDb.table("srp_16f3baa2_3166_4c3a_8170_965f1b642edd", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"07845C55D76548A8B56417E0666B100F": text("07845c55-d765-48a8-b564-17e0666b100f"),
	"1476278313F4480FA4B147F01De64743": text("14762783-13f4-480f-a4b1-47f01de64743"),
	d0Be5B4DA9744B489549D0F8545377D3: text("d0be5b4d-a974-4b48-9549-d0f8545377d3"),
	ae1Aa888899E468EB102Bf806Ed24C54: text("ae1aa888-899e-468e-b102-bf806ed24c54"),
	"660C32165921436F9Fd789E834193749": text("660c3216-5921-436f-9fd7-89e834193749"),
	bdf4E8Fa835447838EfdAbda5833A140: text("bdf4e8fa-8354-4783-8efd-abda5833a140"),
	"08C9A182C86E47Db953D234351582460": text("08c9a182-c86e-47db-953d-234351582460"),
	e0Daf6Db9336430091Ae2E897B47Dee7: text("e0daf6db-9336-4300-91ae-2e897b47dee7"),
	"6990B65F619148B1B3EeAd95Ba704C77": text("6990b65f-6191-48b1-b3ee-ad95ba704c77"),
	"4Bbcd2Ba6F494880B75FFb9D65622E4E": text("4bbcd2ba-6f49-4880-b75f-fb9d65622e4e"),
	c9Fe89E3E5C64A7FB935D0393D4352Ad: text("c9fe89e3-e5c6-4a7f-b935-d0393d4352ad"),
	"08Fd0Ef95F954E8AB4EaBa85579Ab0B2": text("08fd0ef9-5f95-4e8a-b4ea-ba85579ab0b2"),
	"437Ae7D5Df1E4Cc9B2DdB4F99D432Ffc": text("437ae7d5-df1e-4cc9-b2dd-b4f99d432ffc"),
	"92E5F98076A7419D887B0De43E1C5770": text("92e5f980-76a7-419d-887b-0de43e1c5770"),
	"6Fa660516Fe942FdAc5E127Dca372B09": text("6fa66051-6fe9-42fd-ac5e-127dca372b09"),
	"0C576702D0734D31915A57D21Ee9D2A2": text("0c576702-d073-4d31-915a-57d21ee9d2a2"),
	cc2Cf1B445834B049C8B4Bc9B2A16A0A: text("cc2cf1b4-4583-4b04-9c8b-4bc9b2a16a0a"),
	a93843FfA7F2486CAd39F653A06D143C: text("a93843ff-a7f2-486c-ad39-f653a06d143c"),
	ca175277730E49FfA7DdA5A409B686F8: text("ca175277-730e-49ff-a7dd-a5a409b686f8"),
	"9D177686Cfea46Ff921D4037F9E4498C": text("9d177686-cfea-46ff-921d-4037f9e4498c"),
	"7D723D583F4949A394Ec853C4Fd3Aaa4": text("7d723d58-3f49-49a3-94ec-853c4fd3aaa4"),
	"6Fe7C54C31894428B5Bb25E20C57E023": text("6fe7c54c-3189-4428-b5bb-25e20c57e023"),
	c11Dfe2C4841489E96A31F7B0Ec31029: text("c11dfe2c-4841-489e-96a3-1f7b0ec31029"),
	"3402D9A3Db494087A4F420603108Ce2B": text("3402d9a3-db49-4087-a4f4-20603108ce2b"),
	"562D1D92703A455692Fb9Ce8008De33A": text("562d1d92-703a-4556-92fb-9ce8008de33a"),
	"8001A8584Db142809EddF7E334124997": text("8001a858-4db1-4280-9edd-f7e334124997"),
	"904Dfa0144F14B58B4BaB07B64949D94": text("904dfa01-44f1-4b58-b4ba-b07b64949d94"),
	d4753B9BA26F4B4B8E3FBbfd88073D82: text("d4753b9b-a26f-4b4b-8e3f-bbfd88073d82"),
	"08Cf9D30Dcbb4D8086A4C9113259225D": text("08cf9d30-dcbb-4d80-86a4-c9113259225d"),
	f2Edf19BCea64521A5F586D50768363F: text("f2edf19b-cea6-4521-a5f5-86d50768363f"),
	ba6A231EEed74F81Bd6B7Fe6E487Aa09: text("ba6a231e-eed7-4f81-bd6b-7fe6e487aa09"),
	bcd39C64944643F595Ed5F89F82074Ab: text("bcd39c64-9446-43f5-95ed-5f89f82074ab"),
	"2498Dc41Ff18495A9B8F78Eff0F085D6": text("2498dc41-ff18-495a-9b8f-78eff0f085d6"),
	"43A5281C70484A82A71B4F3Acd45Cb9E": text("43a5281c-7048-4a82-a71b-4f3acd45cb9e"),
	"1659F9A330B84Cfb87D7B17Beff64Cb7": text("1659f9a3-30b8-4cfb-87d7-b17beff64cb7"),
	"2B28800F84C64562AefbCee9Afcc8Cb1": text("2b28800f-84c6-4562-aefb-cee9afcc8cb1"),
	"49A7083AF368477083984Ef770977Ba0": text("49a7083a-f368-4770-8398-4ef770977ba0"),
	"4924650B09204B9FAeb432D7Ffd24C01": text("4924650b-0920-4b9f-aeb4-32d7ffd24c01"),
	"623A64151A084F56Aa50Cfd20231E87F": text("623a6415-1a08-4f56-aa50-cfd20231e87f"),
	"41E12Dc3616742B09A809Cc2B3B54Fdf": text("41e12dc3-6167-42b0-9a80-9cc2b3b54fdf"),
	"2058C5218Be1419BBd20101636796542": text("2058c521-8be1-419b-bd20-101636796542"),
	"3A1801Ed5941451C985D2F4Fb0Ac8210": text("3a1801ed-5941-451c-985d-2f4fb0ac8210"),
});

export const srp17717EfdE9Be461D9726C233Ef2Aee11InIndustreeDb = industreeDb.table("srp_17717efd_e9be_461d_9726_c233ef2aee11", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"4Fe76Fb44805453282275C2D52409Bb7": text("4fe76fb4-4805-4532-8227-5c2d52409bb7"),
	f335D138Aad44768880C99E829Bf19E9: text("f335d138-aad4-4768-880c-99e829bf19e9"),
	"320A3843Feaf455794Fa1Adac51C8D0F": text("320a3843-feaf-4557-94fa-1adac51c8d0f"),
	"53Cdbe0B4B2348Cb8A23645F23Cddd8A": text("53cdbe0b-4b23-48cb-8a23-645f23cddd8a"),
	eaf3343CD41341DfBeb3F5D83F44B812: text("eaf3343c-d413-41df-beb3-f5d83f44b812"),
	cdbb4B4C325A4361A7F7F064A948474B: text("cdbb4b4c-325a-4361-a7f7-f064a948474b"),
	a82D575FB3Eb45Fd9D342033A355C86B: text("a82d575f-b3eb-45fd-9d34-2033a355c86b"),
	b205De199A454284B4Ed0C10C64Db21F: text("b205de19-9a45-4284-b4ed-0c10c64db21f"),
	ce949698C0A847Aa8DfbEfffaf73Ebc4: text("ce949698-c0a8-47aa-8dfb-efffaf73ebc4"),
	"33Cb89756385417DA39B3C9B5432C9D3": text("33cb8975-6385-417d-a39b-3c9b5432c9d3"),
	"715E05B00Da54C9FA1D042913325A00B": text("715e05b0-0da5-4c9f-a1d0-42913325a00b"),
	"42A6A27367Ab46729044D38E3032Dc6B": text("42a6a273-67ab-4672-9044-d38e3032dc6b"),
	"92A0D787D6Ef40D7A16EB9D4341A8C1E": text("92a0d787-d6ef-40d7-a16e-b9d4341a8c1e"),
	"406046AbBf8D4847Aa80Eeed824A73Ca": text("406046ab-bf8d-4847-aa80-eeed824a73ca"),
	"0860C7A2945641F584709Bb81C9D71A1": text("0860c7a2-9456-41f5-8470-9bb81c9d71a1"),
	de3615Ea769A42A5Baa63Da9Ba7Dbbbe: text("de3615ea-769a-42a5-baa6-3da9ba7dbbbe"),
	"02559A7EC1C2431AA02C9Aca0740842A": text("02559a7e-c1c2-431a-a02c-9aca0740842a"),
	"3439C5D4F555413484Fa490C36Ac078F": text("3439c5d4-f555-4134-84fa-490c36ac078f"),
	"9D1E5Dc5A02F49CbB67B27804C399835": text("9d1e5dc5-a02f-49cb-b67b-27804c399835"),
	"207Dec65F0Ef442B9E1DFe8189B63Bd0": text("207dec65-f0ef-442b-9e1d-fe8189b63bd0"),
	"87B39516F60C4C63Af443497846B5F1F": text("87b39516-f60c-4c63-af44-3497846b5f1f"),
	bf874758978E4F1480C6Ef35Ebe1039F: text("bf874758-978e-4f14-80c6-ef35ebe1039f"),
	"3A98Dc3D4D0742F7B7021Ddccbaaa07F": text("3a98dc3d-4d07-42f7-b702-1ddccbaaa07f"),
	a91B7927D9D743F183B3279Fc558022D: text("a91b7927-d9d7-43f1-83b3-279fc558022d"),
	"72Ffcba71A8D4A0498D6D2Bb1803F6Bd": text("72ffcba7-1a8d-4a04-98d6-d2bb1803f6bd"),
	"58Ed2D06F0A54428846E37A5493C29B7": text("58ed2d06-f0a5-4428-846e-37a5493c29b7"),
	"5E79F31F452F4D0E8697920857F850Cc": text("5e79f31f-452f-4d0e-8697-920857f850cc"),
	"2B5Fb33680F7475DAf11Affcec883559": text("2b5fb336-80f7-475d-af11-affcec883559"),
	a0A7Be12Cf5F4D43Aac3D108E3A81F3F: text("a0a7be12-cf5f-4d43-aac3-d108e3a81f3f"),
	"7182C720D7934B7BB6549C682Ceaeac3": text("7182c720-d793-4b7b-b654-9c682ceaeac3"),
	ef487A707E42442E948A57B6E64489F0: text("ef487a70-7e42-442e-948a-57b6e64489f0"),
	"17694Fd02Ebc449596395B53Cc2C04C7": text("17694fd0-2ebc-4495-9639-5b53cc2c04c7"),
	"102E6FbfD9914Fb59F1C430627B7Cd70": text("102e6fbf-d991-4fb5-9f1c-430627b7cd70"),
	"9F2B3C85Dd3D43CaBc93816594945857": text("9f2b3c85-dd3d-43ca-bc93-816594945857"),
	c13Aa1A837C94616B9B55B7B6Ff594F3: text("c13aa1a8-37c9-4616-b9b5-5b7b6ff594f3"),
	"582819107Ce04C319B36E03F5C18D8E4": text("58281910-7ce0-4c31-9b36-e03f5c18d8e4"),
	ee18621AF41C48E4Af1A6Da943194415: text("ee18621a-f41c-48e4-af1a-6da943194415"),
	e01702759F8041B28998112341E63975: text("e0170275-9f80-41b2-8998-112341e63975"),
	ea88A1096Ab546A19E3DD1295D01Bee7: text("ea88a109-6ab5-46a1-9e3d-d1295d01bee7"),
	d41AbcadE6614656A882Cebbe5Bbcde5: text("d41abcad-e661-4656-a882-cebbe5bbcde5"),
	d20F907ED5Da4Bd9B0A715118Bf819Ad: text("d20f907e-d5da-4bd9-b0a7-15118bf819ad"),
	"8A38E79AC8Ce42F48C2801D157973A1E": text("8a38e79a-c8ce-42f4-8c28-01d157973a1e"),
	e55A08B09214487EA4713C32554A6Ac4: text("e55a08b0-9214-487e-a471-3c32554a6ac4"),
	cad5Abe49D4C4E6780F2F81286Faf203: text("cad5abe4-9d4c-4e67-80f2-f81286faf203"),
	f0C8F09816B640Da857ED908Eda7541F: text("f0c8f098-16b6-40da-857e-d908eda7541f"),
});

export const srp189F54F71Aee40FfB29383Ff318C123BInIndustreeDb = industreeDb.table("srp_189f54f7_1aee_40ff_b293_83ff318c123b", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"82199D18910E49Bd8811A5F2F438Ad82": text("82199d18-910e-49bd-8811-a5f2f438ad82"),
	f36434D05F494C8FB64134C4C980Ee78: text("f36434d0-5f49-4c8f-b641-34c4c980ee78"),
	"25Bc256D764646B2957485C6958Dbcf5": text("25bc256d-7646-46b2-9574-85c6958dbcf5"),
	"0A42E258753142Fd9806471643Dc82F4": text("0a42e258-7531-42fd-9806-471643dc82f4"),
	"0172402427A74A66A6489968C08Bdc3A": text("01724024-27a7-4a66-a648-9968c08bdc3a"),
	b71725Ed59004002BcfdF174Add68871: text("b71725ed-5900-4002-bcfd-f174add68871"),
	"86754763C02D4003Aaa83D74132Abe23": text("86754763-c02d-4003-aaa8-3d74132abe23"),
	"5C8794F034A34D90B3B2Be90Becdd63D": text("5c8794f0-34a3-4d90-b3b2-be90becdd63d"),
	b4E3D80D7010425691A3Cd94C825Cdc7: text("b4e3d80d-7010-4256-91a3-cd94c825cdc7"),
	"9Aee765F3Cc74402B9C3A481C29E292B": text("9aee765f-3cc7-4402-b9c3-a481c29e292b"),
	c08C99C562634B7A8E613E41C0A61D3F: text("c08c99c5-6263-4b7a-8e61-3e41c0a61d3f"),
	b4E5Eb4E47874751B5D1Ed9C90C384D0: text("b4e5eb4e-4787-4751-b5d1-ed9c90c384d0"),
	"61Ea2A89090E49629653Cb8E59256588": text("61ea2a89-090e-4962-9653-cb8e59256588"),
	c58Ab3379E5C4Fb5866D6F123F4Fb160: text("c58ab337-9e5c-4fb5-866d-6f123f4fb160"),
	ffa6509DF7Af45E497B48A4Bfcc8F4Bd: text("ffa6509d-f7af-45e4-97b4-8a4bfcc8f4bd"),
	"5Ee8F54CCc5A46F68402947E53D37958": text("5ee8f54c-cc5a-46f6-8402-947e53d37958"),
	"269B7E51B9854029B9A862D3Dc9Fa064": text("269b7e51-b985-4029-b9a8-62d3dc9fa064"),
	"52028Bcf190E4B80Aa91Cc738D5Ec146": text("52028bcf-190e-4b80-aa91-cc738d5ec146"),
	"33D14E2C4507462293E798De60Cc4D96": text("33d14e2c-4507-4622-93e7-98de60cc4d96"),
	b5E4Dd71E67E462180B60F9903Aabd14: text("b5e4dd71-e67e-4621-80b6-0f9903aabd14"),
	c30D05B692Fd40909D6F7B9Eb8C9098F: text("c30d05b6-92fd-4090-9d6f-7b9eb8c9098f"),
	fcee162320174A3AA245Dd957D62E994: text("fcee1623-2017-4a3a-a245-dd957d62e994"),
	"668C140E706C469197A5Becd6751F649": text("668c140e-706c-4691-97a5-becd6751f649"),
	"78524A1304384C25B1Bd492Eda7F2F4F": text("78524a13-0438-4c25-b1bd-492eda7f2f4f"),
	"372Ae8Db128E47A4B5877403C1F1Bc28": text("372ae8db-128e-47a4-b587-7403c1f1bc28"),
	"92822Fe2Af3946Df91960C93E727A5C9": text("92822fe2-af39-46df-9196-0c93e727a5c9"),
	f0E0De34C4Ba4A6B8B888Cc00D28424A: text("f0e0de34-c4ba-4a6b-8b88-8cc00d28424a"),
	e4E85276A76F4Ff398BdAa6F03Db8805: text("e4e85276-a76f-4ff3-98bd-aa6f03db8805"),
	eb1Acdc34A3E41D99B6E2646999Ff2D9: text("eb1acdc3-4a3e-41d9-9b6e-2646999ff2d9"),
	b60E7D6B119E431081CdA41E60994481: text("b60e7d6b-119e-4310-81cd-a41e60994481"),
	"49C4Cb5BDffb4B7190C3C983085323C4": text("49c4cb5b-dffb-4b71-90c3-c983085323c4"),
	"31F44Ddb1E78455993F86Ea18F9996B0": text("31f44ddb-1e78-4559-93f8-6ea18f9996b0"),
	"0D894130Db4F44C9950B8Ae5Fdd49F06": text("0d894130-db4f-44c9-950b-8ae5fdd49f06"),
	"2E335CdeEc194072A3E20554357Aafd1": text("2e335cde-ec19-4072-a3e2-0554357aafd1"),
	"7Fdc6B62Bb5240C78EeaEd1B7818Aca6": text("7fdc6b62-bb52-40c7-8eea-ed1b7818aca6"),
	d25335123Ec140Ec962E2Ca14Db43A5C: text("d2533512-3ec1-40ec-962e-2ca14db43a5c"),
	"48Ea53Ee6A654113B0595E70E8Dbd864": text("48ea53ee-6a65-4113-b059-5e70e8dbd864"),
	af995E9022164De39Ca6Fea76Ba3Cc8C: text("af995e90-2216-4de3-9ca6-fea76ba3cc8c"),
	b187Aea18B93488F9Ef9919D7Ce1866C: text("b187aea1-8b93-488f-9ef9-919d7ce1866c"),
	"4B5388EeEb6D4Fb9Bf9D13E493Fee438": text("4b5388ee-eb6d-4fb9-bf9d-13e493fee438"),
	"408A6B40107546D6B97AF77C531334Ba": text("408a6b40-1075-46d6-b97a-f77c531334ba"),
	"3C0Cbf958Acb4A0F9C0753Aa82E908F3": text("3c0cbf95-8acb-4a0f-9c07-53aa82e908f3"),
	"76Ac9B9E36Bf460489F1Bf0B12B89F42": text("76ac9b9e-36bf-4604-89f1-bf0b12b89f42"),
	f35E613206Ad4Eb9A3F0Daf17595Ed91: text("f35e6132-06ad-4eb9-a3f0-daf17595ed91"),
	"0306Fb2FDc6940F2A96F27Fd50Ae3923": text("0306fb2f-dc69-40f2-a96f-27fd50ae3923"),
	d41Adc0F0E644841921616Fae26Da4B7: text("d41adc0f-0e64-4841-9216-16fae26da4b7"),
	"53Bd0139178A4Ff5Ba4D9D1B3F3F8C57": text("53bd0139-178a-4ff5-ba4d-9d1b3f3f8c57"),
	"838Bf5FfE5974C1E93F69864F19D764E": text("838bf5ff-e597-4c1e-93f6-9864f19d764e"),
	"7A01B06B38Dc4A039569E1Eb0F1A2Eb4": text("7a01b06b-38dc-4a03-9569-e1eb0f1a2eb4"),
	"586B3Ca7B24D4Ddd81C1E52B52A4Dd6F": text("586b3ca7-b24d-4ddd-81c1-e52b52a4dd6f"),
	"4Cf9Dc69Dbee4F58Bc9C8Fd4E19Ac0Bd": text("4cf9dc69-dbee-4f58-bc9c-8fd4e19ac0bd"),
	d2E84387D73F45529A110855Daeb3584: text("d2e84387-d73f-4552-9a11-0855daeb3584"),
	"67Bbfe3A8Ed54186Ba1ABef135B4936E": text("67bbfe3a-8ed5-4186-ba1a-bef135b4936e"),
	"3Ee623092Ceb4Fbd82299F98Edabb85F": text("3ee62309-2ceb-4fbd-8229-9f98edabb85f"),
	"2E072DbeD2C94770B8977A0529Bed1B4": text("2e072dbe-d2c9-4770-b897-7a0529bed1b4"),
	c3D5A53067A74742899C5318403E5176: text("c3d5a530-67a7-4742-899c-5318403e5176"),
	"9200844147D540A5Af72A899D5Cc7C2E": text("92008441-47d5-40a5-af72-a899d5cc7c2e"),
	"8269C82EEae24D7691768Ff80C68Eb8E": text("8269c82e-eae2-4d76-9176-8ff80c68eb8e"),
	"0619A12BFc5B4F5792E1A7A7030B1223": text("0619a12b-fc5b-4f57-92e1-a7a7030b1223"),
	eb86Fd6616F14BafBca27D50Aa7E1F98: text("eb86fd66-16f1-4baf-bca2-7d50aa7e1f98"),
});

export const warehouseInIndustreeDb = industreeDb.table("Warehouse", {
	id: text().primaryKey().notNull(),
	name: text().notNull(),
	company: text().notNull(),
	sourceId: text("source_id").notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.company],
			foreignColumns: [companyInIndustreeDb.id],
			name: "Warehouse_company_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Warehouse_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Warehouse_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	unique("warehouse_sourceid_key").on(table.sourceId),
]);

export const srp2970Db0A0F864B6B981141E7Fcd1D30EInIndustreeDb = industreeDb.table("srp_2970db0a_0f86_4b6b_9811_41e7fcd1d30e", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"2A673Fe8049345Be9563D3C55B716F26": text("2a673fe8-0493-45be-9563-d3c55b716f26"),
	"51A0804C490E4889Aee4E34517Dd5762": text("51a0804c-490e-4889-aee4-e34517dd5762"),
	bfaefb7C5B244E118931B1A4671Aa68E: text("bfaefb7c-5b24-4e11-8931-b1a4671aa68e"),
	"2A6F06Ea66D44248B7E23E0F199Dbc4D": text("2a6f06ea-66d4-4248-b7e2-3e0f199dbc4d"),
	b6E6897BE4Ce452C9Bf57C9F557E3D2A: text("b6e6897b-e4ce-452c-9bf5-7c9f557e3d2a"),
	"26C81085E64E4F97A729C2F5327B8608": text("26c81085-e64e-4f97-a729-c2f5327b8608"),
	"4E2A460E173A439B8387Fd2559C30614": text("4e2a460e-173a-439b-8387-fd2559c30614"),
	"15667637B89D4874B7DaE33Ace93C90B": text("15667637-b89d-4874-b7da-e33ace93c90b"),
	"50F6B80929234F20Ade1E983C5Ce027A": text("50f6b809-2923-4f20-ade1-e983c5ce027a"),
	dbc1D69BBae14155A4EeE1Cf4B2Aa7Ee: text("dbc1d69b-bae1-4155-a4ee-e1cf4b2aa7ee"),
	a93C841DD3184Bef9086Abdd2F41856E: text("a93c841d-d318-4bef-9086-abdd2f41856e"),
	"95104C5E83964DfcA564629C0Bc76254": text("95104c5e-8396-4dfc-a564-629c0bc76254"),
	"94D5Dee1Bb7A47138559Feb34C331A7D": text("94d5dee1-bb7a-4713-8559-feb34c331a7d"),
	b2A310Ce021E4Afc8A52Ab25Df1Fd2Ef: text("b2a310ce-021e-4afc-8a52-ab25df1fd2ef"),
});

export const srp2A433Ca3E34A40E19506585Fc42Be06BInIndustreeDb = industreeDb.table("srp_2a433ca3_e34a_40e1_9506_585fc42be06b", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"226F2DefBbba44Be80Ea20D73Ed3C69D": text("226f2def-bbba-44be-80ea-20d73ed3c69d"),
	"4484Ac3B90Ad409F90222D2B1Cec0977": text("4484ac3b-90ad-409f-9022-2d2b1cec0977"),
	aaffc769D7C34D79B4Bd13131000231A: text("aaffc769-d7c3-4d79-b4bd-13131000231a"),
	"46A89970B4114F3F9A1F944D718D4494": text("46a89970-b411-4f3f-9a1f-944d718d4494"),
	"43Db26B505Ee4B0CBc64A5752Bfc0Ffb": text("43db26b5-05ee-4b0c-bc64-a5752bfc0ffb"),
	"63Be00Ff56D04D0AA585535C607A1385": text("63be00ff-56d0-4d0a-a585-535c607a1385"),
	"5C0Bc4Ec37Cc4Cee929957Cf0F72D1Ed": text("5c0bc4ec-37cc-4cee-9299-57cf0f72d1ed"),
	"6353078CBbeb4062A34208384E097382": text("6353078c-bbeb-4062-a342-08384e097382"),
	b8C34C164C2C4D50883D905273D354Bc: text("b8c34c16-4c2c-4d50-883d-905273d354bc"),
	"8E0Ffd05Dd934917879C9Ff0197682D4": text("8e0ffd05-dd93-4917-879c-9ff0197682d4"),
	"080Aab285Bb64C72Bc32B8B8D882Daea": text("080aab28-5bb6-4c72-bc32-b8b8d882daea"),
	e8Bb8Fd127B34Ec5B538Be96B2F4B1C9: text("e8bb8fd1-27b3-4ec5-b538-be96b2f4b1c9"),
	d48D1B19D41D493781C3905C87Cf5Eec: text("d48d1b19-d41d-4937-81c3-905c87cf5eec"),
	"3E93Ab0438B3443986B574Caa55Bda98": text("3e93ab04-38b3-4439-86b5-74caa55bda98"),
	"16B09B9E727441018Fba37F549F3Ed30": text("16b09b9e-7274-4101-8fba-37f549f3ed30"),
	e1090D35121B4E89B37FE390Af07C78C: text("e1090d35-121b-4e89-b37f-e390af07c78c"),
	e577C8A6C4B64Ed68E258A5941A7223F: text("e577c8a6-c4b6-4ed6-8e25-8a5941a7223f"),
	c3D7F382Db5849Ed9Aac53C887Db2305: text("c3d7f382-db58-49ed-9aac-53c887db2305"),
	ddd093090F364C15B2A2Ed8Cab777Bbd: text("ddd09309-0f36-4c15-b2a2-ed8cab777bbd"),
	"072A920169D04D5BB641463D4Fa13F34": text("072a9201-69d0-4d5b-b641-463d4fa13f34"),
});

export const srp2C9E201F910C4E9995164Ef1B1D69783InIndustreeDb = industreeDb.table("srp_2c9e201f_910c_4e99_9516_4ef1b1d69783", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"40F5C0DeE8854F5FB471C5B3Bb6Fe0Bf": text("40f5c0de-e885-4f5f-b471-c5b3bb6fe0bf"),
	"86A2Ce22806E4A6D827ABf84342A9561": text("86a2ce22-806e-4a6d-827a-bf84342a9561"),
	c08D56Ab419C4Fb18E8099Fe2825Df25: text("c08d56ab-419c-4fb1-8e80-99fe2825df25"),
	e6D3A2C5F2Be482EA07B0E80215D9Da2: text("e6d3a2c5-f2be-482e-a07b-0e80215d9da2"),
	b61Bae1F189E43679Ee7Ba5A747E042F: text("b61bae1f-189e-4367-9ee7-ba5a747e042f"),
	df7F6Da9D9De4F28B3F9F1368Ab63605: text("df7f6da9-d9de-4f28-b3f9-f1368ab63605"),
	c2F5Ddc2E31647FfB760C5Ee1D89F960: text("c2f5ddc2-e316-47ff-b760-c5ee1d89f960"),
	"419B361A004A41B7884081360Cf1B581": text("419b361a-004a-41b7-8840-81360cf1b581"),
	c67A0E3FB35B4E0399AbEdbd87373Ae7: text("c67a0e3f-b35b-4e03-99ab-edbd87373ae7"),
	d54437Ac0A5A4F90861CBdd6B9F123D9: text("d54437ac-0a5a-4f90-861c-bdd6b9f123d9"),
	e9167A6D8B204B81B146682Fa5Bc78D7: text("e9167a6d-8b20-4b81-b146-682fa5bc78d7"),
	"32E214C3C2654002B0CeAa70880D6C78": text("32e214c3-c265-4002-b0ce-aa70880d6c78"),
	"9D3E586CB32B42C7Be054D506Bf604Cf": text("9d3e586c-b32b-42c7-be05-4d506bf604cf"),
	fb121D179Bf44335Aecd810920De9684: text("fb121d17-9bf4-4335-aecd-810920de9684"),
	cd762877446D47C4B1EaC361C30F7Fda: text("cd762877-446d-47c4-b1ea-c361c30f7fda"),
	"169E0F3F681B4D39A34D8026Bce0A938": text("169e0f3f-681b-4d39-a34d-8026bce0a938"),
	"797611509D074811Af86E102F19Fdf61": text("79761150-9d07-4811-af86-e102f19fdf61"),
	"75Fe438B32Be4802A38EE409616Ba65E": text("75fe438b-32be-4802-a38e-e409616ba65e"),
	"97A01Fc9F8624A459256Fad522A29D6F": text("97a01fc9-f862-4a45-9256-fad522a29d6f"),
	"5138Ba8374D24CacB57BCa74A914B3B8": text("5138ba83-74d2-4cac-b57b-ca74a914b3b8"),
	"08D1F64900Cb4246Bf39C359F8Aecfbf": text("08d1f649-00cb-4246-bf39-c359f8aecfbf"),
	c689Ab0DCc76496F99DcCf58E97F8359: text("c689ab0d-cc76-496f-99dc-cf58e97f8359"),
	"09C14946B20D4569A625F91D7A337013": text("09c14946-b20d-4569-a625-f91d7a337013"),
	ce7Dcf8301634500B65460D0133Abbd7: text("ce7dcf83-0163-4500-b654-60d0133abbd7"),
	ffa62Fc847004B01A0F1A3Fc5E84E09D: text("ffa62fc8-4700-4b01-a0f1-a3fc5e84e09d"),
	"4Fefd294B18541FdA8805Dca806600A8": text("4fefd294-b185-41fd-a880-5dca806600a8"),
	e02Bc57BDe524C5B8D5DB235Beaea555: text("e02bc57b-de52-4c5b-8d5d-b235beaea555"),
	"6F367856027A48Ea96A0Bce280519905": text("6f367856-027a-48ea-96a0-bce280519905"),
	c99Fc7D651494847B931Da6Dd9216286: text("c99fc7d6-5149-4847-b931-da6dd9216286"),
	"2F904D60496B4C429Ac1F4742941321F": text("2f904d60-496b-4c42-9ac1-f4742941321f"),
	"1Df72D3AEee0444384B617D2E5130Bda": text("1df72d3a-eee0-4443-84b6-17d2e5130bda"),
	"47C305C716F649089Da52C718D55C8D9": text("47c305c7-16f6-4908-9da5-2c718d55c8d9"),
	"48C7C9D01Ed04D999Ee768007A99E9Fb": text("48c7c9d0-1ed0-4d99-9ee7-68007a99e9fb"),
});

export const srp2D025A0A098A4973Ae28036814427C12InIndustreeDb = industreeDb.table("srp_2d025a0a_098a_4973_ae28_036814427c12", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"5E4E0E44Febf4A11B9Db661A461755E1": text("5e4e0e44-febf-4a11-b9db-661a461755e1"),
	"623Eb5A3De1B4267Bdf18156826Dc909": text("623eb5a3-de1b-4267-bdf1-8156826dc909"),
	"97D6F4FfF67543069Ab206Bba29B5Fbf": text("97d6f4ff-f675-4306-9ab2-06bba29b5fbf"),
	"87D96DcfC2D94F598D8E9A3D36340Bb0": text("87d96dcf-c2d9-4f59-8d8e-9a3d36340bb0"),
	fd918D5525264F22A7967C87F124Ec70: text("fd918d55-2526-4f22-a796-7c87f124ec70"),
	"1Bfa1Bbb290540Af8850C13B31E1E1F3": text("1bfa1bbb-2905-40af-8850-c13b31e1e1f3"),
	a990982B8A0445A3901BF09267Acdac1: text("a990982b-8a04-45a3-901b-f09267acdac1"),
	"2471E0761A244958B583A5D01D8C9635": text("2471e076-1a24-4958-b583-a5d01d8c9635"),
	"3F5C33D4D35B46B38036Dc77E7854B8D": text("3f5c33d4-d35b-46b3-8036-dc77e7854b8d"),
});

export const srp2D657E248Cf94E25A4Eb6Bb75E921FbaInIndustreeDb = industreeDb.table("srp_2d657e24_8cf9_4e25_a4eb_6bb75e921fba", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"6D3936C95B044Cd2994D8F5C681Db84D": text("6d3936c9-5b04-4cd2-994d-8f5c681db84d"),
	"276Ec285D150431D932C02115Acdf9F7": text("276ec285-d150-431d-932c-02115acdf9f7"),
	f918E128Bd6C466A84608D7E9756743D: text("f918e128-bd6c-466a-8460-8d7e9756743d"),
	"26E7D5Ac92414790A2F6D31A8Fee62Ca": text("26e7d5ac-9241-4790-a2f6-d31a8fee62ca"),
	a5C78B01Bdda40AdA6A25C787482F6E0: text("a5c78b01-bdda-40ad-a6a2-5c787482f6e0"),
	"3761B862Fd0F4AfeBdb611D88E4189B3": text("3761b862-fd0f-4afe-bdb6-11d88e4189b3"),
	"6Accdd60A241472A9Fb37F22517Bfebb": text("6accdd60-a241-472a-9fb3-7f22517bfebb"),
	fa6Ec8146C9F471EB5Cb070059833867: text("fa6ec814-6c9f-471e-b5cb-070059833867"),
	"307A225D292A479A8E82469343Ede029": text("307a225d-292a-479a-8e82-469343ede029"),
	"6Fdb8Ae0A1Aa4C8F8De4399Fd37Aad1C": text("6fdb8ae0-a1aa-4c8f-8de4-399fd37aad1c"),
	"1794D4CeBb014D259F3D9Cf57A3B385E": text("1794d4ce-bb01-4d25-9f3d-9cf57a3b385e"),
	f6Efeb90D430475F9B392Fb83F3Fb7A4: text("f6efeb90-d430-475f-9b39-2fb83f3fb7a4"),
	"6Ef4A9C3Ba9D43A496A761A1970Ad932": text("6ef4a9c3-ba9d-43a4-96a7-61a1970ad932"),
	"6B30Cfb6F7Eb4E019C2AC62D01B20251": text("6b30cfb6-f7eb-4e01-9c2a-c62d01b20251"),
	feccb58A2F06413A90Aa1Fd130F19Dc5: text("feccb58a-2f06-413a-90aa-1fd130f19dc5"),
	e586B1F84A92448580219F77F9A9E25F: text("e586b1f8-4a92-4485-8021-9f77f9a9e25f"),
	b21C4Cd8Cccb4653Ac4BCff64Aee98Fd: text("b21c4cd8-cccb-4653-ac4b-cff64aee98fd"),
	"573F423CDcc14Ce889C189438Fe5E211": text("573f423c-dcc1-4ce8-89c1-89438fe5e211"),
	bc4D8F0AF53F4464Ad0756447A8787D9: text("bc4d8f0a-f53f-4464-ad07-56447a8787d9"),
	d4B6E1Ef908C48FeAb32Db62Aeb16B8E: text("d4b6e1ef-908c-48fe-ab32-db62aeb16b8e"),
	dbdb0E8B189B4Aa59A52228D9Ee31F1E: text("dbdb0e8b-189b-4aa5-9a52-228d9ee31f1e"),
	f6266C3A9F874B2BBdf41F9A93F52337: text("f6266c3a-9f87-4b2b-bdf4-1f9a93f52337"),
	e2A8976A7E174081Abf3477295A7C3Bb: text("e2a8976a-7e17-4081-abf3-477295a7c3bb"),
	"49B60D0C377D4C0083A311459Eea3251": text("49b60d0c-377d-4c00-83a3-11459eea3251"),
	"5E41A2E9Fb2A43E8A56CA96C366Fddec": text("5e41a2e9-fb2a-43e8-a56c-a96c366fddec"),
});

export const srp2F2C3B5A7B0B49CfAb1A07F6A0Ae48F5InIndustreeDb = industreeDb.table("srp_2f2c3b5a_7b0b_49cf_ab1a_07f6a0ae48f5", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	f5Ffe483F0C546578049Ee1Fb92Eeb27: text("f5ffe483-f0c5-4657-8049-ee1fb92eeb27"),
	"4A33D47840A8468D86A35E9738495F56": text("4a33d478-40a8-468d-86a3-5e9738495f56"),
	"3772C2087449437E9C45Fba1835Cada2": text("3772c208-7449-437e-9c45-fba1835cada2"),
	b74408F53681456A86A92F8B38Df21B1: text("b74408f5-3681-456a-86a9-2f8b38df21b1"),
	b030597833Ba4Fba915B637E1606F69F: text("b0305978-33ba-4fba-915b-637e1606f69f"),
	"416D3E4DAc32448587Ec69Cefccc0071": text("416d3e4d-ac32-4485-87ec-69cefccc0071"),
	"915F9Aa2A97E4C4B9FcdD1E6Ba3474Ba": text("915f9aa2-a97e-4c4b-9fcd-d1e6ba3474ba"),
	cab231788C9B43D4966FFae7Adbe5B18: text("cab23178-8c9b-43d4-966f-fae7adbe5b18"),
	c326F7Cc3D1D4Cd1Aba4F4A9E52E6A51: text("c326f7cc-3d1d-4cd1-aba4-f4a9e52e6a51"),
	"6Ae11Ff3C7304B4C81DeA6Cc1F29D10D": text("6ae11ff3-c730-4b4c-81de-a6cc1f29d10d"),
	b4A6B70BA6E5406FAcbd84C6888E1C91: text("b4a6b70b-a6e5-406f-acbd-84c6888e1c91"),
	"6F1301738E2F4E2FAfc02Cfa4B640A81": text("6f130173-8e2f-4e2f-afc0-2cfa4b640a81"),
	cac106CdC74B425C9A081Fedfdcafad8: text("cac106cd-c74b-425c-9a08-1fedfdcafad8"),
	"83F84A548E754Ca284D8Bf6E0D054F0A": text("83f84a54-8e75-4ca2-84d8-bf6e0d054f0a"),
	"6Ef892E6D7384C22A8C43721B95B59Cd": text("6ef892e6-d738-4c22-a8c4-3721b95b59cd"),
	"06D5Fca8C62642B4848A7F07B56Acc5E": text("06d5fca8-c626-42b4-848a-7f07b56acc5e"),
	"4Ab6524D2A3C4835A9393Dc49A094F02": text("4ab6524d-2a3c-4835-a939-3dc49a094f02"),
	"008200D461974Bea9Ba9299Ac9E60C96": text("008200d4-6197-4bea-9ba9-299ac9e60c96"),
});

export const srp4235670B52174E6F945C0D624Ef9D82EInIndustreeDb = industreeDb.table("srp_4235670b_5217_4e6f_945c_0d624ef9d82e", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"5A932D2228E94E5F87Bf5797099Fd231": text("5a932d22-28e9-4e5f-87bf-5797099fd231"),
	"2E820F705F15480B9A0C0020Abb336B3": text("2e820f70-5f15-480b-9a0c-0020abb336b3"),
	"5F39Cb2DAa6F4Db5B6B76514032Fab12": text("5f39cb2d-aa6f-4db5-b6b7-6514032fab12"),
	aa9450DcCcee44A7A11CB898F150D714: text("aa9450dc-ccee-44a7-a11c-b898f150d714"),
	"9Cf19Edf08864948A98DE0Dc1F5F480A": text("9cf19edf-0886-4948-a98d-e0dc1f5f480a"),
	d770858584404C2E8D65F6Bb6D0A6F57: text("d7708585-8440-4c2e-8d65-f6bb6d0a6f57"),
	eb3C4D9E1E3C4A76Af460321B38F1343: text("eb3c4d9e-1e3c-4a76-af46-0321b38f1343"),
	"5666241661D74B90Ab04C3454506F00E": text("56662416-61d7-4b90-ab04-c3454506f00e"),
	ece03AcaAcd64022B675E039F6888De7: text("ece03aca-acd6-4022-b675-e039f6888de7"),
	"60A89B38F956418FBf596222D397762E": text("60a89b38-f956-418f-bf59-6222d397762e"),
	"0750B46570Db406AA23AEdabdfcf8167": text("0750b465-70db-406a-a23a-edabdfcf8167"),
	"1B9Db717Eaf54Dfb930902D602601B6B": text("1b9db717-eaf5-4dfb-9309-02d602601b6b"),
	"926E8663604541F18Fb4680439413Df2": text("926e8663-6045-41f1-8fb4-680439413df2"),
	db071Ad506664614893CDc8321F6772E: text("db071ad5-0666-4614-893c-dc8321f6772e"),
	"6Af49E29B4474907Bd51Fa022Ffa3E4B": text("6af49e29-b447-4907-bd51-fa022ffa3e4b"),
	db86580DAba54587B09B4Aaa8D7Eecab: text("db86580d-aba5-4587-b09b-4aaa8d7eecab"),
	fc9D1C014C7E43E3B4958172F0Bcf643: text("fc9d1c01-4c7e-43e3-b495-8172f0bcf643"),
	fad5Edf676F34631Aaf2Cb352291Fbc1: text("fad5edf6-76f3-4631-aaf2-cb352291fbc1"),
	"977E4Ca790Ac40B186Fe037802A67C52": text("977e4ca7-90ac-40b1-86fe-037802a67c52"),
	"7D7F11B253C94C4DA6BdEb9C39179Aac": text("7d7f11b2-53c9-4c4d-a6bd-eb9c39179aac"),
	f06Cda393B8645119976271670Be0032: text("f06cda39-3b86-4511-9976-271670be0032"),
	"119Be52651Ce4E18Bb5751150Aff1980": text("119be526-51ce-4e18-bb57-51150aff1980"),
	"13Bd7F911E5244B79EdaAfb55Fdf23C4": text("13bd7f91-1e52-44b7-9eda-afb55fdf23c4"),
	ffa03164Af2545E0Be603D3B3A5Eb79C: text("ffa03164-af25-45e0-be60-3d3b3a5eb79c"),
	"01C0E5F0434748Be819C8960015Bbf44": text("01c0e5f0-4347-48be-819c-8960015bbf44"),
	"1008E50102754Ce8A44385E88Aef8Eab": text("1008e501-0275-4ce8-a443-85e88aef8eab"),
	"65206690Ed3040B7966490F88C572195": text("65206690-ed30-40b7-9664-90f88c572195"),
	"5B7F2C6BC2C1495099Ff7C51Bcdb9Fac": text("5b7f2c6b-c2c1-4950-99ff-7c51bcdb9fac"),
	d3E944Be2Ae34B83BcdaE81518C02B6D: text("d3e944be-2ae3-4b83-bcda-e81518c02b6d"),
	cb54A348532640E8847767Cd57029D40: text("cb54a348-5326-40e8-8477-67cd57029d40"),
	"223329508Ada4444B27CDb4074D1C25B": text("22332950-8ada-4444-b27c-db4074d1c25b"),
	ab22A1D3B3A540Ad99D1E65887066Ef7: text("ab22a1d3-b3a5-40ad-99d1-e65887066ef7"),
	"644805270E2B4DcaAd224Cfda91A2D4C": text("64480527-0e2b-4dca-ad22-4cfda91a2d4c"),
	"6Cc601249Bf94854967A3F9Aa2Df1174": text("6cc60124-9bf9-4854-967a-3f9aa2df1174"),
	a6Bd1Bb719E24C249704Bb50Efd3038C: text("a6bd1bb7-19e2-4c24-9704-bb50efd3038c"),
	a44971D89C2243A4A009F1Ff1D96631A: text("a44971d8-9c22-43a4-a009-f1ff1d96631a"),
	"1C0794199E574A7DB613656F10D9Af61": text("1c079419-9e57-4a7d-b613-656f10d9af61"),
	"47Ee3B0496D64Ee582463B1B56B9Fe35": text("47ee3b04-96d6-4ee5-8246-3b1b56b9fe35"),
	"68C38157916541B494C25A8142C25Db5": text("68c38157-9165-41b4-94c2-5a8142c25db5"),
	b66D05B1E52C4Db991Ae56495Ec1Dd86: text("b66d05b1-e52c-4db9-91ae-56495ec1dd86"),
	"78F51Da166144240990FBbba74085Ce7": text("78f51da1-6614-4240-990f-bbba74085ce7"),
	d77B2Efa6Eec46AeA8536B5B0632B546: text("d77b2efa-6eec-46ae-a853-6b5b0632b546"),
	e5C5A412561442718F10Ed49D49092A3: text("e5c5a412-5614-4271-8f10-ed49d49092a3"),
	fe23D0543De24E24801DEc28Aac24B92: text("fe23d054-3de2-4e24-801d-ec28aac24b92"),
	"04F58F92371B454CBf44Bb8D92C00D6B": text("04f58f92-371b-454c-bf44-bb8d92c00d6b"),
	f109Dea145814204Bee296F38253C552: text("f109dea1-4581-4204-bee2-96f38253c552"),
	"3Ecf845D1A7C4C2FA19B04Ae5Bb5Ec07": text("3ecf845d-1a7c-4c2f-a19b-04ae5bb5ec07"),
	"84667Af5Fc3E49Cf83849E6C33Cbb5D5": text("84667af5-fc3e-49cf-8384-9e6c33cbb5d5"),
	"763Dd4Bd66F144F98A93E252450A2C98": text("763dd4bd-66f1-44f9-8a93-e252450a2c98"),
	ce29Cce185064Bbb83De93Bea7B62Edf: text("ce29cce1-8506-4bbb-83de-93bea7b62edf"),
});

export const srp429A6A2D5B7A45F5A9A7F4A186577D93InIndustreeDb = industreeDb.table("srp_429a6a2d_5b7a_45f5_a9a7_f4a186577d93", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"978513FdD5E443248963C8C0461C26Cd": text("978513fd-d5e4-4324-8963-c8c0461c26cd"),
	"4F13745DAede4096Ac5D2Fc439957A26": text("4f13745d-aede-4096-ac5d-2fc439957a26"),
	"48520858C9Ed4F70B228A08F7E5Ae716": text("48520858-c9ed-4f70-b228-a08f7e5ae716"),
	"6413954FEe234552Bb4641Fb3B535139": text("6413954f-ee23-4552-bb46-41fb3b535139"),
	"8455785DF47E4Bf08A8B7Db23Efb791B": text("8455785d-f47e-4bf0-8a8b-7db23efb791b"),
	"2C0527508D774129B4Ee8E9E32A64C89": text("2c052750-8d77-4129-b4ee-8e9e32a64c89"),
	e43E51A657A24C8ABfbaBbf0Ea205C78: text("e43e51a6-57a2-4c8a-bfba-bbf0ea205c78"),
	"9058B20FAfdb4D419222Df1E85343D2B": text("9058b20f-afdb-4d41-9222-df1e85343d2b"),
	"1F980B323Cc24C50887AFa60A541Ffa5": text("1f980b32-3cc2-4c50-887a-fa60a541ffa5"),
	"3Edbdfb0C362426B8F15886Ce7738C05": text("3edbdfb0-c362-426b-8f15-886ce7738c05"),
	"2333D4799Bcd4A46A931Fb478F6410C0": text("2333d479-9bcd-4a46-a931-fb478f6410c0"),
	"8815A3B0E76B402CBd47405A047307F3": text("8815a3b0-e76b-402c-bd47-405a047307f3"),
	"3E831969F97B49F4966E4759Acba3Da3": text("3e831969-f97b-49f4-966e-4759acba3da3"),
	"8C8Dea5B422B41D0Ac5256Df5645C9E7": text("8c8dea5b-422b-41d0-ac52-56df5645c9e7"),
	"290E51F3E1E3439580A62B0Aa69Cbe1F": text("290e51f3-e1e3-4395-80a6-2b0aa69cbe1f"),
	"034Ae03328F24Ab5A444C59649225C52": text("034ae033-28f2-4ab5-a444-c59649225c52"),
	"14C905E30F614303Ae2BFce20613Ee9E": text("14c905e3-0f61-4303-ae2b-fce20613ee9e"),
	"43F8A7278Ffb43B0Bb44528E9Eef8663": text("43f8a727-8ffb-43b0-bb44-528e9eef8663"),
	e0Ad58A340A145Bd8C629Eed3A8E466B: text("e0ad58a3-40a1-45bd-8c62-9eed3a8e466b"),
	"482986942Fec40B7A68153E650Fdde81": text("48298694-2fec-40b7-a681-53e650fdde81"),
	"1517A6A342Cf46Bb930F60672E8C2D6A": text("1517a6a3-42cf-46bb-930f-60672e8c2d6a"),
	e438D26100C947BeBf570C02B0082A2E: text("e438d261-00c9-47be-bf57-0c02b0082a2e"),
	"9E6F969F39974Ff9A4Ac0Aea33B2F342": text("9e6f969f-3997-4ff9-a4ac-0aea33b2f342"),
	"6025673BEe0340BaA9F7D6Edaa3D710F": text("6025673b-ee03-40ba-a9f7-d6edaa3d710f"),
	f6Ae8FdcC78C4A62811292F4B9Bb04Fe: text("f6ae8fdc-c78c-4a62-8112-92f4b9bb04fe"),
	"38B58E75Aabe498C969E2F7894Cfad5D": text("38b58e75-aabe-498c-969e-2f7894cfad5d"),
	"7E89791023084359B3E6Ac618Fb0E680": text("7e897910-2308-4359-b3e6-ac618fb0e680"),
	e96Fbc2F542F49Fd8A65607Ccfa2D593: text("e96fbc2f-542f-49fd-8a65-607ccfa2d593"),
	"44865032Ebb847D8B07591F0Abc1F278": text("44865032-ebb8-47d8-b075-91f0abc1f278"),
	"3E29C11A92Ea4877A0D99989Dafafc3B": text("3e29c11a-92ea-4877-a0d9-9989dafafc3b"),
	"972665F786F3458284839F520748B728": text("972665f7-86f3-4582-8483-9f520748b728"),
	a3Efed5E50E44191B03DAc8530F830E3: text("a3efed5e-50e4-4191-b03d-ac8530f830e3"),
	"5F39Ab08622A44EaA78A9Dfa0990A963": text("5f39ab08-622a-44ea-a78a-9dfa0990a963"),
	f7285D8DD05749E8905EBa913E811E1A: text("f7285d8d-d057-49e8-905e-ba913e811e1a"),
	"1Fdbc06D6C4B426998F0C8271E02F464": text("1fdbc06d-6c4b-4269-98f0-c8271e02f464"),
	"09Bae10C885B4456B4DeF3C4Dc4208F2": text("09bae10c-885b-4456-b4de-f3c4dc4208f2"),
	"66Ff84A46Baa4Bbb9A6F80C9D64A1817": text("66ff84a4-6baa-4bbb-9a6f-80c9d64a1817"),
	e6191E9269C44211A737A693Eb8Dd52B: text("e6191e92-69c4-4211-a737-a693eb8dd52b"),
	ea4F2Bdb270448F185B960Dd9B68F1A4: text("ea4f2bdb-2704-48f1-85b9-60dd9b68f1a4"),
	"9F8624F99E524952877DE0C3A378709E": text("9f8624f9-9e52-4952-877d-e0c3a378709e"),
	"0C5631Ec586D4D55A238D0F850366E46": text("0c5631ec-586d-4d55-a238-d0f850366e46"),
	"89242Be15Eda4E10A18FD858Ebfd6C11": text("89242be1-5eda-4e10-a18f-d858ebfd6c11"),
	e74Bf4CeEe03409DB8E70E76885C0Ada: text("e74bf4ce-ee03-409d-b8e7-0e76885c0ada"),
	"555B2636F9Eb45E98Ce74B836718Bf5A": text("555b2636-f9eb-45e9-8ce7-4b836718bf5a"),
	"83Dc1Cec31Ac4E6884Da6Ede54F6581C": text("83dc1cec-31ac-4e68-84da-6ede54f6581c"),
	"77D9B781390C4F5080E5B86157A4B7D0": text("77d9b781-390c-4f50-80e5-b86157a4b7d0"),
	"9582A0Ef36384331B64042Ceb607F524": text("9582a0ef-3638-4331-b640-42ceb607f524"),
	c2A0621BC098431C94CfA59074618033: text("c2a0621b-c098-431c-94cf-a59074618033"),
	b38A735314A446B28C6EBf5499D292Ae: text("b38a7353-14a4-46b2-8c6e-bf5499d292ae"),
	"86B43D3A8D2447AeA321F5F7B9Eb9A27": text("86b43d3a-8d24-47ae-a321-f5f7b9eb9a27"),
	a581E86618Ad41Ea878C45F854033530: text("a581e866-18ad-41ea-878c-45f854033530"),
	"498009625Eac4Df19Bc1F96Acc1E0Ed7": text("49800962-5eac-4df1-9bc1-f96acc1e0ed7"),
	"448E2Aff7Ec148E7Bd3857Eb34Cd2166": text("448e2aff-7ec1-48e7-bd38-57eb34cd2166"),
	"1Cd81DedC097401FAa195066Be70Fd8E": text("1cd81ded-c097-401f-aa19-5066be70fd8e"),
	c08E9C8ECe6A43E789FcF288D2A3F5E6: text("c08e9c8e-ce6a-43e7-89fc-f288d2a3f5e6"),
	cf0D6262301C4D1DBe5DFaeac52E8D75: text("cf0d6262-301c-4d1d-be5d-faeac52e8d75"),
	"1B7Cf0B5E7Ef4B8A90031419C1A48642": text("1b7cf0b5-e7ef-4b8a-9003-1419c1a48642"),
	e70F83D154E8404BB79DB0Cea3F93794: text("e70f83d1-54e8-404b-b79d-b0cea3f93794"),
	e9E2Cb97535647Ec8642Cc6492027130: text("e9e2cb97-5356-47ec-8642-cc6492027130"),
	"82B3266B43734F4594D378559C933411": text("82b3266b-4373-4f45-94d3-78559c933411"),
	de88B1B3Ca794E3AB1819Ccb35F15C96: text("de88b1b3-ca79-4e3a-b181-9ccb35f15c96"),
	d807912469374F3799E058Bd337D45Ce: text("d8079124-6937-4f37-99e0-58bd337d45ce"),
	cca8Fa18Ae094C99Bd34C8De8Fb05B64: text("cca8fa18-ae09-4c99-bd34-c8de8fb05b64"),
	"8A77E2E38E004C99B2B892Cb9393Ee16": text("8a77e2e3-8e00-4c99-b2b8-92cb9393ee16"),
	"545101Ba0Bfe453CBed26B6F1E61485E": text("545101ba-0bfe-453c-bed2-6b6f1e61485e"),
	a0Bfc09987E846869Bb032Aebdc8D4B8: text("a0bfc099-87e8-4686-9bb0-32aebdc8d4b8"),
	"595435B583A94168B38C2Fa5584E686F": text("595435b5-83a9-4168-b38c-2fa5584e686f"),
	"7A3581Ce22964F55AfeaF8C19221A67F": text("7a3581ce-2296-4f55-afea-f8c19221a67f"),
	"34780F01B8Fa43CfB569Af1796Ed48Ec": text("34780f01-b8fa-43cf-b569-af1796ed48ec"),
	"39Efb46B9Ba84DfaB645C732224931Aa": text("39efb46b-9ba8-4dfa-b645-c732224931aa"),
	"16E7D8E7A4604618A727Ab3E907453D6": text("16e7d8e7-a460-4618-a727-ab3e907453d6"),
	"204713B4782C49D8Bb2C92Cc057Ae966": text("204713b4-782c-49d8-bb2c-92cc057ae966"),
	"5Caf083CC22E49D3B3Fa248Eb79Eee54": text("5caf083c-c22e-49d3-b3fa-248eb79eee54"),
	"6F894028394A4BfbA2C9Ee9496F37Ef2": text("6f894028-394a-4bfb-a2c9-ee9496f37ef2"),
	"1A3Cc55184A64D61Be5C75B02Ce81508": text("1a3cc551-84a6-4d61-be5c-75b02ce81508"),
	"7D70Bc7FB51C452CA91ABd46113Aebac": text("7d70bc7f-b51c-452c-a91a-bd46113aebac"),
	"492Fa81706Cb40B3B5343D3A4Bdf1A24": text("492fa817-06cb-40b3-b534-3d3a4bdf1a24"),
	"2441D1A904234F6A9Aad12Bcbe836896": text("2441d1a9-0423-4f6a-9aad-12bcbe836896"),
	"6Bec1C50438643FdB9AdF392Ba6Dd86E": text("6bec1c50-4386-43fd-b9ad-f392ba6dd86e"),
	b94A9A7DCdc54320A5Fb1F74C11136Ac: text("b94a9a7d-cdc5-4320-a5fb-1f74c11136ac"),
	"82Fd8184942C4192A2C235D976196F02": text("82fd8184-942c-4192-a2c2-35d976196f02"),
	"98396E0385B3460A9Cf7784D1F2F613A": text("98396e03-85b3-460a-9cf7-784d1f2f613a"),
	"8Fb701590A8E4B2F876F6Fc9Ad4B8654": text("8fb70159-0a8e-4b2f-876f-6fc9ad4b8654"),
	"84Dba8Ee378F4Bf2Bc83208E981F03B0": text("84dba8ee-378f-4bf2-bc83-208e981f03b0"),
	bc831998Bb2B45D2B56AE36Ac8756Bd0: text("bc831998-bb2b-45d2-b56a-e36ac8756bd0"),
	"62Db0D7A676A49B6852C4Be3C434B487": text("62db0d7a-676a-49b6-852c-4be3c434b487"),
	dd847E7A588247EeBfe8A8Df0116C646: text("dd847e7a-5882-47ee-bfe8-a8df0116c646"),
	"5B7E572001364547B67CC0D2Da59E0C9": text("5b7e5720-0136-4547-b67c-c0d2da59e0c9"),
	e30825B949Cc4060A020000B0C6D9B5D: text("e30825b9-49cc-4060-a020-000b0c6d9b5d"),
	f9C94A33Dd5A45F4847E2Da51Ae6D83B: text("f9c94a33-dd5a-45f4-847e-2da51ae6d83b"),
	"1F99024D631D4D7F86AeB685685F068F": text("1f99024d-631d-4d7f-86ae-b685685f068f"),
	"2E8Cd70E9E6D40F5A5C2B55786E34A4C": text("2e8cd70e-9e6d-40f5-a5c2-b55786e34a4c"),
	"9B921719C2D5415E9E8AAb2B0E123Ad4": text("9b921719-c2d5-415e-9e8a-ab2b0e123ad4"),
	"8043D9502Ea5477C9E424814F3Db0D52": text("8043d950-2ea5-477c-9e42-4814f3db0d52"),
	"1790E9CcBc9F4A319B6398Ff0C5776Ab": text("1790e9cc-bc9f-4a31-9b63-98ff0c5776ab"),
	"6B369E4CCf4F45Cb875F6D03B209404B": text("6b369e4c-cf4f-45cb-875f-6d03b209404b"),
	"0B446812F8C442929451Fa6877Fef620": text("0b446812-f8c4-4292-9451-fa6877fef620"),
	c83B8Af5E0Ce4Adc9Cf584Fe775D10Dc: text("c83b8af5-e0ce-4adc-9cf5-84fe775d10dc"),
	fd98D346F8054E1F89D7D892541284D0: text("fd98d346-f805-4e1f-89d7-d892541284d0"),
	f4B60B1A93F0469087Ec20E84Da93Cb7: text("f4b60b1a-93f0-4690-87ec-20e84da93cb7"),
	"251326A0F6D24Cd389Fa2Fb1B76D2Ada": text("251326a0-f6d2-4cd3-89fa-2fb1b76d2ada"),
	e17D2199B0C848B693Bc8Ed251469A87: text("e17d2199-b0c8-48b6-93bc-8ed251469a87"),
	"2F855640C6874821B5B50F85B7638132": text("2f855640-c687-4821-b5b5-0f85b7638132"),
	"78C35Db044Da44Dc9A3EE65218Bca9F8": text("78c35db0-44da-44dc-9a3e-e65218bca9f8"),
	"025Cbccd600342B2846EF34Db1744507": text("025cbccd-6003-42b2-846e-f34db1744507"),
	"2394F09815404540Bb22Cf9D1034577E": text("2394f098-1540-4540-bb22-cf9d1034577e"),
	"22D058D1481F4C1DAb8DD22Be308Ee73": text("22d058d1-481f-4c1d-ab8d-d22be308ee73"),
	"9A5Cf955A86B4009A5CeB4B62698694E": text("9a5cf955-a86b-4009-a5ce-b4b62698694e"),
	"5E2Fb2C037884D8B95BbCfe18260F1Aa": text("5e2fb2c0-3788-4d8b-95bb-cfe18260f1aa"),
	"4Afeea4CC7D74Cd7A34A6606F3E6571A": text("4afeea4c-c7d7-4cd7-a34a-6606f3e6571a"),
	"27C7Cfb98Ec645Fd83982D26Ddacb9C8": text("27c7cfb9-8ec6-45fd-8398-2d26ddacb9c8"),
	c68Fb0A0C9Df4Ed7B90940De873201E1: text("c68fb0a0-c9df-4ed7-b909-40de873201e1"),
	"21F3193A59184F1782E8Fa2Df1Eaa2B2": text("21f3193a-5918-4f17-82e8-fa2df1eaa2b2"),
	e023D724Bc56436E8491Ae2C91C1C3D6: text("e023d724-bc56-436e-8491-ae2c91c1c3d6"),
	c141464ED8744B1BAa1A6B292Bd566Ae: text("c141464e-d874-4b1b-aa1a-6b292bd566ae"),
	ddf6C250D116459383Ae03C3F2E4Fa40: text("ddf6c250-d116-4593-83ae-03c3f2e4fa40"),
	"1A44725CEd084DceA40CB11742E8B6Ef": text("1a44725c-ed08-4dce-a40c-b11742e8b6ef"),
	"8Cdb8Ce4214743BcA5131Ba598D65627": text("8cdb8ce4-2147-43bc-a513-1ba598d65627"),
	e17B15D73070443AAd218Ea71559C6E7: text("e17b15d7-3070-443a-ad21-8ea71559c6e7"),
	eb1727C2E5024E9EA92D431Bc8F47B34: text("eb1727c2-e502-4e9e-a92d-431bc8f47b34"),
	"7984181B8B9B40908D44C618Edaf6474": text("7984181b-8b9b-4090-8d44-c618edaf6474"),
	"811E7A89Da464316A6FdD9B0387Ba36C": text("811e7a89-da46-4316-a6fd-d9b0387ba36c"),
	"86C7204947564Bc0BbfeF60B5D355373": text("86c72049-4756-4bc0-bbfe-f60b5d355373"),
	"9C0A3E7CE5284216986297654069A13E": text("9c0a3e7c-e528-4216-9862-97654069a13e"),
	d12E218220Ff47C5A3682432C1Fd2D37: text("d12e2182-20ff-47c5-a368-2432c1fd2d37"),
	"1Bb084888Ccb4Eb28C6C2B74049Eb2Ce": text("1bb08488-8ccb-4eb2-8c6c-2b74049eb2ce"),
	"5286Dfe743E7417DA65E3E1B179Cc094": text("5286dfe7-43e7-417d-a65e-3e1b179cc094"),
	"2Eeaf07D37E14C8BBfbfEdda9A37C011": text("2eeaf07d-37e1-4c8b-bfbf-edda9a37c011"),
	a6Ba7Bd8F5Ad495EBe39F47C1026116B: text("a6ba7bd8-f5ad-495e-be39-f47c1026116b"),
	c348293D558047FcB51FB2Cdda40Ff54: text("c348293d-5580-47fc-b51f-b2cdda40ff54"),
	"4A857E53Bb26490781Ad0De457811946": text("4a857e53-bb26-4907-81ad-0de457811946"),
	e2Cdc9F42Fdf43D1Ad4D46Ce73C60B93: text("e2cdc9f4-2fdf-43d1-ad4d-46ce73c60b93"),
	"6D061Dca03Aa4478988BD023D41A0C02": text("6d061dca-03aa-4478-988b-d023d41a0c02"),
	"354C59Aa879D4Ca48269Edc71D0Fbfd2": text("354c59aa-879d-4ca4-8269-edc71d0fbfd2"),
	bec2441DF8814C589A75108744Ae9D4E: text("bec2441d-f881-4c58-9a75-108744ae9d4e"),
	"87A42B72Acb0459DB7F7B3Ee2279Ae82": text("87a42b72-acb0-459d-b7f7-b3ee2279ae82"),
	c4Cdb72FAe9347978375Be93B9A5A775: text("c4cdb72f-ae93-4797-8375-be93b9a5a775"),
	"5F5Eec2D074949278Db2Fda07605A86F": text("5f5eec2d-0749-4927-8db2-fda07605a86f"),
	"399A96Cc78624A6A88912B2Bd25888F0": text("399a96cc-7862-4a6a-8891-2b2bd25888f0"),
	"703Cae43A9Ed481A93E6421351D1F54C": text("703cae43-a9ed-481a-93e6-421351d1f54c"),
	"2B5F688484074B629F7BEcefea34Cd9C": text("2b5f6884-8407-4b62-9f7b-ecefea34cd9c"),
	f843B15A312D44A393B135E9F317Ab23: text("f843b15a-312d-44a3-93b1-35e9f317ab23"),
	d7E54Feb5A6D4C59Bfcf76632E04456F: text("d7e54feb-5a6d-4c59-bfcf-76632e04456f"),
	"2Ac1Eb69Dcb945DbAa8072A3A86A49C2": text("2ac1eb69-dcb9-45db-aa80-72a3a86a49c2"),
	"074Ab50C9106429286871E6Bd3Cf5F14": text("074ab50c-9106-4292-8687-1e6bd3cf5f14"),
	dea2E3F9468A48AdB95F86683D323D52: text("dea2e3f9-468a-48ad-b95f-86683d323d52"),
	"21E3B4222E764F90A0E91A9Fbbc31662": text("21e3b422-2e76-4f90-a0e9-1a9fbbc31662"),
	"400145Fa0C1348A797Cf70Ea9C265383": text("400145fa-0c13-48a7-97cf-70ea9c265383"),
	"51D21B1B68D0465BBdbb80Dc11Dc5Ee1": text("51d21b1b-68d0-465b-bdbb-80dc11dc5ee1"),
	f75D6111F872459689095577Dbfecbfd: text("f75d6111-f872-4596-8909-5577dbfecbfd"),
	e3Db5782Bec441E284F57171D4B8Ff90: text("e3db5782-bec4-41e2-84f5-7171d4b8ff90"),
	"1D3D306815644Ff7Ae56D293692E86Eb": text("1d3d3068-1564-4ff7-ae56-d293692e86eb"),
	f9201372A1A64B33A8B666F1F34A034E: text("f9201372-a1a6-4b33-a8b6-66f1f34a034e"),
	"343B2D3DE5Ac430CAdf749D2Beba87Fe": text("343b2d3d-e5ac-430c-adf7-49d2beba87fe"),
	f66426Ba54774213B43F2D7918E73423: text("f66426ba-5477-4213-b43f-2d7918e73423"),
	ab87E6Fc7Da34A4FB1Ac4Cf4C892Ab3B: text("ab87e6fc-7da3-4a4f-b1ac-4cf4c892ab3b"),
	"6F3E0Fae8C7346D0A489B2D0B52E5999": text("6f3e0fae-8c73-46d0-a489-b2d0b52e5999"),
	"472C3Bd797D0470B9Fe6451377B8Ab19": text("472c3bd7-97d0-470b-9fe6-451377b8ab19"),
	"4E03Dd10D93348AaA25C01739Fc1F84F": text("4e03dd10-d933-48aa-a25c-01739fc1f84f"),
	f1Bf787C790F4125B63A29114332C3Db: text("f1bf787c-790f-4125-b63a-29114332c3db"),
	"46C0725273B04E15A06BE162172031E9": text("46c07252-73b0-4e15-a06b-e162172031e9"),
	"9C70Be8978Bc449B8BefE907Ad930Cd3": text("9c70be89-78bc-449b-8bef-e907ad930cd3"),
	"782B4C79Cf6C4171B3973Dc053425827": text("782b4c79-cf6c-4171-b397-3dc053425827"),
	"3172E593D8344E75Bd82E394F1823F55": text("3172e593-d834-4e75-bd82-e394f1823f55"),
	"8454Dd3F0212420EBd612593B5Dbb7Dc": text("8454dd3f-0212-420e-bd61-2593b5dbb7dc"),
	d51E3Aae1F0549D181D659Ddd4Bf1048: text("d51e3aae-1f05-49d1-81d6-59ddd4bf1048"),
	"7E319C3D9Af34050A1Ee255C9A5C4757": text("7e319c3d-9af3-4050-a1ee-255c9a5c4757"),
});

export const srp43046088Ecfe4Df49Ecc5E645Ddfd12BInIndustreeDb = industreeDb.table("srp_43046088_ecfe_4df4_9ecc_5e645ddfd12b", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"1A88C0D5Efcd402DB9F240C971E31F34": text("1a88c0d5-efcd-402d-b9f2-40c971e31f34"),
	"03D1Ca83F175455787379D7Da63649B7": text("03d1ca83-f175-4557-8737-9d7da63649b7"),
	e268821BF495415BBe7FE85D957Bbdb5: text("e268821b-f495-415b-be7f-e85d957bbdb5"),
	"2Aff0B1DE21A4F359EecF85A539D0303": text("2aff0b1d-e21a-4f35-9eec-f85a539d0303"),
	"42Da807CCb2542D982E242A8361D1B16": text("42da807c-cb25-42d9-82e2-42a8361d1b16"),
	"0F3B735C6Fa341239D8F4Abe331A912D": text("0f3b735c-6fa3-4123-9d8f-4abe331a912d"),
	"97069B05079548Dd875ACc3Df66920B2": text("97069b05-0795-48dd-875a-cc3df66920b2"),
	f106D2949B404F73Bc30C7C9A0C32E3E: text("f106d294-9b40-4f73-bc30-c7c9a0c32e3e"),
	"440Fb2853C1747Da8F915E05Ba9Bfed2": text("440fb285-3c17-47da-8f91-5e05ba9bfed2"),
	"1A23500B6C6041F58079F28056Aaaf08": text("1a23500b-6c60-41f5-8079-f28056aaaf08"),
	"0B73529266284C6C978D39F3373Bf851": text("0b735292-6628-4c6c-978d-39f3373bf851"),
	"3F6D4A81167B474C9B904306797E170D": text("3f6d4a81-167b-474c-9b90-4306797e170d"),
	"8D4E3A56D49D438C8D8C583Acda86C1F": text("8d4e3a56-d49d-438c-8d8c-583acda86c1f"),
	f50B6F7A64E242B7B33EA85Fdd9Abaa0: text("f50b6f7a-64e2-42b7-b33e-a85fdd9abaa0"),
	"716C797252084Aae8Df8E4244D423De1": text("716c7972-5208-4aae-8df8-e4244d423de1"),
	a73A52D3E51B4Fc79C3501B212Dc74D5: text("a73a52d3-e51b-4fc7-9c35-01b212dc74d5"),
	"1C51785A05874D6CBb23B4C307613B24": text("1c51785a-0587-4d6c-bb23-b4c307613b24"),
	"88093Ac688C7435AA42E15851Ca4A37A": text("88093ac6-88c7-435a-a42e-15851ca4a37a"),
	cda051Ca19314A50907013B3Ac1A2Fb2: text("cda051ca-1931-4a50-9070-13b3ac1a2fb2"),
	a6C06F9F57A440128346Fd85C6504D74: text("a6c06f9f-57a4-4012-8346-fd85c6504d74"),
	"72044768Adb14754B2DdF8F8C871E8E4": text("72044768-adb1-4754-b2dd-f8f8c871e8e4"),
	"338265564F334Efb838004Ec7024Da8E": text("33826556-4f33-4efb-8380-04ec7024da8e"),
	"1A95D6Bb8Fbc4858802ADf16B35Ff609": text("1a95d6bb-8fbc-4858-802a-df16b35ff609"),
	e057A1Fa9D49494688A04F70Bc7036Cb: text("e057a1fa-9d49-4946-88a0-4f70bc7036cb"),
	"40B2142E404B44E6B0114C8E0D8Ea729": text("40b2142e-404b-44e6-b011-4c8e0d8ea729"),
	"7Bae9705Fc354Bbb85Bb7B68691Afa2A": text("7bae9705-fc35-4bbb-85bb-7b68691afa2a"),
	c3F23Da624Be47B18870C821191D51F2: text("c3f23da6-24be-47b1-8870-c821191d51f2"),
	"7961Df44E1814D7CA2EaB2Fbfc2D6Bb4": text("7961df44-e181-4d7c-a2ea-b2fbfc2d6bb4"),
	faef4057C9114850A37B3B8Fde973A88: text("faef4057-c911-4850-a37b-3b8fde973a88"),
	"22D2885B94B549F7A5Ec2E566Bfd290A": text("22d2885b-94b5-49f7-a5ec-2e566bfd290a"),
});

export const srp43Aae242A88E46DbBbeb50D1922253A0InIndustreeDb = industreeDb.table("srp_43aae242_a88e_46db_bbeb_50d1922253a0", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	c7548411F7814C58Ab9D96E9999929F8: text("c7548411-f781-4c58-ab9d-96e9999929f8"),
	"177Cb6A42De44D9B98D42Dbc2F411184": text("177cb6a4-2de4-4d9b-98d4-2dbc2f411184"),
	e5F34376A47D4Ed7A9DfAaa00127F783: text("e5f34376-a47d-4ed7-a9df-aaa00127f783"),
	"2Aefedc724Ff4A67B201B40Ee517Bd49": text("2aefedc7-24ff-4a67-b201-b40ee517bd49"),
	"841382A6F20D422D8C1AD2D21239Dddd": text("841382a6-f20d-422d-8c1a-d2d21239dddd"),
	"9D520Ac0E00C4946A98B3D7546F13032": text("9d520ac0-e00c-4946-a98b-3d7546f13032"),
	"2140C327D718408F9Fbc7C5920422A35": text("2140c327-d718-408f-9fbc-7c5920422a35"),
	b88C536A4Cbf402D8704234C157437D6: text("b88c536a-4cbf-402d-8704-234c157437d6"),
	ee94Fb18F8014E569Fba313F9636Bc8E: text("ee94fb18-f801-4e56-9fba-313f9636bc8e"),
	a053449C5430439AB5D0Dd3763F9Dcfb: text("a053449c-5430-439a-b5d0-dd3763f9dcfb"),
	"714A856C2511418FAe3F64009989Bca0": text("714a856c-2511-418f-ae3f-64009989bca0"),
	"79924D6D735C4390Ad9316F40E470C2E": text("79924d6d-735c-4390-ad93-16f40e470c2e"),
	a82Ef84922A349449B348E61C21401A5: text("a82ef849-22a3-4944-9b34-8e61c21401a5"),
	"2B8C239353F24B2BB1B61Ef47E63282E": text("2b8c2393-53f2-4b2b-b1b6-1ef47e63282e"),
	e113BaccBe9C44E486349765C6Ee6704: text("e113bacc-be9c-44e4-8634-9765c6ee6704"),
	a08C0Ce4Dcbd45228D952C590D85D3Aa: text("a08c0ce4-dcbd-4522-8d95-2c590d85d3aa"),
	d905639070814D098A1460424212Ebcd: text("d9056390-7081-4d09-8a14-60424212ebcd"),
	"7697Fcbb55Ce46Bc8D82Cd07A9Ee0147": text("7697fcbb-55ce-46bc-8d82-cd07a9ee0147"),
	"11D8E46F6Aab4B0BA3088066558Db4C9": text("11d8e46f-6aab-4b0b-a308-8066558db4c9"),
	"0Daf90277299444F9E24A5635D0361B4": text("0daf9027-7299-444f-9e24-a5635d0361b4"),
	"43Cda45CBed14791A4EcD1A738C8Ba0C": text("43cda45c-bed1-4791-a4ec-d1a738c8ba0c"),
	"468014F73B964942Aad5B6092Bfa3E52": text("468014f7-3b96-4942-aad5-b6092bfa3e52"),
	"3Ca24668Ff6C4292Bc6AC69Fa2977C49": text("3ca24668-ff6c-4292-bc6a-c69fa2977c49"),
	"6A1D76E4C13340B9B1Db9231Bf1D804B": text("6a1d76e4-c133-40b9-b1db-9231bf1d804b"),
	"1Aca3376C7D7450E8D62Fd76280B084C": text("1aca3376-c7d7-450e-8d62-fd76280b084c"),
	cdb0Eb7246924F53Aa44121Ef5151441: text("cdb0eb72-4692-4f53-aa44-121ef5151441"),
	"62Fb3137B81E4624A77903F000Cb17A1": text("62fb3137-b81e-4624-a779-03f000cb17a1"),
	"3C8Cd3A32D9C48Ab82Ea36A9508Be2B3": text("3c8cd3a3-2d9c-48ab-82ea-36a9508be2b3"),
	ab2Fdc43F173454F923DF613Ea075300: text("ab2fdc43-f173-454f-923d-f613ea075300"),
	f286D30FDbc644Fa8FbfDfd6A78F3903: text("f286d30f-dbc6-44fa-8fbf-dfd6a78f3903"),
	aef0C42ABb2A48B883F7Ca6Aaedd42Dd: text("aef0c42a-bb2a-48b8-83f7-ca6aaedd42dd"),
});

export const srp4C6B6F2CB9Bd4Fb29906C0383192Fa90InIndustreeDb = industreeDb.table("srp_4c6b6f2c_b9bd_4fb2_9906_c0383192fa90", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"2289Df56B3E54B889Cc1C53556F3B68E": text("2289df56-b3e5-4b88-9cc1-c53556f3b68e"),
	"841Df3Df145F44B981E26E3F11Cf4Cf5": text("841df3df-145f-44b9-81e2-6e3f11cf4cf5"),
	"86A7261DAd4544E5880646Fa69Ae253D": text("86a7261d-ad45-44e5-8806-46fa69ae253d"),
	b95A2C190Aba49D5919B0975Cc7Ea64E: text("b95a2c19-0aba-49d5-919b-0975cc7ea64e"),
	ac5Eda0CEdb8465CB49FAb1778863A78: text("ac5eda0c-edb8-465c-b49f-ab1778863a78"),
	f44Dc4B6A27541EfB77F0D2D9Fdb43E0: text("f44dc4b6-a275-41ef-b77f-0d2d9fdb43e0"),
	ae07B6Ef18B346C88E897Ee5F10106Ae: text("ae07b6ef-18b3-46c8-8e89-7ee5f10106ae"),
	"9D459803C082437383A450D89144072C": text("9d459803-c082-4373-83a4-50d89144072c"),
	af98A33ABa2F4BceAf35B3F94C4Ed3E9: text("af98a33a-ba2f-4bce-af35-b3f94c4ed3e9"),
	d03E5A2258E048FaB563773B141588Af: text("d03e5a22-58e0-48fa-b563-773b141588af"),
	"9A02A59CF7E6461F80F7482334008Fff": text("9a02a59c-f7e6-461f-80f7-482334008fff"),
	"5F7Ce46E227241578Ee89A5F7B85689C": text("5f7ce46e-2272-4157-8ee8-9a5f7b85689c"),
	"9C89B7971A164E1BAadaF64F23Ba786D": text("9c89b797-1a16-4e1b-aada-f64f23ba786d"),
	"180688A897B54C58B8Fb31Da179Eab30": text("180688a8-97b5-4c58-b8fb-31da179eab30"),
	"3Acd2E85B54245A5858C944718631886": text("3acd2e85-b542-45a5-858c-944718631886"),
	"7Dc5C5A4328A4E2AAc15A4Cfe52614F1": text("7dc5c5a4-328a-4e2a-ac15-a4cfe52614f1"),
	"8Ed1906BF8Bb4AfcA50CAfa0D63D070F": text("8ed1906b-f8bb-4afc-a50c-afa0d63d070f"),
	"2Ecfaa2531A74012B46BB5C13B20Da3E": text("2ecfaa25-31a7-4012-b46b-b5c13b20da3e"),
	"8422Cd9FE8354180B2B61D5259D6Cd3E": text("8422cd9f-e835-4180-b2b6-1d5259d6cd3e"),
	c178660FDf954493A0817F0C74F2538A: text("c178660f-df95-4493-a081-7f0c74f2538a"),
	ceb157C875084662A844Af486436825F: text("ceb157c8-7508-4662-a844-af486436825f"),
	"855108B19481419DB956Cc992C0E92Ed": text("855108b1-9481-419d-b956-cc992c0e92ed"),
	a3A0Eb9C69E54B5E9618481Fd39Fb1Ff: text("a3a0eb9c-69e5-4b5e-9618-481fd39fb1ff"),
	f165A4644Bd54F2A8080092E6297D738: text("f165a464-4bd5-4f2a-8080-092e6297d738"),
	"897468A2624246AdBb9858D6711Cb041": text("897468a2-6242-46ad-bb98-58d6711cb041"),
	ed405348Cd8649E69Dd7924855D9D486: text("ed405348-cd86-49e6-9dd7-924855d9d486"),
	c5324B6ED5F9453D9A70Ca5C36D0D33D: text("c5324b6e-d5f9-453d-9a70-ca5c36d0d33d"),
	"1Cfd6031232A4C10961A05Da5F7A312F": text("1cfd6031-232a-4c10-961a-05da5f7a312f"),
	"09Eb4669Ecdb4E128169A5D8Bf4Bc59F": text("09eb4669-ecdb-4e12-8169-a5d8bf4bc59f"),
	d25475D588D0435EA037956B2Ffffc2A: text("d25475d5-88d0-435e-a037-956b2ffffc2a"),
	"8C9E750E9Df447D98968Ec666F6Efd65": text("8c9e750e-9df4-47d9-8968-ec666f6efd65"),
	"33F3Ab0B46224D69Bd61E58649489Caa": text("33f3ab0b-4622-4d69-bd61-e58649489caa"),
	ac60A2F66E6A4D0386C205575867C297: text("ac60a2f6-6e6a-4d03-86c2-05575867c297"),
	"4Ec78687331840B1A84C7A798430Cd4E": text("4ec78687-3318-40b1-a84c-7a798430cd4e"),
	"6C13A1B62Ba64A19B1F540E5E2961553": text("6c13a1b6-2ba6-4a19-b1f5-40e5e2961553"),
	e9Acc0B14E5F4861B1C3685C591021C8: text("e9acc0b1-4e5f-4861-b1c3-685c591021c8"),
});

export const srp4D2A312E00274B5183EcE3F6Df0Dfdf9InIndustreeDb = industreeDb.table("srp_4d2a312e_0027_4b51_83ec_e3f6df0dfdf9", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"2855B0Bc571B43C9B67ACd3690877Ef4": text("2855b0bc-571b-43c9-b67a-cd3690877ef4"),
	"792F019FE88E468696C0D5C6F4705653": text("792f019f-e88e-4686-96c0-d5c6f4705653"),
	"8B4C3272Df64480B9CeaF3D621C16A26": text("8b4c3272-df64-480b-9cea-f3d621c16a26"),
	"189Bde7D09434Bb2B895Ebef5B5D7193": text("189bde7d-0943-4bb2-b895-ebef5b5d7193"),
	ecd37Ce4F5A0492186B08651D33C6Bed: text("ecd37ce4-f5a0-4921-86b0-8651d33c6bed"),
	"9481FabfAe6B4Ace81D6101D6C323F56": text("9481fabf-ae6b-4ace-81d6-101d6c323f56"),
	"99Ef2D60E490450C8736A285Bd277C47": text("99ef2d60-e490-450c-8736-a285bd277c47"),
	"89A8C855922C49Af8Ad85A558Cbae8B3": text("89a8c855-922c-49af-8ad8-5a558cbae8b3"),
	"202F3B9436D747EbA5F5F8A9A68E4F5E": text("202f3b94-36d7-47eb-a5f5-f8a9a68e4f5e"),
	"7846Ed60Da2A4Fe6A8C18Fd14F8B48Cc": text("7846ed60-da2a-4fe6-a8c1-8fd14f8b48cc"),
	"24E81A29B85343A59D703Ac7164B3A63": text("24e81a29-b853-43a5-9d70-3ac7164b3a63"),
	"533Eac78Dccb47F7B56267Bc78C43798": text("533eac78-dccb-47f7-b562-67bc78c43798"),
	"48911515733745909F34Bee73F806C5C": text("48911515-7337-4590-9f34-bee73f806c5c"),
	e87419C9A6204E429Ec605D99E4E153B: text("e87419c9-a620-4e42-9ec6-05d99e4e153b"),
	efc7Caf597D34C9C8568237Cdd24A915: text("efc7caf5-97d3-4c9c-8568-237cdd24a915"),
	e2B506Ae714D4E3DB631Ad6Cdca403D1: text("e2b506ae-714d-4e3d-b631-ad6cdca403d1"),
	"81E9B839971B4Fd5816EF9Fded13F173": text("81e9b839-971b-4fd5-816e-f9fded13f173"),
	ef8A5Eab13024854B8D1Effbeb4809D7: text("ef8a5eab-1302-4854-b8d1-effbeb4809d7"),
	"7Faa104892C64181818D5Af681B64D58": text("7faa1048-92c6-4181-818d-5af681b64d58"),
	"92C89C88Ee994813Afa73D4D45B47A80": text("92c89c88-ee99-4813-afa7-3d4d45b47a80"),
});

export const srp4Dd3311DEfab44Ac8F2CF09D15579060InIndustreeDb = industreeDb.table("srp_4dd3311d_efab_44ac_8f2c_f09d15579060", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"8C25E6E930Ad4D9DA20152A02E668E73": text("8c25e6e9-30ad-4d9d-a201-52a02e668e73"),
	"32F2A60915F1435A9Aee943A93045Ecd": text("32f2a609-15f1-435a-9aee-943a93045ecd"),
	"3A66C23117424593860A5F0E935C019C": text("3a66c231-1742-4593-860a-5f0e935c019c"),
	"33481B336De84836B7F331331792D2A8": text("33481b33-6de8-4836-b7f3-31331792d2a8"),
	ef26390E59E3493B89F1746426Eda250: text("ef26390e-59e3-493b-89f1-746426eda250"),
	a5A2E29AE3Ba4195Ae952F1357Df8Cde: text("a5a2e29a-e3ba-4195-ae95-2f1357df8cde"),
	"1344Ffb49280425ABc1B74343D62A843": text("1344ffb4-9280-425a-bc1b-74343d62a843"),
	ea88D61AB74242E0Aebb9D55Eff478Ee: text("ea88d61a-b742-42e0-aebb-9d55eff478ee"),
	d77Ff82E872049DdB64280E89Ad4A313: text("d77ff82e-8720-49dd-b642-80e89ad4a313"),
	"0394Ef348729479E9160B12E48500D6A": text("0394ef34-8729-479e-9160-b12e48500d6a"),
	d3D6E762C26048Ad8Cd27B3E6F5Ad818: text("d3d6e762-c260-48ad-8cd2-7b3e6f5ad818"),
	"227D0Cc8651344318Ec4Dcaded57E791": text("227d0cc8-6513-4431-8ec4-dcaded57e791"),
	"8A2193037Cf54Dc893C8Adb39Ac0A22E": text("8a219303-7cf5-4dc8-93c8-adb39ac0a22e"),
	e9C54D445F5C4B1DA4A7D879875F5110: text("e9c54d44-5f5c-4b1d-a4a7-d879875f5110"),
	"77Be0Bc7D37544769Dc374Da7A6F2293": text("77be0bc7-d375-4476-9dc3-74da7a6f2293"),
	"1E7Eec23E3C64861A7C65Da50E9A1960": text("1e7eec23-e3c6-4861-a7c6-5da50e9a1960"),
	"34F0A18EE02B4C6AA68CD781B3D5Dfbb": text("34f0a18e-e02b-4c6a-a68c-d781b3d5dfbb"),
	"698B46A2065D4611Bd51E1B915A1D485": text("698b46a2-065d-4611-bd51-e1b915a1d485"),
	"58B5Ae51215540978Af92Fb2A2F532F5": text("58b5ae51-2155-4097-8af9-2fb2a2f532f5"),
	"4735772680234EcfAf5C240B02Ed68C6": text("47357726-8023-4ecf-af5c-240b02ed68c6"),
	"1D6De545B09B4E1DBbb72246A18C2810": text("1d6de545-b09b-4e1d-bbb7-2246a18c2810"),
	"5Fe287E5Edaf4C00Afd3D594E4E2E578": text("5fe287e5-edaf-4c00-afd3-d594e4e2e578"),
	bcb16A00Ab974A11Aa8A415B5Def6479: text("bcb16a00-ab97-4a11-aa8a-415b5def6479"),
	f6732Db74Fcf43BfB1CdD3D1F637Df39: text("f6732db7-4fcf-43bf-b1cd-d3d1f637df39"),
	"567C9C9CB2C5404AA5Ee0E4413D7B284": text("567c9c9c-b2c5-404a-a5ee-0e4413d7b284"),
	e5F637943A5544AbA80FB8643D2Cc308: text("e5f63794-3a55-44ab-a80f-b8643d2cc308"),
	"40C790294D1548FcBe8CEe3Cc90Fed8D": text("40c79029-4d15-48fc-be8c-ee3cc90fed8d"),
	c5E63947Bf63445F939DD0Ee8C6Ffcee: text("c5e63947-bf63-445f-939d-d0ee8c6ffcee"),
	"3224E916C4B04Ba4Ae437C3782Bf0Fbe": text("3224e916-c4b0-4ba4-ae43-7c3782bf0fbe"),
	ae74E0A722274619Be2C5Ebe6E63E87F: text("ae74e0a7-2227-4619-be2c-5ebe6e63e87f"),
	"1B1Ab0207A5C46B9A94CEd324B6Dfe06": text("1b1ab020-7a5c-46b9-a94c-ed324b6dfe06"),
	a0E72136F5844E1797986728F4B9B3Ae: text("a0e72136-f584-4e17-9798-6728f4b9b3ae"),
	"7B9Bb2F12Cf942098E876651B250D5C5": text("7b9bb2f1-2cf9-4209-8e87-6651b250d5c5"),
	"736Fc281336A4C289A6BEcd9C50504B3": text("736fc281-336a-4c28-9a6b-ecd9c50504b3"),
	f55766814Ae8484A994F35116Eafb2F0: text("f5576681-4ae8-484a-994f-35116eafb2f0"),
	"04De42912Bd04D68B86F46D0851Afbe1": text("04de4291-2bd0-4d68-b86f-46d0851afbe1"),
	db52B4C71A6B4E82A4613F47B4B686E1: text("db52b4c7-1a6b-4e82-a461-3f47b4b686e1"),
	d80Ff77198814E07843EF4F81Db91D86: text("d80ff771-9881-4e07-843e-f4f81db91d86"),
	"2571C3DeE98D4233810877Ea029D1F7B": text("2571c3de-e98d-4233-8108-77ea029d1f7b"),
	e6B378De660B4D4CB65DA56544A4D56F: text("e6b378de-660b-4d4c-b65d-a56544a4d56f"),
	"7B772A7671Fb4B4F9Eea196B4875Ae6F": text("7b772a76-71fb-4b4f-9eea-196b4875ae6f"),
	"4D49103E62184936B6645Cec4Fca288C": text("4d49103e-6218-4936-b664-5cec4fca288c"),
});

export const srp505421Fa8Cb245E7A85D28B376884C3FInIndustreeDb = industreeDb.table("srp_505421fa_8cb2_45e7_a85d_28b376884c3f", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	d2E56Ba145084531B03E44973Fd1F5Aa: text("d2e56ba1-4508-4531-b03e-44973fd1f5aa"),
	"103B7468B1B048A0A40EC0751A79Eca4": text("103b7468-b1b0-48a0-a40e-c0751a79eca4"),
	"60D0Ba6B5Ed041A4Afe5Dce467831B07": text("60d0ba6b-5ed0-41a4-afe5-dce467831b07"),
	f85E17D91381414BBbed165642399817: text("f85e17d9-1381-414b-bbed-165642399817"),
	"6Bb01131573B4F8E898A40Ed57D6Ff43": text("6bb01131-573b-4f8e-898a-40ed57d6ff43"),
	"775E23C7155E48D98A507B6Ae4F72F48": text("775e23c7-155e-48d9-8a50-7b6ae4f72f48"),
	"8A0506176D194A399Daf86F392F28884": text("8a050617-6d19-4a39-9daf-86f392f28884"),
	"8Da9FdbeE072445F834BC6F7457Eff92": text("8da9fdbe-e072-445f-834b-c6f7457eff92"),
	"449C2E036A174Fd0A6B02Eae966A5235": text("449c2e03-6a17-4fd0-a6b0-2eae966a5235"),
	b1765Add5649418386C51B484C3301Ae: text("b1765add-5649-4183-86c5-1b484c3301ae"),
	add6E6E3221246AbAb0E1Fd12A4237A0: text("add6e6e3-2212-46ab-ab0e-1fd12a4237a0"),
	"173Cefd156844469A25B5Fe3Fdf3A0F0": text("173cefd1-5684-4469-a25b-5fe3fdf3a0f0"),
	"73774525499B46348910129A64E82268": text("73774525-499b-4634-8910-129a64e82268"),
	"127Eaa765B544B3DB8D51F0F2Eb06C74": text("127eaa76-5b54-4b3d-b8d5-1f0f2eb06c74"),
	"6F8E5777B1F3406486E6E18Af100Cbfc": text("6f8e5777-b1f3-4064-86e6-e18af100cbfc"),
	d8A3B0Ed592A489F874A78D393Ad66B7: text("d8a3b0ed-592a-489f-874a-78d393ad66b7"),
});

export const srp52632B87Cc3D44C5B4D05D8C27200DbaInIndustreeDb = industreeDb.table("srp_52632b87_cc3d_44c5_b4d0_5d8c27200dba", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	cb6C723388E84Cbb918CB50Cdcfad9E1: text("cb6c7233-88e8-4cbb-918c-b50cdcfad9e1"),
	be648635B2Cc4B03A11CE159A7E5Bf50: text("be648635-b2cc-4b03-a11c-e159a7e5bf50"),
	"9D679996B4C14E03A3128A34Fbb7Bea5": text("9d679996-b4c1-4e03-a312-8a34fbb7bea5"),
	"59E09E6621Ef44D4B847E15E7B6882Fb": text("59e09e66-21ef-44d4-b847-e15e7b6882fb"),
	"9B884139531140B78Fbc464B47Abbad2": text("9b884139-5311-40b7-8fbc-464b47abbad2"),
	fd43744FEce245E4A6279A3F5Db6988B: text("fd43744f-ece2-45e4-a627-9a3f5db6988b"),
	"6E4E6403Ff2041B6Bc2B22Be7Dc81888": text("6e4e6403-ff20-41b6-bc2b-22be7dc81888"),
	"8462C68005704D41B3D483377Ec29E14": text("8462c680-0570-4d41-b3d4-83377ec29e14"),
	"5779966F92B44DdbBc2FB9Ea0071Eb2F": text("5779966f-92b4-4ddb-bc2f-b9ea0071eb2f"),
	da72619E3B6B473A9Bee3F8Bdbb77Efe: text("da72619e-3b6b-473a-9bee-3f8bdbb77efe"),
	"7Fbf43412F104F5DA3Ab20279Ae09738": text("7fbf4341-2f10-4f5d-a3ab-20279ae09738"),
	b908E67B467E480FB8C2A5D6F34E1C30: text("b908e67b-467e-480f-b8c2-a5d6f34e1c30"),
	c7C968A1D8Ab4E76B34521C9Efea7Da7: text("c7c968a1-d8ab-4e76-b345-21c9efea7da7"),
	cff9190F5D994B069711494F2Fe3F234: text("cff9190f-5d99-4b06-9711-494f2fe3f234"),
	"0586D836044F4F95B1Aa2C41D4905917": text("0586d836-044f-4f95-b1aa-2c41d4905917"),
	"5D7175AeE60F445195E9B341728D9De7": text("5d7175ae-e60f-4451-95e9-b341728d9de7"),
	eaa5381F518140D8930F719B412Ecd3C: text("eaa5381f-5181-40d8-930f-719b412ecd3c"),
	cb6Be683F8A046F3Ba198Ab2Eba0E1C7: text("cb6be683-f8a0-46f3-ba19-8ab2eba0e1c7"),
	f61Fe6805201438E8Ccf612C89213C85: text("f61fe680-5201-438e-8ccf-612c89213c85"),
	fdfbec768A8944EcA3Ce732F885435E0: text("fdfbec76-8a89-44ec-a3ce-732f885435e0"),
	ed7A156511104Ede912E796B4Cb67603: text("ed7a1565-1110-4ede-912e-796b4cb67603"),
	c7A6240F1A9740FdA383E05F3B0Eba2A: text("c7a6240f-1a97-40fd-a383-e05f3b0eba2a"),
	"203457De24504F36861E0F188037Afd9": text("203457de-2450-4f36-861e-0f188037afd9"),
	"9617058052924D20B98F54Ffc36Bcf2E": text("96170580-5292-4d20-b98f-54ffc36bcf2e"),
	de5Bc5D8E3Ae4C0C8B9F22D484B62D97: text("de5bc5d8-e3ae-4c0c-8b9f-22d484b62d97"),
	"446E242BCec248D8B34186Ae4A487B9C": text("446e242b-cec2-48d8-b341-86ae4a487b9c"),
	c9B5E56062F04C5E87Eb4D05794Ff4D2: text("c9b5e560-62f0-4c5e-87eb-4d05794ff4d2"),
	cc63CdbbEeca492FAa09C67070E4056E: text("cc63cdbb-eeca-492f-aa09-c67070e4056e"),
	abf134E73Cbf44CfBd7B68A253Df330C: text("abf134e7-3cbf-44cf-bd7b-68a253df330c"),
	"9B8D22D36Da142E78Cbd7B1B568B0Dce": text("9b8d22d3-6da1-42e7-8cbd-7b1b568b0dce"),
	"58880746730147F4A2735743E9C59164": text("58880746-7301-47f4-a273-5743e9c59164"),
	c0F24Ee3E44D48Bd8Cf9A79A9611E582: text("c0f24ee3-e44d-48bd-8cf9-a79a9611e582"),
	"78D49A22E9Ec40F3Bb76E65852001F15": text("78d49a22-e9ec-40f3-bb76-e65852001f15"),
	c79C242A196C45Cc893B1338C129Bd7B: text("c79c242a-196c-45cc-893b-1338c129bd7b"),
	"12A1F64CE6854E9F94C73879A829037E": text("12a1f64c-e685-4e9f-94c7-3879a829037e"),
	"7829073CFd0D42BbB05C6D69Accd192D": text("7829073c-fd0d-42bb-b05c-6d69accd192d"),
	ece06078B77F4196A5302656569F2Db1: text("ece06078-b77f-4196-a530-2656569f2db1"),
	"944D02B329684E9F8Ed8Fff108228Dee": text("944d02b3-2968-4e9f-8ed8-fff108228dee"),
	"22A61Eb83522426FB91AB5B552668F9D": text("22a61eb8-3522-426f-b91a-b5b552668f9d"),
	"5D887F4A337D4A7B81Ce13111A1004Fd": text("5d887f4a-337d-4a7b-81ce-13111a1004fd"),
	f92050D7B98940FcBce8Eeecc9058358: text("f92050d7-b989-40fc-bce8-eeecc9058358"),
	d7875Ea02C09433C92349E83C6404E75: text("d7875ea0-2c09-433c-9234-9e83c6404e75"),
	a40F22819B7947D4Abb4Ac636A152B0A: text("a40f2281-9b79-47d4-abb4-ac636a152b0a"),
	a07805534Bff46339384635E930A20Fe: text("a0780553-4bff-4633-9384-635e930a20fe"),
	eec765399E0A4D12B4521Ddae24B13Fd: text("eec76539-9e0a-4d12-b452-1ddae24b13fd"),
	b5E51943B9474014A97469A130A37Fc4: text("b5e51943-b947-4014-a974-69a130a37fc4"),
	ab55D6293B644B949F86Fd5757488D99: text("ab55d629-3b64-4b94-9f86-fd5757488d99"),
	"1Ef5E0962C214651A382B1A7B5C0E902": text("1ef5e096-2c21-4651-a382-b1a7b5c0e902"),
	"2C2D30899472464393Ed9F89Ee8A219D": text("2c2d3089-9472-4643-93ed-9f89ee8a219d"),
	"345Ee0Ea5B914C1E935468E9971C540B": text("345ee0ea-5b91-4c1e-9354-68e9971c540b"),
	"25Cdee6E57C94544A265Af559Fcaa0Fa": text("25cdee6e-57c9-4544-a265-af559fcaa0fa"),
	"2180B27CFa374B6896EdA30F3Ce0C300": text("2180b27c-fa37-4b68-96ed-a30f3ce0c300"),
	"843907Ce331D4605Acdc4Cb0Dc898B0B": text("843907ce-331d-4605-acdc-4cb0dc898b0b"),
	"6E3Dbf5ECb9449DeB78509E30Fc436A5": text("6e3dbf5e-cb94-49de-b785-09e30fc436a5"),
	e43A62DfF812407F9Efb136B51C669Df: text("e43a62df-f812-407f-9efb-136b51c669df"),
	bb1Aece5Dfb6484DB72CCf21E1C195E7: text("bb1aece5-dfb6-484d-b72c-cf21e1c195e7"),
	"5D831Ab2990F4240Ae4FF09624Bd6B05": text("5d831ab2-990f-4240-ae4f-f09624bd6b05"),
	"8Acfee71Ea904Ac5B580Eaa296Ae8B0F": text("8acfee71-ea90-4ac5-b580-eaa296ae8b0f"),
	b29Ecab9648C4753Ae6D7E37519349F1: text("b29ecab9-648c-4753-ae6d-7e37519349f1"),
	eec1741F734941D7829CE11783F2040C: text("eec1741f-7349-41d7-829c-e11783f2040c"),
	a7174725F76D492BBeb6E221F504884F: text("a7174725-f76d-492b-beb6-e221f504884f"),
	db92B4C06Dca42FcBc4C449A5707519A: text("db92b4c0-6dca-42fc-bc4c-449a5707519a"),
	d0F375B0D9764219Bb967D42C55Ad8E6: text("d0f375b0-d976-4219-bb96-7d42c55ad8e6"),
	"25Ed0E4200814209A72478Ea0949Dce5": text("25ed0e42-0081-4209-a724-78ea0949dce5"),
	b5F1Befc3Efe46DeB4Cd3B543Bae5D80: text("b5f1befc-3efe-46de-b4cd-3b543bae5d80"),
	"541129876F6644F5A226857Dbf68Af1B": text("54112987-6f66-44f5-a226-857dbf68af1b"),
	"8A6599B091534F3E8732E4Ab0A7C5137": text("8a6599b0-9153-4f3e-8732-e4ab0a7c5137"),
	b731032438Ad4D5E87F15C4366A7034B: text("b7310324-38ad-4d5e-87f1-5c4366a7034b"),
	"7793E791095A4Bba882613Bb9A3F2087": text("7793e791-095a-4bba-8826-13bb9a3f2087"),
	f974Df4E0E0743A08432Acf4E7Ecd87D: text("f974df4e-0e07-43a0-8432-acf4e7ecd87d"),
	cad77Bf3Ef25427C8F7199Ecc83E070C: text("cad77bf3-ef25-427c-8f71-99ecc83e070c"),
	"6B4370Cb1613489880C6A51823Da007F": text("6b4370cb-1613-4898-80c6-a51823da007f"),
	"73Ba38CfFb404Fd8B55AC403930336Ec": text("73ba38cf-fb40-4fd8-b55a-c403930336ec"),
	"4205Dc9BF5Fc4Eae9361B5Ffbe483E76": text("4205dc9b-f5fc-4eae-9361-b5ffbe483e76"),
	"1C719994Aca7486899AfDf7F9223Fb6E": text("1c719994-aca7-4868-99af-df7f9223fb6e"),
	"58F951840F114309934C0A7235310Daa": text("58f95184-0f11-4309-934c-0a7235310daa"),
	"39B2Cb24D4A54436Bfa528Be2419E800": text("39b2cb24-d4a5-4436-bfa5-28be2419e800"),
	"41Ec1D1D8C194Cfc9Eee545B7B567829": text("41ec1d1d-8c19-4cfc-9eee-545b7b567829"),
});

export const srp54D5C1433B7B4F1A9Edd9C3371E7Aa28InIndustreeDb = industreeDb.table("srp_54d5c143_3b7b_4f1a_9edd_9c3371e7aa28", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	dee261780F04494DA6DfDf0450220225: text("dee26178-0f04-494d-a6df-df0450220225"),
	c90434B894C2456ABb289A0238A74A7F: text("c90434b8-94c2-456a-bb28-9a0238a74a7f"),
	b2952EebC22244F3Afc99263A8147935: text("b2952eeb-c222-44f3-afc9-9263a8147935"),
	cfe7E09DE3B7467685E8365C939Bae73: text("cfe7e09d-e3b7-4676-85e8-365c939bae73"),
	"9Efea19B45784934Bcf30643B42D57A9": text("9efea19b-4578-4934-bcf3-0643b42d57a9"),
	cc2C3B92204E486899A5Bf6C4B28A2E2: text("cc2c3b92-204e-4868-99a5-bf6c4b28a2e2"),
	"5B7Bea7923A444Be8Aa7Ebe6D490Fadd": text("5b7bea79-23a4-44be-8aa7-ebe6d490fadd"),
	dd6E79FaEf5047AbB621B8Ad78Fd639E: text("dd6e79fa-ef50-47ab-b621-b8ad78fd639e"),
	"8Ec60AabF28542E5B5F8365839265E67": text("8ec60aab-f285-42e5-b5f8-365839265e67"),
	a41A79D8Bfdb4D199Ff88E72316656Dc: text("a41a79d8-bfdb-4d19-9ff8-8e72316656dc"),
	"03828307C7E74490A29C040E2655A5E5": text("03828307-c7e7-4490-a29c-040e2655a5e5"),
	ede38D1CA77A40Ee98AeB17E2F4718E9: text("ede38d1c-a77a-40ee-98ae-b17e2f4718e9"),
	b1183B05840E43779845741Ac4E292F9: text("b1183b05-840e-4377-9845-741ac4e292f9"),
	e52C5A0D399B4Ec2A34AEefe3D180368: text("e52c5a0d-399b-4ec2-a34a-eefe3d180368"),
	"1Ccb6C35Da84465D818444681A1E2C94": text("1ccb6c35-da84-465d-8184-44681a1e2c94"),
});

export const srp5533Ecc41Ae7462FAf658C50Aeb420BeInIndustreeDb = industreeDb.table("srp_5533ecc4_1ae7_462f_af65_8c50aeb420be", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	ff1A9746Be1243708B04F7623Ea8D733: text("ff1a9746-be12-4370-8b04-f7623ea8d733"),
	e6E943E281104A51BefaFaa59Cd0Bb96: text("e6e943e2-8110-4a51-befa-faa59cd0bb96"),
	"37D1822AB46B40D6A5C46E378B1A6D18": text("37d1822a-b46b-40d6-a5c4-6e378b1a6d18"),
	b3Abd56A382940D2907AFb309C97A2C5: text("b3abd56a-3829-40d2-907a-fb309c97a2c5"),
	"389A701A52754C7B9De7Acd96B6Ca7C6": text("389a701a-5275-4c7b-9de7-acd96b6ca7c6"),
	bab3Fb2EB2974133A829B0364E5856D2: text("bab3fb2e-b297-4133-a829-b0364e5856d2"),
	"4B31087B882047Bb993787F32Eb14C4B": text("4b31087b-8820-47bb-9937-87f32eb14c4b"),
	ca24A4F5697C472096Bd2C95Fb8Dbfb9: text("ca24a4f5-697c-4720-96bd-2c95fb8dbfb9"),
	"80720Beb957940039243561E66A9Cc61": text("80720beb-9579-4003-9243-561e66a9cc61"),
	"33E92Df078C04Ee5A74C9D3748B9219E": text("33e92df0-78c0-4ee5-a74c-9d3748b9219e"),
	"2564272AE01E4942968B50Db4D47B5Cc": text("2564272a-e01e-4942-968b-50db4d47b5cc"),
	"180Ce6A8443D4B228C96F7250De910E4": text("180ce6a8-443d-4b22-8c96-f7250de910e4"),
	a104290DFd224583A57A2711762925B8: text("a104290d-fd22-4583-a57a-2711762925b8"),
	"328Fb6987Bbf47Ac82356D1536058764": text("328fb698-7bbf-47ac-8235-6d1536058764"),
	a1D1F2DbFec94B248A9F349D7357185D: text("a1d1f2db-fec9-4b24-8a9f-349d7357185d"),
	aa41D0A46A3747378321517C745A0Ac9: text("aa41d0a4-6a37-4737-8321-517c745a0ac9"),
	"9C5Ab4C8C4B04A3A9Fa7C3Ca82E120B5": text("9c5ab4c8-c4b0-4a3a-9fa7-c3ca82e120b5"),
	"8Ac310A143C147B592784958F0D92C5F": text("8ac310a1-43c1-47b5-9278-4958f0d92c5f"),
	d516357EE3884Cae961271E30C1Ec995: text("d516357e-e388-4cae-9612-71e30c1ec995"),
	"309266E78514499391C41Abf1F948397": text("309266e7-8514-4993-91c4-1abf1f948397"),
	"02C42026Ff5E4Da890FcD3F73Cda2288": text("02c42026-ff5e-4da8-90fc-d3f73cda2288"),
	"163A2F15B2824BaaB0F4B0E968Dcc038": text("163a2f15-b282-4baa-b0f4-b0e968dcc038"),
	d71Efe4301244957Ad422D205E6B604F: text("d71efe43-0124-4957-ad42-2d205e6b604f"),
	"55483D585E0140Ac934CDdb9B1Ba46D9": text("55483d58-5e01-40ac-934c-ddb9b1ba46d9"),
	a566Df36C83143879Ab2943D2A136017: text("a566df36-c831-4387-9ab2-943d2a136017"),
	"0E8850A2B50F4Cf19513A860953361E2": text("0e8850a2-b50f-4cf1-9513-a860953361e2"),
	ab305Ab535Ca49F29C560E6A95799C9A: text("ab305ab5-35ca-49f2-9c56-0e6a95799c9a"),
	b2368FfcC9864Bca9Dc443Bc1E94Dcf1: text("b2368ffc-c986-4bca-9dc4-43bc1e94dcf1"),
	"5D3C43Fb519B4Bc98B4FDd881Cc53Ebb": text("5d3c43fb-519b-4bc9-8b4f-dd881cc53ebb"),
	fbd2D34BA3A446Da9D16F9304Ff073Ad: text("fbd2d34b-a3a4-46da-9d16-f9304ff073ad"),
	"041009Da7Fc54176865BD0B3Eac46F61": text("041009da-7fc5-4176-865b-d0b3eac46f61"),
});

export const srp55A7F286D9224DdeA73E849Aba27F232InIndustreeDb = industreeDb.table("srp_55a7f286_d922_4dde_a73e_849aba27f232", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"3980C870D71348CaBf2331104B142393": text("3980c870-d713-48ca-bf23-31104b142393"),
	d6266C9538224B2C97E3Ee81Fa13C14D: text("d6266c95-3822-4b2c-97e3-ee81fa13c14d"),
	b2B022Ac54894Cf3B7408D8542444D4D: text("b2b022ac-5489-4cf3-b740-8d8542444d4d"),
	a0572146Eca94168B74945C09Ef2A2Ea: text("a0572146-eca9-4168-b749-45c09ef2a2ea"),
	"34040Bc251Cc4B80B031805993576D6D": text("34040bc2-51cc-4b80-b031-805993576d6d"),
	a1B95Bd1Cbd743B6B9E6F3928591C488: text("a1b95bd1-cbd7-43b6-b9e6-f3928591c488"),
	"64E2018E3D0B40FbB957Ec74Ad76C371": text("64e2018e-3d0b-40fb-b957-ec74ad76c371"),
	"697E9A562C064273887FF1D06F7652B1": text("697e9a56-2c06-4273-887f-f1d06f7652b1"),
	"76073A86Eaeb4D5FAfd7F3A161130D3E": text("76073a86-eaeb-4d5f-afd7-f3a161130d3e"),
	"157Daed717Fc48D282B47183Ac2998De": text("157daed7-17fc-48d2-82b4-7183ac2998de"),
	"6E8110460A164Bbb980919495633De44": text("6e811046-0a16-4bbb-9809-19495633de44"),
	"216C8528B65C4Af9Bb87Ff4925505617": text("216c8528-b65c-4af9-bb87-ff4925505617"),
	"7A845D9B49984A2BB479810C50Ab4801": text("7a845d9b-4998-4a2b-b479-810c50ab4801"),
	"58B13Ef51D0E4A1EA42FAb91Eff9C02D": text("58b13ef5-1d0e-4a1e-a42f-ab91eff9c02d"),
	"89389A05658C4C9B8C65822862002Da7": text("89389a05-658c-4c9b-8c65-822862002da7"),
	"88Db0Cbd62424Fae93F600A4E1Dd5207": text("88db0cbd-6242-4fae-93f6-00a4e1dd5207"),
	"286F7Cc7A940425BB48B54358640872A": text("286f7cc7-a940-425b-b48b-54358640872a"),
	"0665F5179Bda48D58528780A39Df832C": text("0665f517-9bda-48d5-8528-780a39df832c"),
	d7Cf3F5A6Efb4Ea38E09F440337389B4: text("d7cf3f5a-6efb-4ea3-8e09-f440337389b4"),
	c4C3B00E2A784754Bca2Bf5282B8F0A5: text("c4c3b00e-2a78-4754-bca2-bf5282b8f0a5"),
	b1437F5D60584120A01C9D5Af421075E: text("b1437f5d-6058-4120-a01c-9d5af421075e"),
	bb9F57C6Ddb0451D906898379093Cc4D: text("bb9f57c6-ddb0-451d-9068-98379093cc4d"),
	b5925877168E494FAabaC9Ef8Ec270C9: text("b5925877-168e-494f-aaba-c9ef8ec270c9"),
	f0F705C416Ec4731931F337Da2127679: text("f0f705c4-16ec-4731-931f-337da2127679"),
	"3Bc20799Bfc64738B2A0241Bf41E901C": text("3bc20799-bfc6-4738-b2a0-241bf41e901c"),
	fb8Bd077B73E4CecA94B82A7C6B356B9: text("fb8bd077-b73e-4cec-a94b-82a7c6b356b9"),
	"31555B229Bf040Ee986E0451Baa007F9": text("31555b22-9bf0-40ee-986e-0451baa007f9"),
	"9B5Cb3941Eb148939C1C3C4Addd26D47": text("9b5cb394-1eb1-4893-9c1c-3c4addd26d47"),
	"5625Eb8935344Efd9E37E9D1D02Bedc9": text("5625eb89-3534-4efd-9e37-e9d1d02bedc9"),
	"2Cf8D004526E4Ed9Ac68Eb0E917B9A5D": text("2cf8d004-526e-4ed9-ac68-eb0e917b9a5d"),
	"174Edecf925D4F799EdfBaccc5274832": text("174edecf-925d-4f79-9edf-baccc5274832"),
	"5A18BdbdEd7346A48Cc0B543F49C5Ac5": text("5a18bdbd-ed73-46a4-8cc0-b543f49c5ac5"),
	a7B78C69A66142CbBa9665D3465F2Ca9: text("a7b78c69-a661-42cb-ba96-65d3465f2ca9"),
	"1C0C6669292E4F31A4Dc699888Fd31Bf": text("1c0c6669-292e-4f31-a4dc-699888fd31bf"),
	"039Afaf60Ae949B3Ad22231C620Ed8Ab": text("039afaf6-0ae9-49b3-ad22-231c620ed8ab"),
	"81B5C0791B8F4C1C9E54B2419F664Ebb": text("81b5c079-1b8f-4c1c-9e54-b2419f664ebb"),
	"58585461Cfa94176948B0D5056135F75": text("58585461-cfa9-4176-948b-0d5056135f75"),
	"9A7Fcb37820B4493B54988Fd1E7A81B0": text("9a7fcb37-820b-4493-b549-88fd1e7a81b0"),
	"6B33B8B4Ee944B218B4F56915Beb4181": text("6b33b8b4-ee94-4b21-8b4f-56915beb4181"),
	"17731Ec7959145F6Bdd3Ae35839309Cb": text("17731ec7-9591-45f6-bdd3-ae35839309cb"),
	"8Fe86E886C03400BA06F76B357E753Df": text("8fe86e88-6c03-400b-a06f-76b357e753df"),
	"2Ad4D282Cc454Fc188Eb57A82Be543Bc": text("2ad4d282-cc45-4fc1-88eb-57a82be543bc"),
	"369327Dd99974A0982A1386480570Dc6": text("369327dd-9997-4a09-82a1-386480570dc6"),
	"7Cfeacb3F2Eb4Ea48Ecb7Acd6B822B4D": text("7cfeacb3-f2eb-4ea4-8ecb-7acd6b822b4d"),
	"0A9F908F6C4141B3Af14889D210F55Da": text("0a9f908f-6c41-41b3-af14-889d210f55da"),
	c73188A3E7Ae4271A91BFb46B866Cb29: text("c73188a3-e7ae-4271-a91b-fb46b866cb29"),
	"3487Cdcf8A394646879732E71C08320B": text("3487cdcf-8a39-4646-8797-32e71c08320b"),
	"40E2Cc033Bc54E00Ab0684626F1Ed26D": text("40e2cc03-3bc5-4e00-ab06-84626f1ed26d"),
	ca6C23D8D0964Ce7861ECd677A77Bb28: text("ca6c23d8-d096-4ce7-861e-cd677a77bb28"),
	"3353C750E8314Fdd9191C4Db873A8560": text("3353c750-e831-4fdd-9191-c4db873a8560"),
	"9B72241200B64Ef9A811F596825F4077": text("9b722412-00b6-4ef9-a811-f596825f4077"),
	c4B0Af7420834F3398878497Cb272Ee5: text("c4b0af74-2083-4f33-9887-8497cb272ee5"),
	edf492Fa938B4481Ad0DE73E3D308136: text("edf492fa-938b-4481-ad0d-e73e3d308136"),
	e20E6D6021684A7D8093952987A489Db: text("e20e6d60-2168-4a7d-8093-952987a489db"),
	bada031647E141E2B35F49734D61C475: text("bada0316-47e1-41e2-b35f-49734d61c475"),
	"858A9Ed38615434CBba33D3412E02Ff4": text("858a9ed3-8615-434c-bba3-3d3412e02ff4"),
	"885Fee80947841349CceB5545E4C0A65": text("885fee80-9478-4134-9cce-b5545e4c0a65"),
	"421Aad8DE146453A80E02A2354D731Db": text("421aad8d-e146-453a-80e0-2a2354d731db"),
	"326Fb817Dd8D4164A989Bbb759Bb8A19": text("326fb817-dd8d-4164-a989-bbb759bb8a19"),
	"24Ca0Bae75394490B7E8E64622E56D31": text("24ca0bae-7539-4490-b7e8-e64622e56d31"),
	"2099E32326044Ac49DdfA5Aca5303237": text("2099e323-2604-4ac4-9ddf-a5aca5303237"),
	"0000A679832045968D9070F0731Dc805": text("0000a679-8320-4596-8d90-70f0731dc805"),
	b590908094E34F4AA9F512C5C3829B95: text("b5909080-94e3-4f4a-a9f5-12c5c3829b95"),
});

export const srp57F6Dcc65B214Dc1B542A1C702Dd8C86InIndustreeDb = industreeDb.table("srp_57f6dcc6_5b21_4dc1_b542_a1c702dd8c86", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"903606F0Dd274F3F973340Ed3E804A8B": text("903606f0-dd27-4f3f-9733-40ed3e804a8b"),
	"783813D6B183463BBf2CF5Efefd091C5": text("783813d6-b183-463b-bf2c-f5efefd091c5"),
	"422E1777Ed5C4F95B3C17A67Cf8E7204": text("422e1777-ed5c-4f95-b3c1-7a67cf8e7204"),
	c1337985Dcab44E69E66E8517C978E29: text("c1337985-dcab-44e6-9e66-e8517c978e29"),
	"00Af46B764Ff47C3BeaeC528F419Af8F": text("00af46b7-64ff-47c3-beae-c528f419af8f"),
	b215Adf472E4427B88899E731F53F7D5: text("b215adf4-72e4-427b-8889-9e731f53f7d5"),
	"4736820923654Bcb998E805Bdc68811D": text("47368209-2365-4bcb-998e-805bdc68811d"),
	"5A33C34E1Cfc43C692Cc29D7Ce25A02A": text("5a33c34e-1cfc-43c6-92cc-29d7ce25a02a"),
	f25C8B7131264Da389102245B2B36B64: text("f25c8b71-3126-4da3-8910-2245b2b36b64"),
	"7659A1E309Bb457E87456B04Afad7F8F": text("7659a1e3-09bb-457e-8745-6b04afad7f8f"),
	"933606076D9B4F6A97E8F5F174Ce3019": text("93360607-6d9b-4f6a-97e8-f5f174ce3019"),
	"24517Dd308Dd443097399Dd7601564D0": text("24517dd3-08dd-4430-9739-9dd7601564d0"),
	e10Bb192A0984086Aa0DD50B14926460: text("e10bb192-a098-4086-aa0d-d50b14926460"),
	e09727Bc12414B398D8CC5Bb2Be6B4Ea: text("e09727bc-1241-4b39-8d8c-c5bb2be6b4ea"),
	"6A8D9Ad000444371B3Dc1B1658Fa10B3": text("6a8d9ad0-0044-4371-b3dc-1b1658fa10b3"),
	a29Cbca50Df5447A812A5C95Fd4164D8: text("a29cbca5-0df5-447a-812a-5c95fd4164d8"),
	"60Cbbb107F324A91A95D43D1350504Be": text("60cbbb10-7f32-4a91-a95d-43d1350504be"),
	"44945C883B8C424C95Fa7Bcd811446Bb": text("44945c88-3b8c-424c-95fa-7bcd811446bb"),
	"0D1226D7Af1645BeB2D80C0Bd82919C0": text("0d1226d7-af16-45be-b2d8-0c0bd82919c0"),
	"7B2A32FbFfa744F3B6419B4891A93Ea9": text("7b2a32fb-ffa7-44f3-b641-9b4891a93ea9"),
	"596A2558Ee6A44B79E450C9B50E46002": text("596a2558-ee6a-44b7-9e45-0c9b50e46002"),
	a20Cea8E01Cc4A14Ad477Af7A278A6Fa: text("a20cea8e-01cc-4a14-ad47-7af7a278a6fa"),
	f6285CebE5184856Adbd70Fd9881A682: text("f6285ceb-e518-4856-adbd-70fd9881a682"),
	f5Ab52F944F84C7B9A6CFed5E2777237: text("f5ab52f9-44f8-4c7b-9a6c-fed5e2777237"),
	"33F08Fa31C014B819D20339104F7A887": text("33f08fa3-1c01-4b81-9d20-339104f7a887"),
});

export const srp58860A4EC2Ee455FA121E75Ab89192CcInIndustreeDb = industreeDb.table("srp_58860a4e_c2ee_455f_a121_e75ab89192cc", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	faa351252F834816A303794007A17C4E: text("faa35125-2f83-4816-a303-794007a17c4e"),
	"71E0D2D731944101B909015A0066209A": text("71e0d2d7-3194-4101-b909-015a0066209a"),
	cdad28F9C70D48829B94F3775C4B4C52: text("cdad28f9-c70d-4882-9b94-f3775c4b4c52"),
	bf5Afb3874F0470C8B2F108038D55Ce4: text("bf5afb38-74f0-470c-8b2f-108038d55ce4"),
	"9Ea31C228F37493281BaC56Bcb446637": text("9ea31c22-8f37-4932-81ba-c56bcb446637"),
	"01F0Ccb66F27407DB0C9Ee22Fbb4F783": text("01f0ccb6-6f27-407d-b0c9-ee22fbb4f783"),
	e81Cb0405500447EB7DcB3895F70515C: text("e81cb040-5500-447e-b7dc-b3895f70515c"),
	c49E42D1B5Ed48C193083B25Ad6A07D1: text("c49e42d1-b5ed-48c1-9308-3b25ad6a07d1"),
	"5955D2Eb5C0746EbBe5E0548A3Bee58F": text("5955d2eb-5c07-46eb-be5e-0548a3bee58f"),
	"7194A37CF56645E19E4E42A30Af75Ba5": text("7194a37c-f566-45e1-9e4e-42a30af75ba5"),
	"21C6041C71A241Fb829FBcc4D5413345": text("21c6041c-71a2-41fb-829f-bcc4d5413345"),
	f8405910783F47D1Ba3FE96F965693Ba: text("f8405910-783f-47d1-ba3f-e96f965693ba"),
	"886F166151194FfdB84DAd03E8951A47": text("886f1661-5119-4ffd-b84d-ad03e8951a47"),
});

export const srp58D3383618224Bb8B1E6C77310B98D5CInIndustreeDb = industreeDb.table("srp_58d33836_1822_4bb8_b1e6_c77310b98d5c", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"4A70277AAf9645048E07357E2Fb7D39F": text("4a70277a-af96-4504-8e07-357e2fb7d39f"),
	"77112B5419B34345B8Dc5F191Ec15F2B": text("77112b54-19b3-4345-b8dc-5f191ec15f2b"),
	be68089372C34777A51CFdbab158263B: text("be680893-72c3-4777-a51c-fdbab158263b"),
	"1F5A209691764F118Dc172B4E2695Ca0": text("1f5a2096-9176-4f11-8dc1-72b4e2695ca0"),
	bc4B09D5D9D9491E9222897C8900A05F: text("bc4b09d5-d9d9-491e-9222-897c8900a05f"),
	"8C97F44B364546D5Aa1F7Da7Fa0B9Dde": text("8c97f44b-3645-46d5-aa1f-7da7fa0b9dde"),
	a17Fd3778Ea84608A92230F6D5964A09: text("a17fd377-8ea8-4608-a922-30f6d5964a09"),
	"27642033Ec1F46E79737Af0100Af51Af": text("27642033-ec1f-46e7-9737-af0100af51af"),
	"16Da44Ec3Dc2468BBefaFd25664D7957": text("16da44ec-3dc2-468b-befa-fd25664d7957"),
	d436229C6E6446F6Acf975E845E38073: text("d436229c-6e64-46f6-acf9-75e845e38073"),
	"718B7Ce9851D484BA7E21C28B0Ecab4A": text("718b7ce9-851d-484b-a7e2-1c28b0ecab4a"),
	d2F96Fea73734756A1Ff535D705C99E0: text("d2f96fea-7373-4756-a1ff-535d705c99e0"),
	"6Ca9A1E64Fc44D4EA7236282C56Fc31A": text("6ca9a1e6-4fc4-4d4e-a723-6282c56fc31a"),
	"426D9Fb1Ecd34E3BA46D637B17De70E9": text("426d9fb1-ecd3-4e3b-a46d-637b17de70e9"),
	a96446Eb5F4040AeAd562Ea2D9364Bad: text("a96446eb-5f40-40ae-ad56-2ea2d9364bad"),
	"4E55C5E7F0A64C00B2396B952F47A438": text("4e55c5e7-f0a6-4c00-b239-6b952f47a438"),
	"93F8E3AfFee247Ad96EcA720A8B27Aee": text("93f8e3af-fee2-47ad-96ec-a720a8b27aee"),
	"31B8465B871A4D59Bc4870441C14C867": text("31b8465b-871a-4d59-bc48-70441c14c867"),
	"5Ed50963Fb6846749A6B2832Cfff384E": text("5ed50963-fb68-4674-9a6b-2832cfff384e"),
	ee6Fdae2E87541469E4580B4D539Fda7: text("ee6fdae2-e875-4146-9e45-80b4d539fda7"),
	"00A0323BD55846F395Dd22F84Ddb3F70": text("00a0323b-d558-46f3-95dd-22f84ddb3f70"),
	"7C4493159A144Dcf90AeCace81E26Af1": text("7c449315-9a14-4dcf-90ae-cace81e26af1"),
	f4028Dde63F247409Cea674F5874Dd8F: text("f4028dde-63f2-4740-9cea-674f5874dd8f"),
	"8Baac78418E04Cb3A92328D1B78C4B01": text("8baac784-18e0-4cb3-a923-28d1b78c4b01"),
});

export const srp5A8F028D74E24945904112Ca04D52Aa0InIndustreeDb = industreeDb.table("srp_5a8f028d_74e2_4945_9041_12ca04d52aa0", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"78D4548EB6F94B0E8Fd0Bfc58D0F357A": text("78d4548e-b6f9-4b0e-8fd0-bfc58d0f357a"),
	"0E973E407Da942B7A6B6E0D375E03Fe6": text("0e973e40-7da9-42b7-a6b6-e0d375e03fe6"),
	b9A0Fe8B2Cda41C49186738C6504B3Df: text("b9a0fe8b-2cda-41c4-9186-738c6504b3df"),
	"104C7C59A5Ae4AbcA2263Adc409E8Fcf": text("104c7c59-a5ae-4abc-a226-3adc409e8fcf"),
	fea7D6082Bbb4095Bd44323426Bb5B02: text("fea7d608-2bbb-4095-bd44-323426bb5b02"),
	b78D42728D46489B8F3980032A21A5C1: text("b78d4272-8d46-489b-8f39-80032a21a5c1"),
	"94B0Ff103E0B4Df78E23F26Adc4E1De4": text("94b0ff10-3e0b-4df7-8e23-f26adc4e1de4"),
	a67Dbd3546Ca4Fdf857F5D852Ebb728E: text("a67dbd35-46ca-4fdf-857f-5d852ebb728e"),
	cd04244670Cb4780B1Ff33Ef8Ea93F9E: text("cd042446-70cb-4780-b1ff-33ef8ea93f9e"),
});

export const srp5Ad4De0D74454580Ac47B5C408366AcdInIndustreeDb = industreeDb.table("srp_5ad4de0d_7445_4580_ac47_b5c408366acd", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	ba2B176DDabc4Fb38025092Ce9034A25: text("ba2b176d-dabc-4fb3-8025-092ce9034a25"),
	e62E7A901908459FAa97Bc9C6A97Fc11: text("e62e7a90-1908-459f-aa97-bc9c6a97fc11"),
	ac312Bc7C58142188Cd094A53D2C2525: text("ac312bc7-c581-4218-8cd0-94a53d2c2525"),
	"53682Ce0E4Ec4339A8E1E6B09Ec15Fa2": text("53682ce0-e4ec-4339-a8e1-e6b09ec15fa2"),
	"92889169Dbe04653B3DcC87F7D5B6215": text("92889169-dbe0-4653-b3dc-c87f7d5b6215"),
	cd4D70D82989478BA64089A536E2A4A8: text("cd4d70d8-2989-478b-a640-89a536e2a4a8"),
	"2D1C690ECe5D4A4087B4F02A98Ae3210": text("2d1c690e-ce5d-4a40-87b4-f02a98ae3210"),
	"8E52F1B685514B6383F0763E32F6172E": text("8e52f1b6-8551-4b63-83f0-763e32f6172e"),
	a12F1E5BAfbe4F0FBf37Dddd54Ea5De3: text("a12f1e5b-afbe-4f0f-bf37-dddd54ea5de3"),
	"3Acea5D9D4C04812Bf3E6692353A63Aa": text("3acea5d9-d4c0-4812-bf3e-6692353a63aa"),
	"8A0274E4371242348Dbe3Acc63224C2B": text("8a0274e4-3712-4234-8dbe-3acc63224c2b"),
	"2529B0C6Aa6B44A894Bd0D4E622C6756": text("2529b0c6-aa6b-44a8-94bd-0d4e622c6756"),
	"388Ea1403E09464C9Cd8712E6Fd084C4": text("388ea140-3e09-464c-9cd8-712e6fd084c4"),
	fd3295279A5F4Cb68028560Cb4638A2C: text("fd329527-9a5f-4cb6-8028-560cb4638a2c"),
	"0562C3FeB66446Ad8B026D0016Bb60Bd": text("0562c3fe-b664-46ad-8b02-6d0016bb60bd"),
	"182F69E866484E15B9C2Eca3C80D3402": text("182f69e8-6648-4e15-b9c2-eca3c80d3402"),
	"869E568A9A6140Eb80Ca7C5B0A34Aefa": text("869e568a-9a61-40eb-80ca-7c5b0a34aefa"),
	"5C1A32B551Db481B833C746B90127893": text("5c1a32b5-51db-481b-833c-746b90127893"),
	fc392C998Fa94E429AbdC62Ae0A4443B: text("fc392c99-8fa9-4e42-9abd-c62ae0a4443b"),
	"4B14E0Fa80104Ce4AdadAe92E5C1Ec96": text("4b14e0fa-8010-4ce4-adad-ae92e5c1ec96"),
	da048C462835459992A15Ef304F02D6F: text("da048c46-2835-4599-92a1-5ef304f02d6f"),
	"16F933E899D34FacA484Ac3F6E157B19": text("16f933e8-99d3-4fac-a484-ac3f6e157b19"),
	b9F9B5C55Ae34842Aca6D6Dc536152F1: text("b9f9b5c5-5ae3-4842-aca6-d6dc536152f1"),
	ab0402Db21534Bd9B6Be460Acfc78A2C: text("ab0402db-2153-4bd9-b6be-460acfc78a2c"),
	c8D3B423753C444199AcDfcf4E6F8Ecf: text("c8d3b423-753c-4441-99ac-dfcf4e6f8ecf"),
	"7298Aaac24Df4Ff5B2A56F1354C1D8Fa": text("7298aaac-24df-4ff5-b2a5-6f1354c1d8fa"),
	"8Ebc10Dd45E946Bc9B234B64B055D280": text("8ebc10dd-45e9-46bc-9b23-4b64b055d280"),
	"0477E96297184044Be4D3Cb3B5831809": text("0477e962-9718-4044-be4d-3cb3b5831809"),
	e2F8A344132E42A48Df1Da63Ddc2726D: text("e2f8a344-132e-42a4-8df1-da63ddc2726d"),
	f7B92A22F5Fc45Ba95Ab0Bd73Ebe2A4A: text("f7b92a22-f5fc-45ba-95ab-0bd73ebe2a4a"),
	"208C3621Ca6141Aa8A764368239445B5": text("208c3621-ca61-41aa-8a76-4368239445b5"),
	"5395415B958943258079E47F6218Bbde": text("5395415b-9589-4325-8079-e47f6218bbde"),
	"29948Cb687Ac46A7A5Ae930B3E776Bac": text("29948cb6-87ac-46a7-a5ae-930b3e776bac"),
	"8B2945242C1446B989C74Eb9Fda6790D": text("8b294524-2c14-46b9-89c7-4eb9fda6790d"),
	"8B01F86D651343B18201B3F71D3B301C": text("8b01f86d-6513-43b1-8201-b3f71d3b301c"),
	"2679F0F1A6C84A2D9AdcAa84D7E9Bd2F": text("2679f0f1-a6c8-4a2d-9adc-aa84d7e9bd2f"),
	a452Dbbf058F4223A36B03B960486261: text("a452dbbf-058f-4223-a36b-03b960486261"),
	"1800D1171Dd046189F5AF934Ac8917Dd": text("1800d117-1dd0-4618-9f5a-f934ac8917dd"),
	"7704Ba5576Ba4310A8C9290Ff03C7398": text("7704ba55-76ba-4310-a8c9-290ff03c7398"),
	"395A4A1E3Ae7442187758107B7A3Ce88": text("395a4a1e-3ae7-4421-8775-8107b7a3ce88"),
	"7B3477C6400B4D3AB08C8C97Cef9619C": text("7b3477c6-400b-4d3a-b08c-8c97cef9619c"),
	dcfb0A91D658481B96E2490609183079: text("dcfb0a91-d658-481b-96e2-490609183079"),
	"9Df96AceEdd74Ba391D537B12B2D77C2": text("9df96ace-edd7-4ba3-91d5-37b12b2d77c2"),
	"383F7A8DBc454CceB172B75C0109981B": text("383f7a8d-bc45-4cce-b172-b75c0109981b"),
	"41Ef19C505E14111A774F57B36486B31": text("41ef19c5-05e1-4111-a774-f57b36486b31"),
	bd2F65486Cb5417B80586B47Cdd64516: text("bd2f6548-6cb5-417b-8058-6b47cdd64516"),
	"81393735Cc23419EB3D27A479B4Fe2A7": text("81393735-cc23-419e-b3d2-7a479b4fe2a7"),
	"986083AfE73D4A35B5A01Cce405A9A59": text("986083af-e73d-4a35-b5a0-1cce405a9a59"),
	"823B871FA0054806A453E69Aa840A15A": text("823b871f-a005-4806-a453-e69aa840a15a"),
	dd37B77AA5024De784DeFa980301D0D9: text("dd37b77a-a502-4de7-84de-fa980301d0d9"),
});

export const srp5C118C569Ad748D08F440D6B86B61779InIndustreeDb = industreeDb.table("srp_5c118c56_9ad7_48d0_8f44_0d6b86b61779", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	cd1E702E5E03420FA7A1E074B549Ba4E: text("cd1e702e-5e03-420f-a7a1-e074b549ba4e"),
	"124F94Eb66Bb4125A4B90Aa509894Ef1": text("124f94eb-66bb-4125-a4b9-0aa509894ef1"),
	"7Da45C3A0D2240A8B33192B8C72823Ee": text("7da45c3a-0d22-40a8-b331-92b8c72823ee"),
	"4B0Ea3088C7B411BA8B8F3060B08557D": text("4b0ea308-8c7b-411b-a8b8-f3060b08557d"),
	"6Df69934210A4Ce68040F5D69D2F8012": text("6df69934-210a-4ce6-8040-f5d69d2f8012"),
	c4Bbf6B13C8540C0Ac712Ffd2C221E64: text("c4bbf6b1-3c85-40c0-ac71-2ffd2c221e64"),
	"0283B49F4Dec43E99B89047B0Fb22D51": text("0283b49f-4dec-43e9-9b89-047b0fb22d51"),
	"630917Ae53B643D2Bc97Ab6D0Dd6E988": text("630917ae-53b6-43d2-bc97-ab6d0dd6e988"),
	d351953B2E4D45B497744E558Bbc15F6: text("d351953b-2e4d-45b4-9774-4e558bbc15f6"),
	d79F66319D8F411BB0FfBe4A29D20915: text("d79f6631-9d8f-411b-b0ff-be4a29d20915"),
	"9445Cfd266Ca4Cd2Abf692B735966337": text("9445cfd2-66ca-4cd2-abf6-92b735966337"),
	c2Abbb7CEaef44818159224B15F3C7Fb: text("c2abbb7c-eaef-4481-8159-224b15f3c7fb"),
	"8649853A0Ea641D1Bc8F52Eb34Bd3816": text("8649853a-0ea6-41d1-bc8f-52eb34bd3816"),
	"63F7Ed7364C340A28064B298Bfee4112": text("63f7ed73-64c3-40a2-8064-b298bfee4112"),
});

export const srp5Eb95F56443C4Ba29D27F1B82Fe95DadInIndustreeDb = industreeDb.table("srp_5eb95f56_443c_4ba2_9d27_f1b82fe95dad", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	cf6187Cc535C46A782F3404Eff21B781: text("cf6187cc-535c-46a7-82f3-404eff21b781"),
	e5D61C627Bd84651B92A559Bf93A669C: text("e5d61c62-7bd8-4651-b92a-559bf93a669c"),
	bbf48A5DA63E43659Aeb43Bd6Ae38E56: text("bbf48a5d-a63e-4365-9aeb-43bd6ae38e56"),
	"4209Ef6BE6334A7AA32B94624740F953": text("4209ef6b-e633-4a7a-a32b-94624740f953"),
	"2Cc4D1F284Fc4A159Fe21E1A9Ac5B096": text("2cc4d1f2-84fc-4a15-9fe2-1e1a9ac5b096"),
	"953A25901Ac54Ae9A4D1403Aca85B88F": text("953a2590-1ac5-4ae9-a4d1-403aca85b88f"),
	"9744E7Bd13C640Bd9C3B3E50C774008C": text("9744e7bd-13c6-40bd-9c3b-3e50c774008c"),
	"570Eb005Fb5A425482E36E3Ad47Acd74": text("570eb005-fb5a-4254-82e3-6e3ad47acd74"),
	e42Ca76F88Cc4DcfAe856Bcc7E17Df2D: text("e42ca76f-88cc-4dcf-ae85-6bcc7e17df2d"),
	bf6824498D1B448EA13D0131Fa39D0Dc: text("bf682449-8d1b-448e-a13d-0131fa39d0dc"),
	"06Cb929CA9A14Ed4B508063E2A873E0D": text("06cb929c-a9a1-4ed4-b508-063e2a873e0d"),
	"2783E29DE62041F5Ae1D88A1594Db738": text("2783e29d-e620-41f5-ae1d-88a1594db738"),
	"6E94252777F741829Fd08E50E13D1E1E": text("6e942527-77f7-4182-9fd0-8e50e13d1e1e"),
	be67C6F9487E4295Acf1Dceac1C2E1Fe: text("be67c6f9-487e-4295-acf1-dceac1c2e1fe"),
	"0Ca3Bbf2A0714EaaA600Fc0C3256C744": text("0ca3bbf2-a071-4eaa-a600-fc0c3256c744"),
	ff5A8B1E806C4F72Ab682E52E2800073: text("ff5a8b1e-806c-4f72-ab68-2e52e2800073"),
	"3644045BBc614CaaB78D1975D689F8D0": text("3644045b-bc61-4caa-b78d-1975d689f8d0"),
	d22Cdd57990140288E239A6287Ed968F: text("d22cdd57-9901-4028-8e23-9a6287ed968f"),
	"332F28F1F3B34C8DAfcbC2A6F4E8F3C2": text("332f28f1-f3b3-4c8d-afcb-c2a6f4e8f3c2"),
});

export const srp5F7154FdA476415C8Ed9Dd9F687C8DcaInIndustreeDb = industreeDb.table("srp_5f7154fd_a476_415c_8ed9_dd9f687c8dca", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"314070B6D99D434E844A734De07C4Fb5": text("314070b6-d99d-434e-844a-734de07c4fb5"),
	dc61C517585E4Ce9A99B0E439Eb82E29: text("dc61c517-585e-4ce9-a99b-0e439eb82e29"),
	"74276012Edd84B2192496479372946B3": text("74276012-edd8-4b21-9249-6479372946b3"),
	dae76673661745D1B3BbF99Fa519A4F1: text("dae76673-6617-45d1-b3bb-f99fa519a4f1"),
	"1396De154967459FA01025F7D2C00869": text("1396de15-4967-459f-a010-25f7d2c00869"),
	"0C92Eff1Fe2840B78C2BFbc4Efbe7867": text("0c92eff1-fe28-40b7-8c2b-fbc4efbe7867"),
	"1A4Da176081D4549A655854B20807F5B": text("1a4da176-081d-4549-a655-854b20807f5b"),
	"05D9E4B373Fa4Ab1Bf70E0C2D71909F3": text("05d9e4b3-73fa-4ab1-bf70-e0c2d71909f3"),
	"50F90F2892A24B4396486Ae794191E16": text("50f90f28-92a2-4b43-9648-6ae794191e16"),
	"009Aaf10654C4374Bec4A50297Bb1530": text("009aaf10-654c-4374-bec4-a50297bb1530"),
	"85Dc1605567247C9B384D6906655C38B": text("85dc1605-5672-47c9-b384-d6906655c38b"),
	a7B3Bc73410A4948A1CbEe8A3B4Ab3A8: text("a7b3bc73-410a-4948-a1cb-ee8a3b4ab3a8"),
	f91Ba0D73A1D460B8Aa5826Fdd36976D: text("f91ba0d7-3a1d-460b-8aa5-826fdd36976d"),
	eca99A3F1Fc64034815D21C1E5Db481B: text("eca99a3f-1fc6-4034-815d-21c1e5db481b"),
});

export const srp5F741E0E6C9E4A4D8C67911Fb4Ffe066InIndustreeDb = industreeDb.table("srp_5f741e0e_6c9e_4a4d_8c67_911fb4ffe066", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"2Ae5D6314A2844828672A71Ea5F17040": text("2ae5d631-4a28-4482-8672-a71ea5f17040"),
	f1Bb32B654554A6E94F6F225D2F9Ce88: text("f1bb32b6-5455-4a6e-94f6-f225d2f9ce88"),
	"99779655C3F1485BB7A8797411559503": text("99779655-c3f1-485b-b7a8-797411559503"),
	"9Aac5F1224834785A0A58057Ba09Cdc1": text("9aac5f12-2483-4785-a0a5-8057ba09cdc1"),
	"025Daa5DC21045BcBa23E2C5B9350Bb6": text("025daa5d-c210-45bc-ba23-e2c5b9350bb6"),
	"497CeeecEbfe41C7A346Eaf73D71Fda9": text("497ceeec-ebfe-41c7-a346-eaf73d71fda9"),
	"1E9E527F41B94282AabbBbe727B49551": text("1e9e527f-41b9-4282-aabb-bbe727b49551"),
	"5B47Fcc06B4F418E86616B17D4B350Aa": text("5b47fcc0-6b4f-418e-8661-6b17d4b350aa"),
	"4D529F7FBb3940DfB2CfE3E82C2D0Fd3": text("4d529f7f-bb39-40df-b2cf-e3e82c2d0fd3"),
	"7D323A7206Db4A00Abf27F7834E787A6": text("7d323a72-06db-4a00-abf2-7f7834e787a6"),
	"765F25C3Cceb41F8B9C3Efb074625193": text("765f25c3-cceb-41f8-b9c3-efb074625193"),
	"8D8475B411Ae4B94B0Aa8Be204D7F75F": text("8d8475b4-11ae-4b94-b0aa-8be204d7f75f"),
	"7F6785Af7904400EA700E07Aced99815": text("7f6785af-7904-400e-a700-e07aced99815"),
	d88B8A7BAb514Fd8882A36Cabaad7E7C: text("d88b8a7b-ab51-4fd8-882a-36cabaad7e7c"),
	be8Aa83B56C24C008A905A1455162773: text("be8aa83b-56c2-4c00-8a90-5a1455162773"),
	db0C8B8193E84B7BA7Bd30Dfbb8122C2: text("db0c8b81-93e8-4b7b-a7bd-30dfbb8122c2"),
	f6B1F20974B444B890EbA5552B17D113: text("f6b1f209-74b4-44b8-90eb-a5552b17d113"),
});

export const srp6226A42FA0C8434CB041F2497127066DInIndustreeDb = industreeDb.table("srp_6226a42f_a0c8_434c_b041_f2497127066d", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"94A03C92E2D84595942FBfc541F8D7C9": text("94a03c92-e2d8-4595-942f-bfc541f8d7c9"),
	c7704B83A30344F58086Cfe7Bf56572D: text("c7704b83-a303-44f5-8086-cfe7bf56572d"),
	ee5D211521Ed48Da936EA4975180A1B6: text("ee5d2115-21ed-48da-936e-a4975180a1b6"),
	bec156DbD7F44702B6925E6C134E7F74: text("bec156db-d7f4-4702-b692-5e6c134e7f74"),
	f1B65941C3594D73Aba04299305F39Ba: text("f1b65941-c359-4d73-aba0-4299305f39ba"),
	"6Efb86E9Bf7342498Bfb623D16Eb5Eda": text("6efb86e9-bf73-4249-8bfb-623d16eb5eda"),
	b515E8FcFd93401C9Fbb7B4C80635573: text("b515e8fc-fd93-401c-9fbb-7b4c80635573"),
	"4690505203C044D2B685069D86440D61": text("46905052-03c0-44d2-b685-069d86440d61"),
	dbfe06A3317B4B6F980D598Fe3Ba9Bdc: text("dbfe06a3-317b-4b6f-980d-598fe3ba9bdc"),
	"34A10A5CEf11486588F03510F66E2Be2": text("34a10a5c-ef11-4865-88f0-3510f66e2be2"),
	"332A450B08Ab477E902E49Ed8D5Ec70E": text("332a450b-08ab-477e-902e-49ed8d5ec70e"),
	"563Fcce49Bd34F69Bc90Ada7Ef17Ce0E": text("563fcce4-9bd3-4f69-bc90-ada7ef17ce0e"),
	bf5F77E7Edee4B62A74EB45B4913Ea71: text("bf5f77e7-edee-4b62-a74e-b45b4913ea71"),
	"5D7B941912Ef4F29Bb01120C8166Fbe0": text("5d7b9419-12ef-4f29-bb01-120c8166fbe0"),
	"002Dd46F71A047A5B1BeB1Ee452F81Ef": text("002dd46f-71a0-47a5-b1be-b1ee452f81ef"),
	"21179F04A143488CB01EF84Da6F5Ce84": text("21179f04-a143-488c-b01e-f84da6f5ce84"),
	"0F424Df739B34Cbc886E52318189F2C2": text("0f424df7-39b3-4cbc-886e-52318189f2c2"),
	"3B6Fc658D659484D970AE632F6Eaaa4C": text("3b6fc658-d659-484d-970a-e632f6eaaa4c"),
	"53Aee30E9B584F578B80Ec7D102912C5": text("53aee30e-9b58-4f57-8b80-ec7d102912c5"),
	ac054E6E4D4D47Ec8085E2Dd328Ef669: text("ac054e6e-4d4d-47ec-8085-e2dd328ef669"),
	"842C857F67614F5EB36927D68Ebf13Ed": text("842c857f-6761-4f5e-b369-27d68ebf13ed"),
	"56C052F74B814A39818AE2E14D739Ce0": text("56c052f7-4b81-4a39-818a-e2e14d739ce0"),
	"6863041D80Ba4015B0EdD3Aa922F4Cf6": text("6863041d-80ba-4015-b0ed-d3aa922f4cf6"),
	e66A683CC91C48879B5F64F08940949D: text("e66a683c-c91c-4887-9b5f-64f08940949d"),
});

export const srp6A71987467B04D37Ad0FE08E27A24896InIndustreeDb = industreeDb.table("srp_6a719874_67b0_4d37_ad0f_e08e27a24896", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"982Ab35BA4994286B613876112De519C": text("982ab35b-a499-4286-b613-876112de519c"),
	d9231Dd46C70496AB67FFa7F3Ebb79C2: text("d9231dd4-6c70-496a-b67f-fa7f3ebb79c2"),
	"75D7A9050Ba646D1A0F07C695Bc69A2B": text("75d7a905-0ba6-46d1-a0f0-7c695bc69a2b"),
	"4B72A2Da32C248D7Bf1CC3Ec93D37D13": text("4b72a2da-32c2-48d7-bf1c-c3ec93d37d13"),
	c02866Fd434C4504B9E69Eb834F8Cc22: text("c02866fd-434c-4504-b9e6-9eb834f8cc22"),
	d8C2Ef5736884F60B95A20225295C04A: text("d8c2ef57-3688-4f60-b95a-20225295c04a"),
	"991E3B9017614A1FAdb43Fc8Ebaf4E91": text("991e3b90-1761-4a1f-adb4-3fc8ebaf4e91"),
	"4657Fda5303441E1A06667Fbd249B002": text("4657fda5-3034-41e1-a066-67fbd249b002"),
	"4Cd242D6E518432D9D70665B72B696A2": text("4cd242d6-e518-432d-9d70-665b72b696a2"),
	"5D5881D9E29A4E4AAb5904Fa37Ad73Ef": text("5d5881d9-e29a-4e4a-ab59-04fa37ad73ef"),
	a798D978261C492094Ee1F718C8520C5: text("a798d978-261c-4920-94ee-1f718c8520c5"),
	"354Da80B6940450DA024Dc89F8B5A377": text("354da80b-6940-450d-a024-dc89f8b5a377"),
	f645Eef5C9064452868E9B3Fd6546715: text("f645eef5-c906-4452-868e-9b3fd6546715"),
	a1B8C711Dcbd4222B485Ac83Eb24F881: text("a1b8c711-dcbd-4222-b485-ac83eb24f881"),
	"1B2510Ba2C5945Ee88Db4D35284F2E87": text("1b2510ba-2c59-45ee-88db-4d35284f2e87"),
	"8F6555DaDfee4F9281Af00Ab9121D2B8": text("8f6555da-dfee-4f92-81af-00ab9121d2b8"),
	"926Da6514501499B893A3681D9528E88": text("926da651-4501-499b-893a-3681d9528e88"),
	"7E0D033FD0614010Aca44Ab584638Ec9": text("7e0d033f-d061-4010-aca4-4ab584638ec9"),
	e8911C4C54B44693Afb2E456B12B2E40: text("e8911c4c-54b4-4693-afb2-e456b12b2e40"),
});

export const srp73Fa9277031D4E61901611Efd88Cf6BcInIndustreeDb = industreeDb.table("srp_73fa9277_031d_4e61_9016_11efd88cf6bc", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"976F8924Fbab4CecB0E1D6D108D6E2E1": text("976f8924-fbab-4cec-b0e1-d6d108d6e2e1"),
	fdb3C6054E4C400A8A52Fc642E391C60: text("fdb3c605-4e4c-400a-8a52-fc642e391c60"),
	"33A914E90Fe04EfcAb1C713A2F694D16": text("33a914e9-0fe0-4efc-ab1c-713a2f694d16"),
	"9Abf88Fe47B141A89171A1249Cde2Ebf": text("9abf88fe-47b1-41a8-9171-a1249cde2ebf"),
	e58De35A35594Fb68F66Ac4326Df8D7A: text("e58de35a-3559-4fb6-8f66-ac4326df8d7a"),
	e15A9D2F007142479A202Be357A29F83: text("e15a9d2f-0071-4247-9a20-2be357a29f83"),
	"9Ac1Bc82Efdc401CB67D66C6506Cf131": text("9ac1bc82-efdc-401c-b67d-66c6506cf131"),
	d72042EdB6Af49D1B80AFcab378C7474: text("d72042ed-b6af-49d1-b80a-fcab378c7474"),
	"050F7A0CCf4145A99D095E468Ff21Fe9": text("050f7a0c-cf41-45a9-9d09-5e468ff21fe9"),
	"1Fb07C6A87Ea48EaBda63A8Ca3Fff820": text("1fb07c6a-87ea-48ea-bda6-3a8ca3fff820"),
});

export const srp86821555994A48A1Aa9CEa96970C11E4InIndustreeDb = industreeDb.table("srp_86821555_994a_48a1_aa9c_ea96970c11e4", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"4B54DcccB82C4C50B68ECcc4Ac2B4770": text("4b54dccc-b82c-4c50-b68e-ccc4ac2b4770"),
	b56A88F3381C493385904E64D61A1C8C: text("b56a88f3-381c-4933-8590-4e64d61a1c8c"),
	"8906671B8F904F7DBae46Faddadab816": text("8906671b-8f90-4f7d-bae4-6faddadab816"),
	"81122971B5E44Db596E76Baae1Ae60Ca": text("81122971-b5e4-4db5-96e7-6baae1ae60ca"),
	ca81E79B34984969A6C4C4707D7Edc3C: text("ca81e79b-3498-4969-a6c4-c4707d7edc3c"),
	"102176Eb7B3A4B1C857C69Dadd493030": text("102176eb-7b3a-4b1c-857c-69dadd493030"),
	"9Dfc597A9Ed246A2B9B0Ae185B601Db4": text("9dfc597a-9ed2-46a2-b9b0-ae185b601db4"),
	abe54C045D494Ca2B6C6Eca41A851507: text("abe54c04-5d49-4ca2-b6c6-eca41a851507"),
	a1222499Edc64888B5EbD9Ce9Bcfdcc0: text("a1222499-edc6-4888-b5eb-d9ce9bcfdcc0"),
	f03Ee26C64F54886A16F55C69E6915B2: text("f03ee26c-64f5-4886-a16f-55c69e6915b2"),
	d61933D46Dab4370Bf73F51109005Eb4: text("d61933d4-6dab-4370-bf73-f51109005eb4"),
	e002Ae4C9A2B4547B4673E2D32Ec3Bf4: text("e002ae4c-9a2b-4547-b467-3e2d32ec3bf4"),
	"4Dfbc290A6Ac409C9Bd0Bb0B86F21C37": text("4dfbc290-a6ac-409c-9bd0-bb0b86f21c37"),
	"5Bbd960496Fa4D7FB7Dd32Eddadacd25": text("5bbd9604-96fa-4d7f-b7dd-32eddadacd25"),
	a2A9A683B198455188Cd32A1821A5Cbb: text("a2a9a683-b198-4551-88cd-32a1821a5cbb"),
	"926E4823B51F42B98E47E5D8Ec2Fe5B7": text("926e4823-b51f-42b9-8e47-e5d8ec2fe5b7"),
	"0B89B66C812E475EA5E633C46533B104": text("0b89b66c-812e-475e-a5e6-33c46533b104"),
	da59381BD26A443D8C0DBb6F6D280474: text("da59381b-d26a-443d-8c0d-bb6f6d280474"),
	"686C0Af1642749A1A288655A407Fd556": text("686c0af1-6427-49a1-a288-655a407fd556"),
	ba71Bd37D2C849Ac8BbcD8F32Ef52E11: text("ba71bd37-d2c8-49ac-8bbc-d8f32ef52e11"),
	ced841642Fd04Cc49F3DC587C06D68D9: text("ced84164-2fd0-4cc4-9f3d-c587c06d68d9"),
	cccf3642Dd28411F9E0AD79Aebe552Cc: text("cccf3642-dd28-411f-9e0a-d79aebe552cc"),
	"2F5F59F566Aa4259A007F12854Bb36D2": text("2f5f59f5-66aa-4259-a007-f12854bb36d2"),
	"818Ca3EaD2F141Ca99D7F48Bbbca957C": text("818ca3ea-d2f1-41ca-99d7-f48bbbca957c"),
	"02Ff0D9DF63D4980A7B84A09Ee1490E7": text("02ff0d9d-f63d-4980-a7b8-4a09ee1490e7"),
	e423A75D96B94291Ac0FEc8964F4E8C4: text("e423a75d-96b9-4291-ac0f-ec8964f4e8c4"),
	"64Ebcb53Ee7B4E9CB11E5Efc8E94E4Fc": text("64ebcb53-ee7b-4e9c-b11e-5efc8e94e4fc"),
	b11E09CcA57547A4Bcbd6A53412266D0: text("b11e09cc-a575-47a4-bcbd-6a53412266d0"),
	"85Ab5786E6704Abd8A235959Cec86A97": text("85ab5786-e670-4abd-8a23-5959cec86a97"),
});

export const srp86E6C90D187D494B81EeBd167D2629AaInIndustreeDb = industreeDb.table("srp_86e6c90d_187d_494b_81ee_bd167d2629aa", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"6Dd90E1BB78B4F7B819428956013E741": text("6dd90e1b-b78b-4f7b-8194-28956013e741"),
	"01773547E936493193615Fac9Ba18E49": text("01773547-e936-4931-9361-5fac9ba18e49"),
	"2368279BDfc44Bc98B7BFd709B773058": text("2368279b-dfc4-4bc9-8b7b-fd709b773058"),
	"6Ac866F76674420792A7E1E4De27E512": text("6ac866f7-6674-4207-92a7-e1e4de27e512"),
	"60356953226243E192788Ba8E29E9018": text("60356953-2262-43e1-9278-8ba8e29e9018"),
	"6Ecef4Ad1C15452B8Cd008F69297B0Ec": text("6ecef4ad-1c15-452b-8cd0-08f69297b0ec"),
	"0006201A53Dd4013A6Fb736E13Dfcb7B": text("0006201a-53dd-4013-a6fb-736e13dfcb7b"),
	"4955E07145Fd453CA5382Feb4198E01D": text("4955e071-45fd-453c-a538-2feb4198e01d"),
	"6242E3048C364D378709E74E0760C3Fb": text("6242e304-8c36-4d37-8709-e74e0760c3fb"),
	"8F40218CAd464D3194E41B21967306Ce": text("8f40218c-ad46-4d31-94e4-1b21967306ce"),
	"8073086E7Ef94Eeb874E399Fa6Efbe72": text("8073086e-7ef9-4eeb-874e-399fa6efbe72"),
	"5Ce27F48Edae4866A6A78Ccf18877C89": text("5ce27f48-edae-4866-a6a7-8ccf18877c89"),
	"83Aeb39E68De419B81Ca34821A0A12E1": text("83aeb39e-68de-419b-81ca-34821a0a12e1"),
	"2Bba7C2BFc3E4167A41EF5776B83Eb3E": text("2bba7c2b-fc3e-4167-a41e-f5776b83eb3e"),
	"6E1Dc6D02A8D4962B6C505C096230D90": text("6e1dc6d0-2a8d-4962-b6c5-05c096230d90"),
	d54Fdec1C7684Cea96Be6963934537F9: text("d54fdec1-c768-4cea-96be-6963934537f9"),
	e4875F808A93495B8A951Cdbfbdf96Ae: text("e4875f80-8a93-495b-8a95-1cdbfbdf96ae"),
	c8A3Da192E074F10A5A197361B8Aa503: text("c8a3da19-2e07-4f10-a5a1-97361b8aa503"),
});

export const srp8725855DF6604Ea081B7A198339Dc7C9InIndustreeDb = industreeDb.table("srp_8725855d_f660_4ea0_81b7_a198339dc7c9", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"4Afd493E7Bd847049Db7834B804221D5": text("4afd493e-7bd8-4704-9db7-834b804221d5"),
	"57148B861Bce4356A7E192F9Dcf43B41": text("57148b86-1bce-4356-a7e1-92f9dcf43b41"),
	"1F0765010B9843B78Bc1D6A8A51Ae162": text("1f076501-0b98-43b7-8bc1-d6a8a51ae162"),
	e88Bc984379941E1Ab67594A6963Cc8D: text("e88bc984-3799-41e1-ab67-594a6963cc8d"),
	"48Ef9C44C54445Db9124B1C7C5D78388": text("48ef9c44-c544-45db-9124-b1c7c5d78388"),
	d3Ad325BB72F43Dc9865D6F29C00B6E9: text("d3ad325b-b72f-43dc-9865-d6f29c00b6e9"),
	fd9Ede67738E4857A721F1Ac2D1B4B55: text("fd9ede67-738e-4857-a721-f1ac2d1b4b55"),
	"35B999Dc767B4301900171146903Ba27": text("35b999dc-767b-4301-9001-71146903ba27"),
	"34C929F154014Bd584Cb03A980560Cc2": text("34c929f1-5401-4bd5-84cb-03a980560cc2"),
	"3A3A7Bc2320E4B218D9D66488445B8C3": text("3a3a7bc2-320e-4b21-8d9d-66488445b8c3"),
	"1Dd8C47A0E904E58Bb0CD9Bb2694Fcff": text("1dd8c47a-0e90-4e58-bb0c-d9bb2694fcff"),
	"46C514E1D3Da418D9E7F0C731165F9B2": text("46c514e1-d3da-418d-9e7f-0c731165f9b2"),
});

export const srp87Ec45B0B7Dc4A0FAbfe8Ad43755511AInIndustreeDb = industreeDb.table("srp_87ec45b0_b7dc_4a0f_abfe_8ad43755511a", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"12B53B9141144025880147B8A5F49865": text("12b53b91-4114-4025-8801-47b8a5f49865"),
	"4Ac1542BB00F4C96Aafb162C10E9B3Fa": text("4ac1542b-b00f-4c96-aafb-162c10e9b3fa"),
	e21297C3Cc314Dc3AfdaEf5929B107Af: text("e21297c3-cc31-4dc3-afda-ef5929b107af"),
	"97Ad6023E9764061Bd6412F13F820386": text("97ad6023-e976-4061-bd64-12f13f820386"),
	"993E508363794441A1DdA9Eeff088B99": text("993e5083-6379-4441-a1dd-a9eeff088b99"),
	"57572707517E4003B79DB4Df4D029Bb2": text("57572707-517e-4003-b79d-b4df4d029bb2"),
	cedb3D2C738B4A2E97Af295B8D69Fe38: text("cedb3d2c-738b-4a2e-97af-295b8d69fe38"),
	"967Ea82A52834Fa588E4Ef8F8F6597F1": text("967ea82a-5283-4fa5-88e4-ef8f8f6597f1"),
	a6B2Cd83Bb72471CA450440D0De6C06C: text("a6b2cd83-bb72-471c-a450-440d0de6c06c"),
	e9Dda0A8Acb74EcbB2E3B2E6098076E1: text("e9dda0a8-acb7-4ecb-b2e3-b2e6098076e1"),
	"4D14Eede082548E0Ba34Cd191B0Ff88F": text("4d14eede-0825-48e0-ba34-cd191b0ff88f"),
	"5E12A95E500B4Cd3B314E8A21C028Bf5": text("5e12a95e-500b-4cd3-b314-e8a21c028bf5"),
	ee7908Cb926E4CffB336D082100B21B5: text("ee7908cb-926e-4cff-b336-d082100b21b5"),
	aa5793De00C2458B977E52D06A7274B0: text("aa5793de-00c2-458b-977e-52d06a7274b0"),
	"7F9A4F6BD1634288Bb38B026De480F09": text("7f9a4f6b-d163-4288-bb38-b026de480f09"),
	"055131AbBee541329A800E6Dd71127A8": text("055131ab-bee5-4132-9a80-0e6dd71127a8"),
	"9Fec0943D3314594811C852657D88165": text("9fec0943-d331-4594-811c-852657d88165"),
	f4B205DdC9C944B790E3C2315Ac40Dcc: text("f4b205dd-c9c9-44b7-90e3-c2315ac40dcc"),
	"2A86F1B7Afb245429Cf8C7D317B27A2F": text("2a86f1b7-afb2-4542-9cf8-c7d317b27a2f"),
	a462772009344FbfB0BaA033826B97F5: text("a4627720-0934-4fbf-b0ba-a033826b97f5"),
	"6Eead3Bb65Ee433EA89CFffab8F40938": text("6eead3bb-65ee-433e-a89c-fffab8f40938"),
	"4E6F662A2E6B452B989D79404Bc60A5D": text("4e6f662a-2e6b-452b-989d-79404bc60a5d"),
	"8E6B3A3DFc2345Bf9E2494Be2Cd5D890": text("8e6b3a3d-fc23-45bf-9e24-94be2cd5d890"),
	"974Ebb6770054E6F9947E755B092Ad5A": text("974ebb67-7005-4e6f-9947-e755b092ad5a"),
});

export const srp8960Ef83Ee9043258Bf51Dde871440B1InIndustreeDb = industreeDb.table("srp_8960ef83_ee90_4325_8bf5_1dde871440b1", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"8D2E162C205E4750976C1343877F7295": text("8d2e162c-205e-4750-976c-1343877f7295"),
	"6839Ca958E4848B9Bb352A915A06E502": text("6839ca95-8e48-48b9-bb35-2a915a06e502"),
	"62E3C1De480549Bb81E76C570E8Eec44": text("62e3c1de-4805-49bb-81e7-6c570e8eec44"),
	"83E058113Aaa42A4A6A5737E286Dc80E": text("83e05811-3aaa-42a4-a6a5-737e286dc80e"),
	fe1Ab4Af2Fbb4202Bac2D2A0277061B8: text("fe1ab4af-2fbb-4202-bac2-d2a0277061b8"),
	"516B49E05Ce04419B17BEad2Cb5D7Acb": text("516b49e0-5ce0-4419-b17b-ead2cb5d7acb"),
	de552E89Fb014E8899573F9Bcd6528A1: text("de552e89-fb01-4e88-9957-3f9bcd6528a1"),
	e503B5583153433F9533Afbdb196498C: text("e503b558-3153-433f-9533-afbdb196498c"),
	"7977D3053De2425D9B9E10B9665Ccdaf": text("7977d305-3de2-425d-9b9e-10b9665ccdaf"),
	ffed478FA1394Ec0Ba1FFc6Ee0B5C78E: text("ffed478f-a139-4ec0-ba1f-fc6ee0b5c78e"),
	"9F9Dc110D00B4940A61D1Ac1B68002D2": text("9f9dc110-d00b-4940-a61d-1ac1b68002d2"),
	f365A6Ac382643B08865804Ea12Ce8F7: text("f365a6ac-3826-43b0-8865-804ea12ce8f7"),
	b9Ae393F2Cb7474C8981Ddee7646174A: text("b9ae393f-2cb7-474c-8981-ddee7646174a"),
	"85F6634929D9488FA530D0C303B96134": text("85f66349-29d9-488f-a530-d0c303b96134"),
	d4C88D3984Cc4310895F7D0Bcde37De5: text("d4c88d39-84cc-4310-895f-7d0bcde37de5"),
	c1A6A12A237242EbB3C799B8E83702Cb: text("c1a6a12a-2372-42eb-b3c7-99b8e83702cb"),
	"737A19070F4F4D8B88DfAdc52Acbc5Af": text("737a1907-0f4f-4d8b-88df-adc52acbc5af"),
	d4Fda1D80B64448A9CecFc1366Ef2836: text("d4fda1d8-0b64-448a-9cec-fc1366ef2836"),
	"92B93Cb88Fe34E21Aefb1C0E63917934": text("92b93cb8-8fe3-4e21-aefb-1c0e63917934"),
	"238Afbb9Ed434Aed95E3D31Dc00C11E2": text("238afbb9-ed43-4aed-95e3-d31dc00c11e2"),
	d35C712BA0Ae4C88949E6B5E1Fa01456: text("d35c712b-a0ae-4c88-949e-6b5e1fa01456"),
	"9Fa98872713247739728B842Fcaae361": text("9fa98872-7132-4773-9728-b842fcaae361"),
	"0304BbeaAc6240F187E3749831Ad1Cfe": text("0304bbea-ac62-40f1-87e3-749831ad1cfe"),
	"091736B78C4A402DA24D16Baf1B4D4A4": text("091736b7-8c4a-402d-a24d-16baf1b4d4a4"),
	"61E5418A54A2413991A492150D346Cf9": text("61e5418a-54a2-4139-91a4-92150d346cf9"),
	"44599C1BB4C541988C5CCfd302A03Ec2": text("44599c1b-b4c5-4198-8c5c-cfd302a03ec2"),
	cad0C2Ce87604F90Bf66A824Cf0D364C: text("cad0c2ce-8760-4f90-bf66-a824cf0d364c"),
	d7D093517C92410EB18D3Bf95D13A6A5: text("d7d09351-7c92-410e-b18d-3bf95d13a6a5"),
	"2Dda8A7CE81747DeB7Aa1E6032Bbe9C1": text("2dda8a7c-e817-47de-b7aa-1e6032bbe9c1"),
	"8Aa3B65345E64Da08408E4085Dcb2154": text("8aa3b653-45e6-4da0-8408-e4085dcb2154"),
	f02386586E84466B89Bc0C588A32775E: text("f0238658-6e84-466b-89bc-0c588a32775e"),
	"3D2B69827E1C497B950E112Ba0B22961": text("3d2b6982-7e1c-497b-950e-112ba0b22961"),
	d8D9E5108Fa04A80BdbcB4620D29433F: text("d8d9e510-8fa0-4a80-bdbc-b4620d29433f"),
	"23Be94Ac9D9C4Ab69F9D4Dae95766C57": text("23be94ac-9d9c-4ab6-9f9d-4dae95766c57"),
	"301209CcEb2149268C04D317A2980D66": text("301209cc-eb21-4926-8c04-d317a2980d66"),
	"8D4Fe71E7Ea74F88Baab071B0D060Ae1": text("8d4fe71e-7ea7-4f88-baab-071b0d060ae1"),
	"04955A658Fe6442B80030Fef0275Fe5F": text("04955a65-8fe6-442b-8003-0fef0275fe5f"),
	"03Bcfe194B274D9486Bd4C20667A2847": text("03bcfe19-4b27-4d94-86bd-4c20667a2847"),
	"9448Bc0DF0F447F59198Be13D97Dcd22": text("9448bc0d-f0f4-47f5-9198-be13d97dcd22"),
	fa3A4C025Eff4Eb99D863Aa63E7F7523: text("fa3a4c02-5eff-4eb9-9d86-3aa63e7f7523"),
	c13C390C6789426EAa114481Aee34D5B: text("c13c390c-6789-426e-aa11-4481aee34d5b"),
	"2Cbb6002Dcd74E06A448D87918D72C72": text("2cbb6002-dcd7-4e06-a448-d87918d72c72"),
	"6F9661EcBcaf469391Bf5Bab8Eec3E44": text("6f9661ec-bcaf-4693-91bf-5bab8eec3e44"),
});

export const srp8A832317D4A040Ea9343D27A43A64FadInIndustreeDb = industreeDb.table("srp_8a832317_d4a0_40ea_9343_d27a43a64fad", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	baa0E8B5B7B0441093620598Ddf9385E: text("baa0e8b5-b7b0-4410-9362-0598ddf9385e"),
	"100921C200194Ff38Cf02544A7Bc4Edd": text("100921c2-0019-4ff3-8cf0-2544a7bc4edd"),
	"772Bc13605594Ef788926C0E830Bf19C": text("772bc136-0559-4ef7-8892-6c0e830bf19c"),
	"8117Ae761E984Bd4A0D94E322C38940A": text("8117ae76-1e98-4bd4-a0d9-4e322c38940a"),
	"362Bffab31524B4A808CC4920821A07D": text("362bffab-3152-4b4a-808c-c4920821a07d"),
	"3F7Be1455C5D49DdA45D0D72312Ca34C": text("3f7be145-5c5d-49dd-a45d-0d72312ca34c"),
	a1F9A68C348C4B63A6E8000373C27C44: text("a1f9a68c-348c-4b63-a6e8-000373c27c44"),
	"128868BdA297435BA9B030Ea4C803796": text("128868bd-a297-435b-a9b0-30ea4c803796"),
	de8393D3Dabd42B0891860B2Da38Cacf: text("de8393d3-dabd-42b0-8918-60b2da38cacf"),
	d048212C20B14F46Afc56B9D7Ea96452: text("d048212c-20b1-4f46-afc5-6b9d7ea96452"),
	"786D61E6A0A9425B844C598E830A863F": text("786d61e6-a0a9-425b-844c-598e830a863f"),
	"824E0E5F409041D5953A55E2Cc908Fc2": text("824e0e5f-4090-41d5-953a-55e2cc908fc2"),
	"1A85Da50Bb404D819E857Cb66D1D1299": text("1a85da50-bb40-4d81-9e85-7cb66d1d1299"),
	fd462532E8904708987653B5C1C74F5E: text("fd462532-e890-4708-9876-53b5c1c74f5e"),
	"60C4E2C698324D6092DcF3A3457A103C": text("60c4e2c6-9832-4d60-92dc-f3a3457a103c"),
	eb7C920B1Fd944658F496Bd6F35E2Df8: text("eb7c920b-1fd9-4465-8f49-6bd6f35e2df8"),
	"72B8B18F16C94B2A807ABf7C474Ef0E8": text("72b8b18f-16c9-4b2a-807a-bf7c474ef0e8"),
	"629Ead1D628748C0870EF5389C832Ddc": text("629ead1d-6287-48c0-870e-f5389c832ddc"),
	"6Cefe2F7D5B24301842E955424B938A7": text("6cefe2f7-d5b2-4301-842e-955424b938a7"),
});

export const srp98Ce405613D24C5F89014C6C41A11020InIndustreeDb = industreeDb.table("srp_98ce4056_13d2_4c5f_8901_4c6c41a11020", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"31Dccfa3Eb5046B9Bcaf81F466A771F9": text("31dccfa3-eb50-46b9-bcaf-81f466a771f9"),
	e8De2227F5B8467D9Db2D83D3F91Ab4C: text("e8de2227-f5b8-467d-9db2-d83d3f91ab4c"),
	e4D655F4Decc4173B856A1662B855Db7: text("e4d655f4-decc-4173-b856-a1662b855db7"),
	"0940741B9Deb4Dc389935F06389E7967": text("0940741b-9deb-4dc3-8993-5f06389e7967"),
	"5F890A19797A4910A4AdD1C5F38C2262": text("5f890a19-797a-4910-a4ad-d1c5f38c2262"),
	b3A7262D048748D284Db92560A191Efc: text("b3a7262d-0487-48d2-84db-92560a191efc"),
	caab47F7820C4Be7Aa1B14E9Bc06300D: text("caab47f7-820c-4be7-aa1b-14e9bc06300d"),
	"394F09BcBbb6466FBf023Ef023B80Fac": text("394f09bc-bbb6-466f-bf02-3ef023b80fac"),
	"4Aa689065E5B4A8CA706970Ab14B791E": text("4aa68906-5e5b-4a8c-a706-970ab14b791e"),
	"9B1681B37Ceb4A8E8FccEab908Ae9A23": text("9b1681b3-7ceb-4a8e-8fcc-eab908ae9a23"),
	"35F3Edff942547299554023Cd9A8C612": text("35f3edff-9425-4729-9554-023cd9a8c612"),
	"76Ad506E65374C508D660D252C54495A": text("76ad506e-6537-4c50-8d66-0d252c54495a"),
	"24634Dc0913B4F15B741706243Fbcfc2": text("24634dc0-913b-4f15-b741-706243fbcfc2"),
	e3B2148DCce44F788C25F8065Aadd761: text("e3b2148d-cce4-4f78-8c25-f8065aadd761"),
	daef3E89Ecc7450692A8F25Da4925Bb4: text("daef3e89-ecc7-4506-92a8-f25da4925bb4"),
});

export const srp9B6F39Df48704958Ba4EDefb4D28326AInIndustreeDb = industreeDb.table("srp_9b6f39df_4870_4958_ba4e_defb4d28326a", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	d27596BfA1A9454F8B8AE8053Efaaef7: text("d27596bf-a1a9-454f-8b8a-e8053efaaef7"),
	"920119258Dc74698B9Fb79Fe05B5Bd6E": text("92011925-8dc7-4698-b9fb-79fe05b5bd6e"),
	"1686F79F32Ed4653846CEc6B6B5022Ac": text("1686f79f-32ed-4653-846c-ec6b6b5022ac"),
	b96A6E5F44974A6A8FedD2A17Ae81Bac: text("b96a6e5f-4497-4a6a-8fed-d2a17ae81bac"),
	"22008Bb77B274C10A04CE30Ab4801177": text("22008bb7-7b27-4c10-a04c-e30ab4801177"),
	"49Ed06Ff1Ef84B6F8Cb78Adfacc22553": text("49ed06ff-1ef8-4b6f-8cb7-8adfacc22553"),
	"8Af7283D9Deb4201B14DF038457982Cf": text("8af7283d-9deb-4201-b14d-f038457982cf"),
	c3Ee89A146554Ed889FeE0Ddb02C770A: text("c3ee89a1-4655-4ed8-89fe-e0ddb02c770a"),
	"061010A3C29144CdAd20D37Eac83Ea24": text("061010a3-c291-44cd-ad20-d37eac83ea24"),
	"9Fc0A03437904F3C9026Ac10Fbef332C": text("9fc0a034-3790-4f3c-9026-ac10fbef332c"),
	"284E9605C6054732B153Afd224797571": text("284e9605-c605-4732-b153-afd224797571"),
	"2D5Cd9403B264Ae197B2950274E4A326": text("2d5cd940-3b26-4ae1-97b2-950274e4a326"),
	"848A9E5B06Ed454CAfee5E408E9F1Dae": text("848a9e5b-06ed-454c-afee-5e408e9f1dae"),
	f80Fa340Bf4844878C5B7F787B93Eb6A: text("f80fa340-bf48-4487-8c5b-7f787b93eb6a"),
});

export const srp9Ba9Cff7D95343Cb85F6B58Ce63Bb8B5InIndustreeDb = industreeDb.table("srp_9ba9cff7_d953_43cb_85f6_b58ce63bb8b5", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"6E879E7C909A41DaB114B36E37Ddcb49": text("6e879e7c-909a-41da-b114-b36e37ddcb49"),
	"63Da44748Ee348E0973CFa8Bac52C611": text("63da4474-8ee3-48e0-973c-fa8bac52c611"),
	"19Ca9EdeDbe346Ba88BdE83Ece9F2023": text("19ca9ede-dbe3-46ba-88bd-e83ece9f2023"),
	"4F235021983E43768832B202B3C65F22": text("4f235021-983e-4376-8832-b202b3c65f22"),
	"4D1D01Cc4B824A72B7FaBa5E9F060Dca": text("4d1d01cc-4b82-4a72-b7fa-ba5e9f060dca"),
	b0B63D9B70Bb45CeB655Fd9Da9708A4F: text("b0b63d9b-70bb-45ce-b655-fd9da9708a4f"),
	"46Bd6E0D76Be4917Addb83D9B5Eeb79C": text("46bd6e0d-76be-4917-addb-83d9b5eeb79c"),
	"1A4630DfE15744AdBdf98C7C853D5763": text("1a4630df-e157-44ad-bdf9-8c7c853d5763"),
	"45A07291E5Ed47Da862363E55423Af5B": text("45a07291-e5ed-47da-8623-63e55423af5b"),
	b0C0Fc69623A4563A0C6E48F8Fa28Eba: text("b0c0fc69-623a-4563-a0c6-e48f8fa28eba"),
	"9A6Cd2C5C4C34374Bb27164567130A46": text("9a6cd2c5-c4c3-4374-bb27-164567130a46"),
	ec36E3FeB8B9446CB653E1280E8Ae4Ce: text("ec36e3fe-b8b9-446c-b653-e1280e8ae4ce"),
	"838356A1103B4B32A1C678740Af0Aeb3": text("838356a1-103b-4b32-a1c6-78740af0aeb3"),
	"88C60DfdC76D439CB5Ed71A4C2F76F1C": text("88c60dfd-c76d-439c-b5ed-71a4c2f76f1c"),
});

export const srp9E187524E4E14B0A9B707Ed59B08Fe8FInIndustreeDb = industreeDb.table("srp_9e187524_e4e1_4b0a_9b70_7ed59b08fe8f", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"4Aa5E628Fbff46268790Ec1B198F7D7D": text("4aa5e628-fbff-4626-8790-ec1b198f7d7d"),
	bb5589BaCf6B421EBb8C88Defafc54A7: text("bb5589ba-cf6b-421e-bb8c-88defafc54a7"),
	"30Ed9273Cce24Fbe88Ad7421E386Ac12": text("30ed9273-cce2-4fbe-88ad-7421e386ac12"),
	"00F7De1844B24D44A207C4473Fddcd59": text("00f7de18-44b2-4d44-a207-c4473fddcd59"),
	c8B24Cb6A24A4Fef869E30A18Ed5B8D1: text("c8b24cb6-a24a-4fef-869e-30a18ed5b8d1"),
	"905Ce476Aee743Ed999C3C81D09C9F15": text("905ce476-aee7-43ed-999c-3c81d09c9f15"),
	ca15D359239B465BB363367733Efd72A: text("ca15d359-239b-465b-b363-367733efd72a"),
	"4Cc8201E38244A53A371Ba73F8B15Bd6": text("4cc8201e-3824-4a53-a371-ba73f8b15bd6"),
	"5Ba4A1C143574431Bcc59Ab2874D6D97": text("5ba4a1c1-4357-4431-bcc5-9ab2874d6d97"),
	"5Fc1F277C93C4Fd4BaefCead51Df60F7": text("5fc1f277-c93c-4fd4-baef-cead51df60f7"),
	a2D5Eca38B9E43Ad8E0803A51D46Aaa2: text("a2d5eca3-8b9e-43ad-8e08-03a51d46aaa2"),
	"3Be1Bf43F1B74458845D1C4938B3Ac84": text("3be1bf43-f1b7-4458-845d-1c4938b3ac84"),
	"19102D6BCd0B4D369Fc886Ed80168Ed0": text("19102d6b-cd0b-4d36-9fc8-86ed80168ed0"),
	f653Eb5C15B942028C696778C7758865: text("f653eb5c-15b9-4202-8c69-6778c7758865"),
	"2B88759E8D294AdfBfd9A20Fd2Da72Da": text("2b88759e-8d29-4adf-bfd9-a20fd2da72da"),
	"86012Bba97804Dc49F89947E84F8485F": text("86012bba-9780-4dc4-9f89-947e84f8485f"),
	aa22Dc99F08B4D36A9F27433482Dde5B: text("aa22dc99-f08b-4d36-a9f2-7433482dde5b"),
	"0A5E82A802524Ef2Aff794E8B088A0Cd": text("0a5e82a8-0252-4ef2-aff7-94e8b088a0cd"),
	"0Fb8D1CaC7Ff4A7BBd7DA71Fc8699D44": text("0fb8d1ca-c7ff-4a7b-bd7d-a71fc8699d44"),
	af211Ca873C24E0AB19387Fc079Ecb87: text("af211ca8-73c2-4e0a-b193-87fc079ecb87"),
	"5A3C8E67D9Ef491F8A39265285D184A5": text("5a3c8e67-d9ef-491f-8a39-265285d184a5"),
	"88D54A53Fe1246Eb9D456A0Ce91Ae6Ac": text("88d54a53-fe12-46eb-9d45-6a0ce91ae6ac"),
	"2881A3A9F3Eb41AfA962Cb6Db8E9Fb87": text("2881a3a9-f3eb-41af-a962-cb6db8e9fb87"),
	"3386C6F1B39F4B868A2469D43A73B6C3": text("3386c6f1-b39f-4b86-8a24-69d43a73b6c3"),
	"7Def1F02D21649Dc946EDd7F7D8F2682": text("7def1f02-d216-49dc-946e-dd7f7d8f2682"),
	ef3B9368707C45Ff86B619Deb38Adc42: text("ef3b9368-707c-45ff-86b6-19deb38adc42"),
	fd83523A1962419C9E13C7F5Ec9Bf50C: text("fd83523a-1962-419c-9e13-c7f5ec9bf50c"),
	c8580B442Eb44917A02DC7964399D69F: text("c8580b44-2eb4-4917-a02d-c7964399d69f"),
	"06802E3EAbc348C8A04448C8Ae785E10": text("06802e3e-abc3-48c8-a044-48c8ae785e10"),
	"2Ed706Df8353456E974E7435109F3Abc": text("2ed706df-8353-456e-974e-7435109f3abc"),
});

export const srpA220Abff1A274232Adb1Cd007Ef4F0EeInIndustreeDb = industreeDb.table("srp_a220abff_1a27_4232_adb1_cd007ef4f0ee", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"9C97D791D09E4Bc580DdB2Cfd5F46Ec7": text("9c97d791-d09e-4bc5-80dd-b2cfd5f46ec7"),
	be17276684Fc4A9ABe815Fd05A1Fab8C: text("be172766-84fc-4a9a-be81-5fd05a1fab8c"),
	"502D442726254Fb4A0B504331041A2F4": text("502d4427-2625-4fb4-a0b5-04331041a2f4"),
	"853E0B2544194F4688De114Fd912C139": text("853e0b25-4419-4f46-88de-114fd912c139"),
	"5465Fff69A9E4075Ae4EDd28423Ef49A": text("5465fff6-9a9e-4075-ae4e-dd28423ef49a"),
	"31D8Be3C92E044DbBa5093F807489Ae0": text("31d8be3c-92e0-44db-ba50-93f807489ae0"),
	"2722C7563863465DBcfb0E6Ca9F3Ad13": text("2722c756-3863-465d-bcfb-0e6ca9f3ad13"),
	"9776De4504714A2C81C9Bf2A30F3Bc3B": text("9776de45-0471-4a2c-81c9-bf2a30f3bc3b"),
	"4Edf4B884Ba947E983592919B6723F95": text("4edf4b88-4ba9-47e9-8359-2919b6723f95"),
	"19820151Ede245F68445F72680D926F3": text("19820151-ede2-45f6-8445-f72680d926f3"),
	"28Ef1Bb6Ca1249DcAbe4F441663153Db": text("28ef1bb6-ca12-49dc-abe4-f441663153db"),
	da4D5577A4A74D958E1C4A01981Bc4Ce: text("da4d5577-a4a7-4d95-8e1c-4a01981bc4ce"),
	fbfa0002Cf9649D98Fb520F0Ee5E598F: text("fbfa0002-cf96-49d9-8fb5-20f0ee5e598f"),
	d05D62DaCfe041C9Beb99330Ce964933: text("d05d62da-cfe0-41c9-beb9-9330ce964933"),
	"5Dda9De8D3014A22B81A0488856862C9": text("5dda9de8-d301-4a22-b81a-0488856862c9"),
	"8B529F8339Bb45F7B7226654F9Cebdb5": text("8b529f83-39bb-45f7-b722-6654f9cebdb5"),
	f12C7Dc028Ca47AeA76B206B1860F0E9: text("f12c7dc0-28ca-47ae-a76b-206b1860f0e9"),
	"49F908Fb1Ae542Af97D201151Eeb322F": text("49f908fb-1ae5-42af-97d2-01151eeb322f"),
	"2Eb34432907D4D598B578D7Ed5E6327C": text("2eb34432-907d-4d59-8b57-8d7ed5e6327c"),
	"5F016C264A9F4D578A06E29D3E7F2C72": text("5f016c26-4a9f-4d57-8a06-e29d3e7f2c72"),
	"4997264B1Ebf4D88B17738C62Afb2C98": text("4997264b-1ebf-4d88-b177-38c62afb2c98"),
	a57685FbFcd743F4B7270F6A7A903933: text("a57685fb-fcd7-43f4-b727-0f6a7a903933"),
	b7Bd0C81C5784F2788221Bf0Ba0685Ef: text("b7bd0c81-c578-4f27-8822-1bf0ba0685ef"),
	ca43F3F5Ead64C19B39E7D46A50Ace20: text("ca43f3f5-ead6-4c19-b39e-7d46a50ace20"),
	"25B0Aa37Eacc41B29B0AB871E9851D31": text("25b0aa37-eacc-41b2-9b0a-b871e9851d31"),
});

export const srpA2323A74143B440190F6645450Fc9F3BInIndustreeDb = industreeDb.table("srp_a2323a74_143b_4401_90f6_645450fc9f3b", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	c43B6Aa8F63047Af8Cf06A294A90C3F3: text("c43b6aa8-f630-47af-8cf0-6a294a90c3f3"),
	"1A75273E3E054795A7E7C5Ca6D9C1C9B": text("1a75273e-3e05-4795-a7e7-c5ca6d9c1c9b"),
	fdf69B06823C4454878EEcc0F3E763Fd: text("fdf69b06-823c-4454-878e-ecc0f3e763fd"),
	e8D1D183Db0E4611Bce5F447511A192E: text("e8d1d183-db0e-4611-bce5-f447511a192e"),
	e0280724B21E4C739F0E1Cdef8A62707: text("e0280724-b21e-4c73-9f0e-1cdef8a62707"),
	"9831443E1001406D8309Bf75776Fecc6": text("9831443e-1001-406d-8309-bf75776fecc6"),
	"7989Ff076176412BB85D0A7B338Abe23": text("7989ff07-6176-412b-b85d-0a7b338abe23"),
	b399779B403A4A62Bf1D66C91B0F1301: text("b399779b-403a-4a62-bf1d-66c91b0f1301"),
	"21860E17079E4305814368D4Ce6Ad40C": text("21860e17-079e-4305-8143-68d4ce6ad40c"),
	"2Cd29C320B3D4B8DAb0D69C6Ad4C1058": text("2cd29c32-0b3d-4b8d-ab0d-69c6ad4c1058"),
	"89A56D1BAf794E89B47C9C61Bf030Fa3": text("89a56d1b-af79-4e89-b47c-9c61bf030fa3"),
	"8B8Bc8BcB5F848799Eed1057Be2Defc7": text("8b8bc8bc-b5f8-4879-9eed-1057be2defc7"),
	"010D485372F54D69A0F5B3Fab0D2B9E4": text("010d4853-72f5-4d69-a0f5-b3fab0d2b9e4"),
	"75302Fce3D7543B5Bbcd4Feab2Dd1E9C": text("75302fce-3d75-43b5-bbcd-4feab2dd1e9c"),
	"6D229B70A6544A80B1Cb24100679D4C0": text("6d229b70-a654-4a80-b1cb-24100679d4c0"),
	"68Add6C9E71E4383Aec7698Aafe2319B": text("68add6c9-e71e-4383-aec7-698aafe2319b"),
	"44D9461BF3Db4600A481F80556B15812": text("44d9461b-f3db-4600-a481-f80556b15812"),
	ce127Aa3A23C488E91F1D6C354Da199C: text("ce127aa3-a23c-488e-91f1-d6c354da199c"),
	"571Dce842Af543Ff8F0F8428A182A9Cd": text("571dce84-2af5-43ff-8f0f-8428a182a9cd"),
	"00D51D6AEb484AcbA000107F6E78065E": text("00d51d6a-eb48-4acb-a000-107f6e78065e"),
	"4F16C21079B841868Dde3Baeb120D138": text("4f16c210-79b8-4186-8dde-3baeb120d138"),
	bf433Ee784184F17B1Ca33C614C3C7Bf: text("bf433ee7-8418-4f17-b1ca-33c614c3c7bf"),
	"2A33A5A914974D769F6FF37302Cfc16E": text("2a33a5a9-1497-4d76-9f6f-f37302cfc16e"),
	"19A9Dd62907348D59B920Af15C16Ea0B": text("19a9dd62-9073-48d5-9b92-0af15c16ea0b"),
	b21Bc65F48F04DcaB2F09A8392Aadb31: text("b21bc65f-48f0-4dca-b2f0-9a8392aadb31"),
	ffc817AcA7974883A65E6F266Ad4Be34: text("ffc817ac-a797-4883-a65e-6f266ad4be34"),
	"6Ea365E2Aea04Df594767Dbf3Ab8Bf08": text("6ea365e2-aea0-4df5-9476-7dbf3ab8bf08"),
	db6C88B215A843719B673D8A53C16983: text("db6c88b2-15a8-4371-9b67-3d8a53c16983"),
	c1Ce0071B2C0416681292414Bfe3C063: text("c1ce0071-b2c0-4166-8129-2414bfe3c063"),
	"4A9101C0567E48B5B1Ab508F47D9B9Fa": text("4a9101c0-567e-48b5-b1ab-508f47d9b9fa"),
	a55Ad48D977A4432A5Ef04C00Fd2F9E7: text("a55ad48d-977a-4432-a5ef-04c00fd2f9e7"),
});

export const srpA7D895BdF91C44Bb85EfEd7Bbf0Db76FInIndustreeDb = industreeDb.table("srp_a7d895bd_f91c_44bb_85ef_ed7bbf0db76f", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"42Decb44E75C4A58A47693Ed81686973": text("42decb44-e75c-4a58-a476-93ed81686973"),
	"4C22E1B1Ff054Ac9A7A2C6Ff2B8F6Ef3": text("4c22e1b1-ff05-4ac9-a7a2-c6ff2b8f6ef3"),
	"89B2584E6A554E86A4Fd427Ce52289F2": text("89b2584e-6a55-4e86-a4fd-427ce52289f2"),
	b1701A64C3154Db5930D48203B2047D3: text("b1701a64-c315-4db5-930d-48203b2047d3"),
	"4E78784BBa814804B8657D43B462283A": text("4e78784b-ba81-4804-b865-7d43b462283a"),
	"5E678Fa4Bdfe473A948A5Fe543A38Bfb": text("5e678fa4-bdfe-473a-948a-5fe543a38bfb"),
	fb2B1Ff3Aa5D4678Af32925Bcf2E9532: text("fb2b1ff3-aa5d-4678-af32-925bcf2e9532"),
	"08A24A136C6E4E6F8E3396B04D19Efa0": text("08a24a13-6c6e-4e6f-8e33-96b04d19efa0"),
	"341Df92E77Ab40Ef88C33994B3A74103": text("341df92e-77ab-40ef-88c3-3994b3a74103"),
	c6Fba01528Bf4382957B46914F5C3Bd5: text("c6fba015-28bf-4382-957b-46914f5c3bd5"),
	e8456450Ec1E42239Ebf1E93550Ab339: text("e8456450-ec1e-4223-9ebf-1e93550ab339"),
	"6D0Acabc87244539Ba3DFde1B1618360": text("6d0acabc-8724-4539-ba3d-fde1b1618360"),
	f1A5B1EfBe3942F19Cb42449Ecddd1C1: text("f1a5b1ef-be39-42f1-9cb4-2449ecddd1c1"),
	cf8Bc45A7A52425AAa1537E7836D5D97: text("cf8bc45a-7a52-425a-aa15-37e7836d5d97"),
	"73F9394C6A54436D880301B74Ab3Bd36": text("73f9394c-6a54-436d-8803-01b74ab3bd36"),
	"384Df08C075C4C819335Acf5Cb7Db441": text("384df08c-075c-4c81-9335-acf5cb7db441"),
	a5Cfa67A7E4A49B593A1Bbda01Acb219: text("a5cfa67a-7e4a-49b5-93a1-bbda01acb219"),
	d16D4E832Ca14EdaA449455Ee617C7Ae: text("d16d4e83-2ca1-4eda-a449-455ee617c7ae"),
	"3710F72AD26846B9A05C71B7Fec1189F": text("3710f72a-d268-46b9-a05c-71b7fec1189f"),
	"177E2Ae3E1414C07B7913F8E51D61655": text("177e2ae3-e141-4c07-b791-3f8e51d61655"),
	"25B624C5842F4024AccaA1C76A7A079A": text("25b624c5-842f-4024-acca-a1c76a7a079a"),
	b2Ef3E219B03467480B11De81225964E: text("b2ef3e21-9b03-4674-80b1-1de81225964e"),
	"7F17Da961C254438930B61Cd26D991C9": text("7f17da96-1c25-4438-930b-61cd26d991c9"),
	bb96C426Cfb94D1A80000Cbea46B28Eb: text("bb96c426-cfb9-4d1a-8000-0cbea46b28eb"),
	"1Af478C8Cf78418A83699B3Dadb626B4": text("1af478c8-cf78-418a-8369-9b3dadb626b4"),
	"47884A696581411CB11357A5F610D794": text("47884a69-6581-411c-b113-57a5f610d794"),
	fbe17F553D7A48C695Dd357A95199E8A: text("fbe17f55-3d7a-48c6-95dd-357a95199e8a"),
	cbb96F22Cf544FabB4D6A4E85700C03C: text("cbb96f22-cf54-4fab-b4d6-a4e85700c03c"),
	"89D4Efc4B29E4846Ad024Abf96Cb93C5": text("89d4efc4-b29e-4846-ad02-4abf96cb93c5"),
	"9Cf3Dc4B32F84Dc6Bd2A84Dae9E05F96": text("9cf3dc4b-32f8-4dc6-bd2a-84dae9e05f96"),
	"349E87Df1F7D4019Ab933C2Ead27Adfd": text("349e87df-1f7d-4019-ab93-3c2ead27adfd"),
	"2E2Fe354315442C1Aca75C8Dd03Fd8Ad": text("2e2fe354-3154-42c1-aca7-5c8dd03fd8ad"),
	"8E943778C57E4004Bf8DC1D0C41041Af": text("8e943778-c57e-4004-bf8d-c1d0c41041af"),
	"953051D031Ea4Fe3861FE51Bef15E574": text("953051d0-31ea-4fe3-861f-e51bef15e574"),
	"66Bcce5F9D3047A1A76EBf910372343E": text("66bcce5f-9d30-47a1-a76e-bf910372343e"),
	"2556C47C6Ac64B4B991BBb42511Cf28B": text("2556c47c-6ac6-4b4b-991b-bb42511cf28b"),
	"1E657C4C5A5F49F88523251Ec074E9A3": text("1e657c4c-5a5f-49f8-8523-251ec074e9a3"),
	"5Be94Aec1Ee84117974D9Ccbd504D863": text("5be94aec-1ee8-4117-974d-9ccbd504d863"),
	cf9546FdDfa843B8Ad34B20F51F6D272: text("cf9546fd-dfa8-43b8-ad34-b20f51f6d272"),
	"21Bb4394A5994B4993B12Be7Ab4656Ae": text("21bb4394-a599-4b49-93b1-2be7ab4656ae"),
	fa0Ac33138Fe4E85AbfeEc41Dded3D7C: text("fa0ac331-38fe-4e85-abfe-ec41dded3d7c"),
	d2A2861CCfed4112B255Ce569249C479: text("d2a2861c-cfed-4112-b255-ce569249c479"),
	eee527B3C0E64517B50C0587Cfb1C2Bb: text("eee527b3-c0e6-4517-b50c-0587cfb1c2bb"),
	"27280Eaa36Fd4E35937CA449690B6892": text("27280eaa-36fd-4e35-937c-a449690b6892"),
	fdefe3C17A5B4Bf991B6A02Bed2D4Ab1: text("fdefe3c1-7a5b-4bf9-91b6-a02bed2d4ab1"),
	fbac48286Edc4Ef2AcdcBd92Ca0Cebd5: text("fbac4828-6edc-4ef2-acdc-bd92ca0cebd5"),
	"6Cbf6B3FCdf94596A827461D215E5B9B": text("6cbf6b3f-cdf9-4596-a827-461d215e5b9b"),
	"7B97Da35Ea5F47DfA71DA5C3558B0916": text("7b97da35-ea5f-47df-a71d-a5c3558b0916"),
	"925645CeA1Be4Da3Af93Ef350Ba80192": text("925645ce-a1be-4da3-af93-ef350ba80192"),
	"875A182010De4Cd988B82702E5D0E4E6": text("875a1820-10de-4cd9-88b8-2702e5d0e4e6"),
	"95Fcb420A2D749C39Ca9A11De3159953": text("95fcb420-a2d7-49c3-9ca9-a11de3159953"),
	"7F87Eccd47E740469D0A959963025100": text("7f87eccd-47e7-4046-9d0a-959963025100"),
	"3423D2A8D29D4C02Ace6D9E3E0A47Ecf": text("3423d2a8-d29d-4c02-ace6-d9e3e0a47ecf"),
	"06Add1F3B0124Ea0AacaF43C2Caeb872": text("06add1f3-b012-4ea0-aaca-f43c2caeb872"),
	"7B3E5Fc701864C5384E3A3A214B95Dc0": text("7b3e5fc7-0186-4c53-84e3-a3a214b95dc0"),
});

export const srpAa3C37D41020437EB49F62D064F81056InIndustreeDb = industreeDb.table("srp_aa3c37d4_1020_437e_b49f_62d064f81056", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"81A1F9Cc165642F79167916Aa8765Aa2": text("81a1f9cc-1656-42f7-9167-916aa8765aa2"),
	c8Bf660441A544E5Af2972Bb175Ce307: text("c8bf6604-41a5-44e5-af29-72bb175ce307"),
	"591016998C454287Ada7D0E649A4542F": text("59101699-8c45-4287-ada7-d0e649a4542f"),
	"84Af2A55F1Af4Fb88CbbD268908Edc77": text("84af2a55-f1af-4fb8-8cbb-d268908edc77"),
	ce8Ab24F7B104C3DB0BeDd4890551F16: text("ce8ab24f-7b10-4c3d-b0be-dd4890551f16"),
	dea78Dc473A143D9Bc6101Ca0Eb94D82: text("dea78dc4-73a1-43d9-bc61-01ca0eb94d82"),
	"060Cc6463A374Ec68F416B800A1B2314": text("060cc646-3a37-4ec6-8f41-6b800a1b2314"),
	f307B43C5C834E529C6F1Dd25F3C0004: text("f307b43c-5c83-4e52-9c6f-1dd25f3c0004"),
	"9Ccbaa10238840F1895EF92E5B20D5Fb": text("9ccbaa10-2388-40f1-895e-f92e5b20d5fb"),
	a1Ee78A2731947AeA88BA538161792Ca: text("a1ee78a2-7319-47ae-a88b-a538161792ca"),
	bb24593BCd7142Ba9D95804F12F43B4C: text("bb24593b-cd71-42ba-9d95-804f12f43b4c"),
	a8B154A0E0414A35A2276C20Faad62Ff: text("a8b154a0-e041-4a35-a227-6c20faad62ff"),
	a019Ca337C714Aaf94D97A55Bbf0D451: text("a019ca33-7c71-4aaf-94d9-7a55bbf0d451"),
	"64D831AdDb1440F687D3701137273Bff": text("64d831ad-db14-40f6-87d3-701137273bff"),
	"262Bb332Ae1F486C80Cb80E7A93C8Ca2": text("262bb332-ae1f-486c-80cb-80e7a93c8ca2"),
	"6E115B8F9Fb74A00976AB3469248C209": text("6e115b8f-9fb7-4a00-976a-b3469248c209"),
});

export const srpAaa475EaB7F048DdA5E61F7F513673A1InIndustreeDb = industreeDb.table("srp_aaa475ea_b7f0_48dd_a5e6_1f7f513673a1", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"84B8E1519Dd34A509F183B1Cedd3Ae1C": text("84b8e151-9dd3-4a50-9f18-3b1cedd3ae1c"),
	"8C9D2Dc984Ef49D0Bfe05A6F508Fdcfb": text("8c9d2dc9-84ef-49d0-bfe0-5a6f508fdcfb"),
	"01E5D94869C949008F7E9E7144Fa02B9": text("01e5d948-69c9-4900-8f7e-9e7144fa02b9"),
	ab42296C093248B0B64C8B0776Af2396: text("ab42296c-0932-48b0-b64c-8b0776af2396"),
	"27Eb5045C0F24Be785E46F352781C571": text("27eb5045-c0f2-4be7-85e4-6f352781c571"),
	"4324D998D47B4F7CA40D22586777095C": text("4324d998-d47b-4f7c-a40d-22586777095c"),
	e41737A549534F1389A57D87C4019102: text("e41737a5-4953-4f13-89a5-7d87c4019102"),
	"18Edc77C1Db240C68Ad9F103Ecab3588": text("18edc77c-1db2-40c6-8ad9-f103ecab3588"),
	b497107B5A62469C992D1B9Ad682Fe37: text("b497107b-5a62-469c-992d-1b9ad682fe37"),
	eb5C9408Cc2C442DB447819E21017Ebf: text("eb5c9408-cc2c-442d-b447-819e21017ebf"),
	"051B2424Ef03486FB7E03Abb7608C0D9": text("051b2424-ef03-486f-b7e0-3abb7608c0d9"),
	b1882A34Ab1B49B3845E47E52712Ee06: text("b1882a34-ab1b-49b3-845e-47e52712ee06"),
});

export const srpAc9D332973194F9287E8A5D69Fbb54C8InIndustreeDb = industreeDb.table("srp_ac9d3329_7319_4f92_87e8_a5d69fbb54c8", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	f30De53EE8Cb43D38197F5Ff775B64B5: text("f30de53e-e8cb-43d3-8197-f5ff775b64b5"),
	"7C83709884E04E2E893BEdf11B7739Fc": text("7c837098-84e0-4e2e-893b-edf11b7739fc"),
	"1F1528A7B46740B596Ab912Fe3B04563": text("1f1528a7-b467-40b5-96ab-912fe3b04563"),
	"13823437B08B4990A80EF21D452F19D2": text("13823437-b08b-4990-a80e-f21d452f19d2"),
	bff4D81856E94855A4801Da593180A48: text("bff4d818-56e9-4855-a480-1da593180a48"),
	a99F974C6C604673A98D7Bccff592212: text("a99f974c-6c60-4673-a98d-7bccff592212"),
	fe5Cca21C9D249528AfeEe2Fba4Bff5E: text("fe5cca21-c9d2-4952-8afe-ee2fba4bff5e"),
	cdd7Fdce414842C98821Befa54339E95: text("cdd7fdce-4148-42c9-8821-befa54339e95"),
	"60B9F2F04595403588983Cddc03B50A9": text("60b9f2f0-4595-4035-8898-3cddc03b50a9"),
	cfae67FeA9A14570882BE0F7808710C4: text("cfae67fe-a9a1-4570-882b-e0f7808710c4"),
	"44B484A15Ae9429AB4E25Fb5Ce196411": text("44b484a1-5ae9-429a-b4e2-5fb5ce196411"),
	"75478Fcf1Fb2464099A980C7413B3461": text("75478fcf-1fb2-4640-99a9-80c7413b3461"),
	"9E4E9F68C4074A9BB875A958Ee0674B8": text("9e4e9f68-c407-4a9b-b875-a958ee0674b8"),
	"531Ac9681Afe43Df88717Ab22B2E303D": text("531ac968-1afe-43df-8871-7ab22b2e303d"),
	"4C5A7Dcf5Eaa4B53Aa1DFb1C002Bd27E": text("4c5a7dcf-5eaa-4b53-aa1d-fb1c002bd27e"),
	ec2Fcb417E2F40318727C6B35156A8Ae: text("ec2fcb41-7e2f-4031-8727-c6b35156a8ae"),
	d8801C134C6F46CcA5EeB4D2548F98D4: text("d8801c13-4c6f-46cc-a5ee-b4d2548f98d4"),
	"0374F924F1E642F591BbB518701E9Da7": text("0374f924-f1e6-42f5-91bb-b518701e9da7"),
	"6Adb30382Cab4A66AaafDa049B812F09": text("6adb3038-2cab-4a66-aaaf-da049b812f09"),
});

export const srpAe7Da73B4C8B4796A3F997D25Dab6A65InIndustreeDb = industreeDb.table("srp_ae7da73b_4c8b_4796_a3f9_97d25dab6a65", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	a6Ef2AceF97249F8Bd949Fa76A28De7A: text("a6ef2ace-f972-49f8-bd94-9fa76a28de7a"),
	ca081641D1F1428DA1BeC085104F344D: text("ca081641-d1f1-428d-a1be-c085104f344d"),
	"72302B371Bc542098Fda25925B4Cb986": text("72302b37-1bc5-4209-8fda-25925b4cb986"),
	"8Cabe0297F3C4Ecd9D727F7852C88F67": text("8cabe029-7f3c-4ecd-9d72-7f7852c88f67"),
	"2Ce1A26837384F3C902CDf23A3C8Ee1E": text("2ce1a268-3738-4f3c-902c-df23a3c8ee1e"),
	"2Bddc320194E488282A4C054Fde33534": text("2bddc320-194e-4882-82a4-c054fde33534"),
	"47422A43D28047F8A731783C68B3D513": text("47422a43-d280-47f8-a731-783c68b3d513"),
	"752Ac36B54Fb463AAd34Bcbb1179Dc62": text("752ac36b-54fb-463a-ad34-bcbb1179dc62"),
	"3C4Cb1AaD95A4266Aa7C9F0Af08D3Ba7": text("3c4cb1aa-d95a-4266-aa7c-9f0af08d3ba7"),
	"915Ee8A3C36F49D5A8E2F2F6D763C236": text("915ee8a3-c36f-49d5-a8e2-f2f6d763c236"),
	"461Ee81A8A0F4Ae18B8DE11D7Bcd373F": text("461ee81a-8a0f-4ae1-8b8d-e11d7bcd373f"),
	"78A9B8C5C4Ba4D709Fa4A100C875F121": text("78a9b8c5-c4ba-4d70-9fa4-a100c875f121"),
	a8E7A9EfBe2B4C90Ac49Ff3631C9B066: text("a8e7a9ef-be2b-4c90-ac49-ff3631c9b066"),
	b529E18AF1F242D4A3Ed5D84Fa9B8Ddc: text("b529e18a-f1f2-42d4-a3ed-5d84fa9b8ddc"),
	"7Cc32C4C9Df842419A5A840Ffbedc70D": text("7cc32c4c-9df8-4241-9a5a-840ffbedc70d"),
	"945D07C92141486FA894Dcbf363A4E1B": text("945d07c9-2141-486f-a894-dcbf363a4e1b"),
	b64Baa5E13Bb46248FceE555906D52B9: text("b64baa5e-13bb-4624-8fce-e555906d52b9"),
	db00369328E7413DB59FC569Caf5D7Cb: text("db003693-28e7-413d-b59f-c569caf5d7cb"),
	e0646D1BF6A0455B8FdcFc34A5F0F962: text("e0646d1b-f6a0-455b-8fdc-fc34a5f0f962"),
});

export const srpAebfa25904A24E7B882DEa570A96E710InIndustreeDb = industreeDb.table("srp_aebfa259_04a2_4e7b_882d_ea570a96e710", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	f1Abb10800B043Ab99DeBf6659840Cb6: text("f1abb108-00b0-43ab-99de-bf6659840cb6"),
	a6B9Bbf9D683434DB6E1Afdd92Dd80E0: text("a6b9bbf9-d683-434d-b6e1-afdd92dd80e0"),
	"404D7D46C1C9467CBf5583C86C0A7Da8": text("404d7d46-c1c9-467c-bf55-83c86c0a7da8"),
	"1041Ec63Ec1F4Cf4A3C3595E966E7129": text("1041ec63-ec1f-4cf4-a3c3-595e966e7129"),
	"6E5E609D7F19420B803DC8D355Bcba00": text("6e5e609d-7f19-420b-803d-c8d355bcba00"),
	"55A621A9C4Ea40EcA48F211404E42F7A": text("55a621a9-c4ea-40ec-a48f-211404e42f7a"),
	"73B93Bf80A25493897C128Bacccf4B21": text("73b93bf8-0a25-4938-97c1-28bacccf4b21"),
	"7E95E26CC54846C58581Bb3636E853B7": text("7e95e26c-c548-46c5-8581-bb3636e853b7"),
	c9Fbb74A71F4499497A52E0Ac4D18Aa7: text("c9fbb74a-71f4-4994-97a5-2e0ac4d18aa7"),
	df0Eaa0D024C4Fbe80Cf71C338Fc5048: text("df0eaa0d-024c-4fbe-80cf-71c338fc5048"),
	"8E7C94053D4E4B69A782570E31C7Fb85": text("8e7c9405-3d4e-4b69-a782-570e31c7fb85"),
	"0E7D390ED8454A5AA5B07253504Db7D1": text("0e7d390e-d845-4a5a-a5b0-7253504db7d1"),
	"092B8EbcE4C94E3DBb39843144Cc6121": text("092b8ebc-e4c9-4e3d-bb39-843144cc6121"),
	"18Ecd3D8Fb104F9482FfB95F4B1F552A": text("18ecd3d8-fb10-4f94-82ff-b95f4b1f552a"),
	f80744E4B3Df45Dd9Fa862Ff46Ae0727: text("f80744e4-b3df-45dd-9fa8-62ff46ae0727"),
	ae95F4A9337C4E5C95B638A1C9B45Dda: text("ae95f4a9-337c-4e5c-95b6-38a1c9b45dda"),
	"56557662Ae444Db093B132436A7E2D01": text("56557662-ae44-4db0-93b1-32436a7e2d01"),
	"99Cd751322624E5A9092E40798D10E87": text("99cd7513-2262-4e5a-9092-e40798d10e87"),
	"200279249Ab64942Acee0C0F70A2B598": text("20027924-9ab6-4942-acee-0c0f70a2b598"),
	"457De4FcE0904016Ad8786C0B4624C87": text("457de4fc-e090-4016-ad87-86c0b4624c87"),
});

export const srpB0Ba2D05Dee54F34B510059Ec5995D54InIndustreeDb = industreeDb.table("srp_b0ba2d05_dee5_4f34_b510_059ec5995d54", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"24Dae1AeDb284573Ac3EB32Fb4501Ba1": text("24dae1ae-db28-4573-ac3e-b32fb4501ba1"),
	"89Bb6A94D28540E3Bd36C48592C34Ed5": text("89bb6a94-d285-40e3-bd36-c48592c34ed5"),
	bd38Dd4511Dd48E78Ff29B6Fffc6Ab9E: text("bd38dd45-11dd-48e7-8ff2-9b6fffc6ab9e"),
	"51F818275Ba84Be49D3E361A5A9E9521": text("51f81827-5ba8-4be4-9d3e-361a5a9e9521"),
	b0D889A18F504856B53E4691222678B9: text("b0d889a1-8f50-4856-b53e-4691222678b9"),
	ca966CbeF5De4Eaf8Bae73Fd180Cc8C1: text("ca966cbe-f5de-4eaf-8bae-73fd180cc8c1"),
	"3978A0A32Ce04D81936B5Bd9819Fc3B1": text("3978a0a3-2ce0-4d81-936b-5bd9819fc3b1"),
	a2837F2F758441Cc9Fc4D53D01Fb624F: text("a2837f2f-7584-41cc-9fc4-d53d01fb624f"),
	"2Aac349165D0448A97E676A78F1D69Ca": text("2aac3491-65d0-448a-97e6-76a78f1d69ca"),
	"1A0A926E2E804A28B697F4334Ee029A3": text("1a0a926e-2e80-4a28-b697-f4334ee029a3"),
	dbfe457D5Fd84046Bc9D75B4Fe30B8D5: text("dbfe457d-5fd8-4046-bc9d-75b4fe30b8d5"),
	"23546Eb10C604F28A6224546D6Fc7256": text("23546eb1-0c60-4f28-a622-4546d6fc7256"),
	c8B16F15Ae9045B593CdA1Ecf2365E25: text("c8b16f15-ae90-45b5-93cd-a1ecf2365e25"),
	"932571DdBd85404899B5773Afb1B61Fc": text("932571dd-bd85-4048-99b5-773afb1b61fc"),
	"626Ea2B75B3E40D185D2Acce84B9A2F9": text("626ea2b7-5b3e-40d1-85d2-acce84b9a2f9"),
	e61D66C34061429394C86Ed8B642C741: text("e61d66c3-4061-4293-94c8-6ed8b642c741"),
	f4E86B20941B4F20A987E2E79C034C05: text("f4e86b20-941b-4f20-a987-e2e79c034c05"),
	"81Cc2Ef1A4264AdeBde4528A46B5D2F4": text("81cc2ef1-a426-4ade-bde4-528a46b5d2f4"),
	"7Efb528D3A7A420E95608Acba17C12Bc": text("7efb528d-3a7a-420e-9560-8acba17c12bc"),
	"10Cac70CDd91463DB819Fe4Ef774E2Fa": text("10cac70c-dd91-463d-b819-fe4ef774e2fa"),
	"204Ef14BE54945638Ffc971E0A7F10D0": text("204ef14b-e549-4563-8ffc-971e0a7f10d0"),
	d8F98D53D9794416Be8780C739B3Daa6: text("d8f98d53-d979-4416-be87-80c739b3daa6"),
	"2327C280697447A7Be9C6Fd73739Feef": text("2327c280-6974-47a7-be9c-6fd73739feef"),
	cc5952638Aa74B4880BaFb7370Af658B: text("cc595263-8aa7-4b48-80ba-fb7370af658b"),
	e595F26AE4E44E61B50E876Aed303861: text("e595f26a-e4e4-4e61-b50e-876aed303861"),
	"0E0313C49Ab241C39234Fbd35742Bced": text("0e0313c4-9ab2-41c3-9234-fbd35742bced"),
	"1Df61719Be6846AdAa1338B1C7Fb5F06": text("1df61719-be68-46ad-aa13-38b1c7fb5f06"),
	"5Fae2B4A06434Cb3987E872Bbe1F1Ee3": text("5fae2b4a-0643-4cb3-987e-872bbe1f1ee3"),
	c77988D23C3E47AcA4E82Cb83E41Fe48: text("c77988d2-3c3e-47ac-a4e8-2cb83e41fe48"),
	"60B9Fa8E08524C9BBa2B075B37603C95": text("60b9fa8e-0852-4c9b-ba2b-075b37603c95"),
	"0420B5D06Bdb491E86621E268Ab9Cb69": text("0420b5d0-6bdb-491e-8662-1e268ab9cb69"),
	"446Fab428F4B48D79Eb30A6Bcdcabb9A": text("446fab42-8f4b-48d7-9eb3-0a6bcdcabb9a"),
	"12B48F294Cd2401886Cd6Efb21F47E71": text("12b48f29-4cd2-4018-86cd-6efb21f47e71"),
	"7933Dbd8C76F4B449Eaf25C1B618A614": text("7933dbd8-c76f-4b44-9eaf-25c1b618a614"),
	"5Bb0B7852Fd14EacAe1A0C433C102E49": text("5bb0b785-2fd1-4eac-ae1a-0c433c102e49"),
	"2E3Cce49Ccf94E4D9F9EEc7Fd5F44D24": text("2e3cce49-ccf9-4e4d-9f9e-ec7fd5f44d24"),
	"9D05F3Ee5C0E4766B82E0F132Bc9Caaf": text("9d05f3ee-5c0e-4766-b82e-0f132bc9caaf"),
	"3F0Dcd6797Ea416496C6A1942F0Fd8D8": text("3f0dcd67-97ea-4164-96c6-a1942f0fd8d8"),
	f35Dfa30Cdc8433D9B22Cf1Fcf31Dc66: text("f35dfa30-cdc8-433d-9b22-cf1fcf31dc66"),
	"6Bf83A5D81614133B8BaBbfd21F8E7B2": text("6bf83a5d-8161-4133-b8ba-bbfd21f8e7b2"),
	"2Ac14216462743239301Ee9E3Ce29015": text("2ac14216-4627-4323-9301-ee9e3ce29015"),
	"8A5Fde400D904E1A915E7205F9547854": text("8a5fde40-0d90-4e1a-915e-7205f9547854"),
	"737E8D6B46A34B9D924081B4Bcd7Ebd0": text("737e8d6b-46a3-4b9d-9240-81b4bcd7ebd0"),
	"4F33Abf638294A64Aab3056513D171C7": text("4f33abf6-3829-4a64-aab3-056513d171c7"),
	"75Aa62A0594C4289907AB575D3626Db4": text("75aa62a0-594c-4289-907a-b575d3626db4"),
});

export const srpB175C2B137534Ffc85F6D0Aea0F3F769InIndustreeDb = industreeDb.table("srp_b175c2b1_3753_4ffc_85f6_d0aea0f3f769", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"5Ed333E685E04A9CB8Fa68079E581113": text("5ed333e6-85e0-4a9c-b8fa-68079e581113"),
	"284Aa88A754B42EaA59286B1Bc481B6B": text("284aa88a-754b-42ea-a592-86b1bc481b6b"),
	b1Cb4893Bb2942A4B8A65725E132D983: text("b1cb4893-bb29-42a4-b8a6-5725e132d983"),
	"675E2F6E114946B3B5815Cf97D7A2783": text("675e2f6e-1149-46b3-b581-5cf97d7a2783"),
	"13F054AfAf434Ba2801D948B78B34515": text("13f054af-af43-4ba2-801d-948b78b34515"),
	caecee23193647Bb91FeC97F2266Fd16: text("caecee23-1936-47bb-91fe-c97f2266fd16"),
	"293Bb20CF022438CA78AD038A5B87B49": text("293bb20c-f022-438c-a78a-d038a5b87b49"),
	"2C3Ab01F953D4Fe0B6A6Bee1127D2Ca3": text("2c3ab01f-953d-4fe0-b6a6-bee1127d2ca3"),
	"5Edf9FedAa7D4C0988345346B60Fa099": text("5edf9fed-aa7d-4c09-8834-5346b60fa099"),
	d8335B3AC8304Bcc88031651039Fe5D6: text("d8335b3a-c830-4bcc-8803-1651039fe5d6"),
	"5Ce4103978364B889F4901607Acf36A2": text("5ce41039-7836-4b88-9f49-01607acf36a2"),
	c3E8Cb37Bacd41Ae9078E263216A658A: text("c3e8cb37-bacd-41ae-9078-e263216a658a"),
	"92Da5Bc0691844DcBe7AD65118793Abb": text("92da5bc0-6918-44dc-be7a-d65118793abb"),
});

export const srpB578D185Cdbd4E38B59CC3780Bf96442InIndustreeDb = industreeDb.table("srp_b578d185_cdbd_4e38_b59c_c3780bf96442", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	b26Eb90ECf824657A062Cb69A73Fbb60: text("b26eb90e-cf82-4657-a062-cb69a73fbb60"),
	ec106B320E094156Bfb58C418796Ccd1: text("ec106b32-0e09-4156-bfb5-8c418796ccd1"),
	"7Ed69A01D621482CB6B195Bdb2A4Ea19": text("7ed69a01-d621-482c-b6b1-95bdb2a4ea19"),
	"8Eff41369C9140479596670C1D66A78A": text("8eff4136-9c91-4047-9596-670c1d66a78a"),
	"1C3A78A189B0499A8D3D33C365D579E4": text("1c3a78a1-89b0-499a-8d3d-33c365d579e4"),
	"46Fed0FcB6Ac4586A40F430D3C6D38Ef": text("46fed0fc-b6ac-4586-a40f-430d3c6d38ef"),
	"9Eef2552B4464547A79628Fa9Cfe4374": text("9eef2552-b446-4547-a796-28fa9cfe4374"),
	"6Ac81Cc427A24C9DBe6F6611D14C5586": text("6ac81cc4-27a2-4c9d-be6f-6611d14c5586"),
	ce94868DF00F40C8A87922D9A82C50F8: text("ce94868d-f00f-40c8-a879-22d9a82c50f8"),
	e1866383710C4B32A022Ef51623Ed2Aa: text("e1866383-710c-4b32-a022-ef51623ed2aa"),
	"50Dc47833955438DB2EdB46F009A4036": text("50dc4783-3955-438d-b2ed-b46f009a4036"),
	"44E5C6C4A25944Bd87EaF868A0B71F77": text("44e5c6c4-a259-44bd-87ea-f868a0b71f77"),
	"472B9Af57E9F4D5FB1A6D86560E15623": text("472b9af5-7e9f-4d5f-b1a6-d86560e15623"),
	aa696A63992A4D389009E6B0Ad8Ba029: text("aa696a63-992a-4d38-9009-e6b0ad8ba029"),
	"2D7D6Fe5B7034D1D96C732Cf1Ae8Ee9E": text("2d7d6fe5-b703-4d1d-96c7-32cf1ae8ee9e"),
	a11Ab41AC17F487C86B22A45C9D75A63: text("a11ab41a-c17f-487c-86b2-2a45c9d75a63"),
	"656D42B704E9418EB849Ab691D596133": text("656d42b7-04e9-418e-b849-ab691d596133"),
	"738886Bd0Ba447B5A8Ed397F739E3D79": text("738886bd-0ba4-47b5-a8ed-397f739e3d79"),
	e6Ce05026B75485E902CF4886F110F68: text("e6ce0502-6b75-485e-902c-f4886f110f68"),
	"32Add02DA8Ef48A490A57E3A7C1B8C1D": text("32add02d-a8ef-48a4-90a5-7e3a7c1b8c1d"),
	f1Bd563D89De4D1CA8D9C895Cbdf72A5: text("f1bd563d-89de-4d1c-a8d9-c895cbdf72a5"),
	e257FafcC83F49269Ede2Fd2C6Bbb3Fe: text("e257fafc-c83f-4926-9ede-2fd2c6bbb3fe"),
	f571991F04E34D0C9Da2Ee31629Bdd09: text("f571991f-04e3-4d0c-9da2-ee31629bdd09"),
	d0B4B1Ae61Eb46D2A474B5Ca3109Cab6: text("d0b4b1ae-61eb-46d2-a474-b5ca3109cab6"),
});

export const srpB5Dd6E7D14E149F4B221Ccbd41B05367InIndustreeDb = industreeDb.table("srp_b5dd6e7d_14e1_49f4_b221_ccbd41b05367", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	cb20F4Ce97Ad4D7DB14E0A3Db739C461: text("cb20f4ce-97ad-4d7d-b14e-0a3db739c461"),
	"002Df42C76E64D3BB59CC0Daf29Fa6Aa": text("002df42c-76e6-4d3b-b59c-c0daf29fa6aa"),
	b8B01B633Ad142648E43356B1Bc43A77: text("b8b01b63-3ad1-4264-8e43-356b1bc43a77"),
	"9Eac1E9C035E4Ed1852081F1C3Bbd7E3": text("9eac1e9c-035e-4ed1-8520-81f1c3bbd7e3"),
	dd0966D52Bc9409189DbCae7Aef11C55: text("dd0966d5-2bc9-4091-89db-cae7aef11c55"),
	b601B0B3D2024E3B8E0054E8633929F4: text("b601b0b3-d202-4e3b-8e00-54e8633929f4"),
	"3Ff15F59339549B992D3Af6537Bcbfd4": text("3ff15f59-3395-49b9-92d3-af6537bcbfd4"),
	e04504883A7A479996B0Bad4B7A0F4E2: text("e0450488-3a7a-4799-96b0-bad4b7a0f4e2"),
	d16053C8B9324Db7A2623B1558E9D34E: text("d16053c8-b932-4db7-a262-3b1558e9d34e"),
	e0Ef2Dc742Ed498180Ea2Cf8Eb48C13D: text("e0ef2dc7-42ed-4981-80ea-2cf8eb48c13d"),
	b81B74FbB2E34992Bebb1Edc15C82577: text("b81b74fb-b2e3-4992-bebb-1edc15c82577"),
	"515Dfd33887F46FdBc79Ec44Dc58D10B": text("515dfd33-887f-46fd-bc79-ec44dc58d10b"),
	f5459Da04Fac4Bc5A9Ff3E2378037814: text("f5459da0-4fac-4bc5-a9ff-3e2378037814"),
	d4153CadB6864750Aa0EEaac45Fe2C5A: text("d4153cad-b686-4750-aa0e-eaac45fe2c5a"),
	"623Fdb4B7B4546B180A9E1586149Ac66": text("623fdb4b-7b45-46b1-80a9-e1586149ac66"),
	"5D456Aec7839427BAe8D3Fd7C38Feece": text("5d456aec-7839-427b-ae8d-3fd7c38feece"),
});

export const srpB782963FD04F4895B20515137Ea67A5DInIndustreeDb = industreeDb.table("srp_b782963f_d04f_4895_b205_15137ea67a5d", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	f9222D00Ce9745609B6E5Bc7151B063F: text("f9222d00-ce97-4560-9b6e-5bc7151b063f"),
	c53125A577Cc426F815D478A5F36B62D: text("c53125a5-77cc-426f-815d-478a5f36b62d"),
	ce1160E482304491A4F8F918A755B44F: text("ce1160e4-8230-4491-a4f8-f918a755b44f"),
	"71Da647F393F4Ec6Ba216Cfb318C6Eec": text("71da647f-393f-4ec6-ba21-6cfb318c6eec"),
	"3B5B8E34A13244F794021E16D6Ad7673": text("3b5b8e34-a132-44f7-9402-1e16d6ad7673"),
	"854E1482C44B4D8A8E8A0Cef8Ab43B8A": text("854e1482-c44b-4d8a-8e8a-0cef8ab43b8a"),
	"2Bcd5A05E5F34Ead9Eb1361824B02413": text("2bcd5a05-e5f3-4ead-9eb1-361824b02413"),
	b203B1A3833345EcAe6023A1Cacf8031: text("b203b1a3-8333-45ec-ae60-23a1cacf8031"),
	"6C56Ed8640C14E8CAef0231Ac5977E61": text("6c56ed86-40c1-4e8c-aef0-231ac5977e61"),
	"27Dc5B88Bbdb448A8Fa79C1D7D997Fb5": text("27dc5b88-bbdb-448a-8fa7-9c1d7d997fb5"),
	"5288721CC76E4C38A070Cd0B31B1Fc2A": text("5288721c-c76e-4c38-a070-cd0b31b1fc2a"),
	a9B10D62D27A401ABee9Ef6C8D39D40E: text("a9b10d62-d27a-401a-bee9-ef6c8d39d40e"),
	"4A0Fca1B01Ce4F9A9671537614410F17": text("4a0fca1b-01ce-4f9a-9671-537614410f17"),
	"034270724F0243C9Bb8439A9691B5F38": text("03427072-4f02-43c9-bb84-39a9691b5f38"),
	bb21C696500243789716D071D1B26Cab: text("bb21c696-5002-4378-9716-d071d1b26cab"),
	a952782048Fb44C5A98FA604A6F023Fb: text("a9527820-48fb-44c5-a98f-a604a6f023fb"),
	"348D77D0520047E782045893Da57671C": text("348d77d0-5200-47e7-8204-5893da57671c"),
	"4A27D609641A4Add85705F7D2D4664C8": text("4a27d609-641a-4add-8570-5f7d2d4664c8"),
	e15F01F6B8Cb45BfA9556F7634F9912E: text("e15f01f6-b8cb-45bf-a955-6f7634f9912e"),
	ff2A9F16B2674A9AB6Ed440841281Cc7: text("ff2a9f16-b267-4a9a-b6ed-440841281cc7"),
	a5Deb727C2Fd4D4FB48F46783D928C20: text("a5deb727-c2fd-4d4f-b48f-46783d928c20"),
	ee9C5Fb009524455B034C3F12834E6E7: text("ee9c5fb0-0952-4455-b034-c3f12834e6e7"),
	e1956Dc7Ee26477B97A86Be547460A95: text("e1956dc7-ee26-477b-97a8-6be547460a95"),
	"0E1D7C25E64A469DA8F2857B3D02F187": text("0e1d7c25-e64a-469d-a8f2-857b3d02f187"),
	d56B73970B3E483DB10880Ae35C5Aab2: text("d56b7397-0b3e-483d-b108-80ae35c5aab2"),
	"05439750Cc6C44CdA71EC4F72F17B1E1": text("05439750-cc6c-44cd-a71e-c4f72f17b1e1"),
	"62Dc1D7B2759470FAc8403B354158C9A": text("62dc1d7b-2759-470f-ac84-03b354158c9a"),
	ad0C92D555E8464EB837B2Eb21E90A8F: text("ad0c92d5-55e8-464e-b837-b2eb21e90a8f"),
	"8002Db05A1A14Af7B9BfAa16479B6226": text("8002db05-a1a1-4af7-b9bf-aa16479b6226"),
	aa6Ddff773974Da7A390Ab4565Ddee55: text("aa6ddff7-7397-4da7-a390-ab4565ddee55"),
	"0Cacb64A4C344C66B2Da8B28A434F11A": text("0cacb64a-4c34-4c66-b2da-8b28a434f11a"),
	fec7924A039B4E55Aaa455D6Fc3601C2: text("fec7924a-039b-4e55-aaa4-55d6fc3601c2"),
	ca9A9Fe7Ea794Fd3Bf27C48B7D5804Ba: text("ca9a9fe7-ea79-4fd3-bf27-c48b7d5804ba"),
	"19F910E1Acc74E0098B85Dbd7290857F": text("19f910e1-acc7-4e00-98b8-5dbd7290857f"),
	"2B1B084715D04D03A3B4Bd666Cdb1Aae": text("2b1b0847-15d0-4d03-a3b4-bd666cdb1aae"),
	"2833609587C74D46B87BFd528C069B94": text("28336095-87c7-4d46-b87b-fd528c069b94"),
	aa4Bccbc6A6F49C4A778A159E4Becdf0: text("aa4bccbc-6a6f-49c4-a778-a159e4becdf0"),
	"83Fc954E29Fc4394Bba90C1B4D051273": text("83fc954e-29fc-4394-bba9-0c1b4d051273"),
	"7Dd7285BC9Ec4B69A5Ea9E90F17Aadb4": text("7dd7285b-c9ec-4b69-a5ea-9e90f17aadb4"),
	"2069055CB4194D78974C456Fb0D0B2E7": text("2069055c-b419-4d78-974c-456fb0d0b2e7"),
	"1A29E7646B2A4942B1811591731Cf209": text("1a29e764-6b2a-4942-b181-1591731cf209"),
	"1F409A144Fd441D289120C1393D94E58": text("1f409a14-4fd4-41d2-8912-0c1393d94e58"),
	f904B894692547449A02A4Cc1A0B7D27: text("f904b894-6925-4744-9a02-a4cc1a0b7d27"),
	ccca4A64De994969956F1D6434576Cbc: text("ccca4a64-de99-4969-956f-1d6434576cbc"),
	ebb987B7E3Ec4287B079E109310F3614: text("ebb987b7-e3ec-4287-b079-e109310f3614"),
	ac857CdeEf1D4Fe1A22A8784C9A66E3E: text("ac857cde-ef1d-4fe1-a22a-8784c9a66e3e"),
	ce1E3A5015974022B81D8Cff9F2F4189: text("ce1e3a50-1597-4022-b81d-8cff9f2f4189"),
	"2E224Fcf1F734C47Bfca4C01E31A402E": text("2e224fcf-1f73-4c47-bfca-4c01e31a402e"),
	"22A7B369583B46F6838AE9Bfe0078E25": text("22a7b369-583b-46f6-838a-e9bfe0078e25"),
	"72A7Bb4C020C4F5A80E5A20Cc0A37865": text("72a7bb4c-020c-4f5a-80e5-a20cc0a37865"),
	"4202Df7438E5471A910FF7607E50Efb5": text("4202df74-38e5-471a-910f-f7607e50efb5"),
	"12C7Cc492A1E41829414Bc2374993501": text("12c7cc49-2a1e-4182-9414-bc2374993501"),
	"7B0F4E92E13341D9Abbd64C19B3Ebafa": text("7b0f4e92-e133-41d9-abbd-64c19b3ebafa"),
	"459Afed30F334A16Bc4F6010E3F19387": text("459afed3-0f33-4a16-bc4f-6010e3f19387"),
	ed907C7BCea54Bdb8547B071368Ecc32: text("ed907c7b-cea5-4bdb-8547-b071368ecc32"),
	a0Dd25Ce94Bf47C8898E66B5Bfee6D3A: text("a0dd25ce-94bf-47c8-898e-66b5bfee6d3a"),
	af3192E673A741509184311C587B89C7: text("af3192e6-73a7-4150-9184-311c587b89c7"),
	"8E00684777Cf490FA4Ee85D767F3B6Cd": text("8e006847-77cf-490f-a4ee-85d767f3b6cd"),
	"1Efb0E336A8742DfA4D9D398A90C7389": text("1efb0e33-6a87-42df-a4d9-d398a90c7389"),
	"41C0D5E27D2242D484D6422383C04Fe8": text("41c0d5e2-7d22-42d4-84d6-422383c04fe8"),
	"080F2Cb0Efaa45A9B2A041Ae2B236753": text("080f2cb0-efaa-45a9-b2a0-41ae2b236753"),
});

export const srpB99B39C8F16B46F0B2Fc3E0Ffc3E1A4DInIndustreeDb = industreeDb.table("srp_b99b39c8_f16b_46f0_b2fc_3e0ffc3e1a4d", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	ed9D770D45F840Bc818D41F57Ea3Faee: text("ed9d770d-45f8-40bc-818d-41f57ea3faee"),
	"8D8A746BF9Ac472BA2DbAbb45A47102C": text("8d8a746b-f9ac-472b-a2db-abb45a47102c"),
	fb30178EF53340CbAa071B54677Bd421: text("fb30178e-f533-40cb-aa07-1b54677bd421"),
	af5B584123A84419Ad5FC582Bfc5B67E: text("af5b5841-23a8-4419-ad5f-c582bfc5b67e"),
	"013608Df00D340A58F1B4A9D3F99F681": text("013608df-00d3-40a5-8f1b-4a9d3f99f681"),
	"2A5E0E52C6Bc468F8A8C8Fe9D87E964E": text("2a5e0e52-c6bc-468f-8a8c-8fe9d87e964e"),
	fb1E8479549348278Ac05A2229D0E1Fc: text("fb1e8479-5493-4827-8ac0-5a2229d0e1fc"),
	ff8576E2C97F45928973785Df8F5C896: text("ff8576e2-c97f-4592-8973-785df8f5c896"),
	"6Fd51961Bfcf4949B4C3B77517Ba660A": text("6fd51961-bfcf-4949-b4c3-b77517ba660a"),
	"018F646537B24C039864515D9419Ccd6": text("018f6465-37b2-4c03-9864-515d9419ccd6"),
	"015B2E317Bfc4566B6C43083679F2A27": text("015b2e31-7bfc-4566-b6c4-3083679f2a27"),
	"965566A19E8B4B5BB35D29905E5A3A95": text("965566a1-9e8b-4b5b-b35d-29905e5a3a95"),
	"58B99Ab5F7F947F3A9D028797Dc20D2C": text("58b99ab5-f7f9-47f3-a9d0-28797dc20d2c"),
	bcf6Ea3E49644Eaa9Dd63Ae4Fa13D954: text("bcf6ea3e-4964-4eaa-9dd6-3ae4fa13d954"),
	eb2D0403E40E4816Ad1E3960Bd3A7C50: text("eb2d0403-e40e-4816-ad1e-3960bd3a7c50"),
	c7Bb0De7B16548E99C175Ac4774926E6: text("c7bb0de7-b165-48e9-9c17-5ac4774926e6"),
	"8D1C57CaBdc8493CB8BaC4F597Ea763B": text("8d1c57ca-bdc8-493c-b8ba-c4f597ea763b"),
	a40Bd74FC7D94D858Bc4661Abf4Bcfbc: text("a40bd74f-c7d9-4d85-8bc4-661abf4bcfbc"),
	efed28D10C38478BBa403Ee0E6319A76: text("efed28d1-0c38-478b-ba40-3ee0e6319a76"),
	"0380Caa6C56E446589Ae7Ea427B528A4": text("0380caa6-c56e-4465-89ae-7ea427b528a4"),
	"1C080Dac89214266B3F4Aec8655528Af": text("1c080dac-8921-4266-b3f4-aec8655528af"),
	eecc17Fc21564D608D2F3Bb0D4Aa6Eb4: text("eecc17fc-2156-4d60-8d2f-3bb0d4aa6eb4"),
	"1B1Af527261B48EfBb8DB8611145Cf2A": text("1b1af527-261b-48ef-bb8d-b8611145cf2a"),
	"7B683Cd042634D29Afed584D5A1093B1": text("7b683cd0-4263-4d29-afed-584d5a1093b1"),
	de4B12B77E774441B62BC6A861299Caf: text("de4b12b7-7e77-4441-b62b-c6a861299caf"),
	e373Bd5E5Fef4Ddb9887B22565996307: text("e373bd5e-5fef-4ddb-9887-b22565996307"),
	c0525Abe46014D158Eaa87Ea016C0345: text("c0525abe-4601-4d15-8eaa-87ea016c0345"),
	"09408Cfa94244Ac88Ea4952893F472E6": text("09408cfa-9424-4ac8-8ea4-952893f472e6"),
});

export const srpBa8260C0A4144Aa8811F12Ba32021807InIndustreeDb = industreeDb.table("srp_ba8260c0_a414_4aa8_811f_12ba32021807", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"07735745Bbe84097A2427866Fdb76E11": text("07735745-bbe8-4097-a242-7866fdb76e11"),
	"5De2A45FFd7442Ca88678Fda90A1C67B": text("5de2a45f-fd74-42ca-8867-8fda90a1c67b"),
	dd78F3Ba4Ddb42Fc84A981F250D6Dbd2: text("dd78f3ba-4ddb-42fc-84a9-81f250d6dbd2"),
	a127Ffc669D84785B9DfCfd3Db02Eee2: text("a127ffc6-69d8-4785-b9df-cfd3db02eee2"),
	"67A3E342913841969A9BA82Abeda8150": text("67a3e342-9138-4196-9a9b-a82abeda8150"),
	a9Eac6282074494797E4D66693D526F0: text("a9eac628-2074-4947-97e4-d66693d526f0"),
	"3Dc0F63059B94D90A0554D23Fd47B94B": text("3dc0f630-59b9-4d90-a055-4d23fd47b94b"),
	b18F22A6D50145D295881Ab24Ae89835: text("b18f22a6-d501-45d2-9588-1ab24ae89835"),
	"75Ee1Ccd1C4045E889C024F1E966B14A": text("75ee1ccd-1c40-45e8-89c0-24f1e966b14a"),
	c16Ea44270404Cc48C20Fcb52F1755Bd: text("c16ea442-7040-4cc4-8c20-fcb52f1755bd"),
	"79209A20D3C544AaAb8B76D43044C6Ec": text("79209a20-d3c5-44aa-ab8b-76d43044c6ec"),
	c8828B3C847C467AB9E9C844087Fdc7B: text("c8828b3c-847c-467a-b9e9-c844087fdc7b"),
	d4F3D37FCa7D4E0EB7A5Ff668F649276: text("d4f3d37f-ca7d-4e0e-b7a5-ff668f649276"),
	"5907Cc8EE4E34271A40B2329D969739F": text("5907cc8e-e4e3-4271-a40b-2329d969739f"),
	"2B37D326Af964E7BBe4F387Fce390678": text("2b37d326-af96-4e7b-be4f-387fce390678"),
	"72Edeb90C3684C449E72016Eb8505267": text("72edeb90-c368-4c44-9e72-016eb8505267"),
	da158906F6964Ab99225612680D659D2: text("da158906-f696-4ab9-9225-612680d659d2"),
	b2A8D6B2A1E2455C853A6A3B45E7E7E0: text("b2a8d6b2-a1e2-455c-853a-6a3b45e7e7e0"),
	ffb7E2010B004154Aa232B88Fb1C0884: text("ffb7e201-0b00-4154-aa23-2b88fb1c0884"),
	"111D1Ee71812407AA3B5A8A2F74Cafe3": text("111d1ee7-1812-407a-a3b5-a8a2f74cafe3"),
	"08Af59891646449AA3Ac9E83Ada4770E": text("08af5989-1646-449a-a3ac-9e83ada4770e"),
	be3D109A368243F3A26FE590E625465F: text("be3d109a-3682-43f3-a26f-e590e625465f"),
	"8Dc8E73386Bf4Bbd9E20B69D59333F1E": text("8dc8e733-86bf-4bbd-9e20-b69d59333f1e"),
	"656Fd11BF9554Bd1B2980A5D60220E0A": text("656fd11b-f955-4bd1-b298-0a5d60220e0a"),
	"8F56948BE9414EddBc3E3Bced395B8C9": text("8f56948b-e941-4edd-bc3e-3bced395b8c9"),
});

export const srpBbb603877251484794E90F84Ac510342InIndustreeDb = industreeDb.table("srp_bbb60387_7251_4847_94e9_0f84ac510342", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"65Eeefc3193240C88Fb29F8A5Fab84C0": text("65eeefc3-1932-40c8-8fb2-9f8a5fab84c0"),
	"66526D19532740A3B18F342472670556": text("66526d19-5327-40a3-b18f-342472670556"),
	"9Ddd2004Bb66499C830BA437F59B41Ac": text("9ddd2004-bb66-499c-830b-a437f59b41ac"),
	c6453C4476064C69A02389Cd87B0E6A9: text("c6453c44-7606-4c69-a023-89cd87b0e6a9"),
	"2A82Efb9A33F4Dd5B239140B43Dfb62D": text("2a82efb9-a33f-4dd5-b239-140b43dfb62d"),
	f4806644C1134084A377Fac7Fcb3804F: text("f4806644-c113-4084-a377-fac7fcb3804f"),
	"83A09Caf1D9F4C279Cd0B4Fd48A6Bc94": text("83a09caf-1d9f-4c27-9cd0-b4fd48a6bc94"),
	b191Aaec28F240B88Ad5D3Eabd79250B: text("b191aaec-28f2-40b8-8ad5-d3eabd79250b"),
	dd5Efcff20A74C4EBa5563986Cea217E: text("dd5efcff-20a7-4c4e-ba55-63986cea217e"),
	"2B97A745E2634897A0644Dc3De3F66F2": text("2b97a745-e263-4897-a064-4dc3de3f66f2"),
	"4F5308BeE4F240Cd9F9CBb4C9C65A041": text("4f5308be-e4f2-40cd-9f9c-bb4c9c65a041"),
});

export const srpBc361Dc45F054A33Bfe2A73B673Fbf00InIndustreeDb = industreeDb.table("srp_bc361dc4_5f05_4a33_bfe2_a73b673fbf00", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"1180D9Bc1F4A489B8A6D1A566B2Eda89": text("1180d9bc-1f4a-489b-8a6d-1a566b2eda89"),
	c6B952BcF44D4Aa98030B767Ba47Dac0: text("c6b952bc-f44d-4aa9-8030-b767ba47dac0"),
	"4431E831600041C9Ac8A3986620F2Cab": text("4431e831-6000-41c9-ac8a-3986620f2cab"),
	"9C8B3745Efcc45F197F473E023795A3F": text("9c8b3745-efcc-45f1-97f4-73e023795a3f"),
	"25Bf2B2C575447619817C4A9Ec714660": text("25bf2b2c-5754-4761-9817-c4a9ec714660"),
});

export const srpBc383715Eece4590Bc0FEe34171Beec0InIndustreeDb = industreeDb.table("srp_bc383715_eece_4590_bc0f_ee34171beec0", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	c24Fa60C886841D7A44027Accc3F5Dc7: text("c24fa60c-8868-41d7-a440-27accc3f5dc7"),
	"556Df4C6E35F4308A12EF9A8Adadffa2": text("556df4c6-e35f-4308-a12e-f9a8adadffa2"),
	a31B781A65E74C4CBaf155Bff866843F: text("a31b781a-65e7-4c4c-baf1-55bff866843f"),
	ff236B0A34Bd4C81842525A9144Ac333: text("ff236b0a-34bd-4c81-8425-25a9144ac333"),
	eb75B237B9A34Adb845925704Dee3E60: text("eb75b237-b9a3-4adb-8459-25704dee3e60"),
	"339E546FF6Ec426A85B91A543840E527": text("339e546f-f6ec-426a-85b9-1a543840e527"),
	"4F4D29880B204Dad9Ca7049167B45270": text("4f4d2988-0b20-4dad-9ca7-049167b45270"),
	ef9D2D2D84Df4C04Ae2FDea6E524D328: text("ef9d2d2d-84df-4c04-ae2f-dea6e524d328"),
	b47F6E4BCec84A378018Db685Cbe16Fa: text("b47f6e4b-cec8-4a37-8018-db685cbe16fa"),
});

export const srpBd819Ef757A4449EA3E9Cef1C2536CaaInIndustreeDb = industreeDb.table("srp_bd819ef7_57a4_449e_a3e9_cef1c2536caa", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"11A9Eb0BCeef4F338315088D7C7Acdb4": text("11a9eb0b-ceef-4f33-8315-088d7c7acdb4"),
	b0B0E50F0A5F4A9091C191Db4B5557F6: text("b0b0e50f-0a5f-4a90-91c1-91db4b5557f6"),
	"369E6D7E643B43C9Aa59F9373D6Ce7B5": text("369e6d7e-643b-43c9-aa59-f9373d6ce7b5"),
	"212D45412B684D1DBceaC70E3Dc62582": text("212d4541-2b68-4d1d-bcea-c70e3dc62582"),
	fb59Ad72Dd144Cb488D13Fd7Fdaec1C6: text("fb59ad72-dd14-4cb4-88d1-3fd7fdaec1c6"),
	"7Fd18A054Fe94Ac4Af0B7D5632Fdcaae": text("7fd18a05-4fe9-4ac4-af0b-7d5632fdcaae"),
	"79A083AbBb654Fdd875929127A4Ea6A5": text("79a083ab-bb65-4fdd-8759-29127a4ea6a5"),
	e80701457Fc7400FAf914438Ec1B9C3E: text("e8070145-7fc7-400f-af91-4438ec1b9c3e"),
	"650E257F679E482CAfc1C020B6E6F854": text("650e257f-679e-482c-afc1-c020b6e6f854"),
	"87Bf6E23Cae448478397184246Aba11D": text("87bf6e23-cae4-4847-8397-184246aba11d"),
	c2A59D4317Aa4Fb09F1F10D8Dc3800A7: text("c2a59d43-17aa-4fb0-9f1f-10d8dc3800a7"),
	"9353Fbe9Ac1A46Ed8D447E3E402392D2": text("9353fbe9-ac1a-46ed-8d44-7e3e402392d2"),
	"4E9Ce902799D4D5F82713858Acda9C0C": text("4e9ce902-799d-4d5f-8271-3858acda9c0c"),
	"16F4D3F878A64B3EB12354861Fb9A567": text("16f4d3f8-78a6-4b3e-b123-54861fb9a567"),
	d324A5BbB113427FBb1523Ee23D6F9Aa: text("d324a5bb-b113-427f-bb15-23ee23d6f9aa"),
	"68B359C14D494361B0D4D9287C6Df8Be": text("68b359c1-4d49-4361-b0d4-d9287c6df8be"),
	"672803243A9344E2Af8084420Ba63B7C": text("67280324-3a93-44e2-af80-84420ba63b7c"),
	fb86475528F84D9693C8Dd4Cea14Ff1D: text("fb864755-28f8-4d96-93c8-dd4cea14ff1d"),
	"86C949A61C8B4536A62802Cd740D7F1B": text("86c949a6-1c8b-4536-a628-02cd740d7f1b"),
	edde739F646E4Bde92BeA4B4696Dfd1F: text("edde739f-646e-4bde-92be-a4b4696dfd1f"),
	"2B7E9E858E114E15B711156879127A02": text("2b7e9e85-8e11-4e15-b711-156879127a02"),
	"943C531F3835478C9Df3F4472Ccf5B19": text("943c531f-3835-478c-9df3-f4472ccf5b19"),
	"14F434Fa87684F198318Baf1Ecd0A280": text("14f434fa-8768-4f19-8318-baf1ecd0a280"),
	e5E3808448Db49359E622523Ae2Edfb9: text("e5e38084-48db-4935-9e62-2523ae2edfb9"),
	"692B7431Bb1C4449A24B1Babcf8A0Ec6": text("692b7431-bb1c-4449-a24b-1babcf8a0ec6"),
	"370C164EAe3A47C699A3D3817D5E169D": text("370c164e-ae3a-47c6-99a3-d3817d5e169d"),
	"796Bcb75B80C4155B42CAb0F25A73772": text("796bcb75-b80c-4155-b42c-ab0f25a73772"),
	efa0A00540954A9D837A6A03F6825F7F: text("efa0a005-4095-4a9d-837a-6a03f6825f7f"),
	fb789942Fa3949F8Aac38A60E80A5A7F: text("fb789942-fa39-49f8-aac3-8a60e80a5a7f"),
	f4C85B430Dc241Db96Ec5B20850A50Ef: text("f4c85b43-0dc2-41db-96ec-5b20850a50ef"),
	"746Bd5D7A5F04776Af761F5460Ed3F42": text("746bd5d7-a5f0-4776-af76-1f5460ed3f42"),
	dd9D7Ed148B5401AB49E58B603C45A19: text("dd9d7ed1-48b5-401a-b49e-58b603c45a19"),
	"3D79F09127E641E88C871E1F27A09582": text("3d79f091-27e6-41e8-8c87-1e1f27a09582"),
	"9018Ca4407D545Ac9F56Acd7Fb90642B": text("9018ca44-07d5-45ac-9f56-acd7fb90642b"),
	"4E968D7EEbfc45C8861F5Fb76C8F51C2": text("4e968d7e-ebfc-45c8-861f-5fb76c8f51c2"),
	"9E3Df8D7E10647CcAd29585F88D40154": text("9e3df8d7-e106-47cc-ad29-585f88d40154"),
	"79Abaac9326543E4Bde947123C469Ba6": text("79abaac9-3265-43e4-bde9-47123c469ba6"),
	"5E5B28941D95413F8Bac548B87689A14": text("5e5b2894-1d95-413f-8bac-548b87689a14"),
	f26D88A5116D4CdeA96B33F63133Bd88: text("f26d88a5-116d-4cde-a96b-33f63133bd88"),
	"3838Cef6C1D0437E97F9Ffce78C9A9Af": text("3838cef6-c1d0-437e-97f9-ffce78c9a9af"),
	"7247Ffe5Cd4C48D1B6B6Fac8335336Fb": text("7247ffe5-cd4c-48d1-b6b6-fac8335336fb"),
	"7Dfcc6C2Befc42Dc8Fc4F0Cc91Bf4195": text("7dfcc6c2-befc-42dc-8fc4-f0cc91bf4195"),
	edf22FacB5Af4Df08819051E4F94Cf73: text("edf22fac-b5af-4df0-8819-051e4f94cf73"),
	"8Ff32B232C2742989De1A29A9F83A4Eb": text("8ff32b23-2c27-4298-9de1-a29a9f83a4eb"),
	"01Cba3F7Dea6404A9F96098749048066": text("01cba3f7-dea6-404a-9f96-098749048066"),
	"3Ce908F9Dbb54Acb94C15D71E43F170F": text("3ce908f9-dbb5-4acb-94c1-5d71e43f170f"),
	d3B0B279688C49D5BbbcD01F2Ef6Bebe: text("d3b0b279-688c-49d5-bbbc-d01f2ef6bebe"),
	"095F64Df47E647B19Cbb75Bd097Cc2B2": text("095f64df-47e6-47b1-9cbb-75bd097cc2b2"),
	b2E37F12C91E40A1863C0Ae8507B3D66: text("b2e37f12-c91e-40a1-863c-0ae8507b3d66"),
	"27A56Bfa8A9B4F0B9A979Dc810C4C4D1": text("27a56bfa-8a9b-4f0b-9a97-9dc810c4c4d1"),
	"6Ea709E4A8C44642A7A408C7C9Bb03D3": text("6ea709e4-a8c4-4642-a7a4-08c7c9bb03d3"),
	"6Ee80Fa28C06444CAcee3F7F205F0B28": text("6ee80fa2-8c06-444c-acee-3f7f205f0b28"),
	"2E568Cff113B420894904E8224460089": text("2e568cff-113b-4208-9490-4e8224460089"),
	cec86999E1734818B0Ca13484C76C073: text("cec86999-e173-4818-b0ca-13484c76c073"),
	"4036Ae4BE80945568Df410A1A9C256E1": text("4036ae4b-e809-4556-8df4-10a1a9c256e1"),
	"86851B88704D4E3CA39F8B33640Da20E": text("86851b88-704d-4e3c-a39f-8b33640da20e"),
	"5169C0F4Fec449158728D39891240F80": text("5169c0f4-fec4-4915-8728-d39891240f80"),
	ce0Ddc84Bacb4D3DA824Fedeeac8F9C9: text("ce0ddc84-bacb-4d3d-a824-fedeeac8f9c9"),
	"3D2Fb483B3D84C24A40B4Ded24563F42": text("3d2fb483-b3d8-4c24-a40b-4ded24563f42"),
	"9895A42EB7F343F1A9866C5Dae770453": text("9895a42e-b7f3-43f1-a986-6c5dae770453"),
	"9Da0208C74F844A28Df9Bea99A917E0D": text("9da0208c-74f8-44a2-8df9-bea99a917e0d"),
	"2C46F82AA1044794Abeb19B03Fa41A07": text("2c46f82a-a104-4794-abeb-19b03fa41a07"),
	"6Dadf9Bb30E0453D9877Ac2112B59Eec": text("6dadf9bb-30e0-453d-9877-ac2112b59eec"),
	"7623A7E6F7Fe4F2194Ab2D03D6451Aa3": text("7623a7e6-f7fe-4f21-94ab-2d03d6451aa3"),
	b680Ca0DEb6E479385A291218D9F86E4: text("b680ca0d-eb6e-4793-85a2-91218d9f86e4"),
	"239F9343D96E41B790E39147B1A47Bbe": text("239f9343-d96e-41b7-90e3-9147b1a47bbe"),
	ae9D9D1DC6F048A5B4E04D4B07A2073B: text("ae9d9d1d-c6f0-48a5-b4e0-4d4b07a2073b"),
	d8Caf3D3Fbb54F7F92A43509B23Cae6C: text("d8caf3d3-fbb5-4f7f-92a4-3509b23cae6c"),
	e749C8BcA5Af40Ee8Dc41Bbb12Dbee35: text("e749c8bc-a5af-40ee-8dc4-1bbb12dbee35"),
	db1917Dd57Fb4B4AB023213B837D656F: text("db1917dd-57fb-4b4a-b023-213b837d656f"),
	"5E017144Aa0B4630976164E2111Dc03B": text("5e017144-aa0b-4630-9761-64e2111dc03b"),
	"46A31B1429Cd410088CaC36C9Daa16Ab": text("46a31b14-29cd-4100-88ca-c36c9daa16ab"),
	"157Abdd509A541009Bd71440E150B083": text("157abdd5-09a5-4100-9bd7-1440e150b083"),
	"590Ef99FC32642F58A195Fe560313212": text("590ef99f-c326-42f5-8a19-5fe560313212"),
	d4Ea737B1Bb549F1Aeb604A20Fded3Ec: text("d4ea737b-1bb5-49f1-aeb6-04a20fded3ec"),
	"6A80B2C6E91345A0A2A6E0Bb62Be778E": text("6a80b2c6-e913-45a0-a2a6-e0bb62be778e"),
	"2F954298Efba4287Ac6B8A78478158E8": text("2f954298-efba-4287-ac6b-8a78478158e8"),
	fe31Bb2AA15A41119D375Fdc74A767F8: text("fe31bb2a-a15a-4111-9d37-5fdc74a767f8"),
	"7B804D561Ee24F13AdedC9F448Cf26Ed": text("7b804d56-1ee2-4f13-aded-c9f448cf26ed"),
	"6F236E889Eb044Ac9Ad74110De2B51A2": text("6f236e88-9eb0-44ac-9ad7-4110de2b51a2"),
	a94Aeef4De4E47D49Cb4893E6Ed7Bca4: text("a94aeef4-de4e-47d4-9cb4-893e6ed7bca4"),
	"3770Cca3E8Ea4F0CB04F3A31472593F3": text("3770cca3-e8ea-4f0c-b04f-3a31472593f3"),
	"214Daa1F5Ef64032B271C461A2311Cb0": text("214daa1f-5ef6-4032-b271-c461a2311cb0"),
	"0C6E3612Ce0F4Adf8200Ffcaf186C6Cb": text("0c6e3612-ce0f-4adf-8200-ffcaf186c6cb"),
	"264E38DcDc084A69Aaa6B78Ca0699187": text("264e38dc-dc08-4a69-aaa6-b78ca0699187"),
	"7C76Cc02252945A3955F4117Bb9D2Cce": text("7c76cc02-2529-45a3-955f-4117bb9d2cce"),
});

export const srpC2169DdfF15F4F3294B05F46E345769AInIndustreeDb = industreeDb.table("srp_c2169ddf_f15f_4f32_94b0_5f46e345769a", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"8936BedcEac8470287D945D63Af6E39D": text("8936bedc-eac8-4702-87d9-45d63af6e39d"),
	"88B5Bc9F59294Fc18C220533698Ec433": text("88b5bc9f-5929-4fc1-8c22-0533698ec433"),
	d0C5Be97Ce2A4Af495784Af590F55630: text("d0c5be97-ce2a-4af4-9578-4af590f55630"),
	fe72D2B987F64B3CA5C214159143A346: text("fe72d2b9-87f6-4b3c-a5c2-14159143a346"),
	b8F0481D7D2D4Ce8Bf5230903B4Cf281: text("b8f0481d-7d2d-4ce8-bf52-30903b4cf281"),
	e06C5F88641C4254Be1DF12Fc1Acb445: text("e06c5f88-641c-4254-be1d-f12fc1acb445"),
	"0Be30Df209B0401BA2A3C693658Fceb1": text("0be30df2-09b0-401b-a2a3-c693658fceb1"),
	de170Cdd70Ae476F960D18F778C84022: text("de170cdd-70ae-476f-960d-18f778c84022"),
	"17B2Bfad8Ed5478BBe696E56B577E1B9": text("17b2bfad-8ed5-478b-be69-6e56b577e1b9"),
	"7Db35Caa183649DeA5BbD16Fd3F5A301": text("7db35caa-1836-49de-a5bb-d16fd3f5a301"),
	"21A70C57E707402F944ABe9C55E30A87": text("21a70c57-e707-402f-944a-be9c55e30a87"),
	"69D21066255A49C1Af28D117A4A2B7C0": text("69d21066-255a-49c1-af28-d117a4a2b7c0"),
	"2F3667A019Be4Fe3Ab7500A1190D4E3E": text("2f3667a0-19be-4fe3-ab75-00a1190d4e3e"),
	"342149Ad84734D00Bcc3488B1Ab695F5": text("342149ad-8473-4d00-bcc3-488b1ab695f5"),
	ae111627C8114Fef824C3B85F365E8E2: text("ae111627-c811-4fef-824c-3b85f365e8e2"),
	"00931C4678Df41438390A2F03Dc724D4": text("00931c46-78df-4143-8390-a2f03dc724d4"),
	"1E6Bf2Ad0B1F496E8A5A6E9Ab592D7Be": text("1e6bf2ad-0b1f-496e-8a5a-6e9ab592d7be"),
	a86313CcC45D4E148150884Fa066F8Fb: text("a86313cc-c45d-4e14-8150-884fa066f8fb"),
	b4001Aee41984A948245Ded5E8855398: text("b4001aee-4198-4a94-8245-ded5e8855398"),
	"3Fedfd4D5E854De493E4C445Ddc23B9A": text("3fedfd4d-5e85-4de4-93e4-c445ddc23b9a"),
	"14C0A3Ea03Fa48Cd8Dc6E2221997Cccd": text("14c0a3ea-03fa-48cd-8dc6-e2221997cccd"),
	"93439234A91A4F9AAaec0Ee3D2Bb4Aa1": text("93439234-a91a-4f9a-aaec-0ee3d2bb4aa1"),
	a7F8E2F6133943AaBa2CAfeb64C2E179: text("a7f8e2f6-1339-43aa-ba2c-afeb64c2e179"),
	"05104Dda1Ce640A0A072786Ed80770Ed": text("05104dda-1ce6-40a0-a072-786ed80770ed"),
	"38E23B4D2Be54E47A8F66Ca7E49Ba723": text("38e23b4d-2be5-4e47-a8f6-6ca7e49ba723"),
	"422189CbC9C24E22Afc1B72Bb9Aed723": text("422189cb-c9c2-4e22-afc1-b72bb9aed723"),
	"51Ecdf5AC94747D4Aca64A29C538F091": text("51ecdf5a-c947-47d4-aca6-4a29c538f091"),
	"839Ca575264D48Bd9Ab7Ee6548D2Bab4": text("839ca575-264d-48bd-9ab7-ee6548d2bab4"),
	bf661Fc5E24E4Daa857C8B6E76Aaa5D3: text("bf661fc5-e24e-4daa-857c-8b6e76aaa5d3"),
	"3057Aa291F004F68960B79C627Fba886": text("3057aa29-1f00-4f68-960b-79c627fba886"),
	"9D848Fd3C0C04D8C94E93913D94Dc504": text("9d848fd3-c0c0-4d8c-94e9-3913d94dc504"),
	c928Adbd6C944F028A3F7F745F0536Df: text("c928adbd-6c94-4f02-8a3f-7f745f0536df"),
	"10A57F1572D64C92918C64583Ee4Ac0D": text("10a57f15-72d6-4c92-918c-64583ee4ac0d"),
	"88Aa338C5B0347C68A8B3F3C61044933": text("88aa338c-5b03-47c6-8a8b-3f3c61044933"),
	"88C2462B7B8143Be9851D9Bc9Abfef75": text("88c2462b-7b81-43be-9851-d9bc9abfef75"),
	"6Bdfb8C283C143099A425Aa6708D95B3": text("6bdfb8c2-83c1-4309-9a42-5aa6708d95b3"),
	a18319E3415E414187075B2540269A1E: text("a18319e3-415e-4141-8707-5b2540269a1e"),
	"6195C7CfCcab42CdB0A0Fb4C9Dc9255E": text("6195c7cf-ccab-42cd-b0a0-fb4c9dc9255e"),
	"28075Ce0Beee438789B0Ae49494F45Dc": text("28075ce0-beee-4387-89b0-ae49494f45dc"),
	"4F01F7E7363F439EA63F8C8E3D2E5268": text("4f01f7e7-363f-439e-a63f-8c8e3d2e5268"),
	d6B48666Fd23406DAf3D21084F2F6136: text("d6b48666-fd23-406d-af3d-21084f2f6136"),
	d8B54754Bf8C4C14830888A6Ba838D4C: text("d8b54754-bf8c-4c14-8308-88a6ba838d4c"),
	"3Dc56F2A09034D65841DAfb1F0Bf2032": text("3dc56f2a-0903-4d65-841d-afb1f0bf2032"),
	"1B25Dcc075Ea48E28Ce4B813F2E3E231": text("1b25dcc0-75ea-48e2-8ce4-b813f2e3e231"),
	"0C16A5BeA9104A839200E0916C66F19C": text("0c16a5be-a910-4a83-9200-e0916c66f19c"),
	dae1B179980D4B0E9150339Cba422632: text("dae1b179-980d-4b0e-9150-339cba422632"),
	"9A906903B8Ca4Fb0Ad8104Dff681708F": text("9a906903-b8ca-4fb0-ad81-04dff681708f"),
	"8Fccc8Cc82Fc4217820B62A5E9083520": text("8fccc8cc-82fc-4217-820b-62a5e9083520"),
	ca4D506966914Ef1926B8015E6F82539: text("ca4d5069-6691-4ef1-926b-8015e6f82539"),
	"12C21D40986E4B15880EF4B5Dc19B6A4": text("12c21d40-986e-4b15-880e-f4b5dc19b6a4"),
	fb19E1Ff2D944FbcA67372B1F21C3633: text("fb19e1ff-2d94-4fbc-a673-72b1f21c3633"),
	cea9E3975A504E15B1CeC100923Ea047: text("cea9e397-5a50-4e15-b1ce-c100923ea047"),
	"4141B2F031E54B3AA909Be20F34Be62C": text("4141b2f0-31e5-4b3a-a909-be20f34be62c"),
	"7E762665Dc4F49DeBdd7114646A3001E": text("7e762665-dc4f-49de-bdd7-114646a3001e"),
	"055A2F7FE5C443Af826967C8Fc5A89B9": text("055a2f7f-e5c4-43af-8269-67c8fc5a89b9"),
	"7263Acd190E54BaeB588Dc219Ffdb762": text("7263acd1-90e5-4bae-b588-dc219ffdb762"),
	"092982B0F3284D6FB07272E4F91C2Fe9": text("092982b0-f328-4d6f-b072-72e4f91c2fe9"),
	"981Abf0520194C74A06BD74Ba724Cd27": text("981abf05-2019-4c74-a06b-d74ba724cd27"),
	"8D0475351Fd54F0290063A15Bd94415E": text("8d047535-1fd5-4f02-9006-3a15bd94415e"),
	c8C4653648654Fb4A9428Ba3A1Eb45F2: text("c8c46536-4865-4fb4-a942-8ba3a1eb45f2"),
	a422F52BBdb749B2Adb94F224762Aa92: text("a422f52b-bdb7-49b2-adb9-4f224762aa92"),
	"78B1Ab7EB4Cb4Ea7B8B90Ba6Ccb08046": text("78b1ab7e-b4cb-4ea7-b8b9-0ba6ccb08046"),
	"1Ed37Bda6B984956820AF02Efe9F2Ca1": text("1ed37bda-6b98-4956-820a-f02efe9f2ca1"),
	bbfaa41FB6Bd4C4D9Ad2F48C49D71825: text("bbfaa41f-b6bd-4c4d-9ad2-f48c49d71825"),
	"880Ae2F607304F0EA464Dcc0Aa3Fb6B8": text("880ae2f6-0730-4f0e-a464-dcc0aa3fb6b8"),
	c82Aaf18D7944667Ba75Ee5D45D23096: text("c82aaf18-d794-4667-ba75-ee5d45d23096"),
});

export const srpC5C3D1D350184BaeA325A121C7Dcc33BInIndustreeDb = industreeDb.table("srp_c5c3d1d3_5018_4bae_a325_a121c7dcc33b", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	ddfbc37B609544CcA5680Fe3005B2Acf: text("ddfbc37b-6095-44cc-a568-0fe3005b2acf"),
	f885154F661A4D449Be6Bb73892Bb3A9: text("f885154f-661a-4d44-9be6-bb73892bb3a9"),
	"1155D139D3D441969A241535A04Cef0C": text("1155d139-d3d4-4196-9a24-1535a04cef0c"),
	a8F55E2998154F4E854D4253Bc57Ff14: text("a8f55e29-9815-4f4e-854d-4253bc57ff14"),
	"611686F4A8C640B78C2634711B3C68Ba": text("611686f4-a8c6-40b7-8c26-34711b3c68ba"),
	"6729D9959E944Ee390A61Cfda7922Ca1": text("6729d995-9e94-4ee3-90a6-1cfda7922ca1"),
	"670F9563B93E4252B1CdEef0C8C7644B": text("670f9563-b93e-4252-b1cd-eef0c8c7644b"),
	"1A9041272Aba4129B7B409D25Aaac538": text("1a904127-2aba-4129-b7b4-09d25aaac538"),
});

export const srpC631163FB9334D3CA66347Aa1C95486AInIndustreeDb = industreeDb.table("srp_c631163f_b933_4d3c_a663_47aa1c95486a", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	b33D2Df523F54214A29D7A2A45E9Fff3: text("b33d2df5-23f5-4214-a29d-7a2a45e9fff3"),
	"3Bbf462F525F4Baf9Ee467B9A7031009": text("3bbf462f-525f-4baf-9ee4-67b9a7031009"),
	"2Ef2Af99D6E246Fa84E3D8C231A1756A": text("2ef2af99-d6e2-46fa-84e3-d8c231a1756a"),
	"298D6501188C46FeB691Eaf6F0430C9C": text("298d6501-188c-46fe-b691-eaf6f0430c9c"),
	"153880F70A384Fb78862Cf9158269Fdf": text("153880f7-0a38-4fb7-8862-cf9158269fdf"),
	"38345E2F7439495DAacf8Cdc3591Aced": text("38345e2f-7439-495d-aacf-8cdc3591aced"),
	"02F9699019104C7EBf2E73D22152E09C": text("02f96990-1910-4c7e-bf2e-73d22152e09c"),
	c6Ee28A42C774Ec49B262C530Ebb6E60: text("c6ee28a4-2c77-4ec4-9b26-2c530ebb6e60"),
	"19432Ccc6D8B4C78Bf84Df29435F09F8": text("19432ccc-6d8b-4c78-bf84-df29435f09f8"),
	"53D0Fb2C552A45Eb88Fd7859Ec07A78E": text("53d0fb2c-552a-45eb-88fd-7859ec07a78e"),
	"749Fe608Fce149F197F457096A2Ad801": text("749fe608-fce1-49f1-97f4-57096a2ad801"),
	"4B7B3D3A42874F63A866A67997Cc988F": text("4b7b3d3a-4287-4f63-a866-a67997cc988f"),
	"7609Fe4F923343EcA96DA75C683873F9": text("7609fe4f-9233-43ec-a96d-a75c683873f9"),
});

export const srpC794324AC42942989Ae6D92340F16807InIndustreeDb = industreeDb.table("srp_c794324a_c429_4298_9ae6_d92340f16807", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	b30591B860Df4Fa8A5F2C20004487580: text("b30591b8-60df-4fa8-a5f2-c20004487580"),
	"09D43860540B4D7FA7891C1928882Ae1": text("09d43860-540b-4d7f-a789-1c1928882ae1"),
	"2Ba79A8AFc734Af187B779Bcca7A6313": text("2ba79a8a-fc73-4af1-87b7-79bcca7a6313"),
	"9E2007081Fc34B758D7EF8F91Ff41C11": text("9e200708-1fc3-4b75-8d7e-f8f91ff41c11"),
	"4B5163612F1740128A8640Fd85B00242": text("4b516361-2f17-4012-8a86-40fd85b00242"),
	"8303C9Bb8A4A40Fe8742Af48Df7283B7": text("8303c9bb-8a4a-40fe-8742-af48df7283b7"),
	"67085B6DC8F94B17860CB0D7F7038Ec1": text("67085b6d-c8f9-4b17-860c-b0d7f7038ec1"),
	"508C3E922F1C44BdB428D85Bfbf7890F": text("508c3e92-2f1c-44bd-b428-d85bfbf7890f"),
	d82141D2C3Fc4382Be9C59Ebd20Ad04D: text("d82141d2-c3fc-4382-be9c-59ebd20ad04d"),
	"1Bee8F5C9C564C0BB522Ae7E64904Cfd": text("1bee8f5c-9c56-4c0b-b522-ae7e64904cfd"),
	dde99F14394A44C1Abbc5B8C94603433: text("dde99f14-394a-44c1-abbc-5b8c94603433"),
	ba4C6665D7344Ce9Bee1763Ae8D7A91C: text("ba4c6665-d734-4ce9-bee1-763ae8d7a91c"),
	"497Bd204B2D2420DAfae96974B6Fd2D1": text("497bd204-b2d2-420d-afae-96974b6fd2d1"),
	e05279Ab93F343Cc9A3E31Ef2C5F48F0: text("e05279ab-93f3-43cc-9a3e-31ef2c5f48f0"),
	"50B6882C1E5C4D63A0Bd1B1Df90Fe5F8": text("50b6882c-1e5c-4d63-a0bd-1b1df90fe5f8"),
	"87E86D4D18F74C49B8B3255894E5666E": text("87e86d4d-18f7-4c49-b8b3-255894e5666e"),
	bd695E97Cfc34Cd08B5DD36C65D0C452: text("bd695e97-cfc3-4cd0-8b5d-d36c65d0c452"),
	"5Bec6Bde6A814C349Bd0334374170D95": text("5bec6bde-6a81-4c34-9bd0-334374170d95"),
	"0Ce6D0B610Ef418090C2E1Fc948B5A0C": text("0ce6d0b6-10ef-4180-90c2-e1fc948b5a0c"),
	"3759B94611Cf438485371A55Feeddbcd": text("3759b946-11cf-4384-8537-1a55feeddbcd"),
	"53Ecdccb90Ff48Cf9D8EFfd8C60E35A2": text("53ecdccb-90ff-48cf-9d8e-ffd8c60e35a2"),
	a1A139B6578549859CcbE868763D6E70: text("a1a139b6-5785-4985-9ccb-e868763d6e70"),
	"45Cec35475434127B154Dea67A43Fb0C": text("45cec354-7543-4127-b154-dea67a43fb0c"),
	e8Fe7Bce739740D99Ce7C9F77B42D402: text("e8fe7bce-7397-40d9-9ce7-c9f77b42d402"),
	a3C4E8E1789646F4868445B7B222B35C: text("a3c4e8e1-7896-46f4-8684-45b7b222b35c"),
});

export const srpCb9Ea66E20484017B0Ff01Ee648Ae46FInIndustreeDb = industreeDb.table("srp_cb9ea66e_2048_4017_b0ff_01ee648ae46f", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"7228Da697Fc1402393929822Dedbc4A6": text("7228da69-7fc1-4023-9392-9822dedbc4a6"),
	"0Dd8C6Ce959C4F5998E57A4Be68D5805": text("0dd8c6ce-959c-4f59-98e5-7a4be68d5805"),
	"952C57BfEd7F44B5A2E4726Abc00D64F": text("952c57bf-ed7f-44b5-a2e4-726abc00d64f"),
	"1810986BE6144Fb4Bd6A4Ae49347E270": text("1810986b-e614-4fb4-bd6a-4ae49347e270"),
	e9847E191A75466896Ab7F2F17A58F3F: text("e9847e19-1a75-4668-96ab-7f2f17a58f3f"),
	ade3Eee812B74Dd68D8CFdb267Ecff25: text("ade3eee8-12b7-4dd6-8d8c-fdb267ecff25"),
	"7Ec4072B70C34Bd1B612B019Cd9201C1": text("7ec4072b-70c3-4bd1-b612-b019cd9201c1"),
	a81171C69C9B48D782E343D52741D08D: text("a81171c6-9c9b-48d7-82e3-43d52741d08d"),
	c7E19E94D3D4499C90B54A17D4C058Fb: text("c7e19e94-d3d4-499c-90b5-4a17d4c058fb"),
	"37159269832341F1902A78274487A6Fb": text("37159269-8323-41f1-902a-78274487a6fb"),
	"8E7E265F240D4Fc9Baf4049Cf2008975": text("8e7e265f-240d-4fc9-baf4-049cf2008975"),
	e280C3Ca7Af64Ba48F020D18C7Dc06D2: text("e280c3ca-7af6-4ba4-8f02-0d18c7dc06d2"),
	"1A6145215Bc84935A5Dc494B121B3822": text("1a614521-5bc8-4935-a5dc-494b121b3822"),
	"5F0E8558Cd6A4E6F9Fdd120A5Cb2Cd9F": text("5f0e8558-cd6a-4e6f-9fdd-120a5cb2cd9f"),
	"7F8C5E48Be7E424598E27Cf6C56Ba0Aa": text("7f8c5e48-be7e-4245-98e2-7cf6c56ba0aa"),
	d4F8B57BCcba4219978A75B31Efca8D9: text("d4f8b57b-ccba-4219-978a-75b31efca8d9"),
	"791Bf58245114C1DA315F8C8357A28Ff": text("791bf582-4511-4c1d-a315-f8c8357a28ff"),
	"12D944Dd84764C94A5276D3A8E1Ed396": text("12d944dd-8476-4c94-a527-6d3a8e1ed396"),
	"3B538Ebf27D946C7B1F634B6E5171Baa": text("3b538ebf-27d9-46c7-b1f6-34b6e5171baa"),
	c53E749BAd804817914A4F9C55F085D9: text("c53e749b-ad80-4817-914a-4f9c55f085d9"),
	"03E913365D1E4D28944628B86C4C7De4": text("03e91336-5d1e-4d28-9446-28b86c4c7de4"),
	e7C19Cae88914Fda874F26Ded05Bcbee: text("e7c19cae-8891-4fda-874f-26ded05bcbee"),
	"3D03Ee145220452F83791F7A827E5033": text("3d03ee14-5220-452f-8379-1f7a827e5033"),
	a91C10D73B8144C4Bcf8D7D5Fa9Bca09: text("a91c10d7-3b81-44c4-bcf8-d7d5fa9bca09"),
	"464Aaefd66B844Ea8B93Cb2630C68Ef5": text("464aaefd-66b8-44ea-8b93-cb2630c68ef5"),
	f77A61C84A70417886688F2Df6Ba301D: text("f77a61c8-4a70-4178-8668-8f2df6ba301d"),
	"3F3B509991714Bf59C53Be38718B4B65": text("3f3b5099-9171-4bf5-9c53-be38718b4b65"),
	f9C3De18762546F3A854A33B53C2Cdf6: text("f9c3de18-7625-46f3-a854-a33b53c2cdf6"),
	fc35C6FcCaa34Ae991A4Dcd413A3982E: text("fc35c6fc-caa3-4ae9-91a4-dcd413a3982e"),
	"8Ad96013De5F4D5CB6Eb73D9D482A78E": text("8ad96013-de5f-4d5c-b6eb-73d9d482a78e"),
	"93197F7359604Df4B8826019Aafab63F": text("93197f73-5960-4df4-b882-6019aafab63f"),
	"10D008Fd57E5486EA2881Eba31E8416D": text("10d008fd-57e5-486e-a288-1eba31e8416d"),
	"095Fc22E4D224Eba8Fc99819C28E44A2": text("095fc22e-4d22-4eba-8fc9-9819c28e44a2"),
	b0Cd6E82E2Db43F59F2CD55Cf2285Fd1: text("b0cd6e82-e2db-43f5-9f2c-d55cf2285fd1"),
	"0F5C4181746242Ab8Be7Bc84Baad683E": text("0f5c4181-7462-42ab-8be7-bc84baad683e"),
	"0238Bb9EE08F489E95D0046Fbec46E14": text("0238bb9e-e08f-489e-95d0-046fbec46e14"),
	"546A346C76E846Fb875A14Bfc7D5C61E": text("546a346c-76e8-46fb-875a-14bfc7d5c61e"),
	c00F5E21E505421B98115738E92196De: text("c00f5e21-e505-421b-9811-5738e92196de"),
	"1Bfdd9Ab264C4E639F83D505Ac344550": text("1bfdd9ab-264c-4e63-9f83-d505ac344550"),
	"1E07306927Db43Af89F0361E08Cd09E9": text("1e073069-27db-43af-89f0-361e08cd09e9"),
	a0720B4DF6364E3EA015851E76553254: text("a0720b4d-f636-4e3e-a015-851e76553254"),
	"366Ad418298343758A17Cb6D6249569C": text("366ad418-2983-4375-8a17-cb6d6249569c"),
	"7A0B7D1935D04F0998B53A829C4A14F9": text("7a0b7d19-35d0-4f09-98b5-3a829c4a14f9"),
	fcdf9C81Aeaf43C293D669F79A9Bcaae: text("fcdf9c81-aeaf-43c2-93d6-69f79a9bcaae"),
	e0675007D5374Ce2A1E6291F1A56C871: text("e0675007-d537-4ce2-a1e6-291f1a56c871"),
	"040580CdD2594E33Ae54Dcee13A0C279": text("040580cd-d259-4e33-ae54-dcee13a0c279"),
	c3F1Ea1D1Cef4F2280AfDa09Eb293952: text("c3f1ea1d-1cef-4f22-80af-da09eb293952"),
	"27192FbeD9B84142959F70A541295860": text("27192fbe-d9b8-4142-959f-70a541295860"),
	d7E6B0A0D31C433E9Fd6Bb7Bb5041F2C: text("d7e6b0a0-d31c-433e-9fd6-bb7bb5041f2c"),
	a2D9951AB014447E8Dd3E20Afb4E50C9: text("a2d9951a-b014-447e-8dd3-e20afb4e50c9"),
	"2562F18B31B148379227897E5844E27F": text("2562f18b-31b1-4837-9227-897e5844e27f"),
	"8F5Ff999B3C747C9Af1582232Bceb971": text("8f5ff999-b3c7-47c9-af15-82232bceb971"),
	"6F9E564A42A640C59809C05971D93Cc7": text("6f9e564a-42a6-40c5-9809-c05971d93cc7"),
	"6C95Acd3Cd7243408F94Ee6B66802C5B": text("6c95acd3-cd72-4340-8f94-ee6b66802c5b"),
	f51Bda69C8404B58A16FF04830Cd0Dd8: text("f51bda69-c840-4b58-a16f-f04830cd0dd8"),
	"8942B4F9C6174D689Df6Baea126Aec72": text("8942b4f9-c617-4d68-9df6-baea126aec72"),
	"0B4B7B66718D4Dbf8156B546Bf45Ac99": text("0b4b7b66-718d-4dbf-8156-b546bf45ac99"),
	ce460C99Ccf246A68F09035C6644A6Bb: text("ce460c99-ccf2-46a6-8f09-035c6644a6bb"),
	"4Ab246A25Aac4DcaB46915Af2D84Df3E": text("4ab246a2-5aac-4dca-b469-15af2d84df3e"),
	"5B9A4694E9A64168A77BCdd6C2805074": text("5b9a4694-e9a6-4168-a77b-cdd6c2805074"),
	"579Cfb9E31954Df7A68FDd47432Cb1D5": text("579cfb9e-3195-4df7-a68f-dd47432cb1d5"),
	"874Ef920D6714C53Ae90F4F68C66B6E8": text("874ef920-d671-4c53-ae90-f4f68c66b6e8"),
	"2B9252369B3447BfB4C459C17De8810E": text("2b925236-9b34-47bf-b4c4-59c17de8810e"),
	a3Bf0B63E5Ac427FBba1C7Deb5Df69D7: text("a3bf0b63-e5ac-427f-bba1-c7deb5df69d7"),
	"8A322Bcd70E746B594875497A23911Ad": text("8a322bcd-70e7-46b5-9487-5497a23911ad"),
	"87207B8C081A48FaA55437F9Adc73Ba3": text("87207b8c-081a-48fa-a554-37f9adc73ba3"),
	"501De9296E3D45DfAede7Cf7D92A5Bbf": text("501de929-6e3d-45df-aede-7cf7d92a5bbf"),
	d40C86559B97432DA4E2890Ef501B2Db: text("d40c8655-9b97-432d-a4e2-890ef501b2db"),
	"3A9192C14E304Ce18De61Ae97A1C06C4": text("3a9192c1-4e30-4ce1-8de6-1ae97a1c06c4"),
	"044Eff0A69494BabB43A91D3C4Ecde7B": text("044eff0a-6949-4bab-b43a-91d3c4ecde7b"),
	"909Df1D1B2E2409BB560Daf1A950D904": text("909df1d1-b2e2-409b-b560-daf1a950d904"),
	"7D4A95Eb989F406F907D1Ef1C9Db2243": text("7d4a95eb-989f-406f-907d-1ef1c9db2243"),
	"7C3A5B25A5634266B302D497Bed0E94A": text("7c3a5b25-a563-4266-b302-d497bed0e94a"),
	"33Eeca7A6C574A67942EF8991C255C65": text("33eeca7a-6c57-4a67-942e-f8991c255c65"),
	ac7330814C574022A2Dd285F87207340: text("ac733081-4c57-4022-a2dd-285f87207340"),
	"843543BeCe534A42B9319Df89D68F20C": text("843543be-ce53-4a42-b931-9df89d68f20c"),
	a98Ddca9F5C64E28978802Ef32Ec4E6C: text("a98ddca9-f5c6-4e28-9788-02ef32ec4e6c"),
	"1Daa436B98E147DfAb988945A1Fc3631": text("1daa436b-98e1-47df-ab98-8945a1fc3631"),
	fbaf70263501418B8E16C05064C6Bbc9: text("fbaf7026-3501-418b-8e16-c05064c6bbc9"),
});

export const srpD551Fe49817D43Ce8749Aa01273C39AdInIndustreeDb = industreeDb.table("srp_d551fe49_817d_43ce_8749_aa01273c39ad", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"92C1340D219246CfA1891826324Eb2D5": text("92c1340d-2192-46cf-a189-1826324eb2d5"),
	"7478D718Af2B4E1680D9Dfcfcb78De35": text("7478d718-af2b-4e16-80d9-dfcfcb78de35"),
	dc8C0D40753B4B32Bd9E03F07E7402B8: text("dc8c0d40-753b-4b32-bd9e-03f07e7402b8"),
	"94Ea2B3CF65149CdA3627A28E57039Fa": text("94ea2b3c-f651-49cd-a362-7a28e57039fa"),
	"30Db45Eb7E494D7A858687Dfab0B5F86": text("30db45eb-7e49-4d7a-8586-87dfab0b5f86"),
	"9D77D629E32A46E58Ccd92C7E3Ba4D38": text("9d77d629-e32a-46e5-8ccd-92c7e3ba4d38"),
	b58835Fb93754Ab8B2Da54A4Aed892A5: text("b58835fb-9375-4ab8-b2da-54a4aed892a5"),
	"4B900B281D0A48B0Beb04495A3F1174F": text("4b900b28-1d0a-48b0-beb0-4495a3f1174f"),
	afcef5F9Fa6F47EaA1A32D6F384Cbfa4: text("afcef5f9-fa6f-47ea-a1a3-2d6f384cbfa4"),
	"32423057666B4D7DB879374A131Ac958": text("32423057-666b-4d7d-b879-374a131ac958"),
	bdb55C878F3F47Cd9001E2D13997B273: text("bdb55c87-8f3f-47cd-9001-e2d13997b273"),
	"10Ab1F6FFf354C8988917Aeb25B27313": text("10ab1f6f-ff35-4c89-8891-7aeb25b27313"),
	e19Accb517Eb4Ad183F8592Ed968C776: text("e19accb5-17eb-4ad1-83f8-592ed968c776"),
	f880C51E3E7F4156B52AD0A09A30A5Ae: text("f880c51e-3e7f-4156-b52a-d0a09a30a5ae"),
	"9B5204Dc49794C5CA47F9D02Bb65Cd83": text("9b5204dc-4979-4c5c-a47f-9d02bb65cd83"),
	"8624392172B34Ed59Dee5B68A4F0C507": text("86243921-72b3-4ed5-9dee-5b68a4f0c507"),
	"866Fb4Bd97Eb44BdAfa3Fa988F36D895": text("866fb4bd-97eb-44bd-afa3-fa988f36d895"),
	"4D2536966B1A42BfA3A05Faf435A7054": text("4d253696-6b1a-42bf-a3a0-5faf435a7054"),
	"1Baf04B7Bcef454AAb2F826874221851": text("1baf04b7-bcef-454a-ab2f-826874221851"),
	fc08D47C4180483ABac9E7389Cd20F5D: text("fc08d47c-4180-483a-bac9-e7389cd20f5d"),
	d8193A2A3C7A4E318746B9B30Ffef345: text("d8193a2a-3c7a-4e31-8746-b9b30ffef345"),
	"7E8B816503824472B4181C1841D1A498": text("7e8b8165-0382-4472-b418-1c1841d1a498"),
	a2750209614C4D3F82D37A040177654D: text("a2750209-614c-4d3f-82d3-7a040177654d"),
});

export const srpDa3286E2321843D585AbD57Cc98148B2InIndustreeDb = industreeDb.table("srp_da3286e2_3218_43d5_85ab_d57cc98148b2", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	d99E584F644041Bc92E25Ea6E5930148: text("d99e584f-6440-41bc-92e2-5ea6e5930148"),
	"1742Cf29Ef76413FAa80699Bff535B22": text("1742cf29-ef76-413f-aa80-699bff535b22"),
	b11F320365E44A798Ad8Ee5E7902Da20: text("b11f3203-65e4-4a79-8ad8-ee5e7902da20"),
	"8F59D98C7C8F4237B61CD0Be4A484B2F": text("8f59d98c-7c8f-4237-b61c-d0be4a484b2f"),
	d180B3Ee3C244774Bf26A22C7Bdab143: text("d180b3ee-3c24-4774-bf26-a22c7bdab143"),
	bc493D6ECa654AebAa33C1Cab077511D: text("bc493d6e-ca65-4aeb-aa33-c1cab077511d"),
	"11C704B45Ebf49428Ca1D0052Ade9Ead": text("11c704b4-5ebf-4942-8ca1-d0052ade9ead"),
	e7B6Ae15C8924Ad88A6C2A327E7818A8: text("e7b6ae15-c892-4ad8-8a6c-2a327e7818a8"),
	"8Cedad85B1Ad49EaB20C9F7F4C58826F": text("8cedad85-b1ad-49ea-b20c-9f7f4c58826f"),
	"6Da1Eaf9Dcc441E28A8CF53B79E06A1E": text("6da1eaf9-dcc4-41e2-8a8c-f53b79e06a1e"),
	b07227422Fa84Bd6Be69B1981046D4Fa: text("b0722742-2fa8-4bd6-be69-b1981046d4fa"),
	"49A2Aad5057F4765AaafAb4659E2D256": text("49a2aad5-057f-4765-aaaf-ab4659e2d256"),
	"5De49Ca2D4B44315B556F9387E20831E": text("5de49ca2-d4b4-4315-b556-f9387e20831e"),
	"1Aaac849E39849Bf8Ac6D3Dc01231D9A": text("1aaac849-e398-49bf-8ac6-d3dc01231d9a"),
	"3Cb59E94C1A641D98Cc70388D5F3E74D": text("3cb59e94-c1a6-41d9-8cc7-0388d5f3e74d"),
	"7A003A3A1Bbe48Bc986C8D3A7E37D66D": text("7a003a3a-1bbe-48bc-986c-8d3a7e37d66d"),
	"6C1De73CF9004326B1Dd6D1A767C4Ac1": text("6c1de73c-f900-4326-b1dd-6d1a767c4ac1"),
	"011Aa9942A384Bde80320D98Cd293D21": text("011aa994-2a38-4bde-8032-0d98cd293d21"),
	"8A2D8F9848F642E79Ace46Ddec8E4Bcd": text("8a2d8f98-48f6-42e7-9ace-46ddec8e4bcd"),
	ec239824B8084Cd5Bfc8C682C7457972: text("ec239824-b808-4cd5-bfc8-c682c7457972"),
	d89E821EB3F849Ec8Eb00Aa1385Eeb3B: text("d89e821e-b3f8-49ec-8eb0-0aa1385eeb3b"),
	"190347EcE4824A539A0DF2Ac8Bf07Adf": text("190347ec-e482-4a53-9a0d-f2ac8bf07adf"),
	"10B8A62C392941A2A1363Db2D65023F9": text("10b8a62c-3929-41a2-a136-3db2d65023f9"),
	"44E822B3Dfd340Ce8C54541B3F91Fa0A": text("44e822b3-dfd3-40ce-8c54-541b3f91fa0a"),
	"3B1E1807F2Ff412EA81CE897D2142C99": text("3b1e1807-f2ff-412e-a81c-e897d2142c99"),
});

export const srpDb46E12005Ea4Ec5Ad4CF79Cebe9Cfa6InIndustreeDb = industreeDb.table("srp_db46e120_05ea_4ec5_ad4c_f79cebe9cfa6", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"7D1A492D19644166857092Ede809Cd05": text("7d1a492d-1964-4166-8570-92ede809cd05"),
	bd01F6313A4F49Ec8Dbc9337607A0387: text("bd01f631-3a4f-49ec-8dbc-9337607a0387"),
	"1Bb65Ee7Dbf34B0588670Bd2Bd38A21D": text("1bb65ee7-dbf3-4b05-8867-0bd2bd38a21d"),
	a531332D816F4A74A3Fe06D777096B86: text("a531332d-816f-4a74-a3fe-06d777096b86"),
	e4362421759D4FfeB4086B03Ca505922: text("e4362421-759d-4ffe-b408-6b03ca505922"),
	cbf259E41Ab348699B956Cdde975A3C9: text("cbf259e4-1ab3-4869-9b95-6cdde975a3c9"),
	"9051Aae951Df4Bd69Ca0926642C4A0A9": text("9051aae9-51df-4bd6-9ca0-926642c4a0a9"),
	"41F8Bc2D2E024D4AB5EcF6E96312D7B1": text("41f8bc2d-2e02-4d4a-b5ec-f6e96312d7b1"),
	"4Abd90FbA7C44E428Bef60Cbe56D2839": text("4abd90fb-a7c4-4e42-8bef-60cbe56d2839"),
	d3D846A66E224925Bae13779398427E2: text("d3d846a6-6e22-4925-bae1-3779398427e2"),
	"15Ffe933242E4Aa4B70EEf4536Fa40A4": text("15ffe933-242e-4aa4-b70e-ef4536fa40a4"),
	ea412DffA33644AdA83AEa8402F0A6E3: text("ea412dff-a336-44ad-a83a-ea8402f0a6e3"),
	"58E45Cd5Abc74F4DB471262048Bb4735": text("58e45cd5-abc7-4f4d-b471-262048bb4735"),
	"121Dcd81Ec2F47FaA3A22F6E05F3F01C": text("121dcd81-ec2f-47fa-a3a2-2f6e05f3f01c"),
	"7E5E512AE7De449FAc8AEcc49Abc69Ad": text("7e5e512a-e7de-449f-ac8a-ecc49abc69ad"),
	"3De2667045784A35Bca4370B0Fc97F46": text("3de26670-4578-4a35-bca4-370b0fc97f46"),
	"97C8Cbba7Fbb46699Ead52Abe39B7033": text("97c8cbba-7fbb-4669-9ead-52abe39b7033"),
	a4A5140A755B4A9DA0B4314Dd2B85101: text("a4a5140a-755b-4a9d-a0b4-314dd2b85101"),
	ea71C7B43C5F4Bef8784B4C4Ccb05126: text("ea71c7b4-3c5f-4bef-8784-b4c4ccb05126"),
	b7A0475C564941F8A6461586Ed716798: text("b7a0475c-5649-41f8-a646-1586ed716798"),
	"15C795CdDdd0457C823D736778C2F379": text("15c795cd-ddd0-457c-823d-736778c2f379"),
	f543E06482A245768C86B3D70C0Ef8Ec: text("f543e064-82a2-4576-8c86-b3d70c0ef8ec"),
	e70Bb3B4F78E49C4Aa08034125642Bb9: text("e70bb3b4-f78e-49c4-aa08-034125642bb9"),
	"0E2468B9714E4Fcc85E007Fc500Fab02": text("0e2468b9-714e-4fcc-85e0-07fc500fab02"),
	"6B33Cf38826E43B8Aec8783F9B1056Dd": text("6b33cf38-826e-43b8-aec8-783f9b1056dd"),
	"254A6227E06E4A1DAc969Edce4328C0F": text("254a6227-e06e-4a1d-ac96-9edce4328c0f"),
	f88970A16Ed0458180E60060D10F86Cb: text("f88970a1-6ed0-4581-80e6-0060d10f86cb"),
	"5A29C4A220154Ffa9B584D8Bd9895Cbe": text("5a29c4a2-2015-4ffa-9b58-4d8bd9895cbe"),
	"441074C5278045689C83Cfc14Aee4393": text("441074c5-2780-4568-9c83-cfc14aee4393"),
	"943D2842D30B44E498C8E5Fabec6F2Be": text("943d2842-d30b-44e4-98c8-e5fabec6f2be"),
	b6586Bdb8716428E88075Cb2D4033980: text("b6586bdb-8716-428e-8807-5cb2d4033980"),
	e10F44462Ab54Da1B055A0Aa3C0186Cb: text("e10f4446-2ab5-4da1-b055-a0aa3c0186cb"),
	e6Aa8127C7504F71B87BE3B88Ebca0Bb: text("e6aa8127-c750-4f71-b87b-e3b88ebca0bb"),
	"026D4F086C6C470A84889B177496Cb3D": text("026d4f08-6c6c-470a-8488-9b177496cb3d"),
	"7606F3A62Ac24A16801C8F196B800792": text("7606f3a6-2ac2-4a16-801c-8f196b800792"),
	b0D95C281C9E4C2C94367B9B5D84De72: text("b0d95c28-1c9e-4c2c-9436-7b9b5d84de72"),
});

export const srpDd8E7B2D7Fd842Ce999FA4A0Edffe464InIndustreeDb = industreeDb.table("srp_dd8e7b2d_7fd8_42ce_999f_a4a0edffe464", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"302Be64CA8Ff424EA9DfA3242170E7E5": text("302be64c-a8ff-424e-a9df-a3242170e7e5"),
	"6937F715C54C41BfA10ACf1Aa13B3B0B": text("6937f715-c54c-41bf-a10a-cf1aa13b3b0b"),
	a6E9A7B4F2C94891Bdd6479C20Afc880: text("a6e9a7b4-f2c9-4891-bdd6-479c20afc880"),
	"75C2B2B55A224765Aef673F76F5810F0": text("75c2b2b5-5a22-4765-aef6-73f76f5810f0"),
	"4412E33490D842Bd8F191Bd799F55407": text("4412e334-90d8-42bd-8f19-1bd799f55407"),
	"068B3F98A1E44B5890324E1C5E7Bd928": text("068b3f98-a1e4-4b58-9032-4e1c5e7bd928"),
	"775F57F1D4Fa41EbB41D5F989C23525A": text("775f57f1-d4fa-41eb-b41d-5f989c23525a"),
	"93A7546493Ef4463Ac1D947B918631Df": text("93a75464-93ef-4463-ac1d-947b918631df"),
	"32Eec333Ba3A44E5821C04A22F11B6A4": text("32eec333-ba3a-44e5-821c-04a22f11b6a4"),
	"4216E8BaDd82489485Ff5Ba29Fc51D68": text("4216e8ba-dd82-4894-85ff-5ba29fc51d68"),
	e3E1Ee0909A04DfbA05BC8C584Be5006: text("e3e1ee09-09a0-4dfb-a05b-c8c584be5006"),
	"89E37247329A44Dc8FccA04A49Cd9E55": text("89e37247-329a-44dc-8fcc-a04a49cd9e55"),
	fd3Af683C4Fd4B01Afdf0Ea3E583601E: text("fd3af683-c4fd-4b01-afdf-0ea3e583601e"),
});

export const srpDe3Dbe098Fb4466EA4E3B9761190D5FcInIndustreeDb = industreeDb.table("srp_de3dbe09_8fb4_466e_a4e3_b9761190d5fc", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	e4B33788Bc9842DdA8359Ddb5F251B93: text("e4b33788-bc98-42dd-a835-9ddb5f251b93"),
	"9B3C3F5566524286A0A78959C57444Cf": text("9b3c3f55-6652-4286-a0a7-8959c57444cf"),
	"27Eacd4EE3A74Cf285Ab4A919004D6Bd": text("27eacd4e-e3a7-4cf2-85ab-4a919004d6bd"),
	"98Ae35A8E8214A27A57DF3C2C7Adabba": text("98ae35a8-e821-4a27-a57d-f3c2c7adabba"),
	d19Fba31184E45BaA376638Cc4Ccd597: text("d19fba31-184e-45ba-a376-638cc4ccd597"),
	a3618AddD5524B1C9Ba8Ee4418D987C9: text("a3618add-d552-4b1c-9ba8-ee4418d987c9"),
	d4Eec95B75Ba49Cb9B2BCc45Ec00Eee9: text("d4eec95b-75ba-49cb-9b2b-cc45ec00eee9"),
	"53E878E207A142BeB36692162549B36E": text("53e878e2-07a1-42be-b366-92162549b36e"),
	c7B3Ab49Aa0745F7A56CB200F94E08F8: text("c7b3ab49-aa07-45f7-a56c-b200f94e08f8"),
	"3D215582B4044496Be07Dd89D7544911": text("3d215582-b404-4496-be07-dd89d7544911"),
	"7Be1Bb8E5B3346D395CbF299096A1964": text("7be1bb8e-5b33-46d3-95cb-f299096a1964"),
	"184B538F90Fd4E29Bb89788231B39804": text("184b538f-90fd-4e29-bb89-788231b39804"),
	f760985DA4Bc4Db38616F718791510A8: text("f760985d-a4bc-4db3-8616-f718791510a8"),
	b53D60Ff87D4414B8F871383A9F189D5: text("b53d60ff-87d4-414b-8f87-1383a9f189d5"),
	"38C23A53Eb4844F3B621B89666648376": text("38c23a53-eb48-44f3-b621-b89666648376"),
	"8B86D6C3485F483CAf20D18132181Acc": text("8b86d6c3-485f-483c-af20-d18132181acc"),
	"802D013FB64448Cf98Ab5C325Bb3D8Ff": text("802d013f-b644-48cf-98ab-5c325bb3d8ff"),
	a1Fba4Fe8Be0469DB371087E200F7255: text("a1fba4fe-8be0-469d-b371-087e200f7255"),
	"0733043FB13C42A7Ac524A4E85Ca7Fdc": text("0733043f-b13c-42a7-ac52-4a4e85ca7fdc"),
	"19651Ec3Bc464D3D841F1B51E073F4C7": text("19651ec3-bc46-4d3d-841f-1b51e073f4c7"),
	"1209C916511A4C228483C812013A137B": text("1209c916-511a-4c22-8483-c812013a137b"),
	b92687D0Ab2F4603Bb676455B3Dda57C: text("b92687d0-ab2f-4603-bb67-6455b3dda57c"),
	b0Fd7D64A9Fb4FeaBa1FB8E27Db6E554: text("b0fd7d64-a9fb-4fea-ba1f-b8e27db6e554"),
	"843Ad0C05Eb6427FAe04263E39F5E3A3": text("843ad0c0-5eb6-427f-ae04-263e39f5e3a3"),
	"2Aef1452E6D94D0C887DF2Eb23153425": text("2aef1452-e6d9-4d0c-887d-f2eb23153425"),
	f0C117Af46204E61B15EE830B25Ead59: text("f0c117af-4620-4e61-b15e-e830b25ead59"),
	"23A86A1CA4E54C3CB40E801Bcb4C1833": text("23a86a1c-a4e5-4c3c-b40e-801bcb4c1833"),
	ed9E2E655D12408B9F010F8C11F7E065: text("ed9e2e65-5d12-408b-9f01-0f8c11f7e065"),
	a6C9177683674167A5AfA0846A78Ca79: text("a6c91776-8367-4167-a5af-a0846a78ca79"),
	"22Bcfaad77E548B497593B63E3354907": text("22bcfaad-77e5-48b4-9759-3b63e3354907"),
	"2A540Aa7Cdd841Cd9470Bb6B6794F5Ac": text("2a540aa7-cdd8-41cd-9470-bb6b6794f5ac"),
	"793E1Fa3D58A4Cc3B947778604Cbeca4": text("793e1fa3-d58a-4cc3-b947-778604cbeca4"),
	c8Ae22Db01C948F8B5C895Baebb7Fcd1: text("c8ae22db-01c9-48f8-b5c8-95baebb7fcd1"),
	fd7D7F4ABf044158Bff679167818E362: text("fd7d7f4a-bf04-4158-bff6-79167818e362"),
	ceafe2610447443884C02217C190F837: text("ceafe261-0447-4438-84c0-2217c190f837"),
	"651C20532B4240Cb99841Bcb5E7D632C": text("651c2053-2b42-40cb-9984-1bcb5e7d632c"),
	d5F0D2137Df14Ec699B37D61D1361Db8: text("d5f0d213-7df1-4ec6-99b3-7d61d1361db8"),
	"6Cd7A2906B9141388Bd7C97D9D45Ab45": text("6cd7a290-6b91-4138-8bd7-c97d9d45ab45"),
	"9Bfccc9C7Ee4444297Dc0A7D27761Cfa": text("9bfccc9c-7ee4-4442-97dc-0a7d27761cfa"),
	d2E40Be345C14A5E929D8Ebf5Cdf1566: text("d2e40be3-45c1-4a5e-929d-8ebf5cdf1566"),
	"101Aa710Dbae414DB60B07732A366Be7": text("101aa710-dbae-414d-b60b-07732a366be7"),
	"2Dd95E0CE5B54E76Bcbd39C2A9Ebfbe6": text("2dd95e0c-e5b5-4e76-bcbd-39c2a9ebfbe6"),
	"062174AeA2B143E8A9Ca958E290861B6": text("062174ae-a2b1-43e8-a9ca-958e290861b6"),
	f2911163530947E7B6F58De56E48D811: text("f2911163-5309-47e7-b6f5-8de56e48d811"),
	"3041C2C94Ead47658980D600Cd81B85C": text("3041c2c9-4ead-4765-8980-d600cd81b85c"),
	"13E53Ff1Aa91428AAde55E356Ca1Beaf": text("13e53ff1-aa91-428a-ade5-5e356ca1beaf"),
	"05D86Dcc68174C1C9B0DEb95Dd9977Ea": text("05d86dcc-6817-4c1c-9b0d-eb95dd9977ea"),
	"5E8869FfC35B4F2BB0977059145D2D3B": text("5e8869ff-c35b-4f2b-b097-7059145d2d3b"),
	fa8C1402686F4CeaA807606C0Cd8973B: text("fa8c1402-686f-4cea-a807-606c0cd8973b"),
	"03Fd2E0B910A45129479Ad4E113D3705": text("03fd2e0b-910a-4512-9479-ad4e113d3705"),
	"23Eed15EAc7D41E98D5549A5999Fd0B0": text("23eed15e-ac7d-41e9-8d55-49a5999fd0b0"),
	"072779194Abd4Cbf83F54632B78D3C8C": text("07277919-4abd-4cbf-83f5-4632b78d3c8c"),
	"0B9B6Cda7Ecd4A0997A7E00F93Ad3F55": text("0b9b6cda-7ecd-4a09-97a7-e00f93ad3f55"),
	"801632A604774Ab38Bb19Fb3A948A7Fb": text("801632a6-0477-4ab3-8bb1-9fb3a948a7fb"),
	"925552C174B44Db8Aa9BFd578B9248B4": text("925552c1-74b4-4db8-aa9b-fd578b9248b4"),
	f199C8BeF83B4188801856Ae8780Fba2: text("f199c8be-f83b-4188-8018-56ae8780fba2"),
	"34A47DffE922411486Ef01F7A478Ca4E": text("34a47dff-e922-4114-86ef-01f7a478ca4e"),
	"4508De996Da84E6FBb96Aa2D06714790": text("4508de99-6da8-4e6f-bb96-aa2d06714790"),
	"92E1056B214C4E00Bd7DFff5275C9C42": text("92e1056b-214c-4e00-bd7d-fff5275c9c42"),
	"0F99A447Fbf042Ff9E8C49Ba0B61C477": text("0f99a447-fbf0-42ff-9e8c-49ba0b61c477"),
	d8B9De4BBb79467FAf8028Ffaaa538D3: text("d8b9de4b-bb79-467f-af80-28ffaaa538d3"),
	bb8766111A76452DB081638B4D5E46F9: text("bb876611-1a76-452d-b081-638b4d5e46f9"),
});

export const srpDfd9Cbf0Fec54F1C861516A66Eb8C6C7InIndustreeDb = industreeDb.table("srp_dfd9cbf0_fec5_4f1c_8615_16a66eb8c6c7", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"2971EeeaDadb4E7BA609F763D40469D3": text("2971eeea-dadb-4e7b-a609-f763d40469d3"),
	"60Ebbeb5Bf65406F9C1EB89A1E9E0Fb1": text("60ebbeb5-bf65-406f-9c1e-b89a1e9e0fb1"),
	"1751Bed744D44E8DAd5D8A90587B9Ef6": text("1751bed7-44d4-4e8d-ad5d-8a90587b9ef6"),
	"9C435Ff1C4Ae42D183D4120E475Ccc18": text("9c435ff1-c4ae-42d1-83d4-120e475ccc18"),
	cf85D88C8Ea542F8827415B930C10Bfa: text("cf85d88c-8ea5-42f8-8274-15b930c10bfa"),
	"0Bb8935212C54883Ba6809E84Fb400Db": text("0bb89352-12c5-4883-ba68-09e84fb400db"),
	a963E7099Faf4290Aa0879E09Cf64094: text("a963e709-9faf-4290-aa08-79e09cf64094"),
	a284748D616244C6Bd0395Ca997Cf57C: text("a284748d-6162-44c6-bd03-95ca997cf57c"),
	"17B169A4740841D1B43DCd67Fc3Feb37": text("17b169a4-7408-41d1-b43d-cd67fc3feb37"),
	"07Bcf674C49D46A596612D4A3188Df2A": text("07bcf674-c49d-46a5-9661-2d4a3188df2a"),
	"73Fb58C6396D4E4BA17BD56A0F785006": text("73fb58c6-396d-4e4b-a17b-d56a0f785006"),
	"8Ef2750C0148479A8B8760D275795E89": text("8ef2750c-0148-479a-8b87-60d275795e89"),
	"603Dd335B6534A0EB2E4F021E222Ad8E": text("603dd335-b653-4a0e-b2e4-f021e222ad8e"),
	"44A31D0C86E042DcA169A14C8Eb6Ca22": text("44a31d0c-86e0-42dc-a169-a14c8eb6ca22"),
	"080F62Ee728F40149A309De02Cadc8A0": text("080f62ee-728f-4014-9a30-9de02cadc8a0"),
	b8A77014Ade442598Dd266D4F5A24A0D: text("b8a77014-ade4-4259-8dd2-66d4f5a24a0d"),
	"0487B37D7Ca245A8A4882A22Aefdb24B": text("0487b37d-7ca2-45a8-a488-2a22aefdb24b"),
	e0C7B4F11E9B4707851D940703B989Af: text("e0c7b4f1-1e9b-4707-851d-940703b989af"),
	"229B0F0AFe2D466CB97B8B99110A129C": text("229b0f0a-fe2d-466c-b97b-8b99110a129c"),
	"9E23DfffC64D4533B589Dd167338A0Eb": text("9e23dfff-c64d-4533-b589-dd167338a0eb"),
	de6B20CfC0344F68Ab8FE03Eab846C6C: text("de6b20cf-c034-4f68-ab8f-e03eab846c6c"),
	"59Ccdf5E612046Eb9E645Cb65Fafa389": text("59ccdf5e-6120-46eb-9e64-5cb65fafa389"),
	"61A881BbB2294441Aa4C163Fea698D9E": text("61a881bb-b229-4441-aa4c-163fea698d9e"),
});

export const srpE8978Ca8A1A246E5Af81683451154469InIndustreeDb = industreeDb.table("srp_e8978ca8_a1a2_46e5_af81_683451154469", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	d5D0966D6E3D430E95Fa09Dc70337A55: text("d5d0966d-6e3d-430e-95fa-09dc70337a55"),
	d5D779Ab73374B1F8120Bb9439D02B30: text("d5d779ab-7337-4b1f-8120-bb9439d02b30"),
	"922397EbB9254Aa5B2A23387Dbe21619": text("922397eb-b925-4aa5-b2a2-3387dbe21619"),
	"17Dda635145C488E8C4653D642000D3A": text("17dda635-145c-488e-8c46-53d642000d3a"),
	"609F182AAbcc4746810061F2Cb53Aef7": text("609f182a-abcc-4746-8100-61f2cb53aef7"),
	"09E50D469A0344AdAb1CE64A557D50B9": text("09e50d46-9a03-44ad-ab1c-e64a557d50b9"),
	"8E898D6AA6B8410893A17Fffbffdfc3D": text("8e898d6a-a6b8-4108-93a1-7fffbffdfc3d"),
	f8F33F6C5B734Dee8C31Ad84348D40F0: text("f8f33f6c-5b73-4dee-8c31-ad84348d40f0"),
	f1B8711A15F748Bf9965Fe60C4Cac7Bc: text("f1b8711a-15f7-48bf-9965-fe60c4cac7bc"),
	d9Ffcf36C493401F9667Ffe6959Ec880: text("d9ffcf36-c493-401f-9667-ffe6959ec880"),
	f86782B74B194D6CB1C35F9Ce3710146: text("f86782b7-4b19-4d6c-b1c3-5f9ce3710146"),
	d03C144D4Ab84Ea3A6D2C087Ff39C57D: text("d03c144d-4ab8-4ea3-a6d2-c087ff39c57d"),
	"25828Abf986E45C1Bdb23Ad8703C91Ce": text("25828abf-986e-45c1-bdb2-3ad8703c91ce"),
	"2C117091170A4Ada92C176Aa3F1154A7": text("2c117091-170a-4ada-92c1-76aa3f1154a7"),
	"4B21F2971F384B53Ac9F97D926Ce3Ce1": text("4b21f297-1f38-4b53-ac9f-97d926ce3ce1"),
	"6B2356C17Ec4408586A7E145Dc3989Aa": text("6b2356c1-7ec4-4085-86a7-e145dc3989aa"),
	"5Be5D9208C784E4CA4600F1376680858": text("5be5d920-8c78-4e4c-a460-0f1376680858"),
	"6E3271Bf183442B6A94FDf2723720E7E": text("6e3271bf-1834-42b6-a94f-df2723720e7e"),
	"3A91Cf6393Ed4147Ae2C47795A0710F0": text("3a91cf63-93ed-4147-ae2c-47795a0710f0"),
	"9A51Ae3215Dd436586C809Ce4A3C84D6": text("9a51ae32-15dd-4365-86c8-09ce4a3c84d6"),
	b7398E37332D415B9631B1Ad3Aebc472: text("b7398e37-332d-415b-9631-b1ad3aebc472"),
	a4699E0432Af43E5936C30B1D939790F: text("a4699e04-32af-43e5-936c-30b1d939790f"),
	cdac1667Ea154577A28FEc35A2Ab72A1: text("cdac1667-ea15-4577-a28f-ec35a2ab72a1"),
	"2458Af3529A14890B678Ae5A5A2983D8": text("2458af35-29a1-4890-b678-ae5a5a2983d8"),
	ada0D432Fe524E98A403Ef5Fd7D93B52: text("ada0d432-fe52-4e98-a403-ef5fd7d93b52"),
	"08A060F1291148Aa9F56B1307057Bd5E": text("08a060f1-2911-48aa-9f56-b1307057bd5e"),
	"2F21Bf587A7B4Cd88003207Dbd4D141F": text("2f21bf58-7a7b-4cd8-8003-207dbd4d141f"),
	"4Adf1B9F973348C5Ae4A87A7Fb194E0F": text("4adf1b9f-9733-48c5-ae4a-87a7fb194e0f"),
	"9Ccad6F9F7Ed4CafB718Ce897Bc2B088": text("9ccad6f9-f7ed-4caf-b718-ce897bc2b088"),
	"827Ec6409607432AB3107641586A213F": text("827ec640-9607-432a-b310-7641586a213f"),
});

export const srpEb59Ae2CD2B54331B616D84A493D5A67InIndustreeDb = industreeDb.table("srp_eb59ae2c_d2b5_4331_b616_d84a493d5a67", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	e91112C32B2C4E3A9095Eea97C672Ff2: text("e91112c3-2b2c-4e3a-9095-eea97c672ff2"),
	"0Fb348E50C87402590252A649D1D72D6": text("0fb348e5-0c87-4025-9025-2a649d1d72d6"),
	"2Dfca3F660C0442E851B2Af687Ccc0A7": text("2dfca3f6-60c0-442e-851b-2af687ccc0a7"),
	b0C4A7709Cfe4002812BAf33B1C83E6A: text("b0c4a770-9cfe-4002-812b-af33b1c83e6a"),
	"25E5Acf100Ec4Fd2A539D2Ab7A9Fa11A": text("25e5acf1-00ec-4fd2-a539-d2ab7a9fa11a"),
	a6F5A3Be00A24Ed5Acc369F1C972Adb8: text("a6f5a3be-00a2-4ed5-acc3-69f1c972adb8"),
	"01D59Dea962A486C833398990A75A421": text("01d59dea-962a-486c-8333-98990a75a421"),
	"07030Ca07Ac8470F87568D8D6Ce75C8B": text("07030ca0-7ac8-470f-8756-8d8d6ce75c8b"),
	"94Bf74Ec3C9142B6B8957C5104893Fbb": text("94bf74ec-3c91-42b6-b895-7c5104893fbb"),
	"3B8239A34Aab4697B7AdB3057Ce9Ce05": text("3b8239a3-4aab-4697-b7ad-b3057ce9ce05"),
	c917366336A74Cd5971825A8D0044B51: text("c9173663-36a7-4cd5-9718-25a8d0044b51"),
	d6E4E452C1E54D0F8771F3Dcd059Cbcf: text("d6e4e452-c1e5-4d0f-8771-f3dcd059cbcf"),
	c6A0FccdD4454974B5Ef8Ad235Ae698C: text("c6a0fccd-d445-4974-b5ef-8ad235ae698c"),
	"49979E5DFfeb498CA2E40D550707C272": text("49979e5d-ffeb-498c-a2e4-0d550707c272"),
	"4Ca759B85Ed74A8988B38C972989F016": text("4ca759b8-5ed7-4a89-88b3-8c972989f016"),
	a34B690A9E9C4737AcdeF6827D60A4A3: text("a34b690a-9e9c-4737-acde-f6827d60a4a3"),
	"03D3Ea934A8942F0Bacd87B31F4Ef282": text("03d3ea93-4a89-42f0-bacd-87b31f4ef282"),
	b875Fe57Ef884C3EAfbb2059772448E5: text("b875fe57-ef88-4c3e-afbb-2059772448e5"),
	"94A7547907F64445Ae84Fbc804D02Ec8": text("94a75479-07f6-4445-ae84-fbc804d02ec8"),
	"6D1D69Bf735045669014C718C1F55C79": text("6d1d69bf-7350-4566-9014-c718c1f55c79"),
	"2F0C763F07Fe47A0A717E9B8F24F5Dba": text("2f0c763f-07fe-47a0-a717-e9b8f24f5dba"),
	de18E8CdD63043C4A30B4Ad8Ffa1A4A8: text("de18e8cd-d630-43c4-a30b-4ad8ffa1a4a8"),
	b1C0A5F4E4C04102B0A6A2855F508Bea: text("b1c0a5f4-e4c0-4102-b0a6-a2855f508bea"),
});

export const srpEcedaa7238084FcdA40C1904E7A2Fb72InIndustreeDb = industreeDb.table("srp_ecedaa72_3808_4fcd_a40c_1904e7a2fb72", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"0Bd7E9B9D202493F993EEeb330610Df2": text("0bd7e9b9-d202-493f-993e-eeb330610df2"),
	"6659815DA1A04Bc5B5F5F8Aa7E273051": text("6659815d-a1a0-4bc5-b5f5-f8aa7e273051"),
	f27C06A24B3B4783B63D6F03241E642A: text("f27c06a2-4b3b-4783-b63d-6f03241e642a"),
	"6Bd9Be05F7A84425Abe3E9Cffe7Ce444": text("6bd9be05-f7a8-4425-abe3-e9cffe7ce444"),
	c78D526343Fb47C18452782Cb1D011D4: text("c78d5263-43fb-47c1-8452-782cb1d011d4"),
	"03C8C1D7Ea914Ffb815651D0E6Bfb00D": text("03c8c1d7-ea91-4ffb-8156-51d0e6bfb00d"),
	"0Dcaedfa4Af54Bc4A193Aa79B4Ff2B21": text("0dcaedfa-4af5-4bc4-a193-aa79b4ff2b21"),
	"450B5Dce29864Ec9Aca418500Ccc93A8": text("450b5dce-2986-4ec9-aca4-18500ccc93a8"),
	"57F879EfE46F425BA070B9194Fe7C98C": text("57f879ef-e46f-425b-a070-b9194fe7c98c"),
	"14E18D90A99449Ce9Fca373E107B230E": text("14e18d90-a994-49ce-9fca-373e107b230e"),
	"0091C39F336D4756Aa21B2De264Cb9Ab": text("0091c39f-336d-4756-aa21-b2de264cb9ab"),
	"40A74F9396714871817D0B32E463D9Ce": text("40a74f93-9671-4871-817d-0b32e463d9ce"),
	a85D6D38B1Cf4Aa3B790092F78B0Ab74: text("a85d6d38-b1cf-4aa3-b790-092f78b0ab74"),
	"72Ff188CC6F6467E88B8122C7C97Ca14": text("72ff188c-c6f6-467e-88b8-122c7c97ca14"),
	bc237Dc0905344A6Bb673D2402D80A1F: text("bc237dc0-9053-44a6-bb67-3d2402d80a1f"),
	e0Fb061FEbe5406FAd62Cc516960Dbb5: text("e0fb061f-ebe5-406f-ad62-cc516960dbb5"),
	"5A667Dab3F6B4A3DBc9A9899F9C41546": text("5a667dab-3f6b-4a3d-bc9a-9899f9c41546"),
	"17Cff83207Cc4F7380871A13Efadbc27": text("17cff832-07cc-4f73-8087-1a13efadbc27"),
	"5Cc66D44123A4D7FA37ABf9F5050Cf36": text("5cc66d44-123a-4d7f-a37a-bf9f5050cf36"),
	d71A444162754Ab58F52C08193545205: text("d71a4441-6275-4ab5-8f52-c08193545205"),
	"238C823B5D9942Dc8538A0A244D72Ad1": text("238c823b-5d99-42dc-8538-a0a244d72ad1"),
	"763Ef4B8E2Bd4C9090397E7Bc53F91Fb": text("763ef4b8-e2bd-4c90-9039-7e7bc53f91fb"),
});

export const srpEfab321DA62C4012Baa8A75Fbce85945InIndustreeDb = industreeDb.table("srp_efab321d_a62c_4012_baa8_a75fbce85945", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"2Ae40Dd477Bf4C5D91B08D481Ee1B7Ff": text("2ae40dd4-77bf-4c5d-91b0-8d481ee1b7ff"),
	f6Fa3Db64E764F4DB976544A1Cf8D47B: text("f6fa3db6-4e76-4f4d-b976-544a1cf8d47b"),
	a37333080Daa4A64B75F0685Aae7762C: text("a3733308-0daa-4a64-b75f-0685aae7762c"),
	"7637B678Ce1D4Ea98314D5Bc84419D96": text("7637b678-ce1d-4ea9-8314-d5bc84419d96"),
	"737C9655Dc22435DB5Fa9654818Defbf": text("737c9655-dc22-435d-b5fa-9654818defbf"),
	a19Edd7E19D948B885C21495176Af20B: text("a19edd7e-19d9-48b8-85c2-1495176af20b"),
	f04E2Ec9Fd7E47578380C25Ec4Ef19C7: text("f04e2ec9-fd7e-4757-8380-c25ec4ef19c7"),
	b75Df8Cd508B4E1E9890E172Acdc7094: text("b75df8cd-508b-4e1e-9890-e172acdc7094"),
	"065Eb3C2690749F68A80E3577A69E777": text("065eb3c2-6907-49f6-8a80-e3577a69e777"),
	"7Ff8Fb31A02F4233Bf5C688F42592A9F": text("7ff8fb31-a02f-4233-bf5c-688f42592a9f"),
	"547A2D13Ad904771A135B28F6A2C3603": text("547a2d13-ad90-4771-a135-b28f6a2c3603"),
	"3C1A3Aeb6Dfc419C84Ae93532Dc50644": text("3c1a3aeb-6dfc-419c-84ae-93532dc50644"),
	"9C38Fc79Cc7B40C985930Ce4A0Dbef8F": text("9c38fc79-cc7b-40c9-8593-0ce4a0dbef8f"),
	"11A79AfeC4404Af7Af37C4Cd4Cb9D8Dd": text("11a79afe-c440-4af7-af37-c4cd4cb9d8dd"),
	"8D2E2B444B654E95A1101755Fd3781F6": text("8d2e2b44-4b65-4e95-a110-1755fd3781f6"),
	"22Fcac89D0794Eb4Be2137C17De57B63": text("22fcac89-d079-4eb4-be21-37c17de57b63"),
	"73350EdaBe7C44C1B31355794041B43F": text("73350eda-be7c-44c1-b313-55794041b43f"),
});

export const srpF04D716426Ec49Be82B91Cbdddfc0038InIndustreeDb = industreeDb.table("srp_f04d7164_26ec_49be_82b9_1cbdddfc0038", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"510E29B601C14E40Ad15Fd7911A4Bb93": text("510e29b6-01c1-4e40-ad15-fd7911a4bb93"),
	"7976E8921D8F4Bfe83B5Cfd09B689C5D": text("7976e892-1d8f-4bfe-83b5-cfd09b689c5d"),
	"4Cdd6978E932462E99B6Bba9A108E77F": text("4cdd6978-e932-462e-99b6-bba9a108e77f"),
	de7D2156A79B41C09001Ed952B98C5E6: text("de7d2156-a79b-41c0-9001-ed952b98c5e6"),
	a197E4Fe9Bce4E93A7B5Ce3D27Ceab24: text("a197e4fe-9bce-4e93-a7b5-ce3d27ceab24"),
	bd28B0533Ece409199EbD715C6497B67: text("bd28b053-3ece-4091-99eb-d715c6497b67"),
	bc84Aa3BF2B14F56A9525165A4E9835C: text("bc84aa3b-f2b1-4f56-a952-5165a4e9835c"),
	"47B9Dd91E9C143Fa8604Cb28B70A5F43": text("47b9dd91-e9c1-43fa-8604-cb28b70a5f43"),
	"81Aba93BEeac4F899Cc7B217169B3C7F": text("81aba93b-eeac-4f89-9cc7-b217169b3c7f"),
});

export const srpF3E9Ea68A22146A18222A7Bcf93Da933InIndustreeDb = industreeDb.table("srp_f3e9ea68_a221_46a1_8222_a7bcf93da933", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"41Bfcc6FB70B48A283Fc71Fa977Ce3Ad": text("41bfcc6f-b70b-48a2-83fc-71fa977ce3ad"),
	cd1F1A4D166048EfB0Ac06B375D201E2: text("cd1f1a4d-1660-48ef-b0ac-06b375d201e2"),
	"5Dae48B7455D43Db9Bc7D1Cdda782692": text("5dae48b7-455d-43db-9bc7-d1cdda782692"),
	d3B6142626Ab4F9AB7BaFd82587B9A2F: text("d3b61426-26ab-4f9a-b7ba-fd82587b9a2f"),
	"4E86F8505F414048Ab28053228468B6A": text("4e86f850-5f41-4048-ab28-053228468b6a"),
	"3Be5Ef2934494E419D1B63637Cb56623": text("3be5ef29-3449-4e41-9d1b-63637cb56623"),
	dd92940BEf6141CbA25C1Fe57D9A7984: text("dd92940b-ef61-41cb-a25c-1fe57d9a7984"),
	ecfd253E754A44949E42Bb10707B6085: text("ecfd253e-754a-4494-9e42-bb10707b6085"),
	"91D2171A0B11424EA49289A0518F2D20": text("91d2171a-0b11-424e-a492-89a0518f2d20"),
	f5391035C80A431784BaCd2F303Fe319: text("f5391035-c80a-4317-84ba-cd2f303fe319"),
	be73Ce1397A84D9A9Fa317B98B843E22: text("be73ce13-97a8-4d9a-9fa3-17b98b843e22"),
	"97Ee3577572041E4982843E8Afc3Ef84": text("97ee3577-5720-41e4-9828-43e8afc3ef84"),
	"0F15E83298144Aa7B7C5954F9C18911B": text("0f15e832-9814-4aa7-b7c5-954f9c18911b"),
	ebb56335F97746Dd9F00465Cec393140: text("ebb56335-f977-46dd-9f00-465cec393140"),
	abc1F480Ed3C410C8D6405B8Bc4E363B: text("abc1f480-ed3c-410c-8d64-05b8bc4e363b"),
	"7Fc60260Fe554B268Fff5Fbaa1398Abf": text("7fc60260-fe55-4b26-8fff-5fbaa1398abf"),
	ebbe48C3D0934A5CAca8Ba359E89049F: text("ebbe48c3-d093-4a5c-aca8-ba359e89049f"),
	"4E7583BcD6244DebAc9CBda7017D662A": text("4e7583bc-d624-4deb-ac9c-bda7017d662a"),
	d9Be3B3F81144839824F64214F5Fd92A: text("d9be3b3f-8114-4839-824f-64214f5fd92a"),
	cdedfdbd66584563977F172D35B19494: text("cdedfdbd-6658-4563-977f-172d35b19494"),
	"3Bc710E8E3F14098900F9375995Ae5E9": text("3bc710e8-e3f1-4098-900f-9375995ae5e9"),
	"5860Db7FB83C4948B3A118B838463308": text("5860db7f-b83c-4948-b3a1-18b838463308"),
	b0F8621F31254808978F919E4F6C3181: text("b0f8621f-3125-4808-978f-919e4f6c3181"),
	"40Ba90FeF42448A3B0496683D3De3C8B": text("40ba90fe-f424-48a3-b049-6683d3de3c8b"),
	"104Cf7309D9D4244B9Fb75Dad136E815": text("104cf730-9d9d-4244-b9fb-75dad136e815"),
	c46C9510Ae0945CeA9159623B3735D48: text("c46c9510-ae09-45ce-a915-9623b3735d48"),
	"3D26481BDb7140B6A4B3670Ffb69721C": text("3d26481b-db71-40b6-a4b3-670ffb69721c"),
	"0C3D53EfB352463AA1C7E4F1717D01Cd": text("0c3d53ef-b352-463a-a1c7-e4f1717d01cd"),
	"915380C0De354Bf1B89C7Cdacd4375B3": text("915380c0-de35-4bf1-b89c-7cdacd4375b3"),
	daf5A720623D4B37Bee8Eca0A8B3D196: text("daf5a720-623d-4b37-bee8-eca0a8b3d196"),
	e0A28B990Def449B907BBb9Da39D206B: text("e0a28b99-0def-449b-907b-bb9da39d206b"),
	"684184F74Fcc4FffAe86B9B5F2Dc9E29": text("684184f7-4fcc-4fff-ae86-b9b5f2dc9e29"),
	a41Ef26EE8784Dbf909697B159E3A336: text("a41ef26e-e878-4dbf-9096-97b159e3a336"),
});

export const srpF45Ddf0C741C4D76993B988Fedf404AbInIndustreeDb = industreeDb.table("srp_f45ddf0c_741c_4d76_993b_988fedf404ab", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	e7A2CccaAa734A25B648C9E5E63Ac6Fc: text("e7a2ccca-aa73-4a25-b648-c9e5e63ac6fc"),
	"202B2Cfd65Ac4F3B98D6D24C5Ecddeef": text("202b2cfd-65ac-4f3b-98d6-d24c5ecddeef"),
	"750C9716682C4Ef69FfdB642909A6806": text("750c9716-682c-4ef6-9ffd-b642909a6806"),
	e4Da2F714C5E4Bc291E8C659Fbe8Aace: text("e4da2f71-4c5e-4bc2-91e8-c659fbe8aace"),
	d8D9F4359C6F4Be491188Eb36E275F60: text("d8d9f435-9c6f-4be4-9118-8eb36e275f60"),
	"36939604Dab24CabAea60490D7E1D9B3": text("36939604-dab2-4cab-aea6-0490d7e1d9b3"),
	"51B03F3541B44F0C8C80922D73386988": text("51b03f35-41b4-4f0c-8c80-922d73386988"),
	da2D8De6Be9547C59D30159E6A14C214: text("da2d8de6-be95-47c5-9d30-159e6a14c214"),
	"38D84A02C5D74Cf2B5DfE3B3D3088Bb8": text("38d84a02-c5d7-4cf2-b5df-e3b3d3088bb8"),
	d46005D181044156A33E04Ee7Ab2C0Ad: text("d46005d1-8104-4156-a33e-04ee7ab2c0ad"),
	"6Ba5221C217844BeBfb6E097D78B9Db3": text("6ba5221c-2178-44be-bfb6-e097d78b9db3"),
	e9Ddcc4D1B9D4Ab7A497Babc0145Dc41: text("e9ddcc4d-1b9d-4ab7-a497-babc0145dc41"),
});

export const srpF9533B96E9394382891329B574E01FdfInIndustreeDb = industreeDb.table("srp_f9533b96_e939_4382_8913_29b574e01fdf", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	d3834Bb81Cc448A689B57E55226A8D05: text("d3834bb8-1cc4-48a6-89b5-7e55226a8d05"),
	"6959608A69304E0E8B89Adb72293140F": text("6959608a-6930-4e0e-8b89-adb72293140f"),
	"8A5428AeFf3F49B0A7E33Feac3607C16": text("8a5428ae-ff3f-49b0-a7e3-3feac3607c16"),
	"75D961775B6D478E9F73Ccdfcb9Ddc0B": text("75d96177-5b6d-478e-9f73-ccdfcb9ddc0b"),
	"6D665986477243Aa97Bc4Bfea879E2Bd": text("6d665986-4772-43aa-97bc-4bfea879e2bd"),
	aaa438250C1A435EA4361438B7606F2D: text("aaa43825-0c1a-435e-a436-1438b7606f2d"),
	da7C4Efa206F48De8909563041D1546A: text("da7c4efa-206f-48de-8909-563041d1546a"),
	"4E0Dd002C2484Cbf85714B68B95238E9": text("4e0dd002-c248-4cbf-8571-4b68b95238e9"),
	cfd21D3085D6417C830B5Ba2E157D474: text("cfd21d30-85d6-417c-830b-5ba2e157d474"),
	d066B38C62B543F3812593A04D2398C7: text("d066b38c-62b5-43f3-8125-93a04d2398c7"),
	"9Ce2B2175A104716B096F31495Ba686B": text("9ce2b217-5a10-4716-b096-f31495ba686b"),
	"61552B5F7Dbd4460Ac9DF2A09B6E1225": text("61552b5f-7dbd-4460-ac9d-f2a09b6e1225"),
	"8D31B4789A6C4F4EBecbB1B895B51220": text("8d31b478-9a6c-4f4e-becb-b1b895b51220"),
	d674A23C5B8B4524B87782B338528992: text("d674a23c-5b8b-4524-b877-82b338528992"),
	"74F51205Cf4D4919A15257Cac7E18113": text("74f51205-cf4d-4919-a152-57cac7e18113"),
	"968D4A903964478E91Cb9B808E89140B": text("968d4a90-3964-478e-91cb-9b808e89140b"),
	"2491F223F0B94EacA9Dc196238070C39": text("2491f223-f0b9-4eac-a9dc-196238070c39"),
	aa65504DB8E446EbA1440B545F6782B1: text("aa65504d-b8e4-46eb-a144-0b545f6782b1"),
	"0Accf9C064A04FddB38A917B89D5C834": text("0accf9c0-64a0-4fdd-b38a-917b89d5c834"),
	"7F306Fd4Abd44601B48C2722Aebe6Bdc": text("7f306fd4-abd4-4601-b48c-2722aebe6bdc"),
	a3D48C59518E41199Db72A08C8787Bd7: text("a3d48c59-518e-4119-9db7-2a08c8787bd7"),
	bfd4284DD85348Ca9812061Ce9862061: text("bfd4284d-d853-48ca-9812-061ce9862061"),
	"5376497C661D41B28C2119A08Fd5171B": text("5376497c-661d-41b2-8c21-19a08fd5171b"),
	dfaed266Ba0A4E409A95Fab18B1Af4F4: text("dfaed266-ba0a-4e40-9a95-fab18b1af4f4"),
	"3C4C95979Bae43259Cc8Ef99A350A44A": text("3c4c9597-9bae-4325-9cc8-ef99a350a44a"),
	b58F7Eb00661448A9Da9Bdcb55Cfe406: text("b58f7eb0-0661-448a-9da9-bdcb55cfe406"),
	"3013A63751C847F581C9Dc507F2218E5": text("3013a637-51c8-47f5-81c9-dc507f2218e5"),
	"246D4D7A945546C0Aa35C41Cb26E3Dfe": text("246d4d7a-9455-46c0-aa35-c41cb26e3dfe"),
	"1360Aa69F2E84B57Bf07618641A6B467": text("1360aa69-f2e8-4b57-bf07-618641a6b467"),
	"387Fd0D3A8524E559BbaD5C8Ff5Fa247": text("387fd0d3-a852-4e55-9bba-d5c8ff5fa247"),
	d7B57399C2Ea4Eb39A50Ab4Ee9F35803: text("d7b57399-c2ea-4eb3-9a50-ab4ee9f35803"),
	b256464A64A74949B9761B1160505D4A: text("b256464a-64a7-4949-b976-1b1160505d4a"),
	"776843407Db94A01B66B3C13D8Da834D": text("77684340-7db9-4a01-b66b-3c13d8da834d"),
	bfc2Da6CAc9445608010D7D768946B30: text("bfc2da6c-ac94-4560-8010-d7d768946b30"),
	"060E5E7EF2B74859Af1102A57A66F1Ba": text("060e5e7e-f2b7-4859-af11-02a57a66f1ba"),
	f6D9Fe3468024911B399Daa236Fb5737: text("f6d9fe34-6802-4911-b399-daa236fb5737"),
	"59D08717Dce14C119708Ac899850B9E3": text("59d08717-dce1-4c11-9708-ac899850b9e3"),
	"3844625CCbc44530B89D8C344F8578D2": text("3844625c-cbc4-4530-b89d-8c344f8578d2"),
	c1Ccb3313D184909Bdc18070A6D28B30: text("c1ccb331-3d18-4909-bdc1-8070a6d28b30"),
});

export const srpFa3Aafa216C945019324828B84C71166InIndustreeDb = industreeDb.table("srp_fa3aafa2_16c9_4501_9324_828b84c71166", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"6B71F930A5Ac428EB287F74E0Dda7D14": text("6b71f930-a5ac-428e-b287-f74e0dda7d14"),
	"89E163598D504Af7B06FBe558A1Bbd6C": text("89e16359-8d50-4af7-b06f-be558a1bbd6c"),
	c2843167D6F64A4F990DD42D17Cfde71: text("c2843167-d6f6-4a4f-990d-d42d17cfde71"),
	"4Dcd555F9E1D4042B01255Af86730D7E": text("4dcd555f-9e1d-4042-b012-55af86730d7e"),
	"6801C030B9Cf4Dbc939D9F18D4Ce1483": text("6801c030-b9cf-4dbc-939d-9f18d4ce1483"),
	b4470Ce926Ea4Dc79691A7C3C6A59810: text("b4470ce9-26ea-4dc7-9691-a7c3c6a59810"),
	d13E0A5C01F247Ad99023Daf89420Db9: text("d13e0a5c-01f2-47ad-9902-3daf89420db9"),
	b0854630B3344A69A97EBec58312E565: text("b0854630-b334-4a69-a97e-bec58312e565"),
	"646D8Be4B1D240Fe9B42237Aa1Abbaa8": text("646d8be4-b1d2-40fe-9b42-237aa1abbaa8"),
	"4Dd9599684E54A639B198278E553Deb7": text("4dd95996-84e5-4a63-9b19-8278e553deb7"),
	c117E77A3B7442499Ff326D4A97353A9: text("c117e77a-3b74-4249-9ff3-26d4a97353a9"),
	ab1004CdDbb6487F9CdcA060F9456B5E: text("ab1004cd-dbb6-487f-9cdc-a060f9456b5e"),
	a0F1A425298B4A74Ad59A1B3769993Ce: text("a0f1a425-298b-4a74-ad59-a1b3769993ce"),
	"5E36D8D15F8D44A991788B13Cdc33357": text("5e36d8d1-5f8d-44a9-9178-8b13cdc33357"),
	b485C52ADf864C8BAa35E91Ac6032612: text("b485c52a-df86-4c8b-aa35-e91ac6032612"),
	"574E552BD8C2468984B6F1Ff833C2Cb5": text("574e552b-d8c2-4689-84b6-f1ff833c2cb5"),
	"6D3A208C0Ef04F3E985E1B40Cb51Fd1E": text("6d3a208c-0ef0-4f3e-985e-1b40cb51fd1e"),
	"91B11F166F344F8D8A0A33Affc5Bf470": text("91b11f16-6f34-4f8d-8a0a-33affc5bf470"),
	c147Df0E4Bd94D66Ba5C2Bfcc755D5Bf: text("c147df0e-4bd9-4d66-ba5c-2bfcc755d5bf"),
	c84Fba3D13B74662B9AaAc464472831C: text("c84fba3d-13b7-4662-b9aa-ac464472831c"),
	"84C0Ebe91A1C4F8788AaEfb80890D380": text("84c0ebe9-1a1c-4f87-88aa-efb80890d380"),
	"76C5B1579E9B428AA15722Ead6Dc75B2": text("76c5b157-9e9b-428a-a157-22ead6dc75b2"),
});

export const srpFacdf3D37A8B42339D219175398C0794InIndustreeDb = industreeDb.table("srp_facdf3d3_7a8b_4233_9d21_9175398c0794", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"0562F0Ab125D46CaAf4B1314899Fd779": text("0562f0ab-125d-46ca-af4b-1314899fd779"),
	"83768Abf60924E14B3883Dff41556E2B": text("83768abf-6092-4e14-b388-3dff41556e2b"),
	a0590Eac39864DdaA1B8Eb3A90Be08Ec: text("a0590eac-3986-4dda-a1b8-eb3a90be08ec"),
	"876C2B2FF84E4E67930EDc96Ac51B752": text("876c2b2f-f84e-4e67-930e-dc96ac51b752"),
	e5B00769F6494F208Cd98F8E37509608: text("e5b00769-f649-4f20-8cd9-8f8e37509608"),
	"5237356A34B840D29C9A83A53345C64D": text("5237356a-34b8-40d2-9c9a-83a53345c64d"),
	af786A36511A4Dce92045870D7B59578: text("af786a36-511a-4dce-9204-5870d7b59578"),
	"20Ef0EadD55746F0890C5D7B3F967619": text("20ef0ead-d557-46f0-890c-5d7b3f967619"),
	"3Eaacf175Cba4Bf68926E8Cedf63D2Dd": text("3eaacf17-5cba-4bf6-8926-e8cedf63d2dd"),
	"1037D32FE9894E3687938A042F9Be43E": text("1037d32f-e989-4e36-8793-8a042f9be43e"),
	c9C99B03C475489F97389C2770293D8B: text("c9c99b03-c475-489f-9738-9c2770293d8b"),
	"019F28Ac2B874651B8AcA4D42Ac5C91F": text("019f28ac-2b87-4651-b8ac-a4d42ac5c91f"),
	"37A031819B1D49909Fb08D896452D7C7": text("37a03181-9b1d-4990-9fb0-8d896452d7c7"),
	"966181Ca4A2A454C9A176130Deafe019": text("966181ca-4a2a-454c-9a17-6130deafe019"),
	"8Af538Db57E84FbaA4136A71215Da6A8": text("8af538db-57e8-4fba-a413-6a71215da6a8"),
	"9D44E989Fdca4531Bbbe21A6Ca87Aa8D": text("9d44e989-fdca-4531-bbbe-21a6ca87aa8d"),
	d6420282C2664C3D99C491Fe575412C9: text("d6420282-c266-4c3d-99c4-91fe575412c9"),
	ab6C220C555C425DB6A5Ecf9D233056E: text("ab6c220c-555c-425d-b6a5-ecf9d233056e"),
	"3Dfd10De93F841B797EbA711A1Cd6D7B": text("3dfd10de-93f8-41b7-97eb-a711a1cd6d7b"),
});

export const srpFf55021824Ae4E7B9A7395484Af70078InIndustreeDb = industreeDb.table("srp_ff550218_24ae_4e7b_9a73_95484af70078", {
	submittedBy: text("submitted_by"),
	crpId: text("crp_id"),
	submittedDateTime: text("submitted_date_time"),
	instanceid: text().primaryKey().notNull(),
	"4C0440A80F8843F2Bf71326238564331": text("4c0440a8-0f88-43f2-bf71-326238564331"),
	acf619C17B64449683D2C40C34Ab1800: text("acf619c1-7b64-4496-83d2-c40c34ab1800"),
	"42F8038D49254E8F9A65B327Afd0Eb9F": text("42f8038d-4925-4e8f-9a65-b327afd0eb9f"),
	bd53F212Dcf341FdB01342Eccc941Cef: text("bd53f212-dcf3-41fd-b013-42eccc941cef"),
	"53Ccce9D9Fbf4E4AB1C2Dcc48Efd6F2D": text("53ccce9d-9fbf-4e4a-b1c2-dcc48efd6f2d"),
	"6736336BB0B54F1E98D35F26E3E6Fa6D": text("6736336b-b0b5-4f1e-98d3-5f26e3e6fa6d"),
	e7817D819B1E4F14B6F5C8B5Dc82785D: text("e7817d81-9b1e-4f14-b6f5-c8b5dc82785d"),
	"486C6Dd6D2C14210Aba3Ac408C7960A5": text("486c6dd6-d2c1-4210-aba3-ac408c7960a5"),
	"891381D648774505B202Fc2461B23B59": text("891381d6-4877-4505-b202-fc2461b23b59"),
	"13958351F6A843Dc90FbB5Df6D9587Ea": text("13958351-f6a8-43dc-90fb-b5df6d9587ea"),
	"05Ece0F0Fcdd46AdAb60B87A36050Cd0": text("05ece0f0-fcdd-46ad-ab60-b87a36050cd0"),
	"50B0C868Adda41F0B093871Bdfaac99D": text("50b0c868-adda-41f0-b093-871bdfaac99d"),
	"65B8786E309D40798F44596317457117": text("65b8786e-309d-4079-8f44-596317457117"),
	"008DadaaCda54D6CA66430F543C306A8": text("008dadaa-cda5-4d6c-a664-30f543c306a8"),
	"19653147Cd7B4438B7D8B7B27C6D3D80": text("19653147-cd7b-4438-b7d8-b7b27c6d3d80"),
	aa27Bf7592E34B95B8E7Ed01Da6Eaff6: text("aa27bf75-92e3-4b95-b8e7-ed01da6eaff6"),
	"48Dd47048F3D40C7Ac109F1B763D708F": text("48dd4704-8f3d-40c7-ac10-9f1b763d708f"),
	e15A673817D5452C8A3FC6970E67D978: text("e15a6738-17d5-452c-8a3f-c6970e67d978"),
	"9C88D01A2F1440758B2C6B79489F629F": text("9c88d01a-2f14-4075-8b2c-6b79489f629f"),
	c9Ea7A583Bf144Cd92Eb9F4De033A754: text("c9ea7a58-3bf1-44cd-92eb-9f4de033a754"),
	"3C0F4168D6334277A282Eedb12C0391F": text("3c0f4168-d633-4277-a282-eedb12c0391f"),
	e1Ccd1083Ad34Ac5825C6E9Fe1305Fd6: text("e1ccd108-3ad3-4ac5-825c-6e9fe1305fd6"),
	d383633B20114DefBfa1Daf8Ec12Dabd: text("d383633b-2011-4def-bfa1-daf8ec12dabd"),
	"4A1F19D371724B6BAbbd9A6Dc4E0F9Cd": text("4a1f19d3-7172-4b6b-abbd-9a6dc4e0f9cd"),
	"6C48FcfaDff340E5Ae95Aa0588C7E254": text("6c48fcfa-dff3-40e5-ae95-aa0588c7e254"),
	"01025F64425742E2A3D72E0F5F7B23D2": text("01025f64-4257-42e2-a3d7-2e0f5f7b23d2"),
	e44F366265B24F7A8CebBaabb6987778: text("e44f3662-65b2-4f7a-8ceb-baabb6987778"),
	"5669F7D1A7B24E71972910338A06C15A": text("5669f7d1-a7b2-4e71-9729-10338a06c15a"),
	fac0Fe863Bcc4D088934600718D33C9F: text("fac0fe86-3bcc-4d08-8934-600718d33c9f"),
	"713Fc1E989Ad4Bb195EeBd710Fb7B47D": text("713fc1e9-89ad-4bb1-95ee-bd710fb7b47d"),
});

export const surveyResponsePivotInIndustreeDb = industreeDb.table("survey_response_pivot", {
	instanceid: text().primaryKey().notNull(),
	age: text("Age"),
	"areYouAPartOfASelfHelpGroup?": text("Are you a part of a Self Help Group?"),
	"didYouHaveAnyInsuranceBeforeJoiningThisUnit ?": text("Did you have any insurance before joining this unit ?"),
	district: text("District"),
	"doYouBelongToParticularlyVulnerableTribalGroup (pvtg)?": text("Do you belong to Particularly vulnerable tribal group (PVTG)?"),
	doYouFeelConfidentInYourAbilityToAdaptTraditionalTech: text("Do you feel confident in your ability to adapt traditional tech"),
	"doYouHaveABankAccount?": text("Do you have a bank account?"),
	doYouHaveAccessToToilet: text("Do you have access to Toilet"),
	"doYouHaveAnAtmCard?": text("Do you have an ATM Card?"),
	"doYouOwnAnyLandInYourName?": text("Do you own any land in your name?"),
	"doYouStayInAnOwnedOrRentedHouse?": text("Do you stay in an owned or rented house?"),
	doYouTakeOwnershipOfYourWork: text("Do you take ownership of your work"),
	"duringYourWorkAtTheEnterpriseHaveYouLearntANewSkill,": text("During your work at the enterprise have you learnt a new skill,"),
	endlineMonth: text("Endline month"),
	explainAnyChangeInTheBehaviourOfYourFamilyMembersTowa: text("Explain any change in the behaviour of your family members towa"),
	fullName: text("Full name"),
	haveAnyOfYourFamilyMembersMigratedToOtherPlacesInSea: text("Have any of your family members migrated to other places in sea"),
	haveYouEverMentoredOrSupportedOtherWomenArtisansInDev: text("Have you ever mentored or supported other women artisans in dev"),
	howMuchDidYourFamilySpendInTheLastMonthOnHealthIssu: text("How much did your family spend in the last month on health issu"),
	"howMuchDoesYourFamilySpendMonthlyOnChildren'sEducation": text("How much does your family spend monthly on children's education"),
	"howMuchDoesYourHouseholdEarnMonthly ?": text("How much does your household earn monthly ?"),
	"howMuchOfYourMonthlyIncomeAreYouAbleToSave (putInBa": text("How much of your monthly income are you able to save (put in ba"),
	"howMuchTotalSavingsDoesYourHouseholdHave ?": text("How much total savings does your household have ?"),
	howOftenDoYouParticipateInMakingFamilyDecisionsThatAr: text("How often do you participate in making family decisions that ar"),
	howOftenDoYouParticipateInMakingMajorHouseholdFinancia: text("How often do you participate in making major household financia"),
	"ifAtmCardIsBeingUsedBySomeoneElse,WhatAreTheReasons": text("If ATM card is being used by someone else, what are the reasons"),
	"ifYes,WhoIsUsing": text("If yes, who is using"),
	"ifYouWereEarningBeforeJoiningThisUnit,AroundHowManyD": text("If you were earning before joining this unit, around how many d"),
	"ifYouWereEarningBeforeJoiningThisUnit,DidYouEarnThe": text("If you were earning before joining this unit, did you earn the "),
	"ifYouWereEarningBeforeJoiningThisUnit,DidYouHaveAWr": text("If you were earning before joining this unit, did you have a wr"),
	"ifYouWereEarningBeforeJoiningThisUnit,HowSafeDidYou": text("If you were earning before joining this unit, how safe did you "),
	"ifYouWereEarningBeforeJoiningThisUnit,WhatWasYourMon": text("If you were earning before joining this unit, what was your mon"),
	location: text("Location"),
	"onAnAverage,HowMuchDidYourFamilySpendEachMonthOnFoo": text("On an average, How much did your family spend each month on foo"),
	panchayat: text("Panchayat"),
	producerId: text("Producer ID"),
	state: text("State"),
	village: text("Village"),
	"whatAllHouseholdAssetsYouOwn?TickAllThatApplies": text("What all household assets you own? tick all that applies"),
	"whatAmountOfPersonalSavingsDoYouHaveForYourself (separ": text("What amount of personal savings do you have for yourself (separ"),
	"whatAreTheJobsThatYourHouseholdMembersAreInvolvedIn?": text("What are the jobs that your household members are involved in?"),
	"whatIsTheMainFuelUsedForCookingInYourHouse ?": text("What is the main fuel used for cooking in your house ?"),
	"whatIsTheSourceOfDrinkingWaterInYourHouse ?": text("What is the source of drinking water in your house ?"),
	whatIsYourAverageIncomePerMonth: text("What is your average income per month"),
	"whatIsYourCaste?": text("What is your caste?"),
	whatIsYourCurrentRoleInTheEnterprise: text("What is your current role in the enterprise"),
	"whatIsYourEducationalQualification?": text("What is your educational qualification?"),
	"whatIsYourGender?": text("What is your gender?"),
	"whatIsYourMaritalStatus?": text("What is your marital status?"),
	"whatIsYourReligion?": text("What is your religion?"),
	"whatKindOfSchoolAreYourChildrenAttending?": text("What kind of school are your children attending?"),
	whatKindOfToiletYouUse: text("What kind of Toilet you use"),
	"whatTypeOfHouseDoYouLiveIn?": text("What type of house do you live in?"),
	whatWasYourRoleWhenYouJoinedTheEnterprise: text("What was your role when you joined the Enterprise"),
	whatWorkWereYouDoingInTheThreeMonthsBeforeJoiningThi: text("What work were you doing in the three months before joining thi"),
	"whenYouNeedToSpendMoney,DoYouHaveToAskSomeoneForPe": text("When you need to spend money, do you have to ask someone for pe"),
	"whereDoesYourHouseholdSaveMoney?": text("Where does your household save money?"),
	"whereDoYouKeepYourPersonalSavings?CheckAllThatApply": text("Where do you keep your personal savings? Check all that apply."),
	"whereDoYouSpendYourEarnings?": text("Where do you spend your earnings?"),
	"whichLanguageAreYouMostComfortableToRead,Write &Speak?": text("Which language are you most comfortable to read, write & speak?"),
});

export const "surveyResponsePivot3MhBaselineSurveyOfFarmers_(bamboInIndustreeDb" = industreeDb.table("survey_response_pivot_3._mh_-_baseline_survey_of_farmers_(bambo", {
	instanceid: text().primaryKey().notNull(),
	"fullNameAsPerAadhaarCard (आधारकार्ड": text("Full Name - as per Aadhaar Card (आधार कार्ड"),
	howManyGunthasOfLandArePlannedForBambooBlockPlantatio: text("How many gunthas of land are planned for bamboo block plantatio"),
	"aadhaarNo. (आधारक्रमांक)": text("Aadhaar No. (आधार क्रमांक) "),
	"noOfAdultFemaleMembersInFamily (age18AndAbove)क": text("No. of adult Female members in family (age 18 and above) -  क"),
	"howManyMembersWouldLikeToRegisterFromOneFamily? (क": text("How many members would like to register from one family? (क"),
	"noOfChildrenInFamily (ageBelow18)कुटुंबा": text("No. of children in family (age below 18)  कुटुंबा"),
	"totalLandHoldingInAcre (एकूणमालकीज": text("Total Land holding - In Acre (एकूण  मालकी ज"),
	"branchName (शाखा)": text("Branch Name (शाखा)"),
	"totalBarrenLandHoldingInAcre (एकूणमालक": text("Total Barren Land holding - In Acre (एकूण मालक"),
	"block (तालुका)": text("Block (तालुका)"),
	"majorlyCultivatedCrops (प्रमुखपिके)": text("Majorly Cultivated Crops (प्रमुख पिके)"),
	"doYouHaveAccessToSmartPhone? (तुमच्याकड": text("Do you have access to Smart Phone? (तुमच्याकड"),
	"doYouHaveLivestock? (तुमच्याकडेपश": text("Do you have livestock? (तुमच्याकडे पश"),
	"dateOfBirth (जन्मदिनांक)": text("Date of birth (जन्म दिनांक)"),
	"mbtCode (एमबीटीकोड)": text("MBT Code (एमबीटी कोड)"),
	"whichLivestockDoYouHave? (तुमच्याकडे": text("Which livestock do you have? (तुमच्याकडे "),
	"areYouAPartOfAnySelfHelpGroup? (तुम्हीक": text("Are you a part of any Self-Help Group? (तुम्ही क"),
	"state (राज्य)": text("State (राज्य)"),
	"typeOfLand (जमिनीचाप्रकार)": text("Type of land (जमिनीचा प्रकार)"),
	"ifsc (ifscकोड)": text("IFSC (IFSC कोड)"),
	"educationalQualification (शिक्षण)": text("Educational Qualification (शिक्षण)"),
	"gramPanchayatName (ग्रामपंचायतीच": text("Gram Panchayat Name (ग्राम पंचायतीच"),
	"age (वय)": text("Age (वय)"),
	"bankAccountHolderName (asMentionedOnTheBankPassbook)": text("Bank Account Holder Name (as mentioned on the bank passbook) "),
	"landOwnershipNameOfTheLandholder (जमीनधार": text("Land Ownership - Name of the landholder (जमीनधार"),
	"colorOfRationCard (शिधापत्रिकेचा": text("Color of Ration Card (शिधा पत्रिकेचा "),
	"district (जिल्हा)": text("District (जिल्हा)"),
	"bankAccountNumber (बँकखातेक्रमां": text("Bank Account Number (बँक खाते क्रमां"),
	"sourceOfIncome (उत्पन्नाचेसाधन)": text("Source of Income (उत्पन्नाचे साधन)"),
	"noOfAdultMaleMembersInFamily (age18AndAbove)क": text("No. of adult male members in family (age 18 and above) -  क"),
	"writeDownWhatCropsWerePreviouslyGrownOnThisFarmLand (": text("Write down what crops were previously grown on this farm land ("),
	"landUnit (जमीनमापनएकक)": text("Land Unit (जमीन मापन एकक)"),
	"totalAgricultureLandHoldingInAcre (एकूणमा": text("Total Agriculture Land holding - In Acre (एकूण मा"),
	"landSurveyNumber (plotWhereBambooWillBePlanted) - (ज": text("Land Survey Number (plot where bamboo will be planted) - (ज"),
	"totalBarrenLandHoldingInGuntha (एकूणमाल": text("Total Barren Land holding - In Guntha (एकूण माल"),
	"relationshipOfFarmerWithTheLandholder (नोंदणी": text("Relationship of farmer with the landholder (नोंदणी "),
	"gender (लिंग)": text("Gender (लिंग)"),
	"village (गावाचेनाव)": text("Village (गावाचे नाव)"),
	"totalAgricultureLandHoldingInGuntha (एकूणमा": text("Total Agriculture Land holding - In Guntha (एकूण मा"),
	"caste (जात)": text("Caste (जात)"),
	"isBambooPlantationLandIsBarrenLandOrAgriculturalLand?": text("Is bamboo plantation land is barren land or agricultural land? "),
	"uploadAPhotoOfAdharCard (आधारकार्डच": text("Upload a photo of Adhar Card (आधार कार्डच"),
	"yourSelfHelpGroupIsFormedUnderWhichInstitution? (त": text("Your  Self-Help Group is formed under which institution? (त"),
	"distanceBetweenPlantationLandAndHomeLocationInKm (घ": text("Distance between plantation land and home location in Km (घ"),
	"typeOfPlannedBambooPlantation (नियोजितबा": text("Type of planned bamboo plantation (नियोजित बा"),
	"contactNumber (संपर्कक्र.)": text("Contact Number (संपर्क क्र.)"),
	"photoOfBankPassbook (बँकेच्यापासब": text("Photo of Bank passbook (बँकेच्या पासब"),
	"forTheBlockPlantation,HowManyBambooSaplingsWillBeTake": text("For the block plantation, how many bamboo saplings will be take"),
	"rationCardNo. (शिधापत्रिकाक्र.)": text("Ration Card No. (शिधा पत्रिका क्र.)"),
	"statusOfFarmer |शेतकऱ्यांचीस्थ": text("Status of Farmer | शेतकऱ्यांची स्थ"),
});

export const "surveyResponsePivot51MhLandVerificationForm_(fieldTeInIndustreeDb" = industreeDb.table("survey_response_pivot_5.1_mh_-_land_verification_form_(field_te", {
	instanceid: text().primaryKey().notNull(),
	isThereAnIrrigationFacilityOnPlannedPlantationLandFor: text("Is there an irrigation facility on planned plantation land for "),
	"pleaseSpecifyTheReason (कृपयाकारणनम": text("Please specify the reason (कृपया कारण नम"),
	mbtCode: text("MBT Code"),
	village: text("Village"),
	"isTheFarmerInterestedInLemonGrassIntercrop? (गवत": text("Is the farmer interested in lemon grass intercrop? (गवत"),
	landArea: text("Land Area"),
	"canTheVehiclePass? (रस्त्याचीस्थि": text("Can the vehicle pass? (रस्त्याची स्थि"),
	"percentOfSlope (उताराचीतीव्रता %": text("Percent of slope (उताराची तीव्रता %"),
	"uploadAPhotoOfTheLand (जमिनीचाफोटो": text("Upload a photo of the land (जमिनीचा फोटो "),
	statusOfFarmer: text("Status of Farmer"),
	"doesTheTechnicalExpertNeedToVerify? (टेक्नि": text("Does the technical expert need to verify? (टेक्नि"),
	"pleaseConfirmAgain,IsThereAMildScope?  (पुन्ह": text("Please confirm again, is there a mild scope?  (पुन्ह"),
	"topography (जमीनीचीरचना)": text("Topography (जमीनीची रचना)"),
	"pleaseGiveYourRemarks (कृपयाअभिप्रा": text("Please give your remarks (कृपया अभिप्रा"),
	"altitude (समुद्रसपाटीपासूनऊ": text("Altitude (समुद्रसपाटीपासून ऊ"),
	producerId: text("Producer ID"),
	block: text("Block"),
	"whichTypeOfVehicleCanReach? (कोणत्याप्": text("Which type of vehicle can reach? (कोणत्या प्"),
	state: text("State"),
	producerName: text("Producer Name"),
	contactNo: text("Contact No."),
	"sourceOfIrrigation (सिंचनस्त्रोत)": text("Source of Irrigation (सिंचन स्त्रोत)"),
	"soilType (मातीचाप्रकार)": text("Soil Type (मातीचा प्रकार)"),
	district: text("District"),
	geofence: text("Geofence"),
	"landform (जमीनीचाप्रकार)": text("Landform (जमीनीचा प्रकार)"),
	"finalRemark - (एकंदरीतजमिनीलाक": text("Final Remark - (एकंदरीत जमिनीला क"),
	location: text("Location"),
});

export const "surveyResponsePivot5MhLandVerificationOfFarmers_(crpInIndustreeDb" = industreeDb.table("survey_response_pivot_5._mh_-_land_verification_of_farmers_(crp", {
	instanceid: text().primaryKey().notNull(),
	"altitude (समुद्रसपाटीपासूनऊ": text("Altitude (समुद्रसपाटीपासून ऊ"),
	block: text("Block"),
	contactNo: text("Contact No"),
	district: text("District"),
	"doesBambooCultivationAffectAnyRetSpecies? (बांब": text("Does Bamboo cultivation affect any RET species? (बांब"),
	geofence: text("Geofence"),
	"haveYouDoneASoilTestBefore? (याआधीमात": text("Have you done a soil test before? (या आधी मात"),
	identificationOfAnyRepresentativeSamplesOfNaturalEcosyst: text("Identification of any representative samples of natural ecosyst"),
	identificationOfFaunaSamplesWithin200MeterAreaOfBamboo: text("Identification of fauna samples within 200 meter area of bamboo"),
	identificationOfFloraSamplesWithin200MeterAreaOfBamboo: text("Identification of flora samples within 200 meter area of bamboo"),
	ifAnyRepresentativeSamplesOfNaturalEcosystemsAreIdentif: text("If any representative samples of natural ecosystems are identif"),
	ifBambooCultivationIsAffectingAnyRetSpeciesThenMention: text("If Bamboo cultivation is affecting any RET species then mention"),
	"ifChemicalFertilizersAreUsedThenPleaseSelectTheName,O": text("If chemical fertilizers are used then please select the name, o"),
	"ifOrganicManureIsUsedThenPleaseSelectTheName,Otherwis": text("If organic manure is used then please select the name, otherwis"),
	"ifPesticidesUsedThenPleaseSelectTheName,OtherwiseSelec": text("If pesticides used then please select the name, otherwise selec"),
	"isThereAnIrrigationFacilityOnPlannedPlantationLand? (": text("Is there an irrigation facility on planned plantation land? ("),
	"isThisLandSuitableForBambooPlantation?": text("Is this land suitable for bamboo plantation?"),
	landArea: text("Land Area"),
	"landform (जमीनीचाप्रकार)": text("Landform (जमीनीचा प्रकार)"),
	location: text("Location"),
	"machines &ToolsUsedForAgriculture (शेतीसाठी": text("Machines & tools used for agriculture (शेतीसाठी"),
	mbtCode: text("MBT Code"),
	"mbtCode (एमबीटीकोड)": text("MBT Code (एम बी टी कोड)"),
	"nameOfAssignedClusterSupervisor (आपल्याक्": text("Name of assigned cluster supervisor (आपल्या क्"),
	"nameOfMbtCoordinator (एमबीटीकोऑर्": text("Name of MBT Coordinator (एम बी टी कोऑर्"),
	"pleaseUploadTheDocumentOfAuthorizedForestBelt (वनप": text("Please upload the document of Authorized Forest Belt (वनप"),
	producerId: text("Producer ID"),
	producerName: text("Producer Name"),
	remarks: text("Remarks"),
	"soilType (मातीचाप्रकार)": text("Soil Type (मातीचा प्रकार)"),
	"sourceOfIrrigation (सिंचनस्त्रोत)": text("Source of Irrigation (सिंचन स्त्रोत)"),
	state: text("State"),
	"statusOfFarmer |शेतकऱ्यांचीस्थ": text("Status of Farmer | शेतकऱ्यांची स्थ"),
	"topography (जमीनीचीरचना)": text("Topography (जमीनीची रचना)"),
	totalScore: text("Total Score"),
	"typeOfFertilizerUsedForAgriculture,OtherwiseSelectNa (": text("Type of Fertilizer used for agriculture, otherwise select NA ("),
	"typeOfLandSelectedForBambooPlantation (बांबू": text("Type of land selected for bamboo plantation (बांबू "),
	"uploadAPhotoOfTheLand (जमिनीचाफोटो": text("Upload a photo of the land (जमिनीचा फोटो "),
	"uploadThePhotoOf7/12Document (७/१२उताऱ्": text("Upload the photo of 7/12 document (७/१२ उताऱ्"),
	"uploadThePictureOfSoilTestReport (मातीपरी": text("Upload the picture of Soil Test Report (माती परी"),
	village: text("Village"),
	"whichDocumentWillBeSubmittedForTheProofOfPrivateLand?": text("Which document will be submitted for the proof of private land?"),
	"whichLivestockDoYouHave? (तुमच्याकडे": text("Which livestock do you have? (तुमच्याकडे "),
});

export const "surveyResponsePivotBambooBaselineSurvey(maharashtra)inIndustreeDb" = industreeDb.table("survey_response_pivot_bamboo_baseline_survey(maharashtra)", {
	instanceid: text().primaryKey().notNull(),
	"aadhaarNumber (आधारक्रमांक)": text("Aadhaar number (आधार क्रमांक)"),
	"addressDistrictName (पत्ताजिल्ह्": text("Address - District name (पत्ता - जिल्ह्"),
	"addressPanchayatName (पत्तापंचायत": text("Address - Panchayat name (पत्ता - पंचायत"),
	"addressVillage/areaName (पत्तागाव/क्": text("Address - Village/Area name (पत्ता - गाव/क्"),
	"age (वय)": text("Age (वय)"),
	"bankAccountHolderName (बँकखातेदाराच": text("Bank account holder name (बँक खातेदाराच"),
	"bankAccountNumber (बँकखातेक्रमां": text("Bank Account Number (बँक खाते क्रमां"),
	"bankName (बँकेचेनाव)": text("Bank name (बँकेचे नाव)"),
	"baselineDistrict (बेसलाइनजिल्हा)": text("Baseline district (बेसलाइन जिल्हा)"),
	"branch (शाखा)": text("Branch (शाखा)"),
	"dateOfBirth (जन्मतारीख)": text("Date of birth (जन्मतारीख)"),
	"firstName (पहिलेनाव)": text("First name (पहिले नाव)"),
	"forBlockPlantation,HowManyTotalAcresOfLandIsPlannedF": text("For block plantation, how many total acres of land is planned f"),
	"forBorderPlantation,TotallyHowManyBambooSaplingsArePla": text("For border plantation, totally how many bamboo saplings are pla"),
	"gender (लिंग)": text("Gender (लिंग)"),
	"howIsTheFarmLandIrrigated ? (chooseAllThatApply)शे": text("How is the farm land irrigated ? (Choose all that apply)शे"),
	"howManyAcresOfLandDoYouFarmOn ?(तुम्हीक": text("How many acres of land do you farm on ?(तुम्ही क"),
	"ifscCode (ifscकोड)": text("IFSC Code (IFSC कोड)"),
	"landSurveyNumber(जमीनसर्वेक्षणक": text("Land survey number(जमीन सर्वेक्षण क"),
	"lastName (शेवटचानाव)": text("Last name (शेवटचा नाव)"),
	"mobileNumber (मोबाईलनंबर)": text("Mobile number (मोबाईल नंबर)"),
	"noOfFamilyMembers (adultFemale)-(कुटुंबा": text("No. of family members (Adult - female)-(कुटुंबा"),
	"noOfFamilyMembers (adultMale)-(कुटुंबात": text("No. of family members (Adult - male)-(कुटुंबात"),
	"noOfFamilyMembers (children)-(कुटुंबाती": text("No. of family members (Children)-(कुटुंबाती"),
	"rationCardNumber (शिधापत्रिकाक्र": text("Ration card number (शिधापत्रिका क्र"),
	"state (राज्य)": text("State (राज्य)"),
	"typeOfFarmingLand (शेतजमिनीचाप्र": text("Type of farming land (शेतजमिनीचा प्र"),
	"typeOfPlannedBambooPlantation (chooseAllThatApply)नि": text("Type of planned bamboo plantation (Choose all that apply)नि"),
	"uploadAPhotoOfThePassbookPageWithAccountDetails (ख": text("Upload a photo of the passbook page with account details (ख"),
	"whatIsYourCaste? (तुमचीजातकोणती?": text("What is your caste? (तुमची जात कोणती?"),
	"whatIsYourEducationalQualification? (तुमचीशै": text("What is your educational qualification? (तुमची शै"),
});

export const "surveyResponsePivotGbv-(genderBasedViolence)PrePostAssInIndustreeDb" = industreeDb.table("survey_response_pivot_gbv-(gender_based_violence)__pre-post_ass", {
	instanceid: text().primaryKey().notNull(),
	"3. (pre)ViolenceIsNeededToRaiseTheChildInGoodManners": text("3. (Pre) Violence is needed to raise the child in good manners "),
	"2. (pre)MenWhoControlTheirFamiliesAreSuccessful. /ନ": text("2. (Pre) Men who control their families are successful. / ନ"),
	gbvPreAssessmentPicture: text("GBV - Pre Assessment Picture"),
	"7. (pre)MenAndBoysAreNeverBeingTheVictimOfAnyAtrocit": text("7. (Pre) Men and boys are never being the victim of any atrocit"),
	"1. (post)WomenMustBeObedientAndSubmissiveToFamilyMembe": text("1. (Post) Women must be obedient and submissive to family membe"),
	"6. (pre)WomenGetHarassedAndRapedBecauseTheyDress /ମ": text("6. (Pre) Women get harassed and raped because they dress / ମ"),
	"4. (pre)WomenCannotDenyTheirMalePartnerSexDesire. /ମ": text("4. (Pre) Women cannot deny their male partner sex desire. / ମ"),
	"8. (pre)AnyFamilyIssuesOrAtrocitiesShouldNotBeDisclose": text("8. (Pre) Any family issues or atrocities should not be disclose"),
	name: text("Name"),
	"1. (pre)WomenMustBeObedientAndSubmissiveToFamilyMember": text("1. (Pre) Women must be obedient and submissive to family member"),
	"7. (post)MenAndBoysAreNeverBeingTheVictimOfAnyAtroci": text("7. (Post) Men and boys are never being the victim of any atroci"),
	"6. (post)WomenGetHarassedAndRapedBecauseTheyDress /ମ": text("6. (Post) Women get harassed and raped because they dress / ମ"),
	"5. (post)MenHaveTheRightToDisciplineTheWomen. /ପୁ": text("5. (Post) Men have the right to discipline the women. / ପୁ"),
	state: text("State"),
	trainingStartDate: text("Training Start Date"),
	"3. (post)ViolenceIsNeededToRaiseTheChildInGoodManners": text("3. (Post) Violence is needed to raise the child in good manners"),
	"2. (post)MenWhoControlTheirFamiliesAreSuccessful. /ନ": text("2. (Post) Men who control their families are successful. / ନ"),
	gbvPostAssessmentPicture: text("GBV - Post Assessment Picture"),
	employeeId: text("Employee ID"),
	location: text("Location"),
	trainingEndDate: text("Training End Date"),
	"5. (pre)MenHaveTheRightToDisciplineTheWomen. /ପୁ": text("5. (Pre) Men have the right to discipline the women. / ପୁ"),
	"8. (post)AnyFamilyIssuesOrAtrocitiesShouldNotBeDisclos": text("8. (Post) Any family issues or atrocities should not be disclos"),
	"4. (post)WomenCannotDenyTheirMalePartnerSexDesire. /": text("4. (Post) Women cannot deny their male partner sex desire. / "),
});

export const surveyResponsePivotGenderPrePostAssessmentInIndustreeDb = industreeDb.table("survey_response_pivot_gender_pre-post_assessment_", {
	instanceid: text().primaryKey().notNull(),
	"1. (post)WomanNeedsToSeekPermissionFromTheHusbandBefor": text("1. (Post) Woman needs to seek permission from the husband befor"),
	"1. (pre)womanNeedsToSeekPermissionFromTheHusbandBefore": text("1. (Pre)Woman needs to seek permission from the husband before "),
	"2. (post)raisingChildrenIsTheDutyOfTheMother. /ପି": text("2. (Post)Raising children is the duty of the mother. / ପି"),
	"2. (pre)raisingChildrenIsTheDutyOfTheMother. /ପିଲ": text("2. (Pre)Raising children is the duty of the mother. / ପିଲ"),
	"3. (post)ManCanOnlyBeHeadOfTheFamily. /ମଣିଷ": text("3. (Post) Man can only be head of the family. / ମଣିଷ "),
	"3. (pre)ManCanOnlyBeHeadOfTheFamily. /ମଣିଷକ": text("3. (Pre) Man can only be head of the family. / ମଣିଷ କ"),
	"4. (post)InAnyMeeting,TheManNeedsToSpeakFirst. /ଯ": text("4. (Post) In any meeting, the man needs to speak first. / ଯ"),
	"4. (pre)InAnyMeeting,TheManNeedsToSpeakFirst. /ଯ": text("4. (Pre) In any meeting, the man needs to speak first. /  ଯ"),
	"5. (post)MaleMembersOfTheFamilyMustEatFirstAndOnlyTh": text("5. (Post) Male members of the family must eat first and only th"),
	"5. (pre)MaleMembersOfTheFamilyMustEatFirstAndOnlyThe": text("5. (Pre) Male members of the family must eat first and only the"),
	"6. (post)GirlsMustHelpMothersInTheKitchen,NotBoys /Gi": text("6. (Post) Girls must help mothers in the kitchen, not boys / Gi"),
	"6. (pre)GirlsMustHelpMothersInTheKitchen,NotBoys. /Gi": text("6. (Pre) Girls must help mothers in the kitchen, not boys. / Gi"),
	"7. (post)HusbandHasCompleteRightOverTheSalaryOfHisWif": text("7. (Post) Husband has complete right over the salary of his wif"),
	"7. (pre)HusbandHasCompleteRightOverTheSalaryOfHisWife": text("7. (Pre) Husband has complete right over the salary of his wife"),
	employeeId: text("Employee ID"),
	genderPostAssessmentPicture: text("Gender-Post Assessment Picture"),
	genderPreAssessmentPicture: text("Gender-Pre Assessment Picture"),
	location: text("Location"),
	name: text("Name"),
	state: text("State"),
	trainingEndDate: text("Training End Date"),
	trainingStartDate: text("Training Start Date"),
});

export const "surveyResponsePivotKaBaselineSurveyOfFarmersUpdated_(inIndustreeDb" = industreeDb.table("survey_response_pivot_ka_-_baseline_survey_of_farmers_updated_(", {
	instanceid: text().primaryKey().notNull(),
	aadhaarNumber: text("Aadhaar Number"),
	age: text("Age"),
	"areYouAPartOfAnySelfHelpGroup?": text("Are you a part of any Self-Help Group?"),
	"bankAccountHolderName (asMentionedOnTheBankPassbook)": text("Bank Account Holder Name (as mentioned on the bank passbook)"),
	bankAccountNumber: text("Bank Account Number"),
	block: text("Block"),
	branchName: text("Branch Name"),
	caste: text("Caste"),
	contactNo: text("Contact No."),
	dateOfBirth: text("Date of birth"),
	distanceBetweenPlantationLandAndHomeLocationInKm: text("Distance between plantation land and home location in Km"),
	district: text("District"),
	"doYouHaveAccessToSmartPhone?": text("Do you have access to smart phone?"),
	"doYouHaveARationCard?": text("Do you have a ration card?"),
	"doYouHaveLivestock?": text("Do you have livestock?"),
	educationalQualification: text("Educational Qualification"),
	"forTheBlockPlantation,HowManyBambooSaplingsWillBeTake": text("For the block plantation, how many bamboo saplings will be take"),
	fpoName: text("FPO Name"),
	fullNameAsPerAadhaarCard: text("Full Name - as per Aadhaar Card"),
	gender: text("Gender"),
	gramPanchayatName: text("Gram Panchayat Name"),
	howManyGunthasOfLandArePlannedForBambooBlockPlantatio: text("How many gunthas of land are planned for bamboo block plantatio"),
	"howManyMembersWouldLikeToRegisterFromOneFamily?": text("How many members would like to register from one family?"),
	ifsc: text("IFSC"),
	"isBambooPlantationLandIsBarrenLandOrAgriculturalLand?": text("Is bamboo plantation land is barren land or agricultural land?"),
	landOwnershipNameOfTheLandholder: text("Land Ownership - Name of the landholder"),
	"landSurveyNumber (plotWhereBambooWillBePlanted)": text("Land Survey Number (plot where bamboo will be planted)"),
	landUnit: text("Land Unit"),
	"machines &ToolsUsedForAgriculture": text("Machines & tools used for agriculture"),
	majorCultivatedCrops: text("Major Cultivated Crops"),
	"noOfAdultFemaleMembersInFamily (age18AndAbove)": text("No. of adult female members in family (age 18 and above)"),
	"noOfAdultMaleMembersInFamily (age18AndAbove)": text("No. of adult male members in family (age 18 and above)"),
	"noOfChildrenInFamily (ageBelow18)": text("No. of children in family (age below 18)"),
	photoOfBankPassbook: text("Photo of Bank passbook"),
	photoOfLandProofDocument: text("Photo of Land Proof Document"),
	rationCardNumber: text("Ration Card Number"),
	relationshipOfFarmerWithTheLandholder: text("Relationship of farmer with the landholder"),
	sourceOfIncome: text("Source of Income"),
	state: text("State"),
	totalAgricultureLandHoldingInAcre: text("Total Agriculture Land holding - In Acre"),
	totalAgricultureLandHoldingInGuntha: text("Total Agriculture Land holding - In Guntha"),
	totalAgricultureLandHoldingInHectare: text("Total Agriculture Land holding - In Hectare"),
	totalBarrenLandHoldingInAcre: text("Total Barren Land holding - In Acre"),
	totalBarrenLandHoldingInGuntha: text("Total Barren Land holding - In Guntha"),
	totalBarrenLandHoldingInHectare: text("Total Barren Land holding - In Hectare"),
	typeOfFertilizersUsedForAgriculture: text("Type of Fertilizers used for agriculture"),
	typeOfLand: text("Type of land"),
	typeOfPesticidesUsedForAgriculture: text("Type of Pesticides used for agriculture"),
	typeOfPlannedBambooPlantation: text("Type of planned bamboo plantation"),
	typeOfRationCard: text("Type of Ration Card"),
	uploadAPhotoOfAdharCard: text("Upload a photo of Adhar Card"),
	village: text("Village"),
	"whichLivestockDoYouHave?": text("Which livestock do you have?"),
	writeDownWhatCropsWerePreviouslyGrownOnThisFarmLand: text("Write down what crops were previously grown on this farm land."),
	writeTheNameOfPesticidesUsed: text("Write the name of pesticides used"),
	writeTheNameOfTheFertilizersUsed: text("Write the name of the fertilizers used"),
	"yourSelfHelpGroupIsFormedUnderWhichInstitution?": text("Your Self-Help Group is formed under which institution?"),
});

export const surveyResponsePivotKaFarmerDiaryInIndustreeDb = industreeDb.table("survey_response_pivot_ka_-_farmer_diary", {
	instanceid: text().primaryKey().notNull(),
	"1Block": text("1 Block"),
	altitude: text("Altitude"),
	"averageHeightOfTheCulms (inFeet)": text("Average height of the culms (in Feet)"),
	averageNoOfClumps: text("Average No. of clumps"),
	averageNoOfCulmsInTheClump: text("Average No. of culms in the clump"),
	"bambooGrownAreaInAcrePleaseWriteOnlyTheNumber (13Gu": text("Bamboo grown area in Acre - Please write only the number (13 gu"),
	block: text("Block"),
	"borderPlantation (borderMarking)": text("Border Plantation (Border Marking)"),
	clumpStatus: text("Clump status"),
	contactNo: text("Contact No"),
	controlMeasuresTaken: text("Control measures taken"),
	diseasesObserved: text("Diseases observed "),
	district: text("District"),
	drainageChannels: text("Drainage channels"),
	geofence: text("Geofence"),
	"hasAnyFireIncidentTakenPlaceInThePlantationArea?": text("Has any fire incident taken place in the plantation area?"),
	"haveReceivedAMembershipCertificate?": text("Have received a membership certificate?"),
	"haveSubmittedFscDeclaration?": text("Have submitted FSC declaration?"),
	ifAnyOtherFertilizerIsAppliedThenPleaseMentionTheName: text("If any other fertilizer is applied then please mention the name"),
	ifThereIsAForestAreaNearestToTheFarmlandThenPleaseM: text("If there is a Forest area nearest to the farmland then please m"),
	"ifThereIsANatural/manMadeWaterBodyNearestToTheFarmla": text("If there is a natural/man-made water body nearest to the farmla"),
	ifThereIsAThreatenedEcosystemNearestToTheFarmlandThen: text("If there is a threatened ecosystem nearest to the farmland then"),
	"ifYes,PleaseMentionTheNameAndDistance (inKm) (ifNoThe": text("If yes, please mention the name and distance (in Km) (if No the"),
	"ifYes,PleaseMentionTheName (ifNoThenWrite 'na')": text("If yes, please mention the name (if No then write 'NA')"),
	"ifYesWhatMeasuresHaveBeenTaken (ifNoThenWrite 'na')": text("If yes what measures have been taken (if No then write 'NA')"),
	irrigationType: text("Irrigation type"),
	"isPlotComingUnderNational/reserveForest/wildlifeSanctuary": text("Is plot coming under National/Reserve Forest/Wildlife sanctuary"),
	"isThereAHeritage/archaeologicalSiteNearestToTheFarmland": text("Is there a heritage/archaeological site nearest to the farmland"),
	"landArea (blockPlantationMarking)": text("Land Area (Block Plantation Marking)"),
	location: text("Location"),
	nearestForestType: text("Nearest forest type "),
	noOfSaplingsPlanted: text("No. of saplings planted"),
	panchayat: text("Panchayat"),
	pinCode: text("Pin Code"),
	plantationManagement: text("Plantation Management"),
	"plotLocation (name)": text("Plot location (Name)"),
	producerId: text("Producer ID"),
	producerName: text("Producer Name"),
	residentialAddress: text("Residential Address"),
	"spacing (inFeet)": text("Spacing (in Feet)"),
	speciesPlanted: text("Species planted"),
	state: text("State"),
	typeOfPlantation: text("Type of Plantation"),
	typeOfPlantProtection: text(" Type of Plant protection"),
	village: text("Village"),
	whichFertilizerHasBeenAppliedToTheBambooPlantationPlot: text("Which fertilizer has been applied to the Bamboo plantation plot"),
	writeTheOtherPlantSpeciesFoundInsideAndAroundThePlot: text("Write the other plant species found inside and around the plot."),
	writeThePlantsIncludingRetSpeciesFoundInsideAndAround: text("Write the plants including RET species found inside and around "),
	yearOfPlanting: text("Year of planting"),
});

export const "surveyResponsePivotKaPlantationAssessment_(bambooPlantaInIndustreeDb" = industreeDb.table("survey_response_pivot_ka_-_plantation_assessment_(bamboo_planta", {
	instanceid: text().primaryKey().notNull(),
	bambooSpecies: text("Bamboo Species"),
	bankAccountNumber: text("Bank Account Number"),
	bankName: text("Bank Name"),
	block: text("Block"),
	branchName: text("Branch Name"),
	contactNo: text("Contact No."),
	"distanceBetweenThePlants (inFeet)": text("Distance between the plants (in Feet)"),
	district: text("District"),
	"farmer'sInterest": text("Farmer's Interest"),
	"farmer'sManagement": text("Farmer's management"),
	grade: text("Grade"),
	ifscCode: text("IFSC code"),
	landType: text("Land type"),
	location: text("Location"),
	"mortalityOfSaplings (inNumbers)": text("Mortality of saplings (in numbers)"),
	nameAsMentionedOnBankPassbook: text("Name as mentioned on Bank Passbook"),
	nameOfFpo: text("Name of FPO"),
	noOfHealthySaplings: text("No. of healthy saplings"),
	noOfSaplingsOnTheGround: text("No. of Saplings on the ground"),
	noOfSaplingsPlanted: text("No. of saplings planted"),
	noOfSaplingsTaken: text("No. of saplings taken"),
	paymentPaidDetails: text("Payment Paid Details"),
	photoOfBankPassbook: text("Photo of Bank Passbook"),
	plantationType: text("Plantation type"),
	poPAdopted: text("PoP adopted"),
	producerId: text("Producer ID"),
	producerName: text("Producer Name"),
	qtyOfManureAppliedInKg: text("Qty. of manure applied in Kg"),
	qtyOfManureTakenInKg: text("Qty. of manure taken in Kg"),
	remarksByInvestigator: text("Remarks by Investigator"),
	remarksByInvigilator: text("Remarks by Invigilator "),
	"signOfChemicalFertilizerApplication (ifThereAreNoSigns,": text("Sign of chemical fertilizer application (if there are no signs,"),
	"signOfFire (ifThereAreNoSigns,ThenWriteNa)": text("Sign of fire (if there are no signs, then write NA)"),
	"signOfGrazing/browsingByHerbivores (ifThereAreNoSigns,": text("Sign of grazing/browsing by herbivores (if there are no signs, "),
	"signOfWaterInundation (ifThereAreNoSigns,ThenWriteNa)": text("Sign of water inundation (if there are no signs, then write NA)"),
	"signsOfDiseases (ifThereAreNoSigns,ThenWriteNa)": text("Signs of diseases (if there are no signs, then write NA)"),
	sourceOfIrrigation: text("Source of Irrigation"),
	state: text("State"),
	statusOfLandVerification: text("Status of land verification"),
	statusOfSoilTestOfLand: text("Status of soil test of land"),
	totalScore: text("Total Score"),
	village: text("Village"),
	yearOfPlantation: text("Year of Plantation"),
	yearOfReplantation: text("Year of Replantation"),
});

export const companyInIndustreeDb = industreeDb.table("Company", {
	id: text().primaryKey().notNull(),
	name: text().notNull(),
	currency: text().notNull(),
	country: text().notNull(),
	sourceId: text("source_id").notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Company_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Company_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	unique("company_sourceid_key").on(table.sourceId),
]);

export const accountInIndustreeDb = industreeDb.table("Account", {
	id: text().primaryKey().notNull(),
	name: text().notNull(),
	company: text().notNull(),
	sourceId: text("source_id").notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	previousId: text(),
	type: text().notNull(),
	currency: text(),
}, (table) => [
	foreignKey({
			columns: [table.company],
			foreignColumns: [companyInIndustreeDb.id],
			name: "Account_company_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Account_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "Account_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	unique("account_sourceid_key").on(table.sourceId),
]);

export const assessmentInstanceInIndustreeDb = industreeDb.table("AssessmentInstance", {
	id: text().primaryKey().notNull(),
	tenant: text().notNull(),
	assessment: text().notNull(),
	userMaster: text().notNull(),
	marksObtained: integer().default(0).notNull(),
	grade: text(),
	result: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
	markInPc: integer().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.assessment],
			foreignColumns: [assessmentInIndustreeDb.id],
			name: "AssessmentInstance_assessment_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "AssessmentInstance_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "AssessmentInstance_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.result],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "AssessmentInstance_result_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.tenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "AssessmentInstance_tenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "AssessmentInstance_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "AssessmentInstance_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.userMaster],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "AssessmentInstance_userMaster_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
]);

export const masterDataInIndustreeDb = industreeDb.table("MasterData", {
	id: text().primaryKey().notNull(),
	refclass: text().notNull(),
	refDataCode: text(),
	order: text(),
	description: text(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(false).notNull(),
	createddatetime: timestamp({ mode: 'string' }),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
	tenant: text(),
	descriptionCode: text(),
}, (table) => [
	index("indx_refdata_createdtenant").using("btree", table.createdtenant.asc().nullsLast().op("text_ops")),
	index("indx_refdata_createduser").using("btree", table.createduser.asc().nullsLast().op("text_ops")),
	index("indx_refdata_iconpic").using("btree", table.iconpic.asc().nullsLast().op("text_ops")),
	index("indx_refdata_previousid").using("btree", table.previousid.asc().nullsLast().op("text_ops")),
	index("indx_refdata_refclass").using("btree", table.refclass.asc().nullsLast().op("text_ops")),
	index("indx_refdata_updatedtenant").using("btree", table.updatedtenant.asc().nullsLast().op("text_ops")),
	index("indx_refdata_updateduser").using("btree", table.updateduser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_refdata_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_refdata_createduser_user"
		}),
	foreignKey({
			columns: [table.refclass],
			foreignColumns: [dataClassInIndustreeDb.id],
			name: "fk_refdata_refclass_refclass"
		}),
	foreignKey({
			columns: [table.tenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_refdata_tenant"
		}),
	foreignKey({
			columns: [table.updatedtenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_refdata_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updateduser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_refdata_updateduser_user"
		}),
	unique("uq_masterdata_descriptioncode").on(table.descriptionCode),
]);

export const dataClassInIndustreeDb = industreeDb.table("DataClass", {
	id: text().primaryKey().notNull(),
	name: text(),
	code: text(),
	createdTenant: text(),
	updatedTenant: text(),
	createdUser: text(),
	updatedUser: text(),
	isActive: boolean().default(false).notNull(),
	createdDateTime: timestamp({ mode: 'string' }),
	updatedDateTime: timestamp({ mode: 'string' }),
	notes: text(),
	iconPic: text(),
	previousId: text(),
	tenant: text(),
}, (table) => [
	index("indx_refclass_createdtenant").using("btree", table.createdTenant.asc().nullsLast().op("text_ops")),
	index("indx_refclass_createduser").using("btree", table.createdUser.asc().nullsLast().op("text_ops")),
	index("indx_refclass_iconpic").using("btree", table.iconPic.asc().nullsLast().op("text_ops")),
	index("indx_refclass_previousid").using("btree", table.previousId.asc().nullsLast().op("text_ops")),
	index("indx_refclass_updatedtenant").using("btree", table.updatedTenant.asc().nullsLast().op("text_ops")),
	index("indx_refclass_updateduser").using("btree", table.updatedUser.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_refclass_createdtenant_tenant"
		}),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_refclass_createduser_user"
		}),
	foreignKey({
			columns: [table.tenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_refclass_tenant"
		}),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "fk_refclass_updatedtenant_tenant"
		}),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "fk_refclass_updateduser_user"
		}),
]);

export const baselineQuestionTranslationInIndustreeDb = industreeDb.table("BaselineQuestionTranslation", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	questionId: uuid("question_id").notNull(),
	languageCode: text("language_code").notNull(),
	translatedText: text("translated_text").notNull(),
	createdtenant: text(),
	updatedtenant: text(),
	createduser: text(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
}, (table) => [
	index("idx_baselinequestiontranslation_isactive_lang_question").using("btree", table.isactive.asc().nullsLast().op("uuid_ops"), table.languageCode.asc().nullsLast().op("uuid_ops"), table.questionId.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.languageCode],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "BaselineQuestionTranslation_language_code_fkey"
		}),
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [baselineQuestionInIndustreeDb.id],
			name: "fk_question_translation"
		}).onUpdate("cascade").onDelete("restrict"),
	unique("uq_baselinequestiontrans_questionid_lang").on(table.languageCode, table.questionId),
]);

export const batchAttendanceInIndustreeDb = industreeDb.table("BatchAttendance", {
	id: text().primaryKey().notNull(),
	batchStudent: text().notNull(),
	batchSession: text().notNull(),
	isPresent: boolean().default(false),
	isBiometricStatus: boolean().default(false).notNull(),
	isActive: boolean().default(true).notNull(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	notes: text(),
	attachment: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.batchSession],
			foreignColumns: [batchSessionInIndustreeDb.id],
			name: "BatchAttendance_batchSession_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.batchStudent],
			foreignColumns: [batchStudentInIndustreeDb.id],
			name: "BatchAttendance_batchStudent_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "BatchAttendance_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "BatchAttendance_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "BatchAttendance_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "BatchAttendance_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const batchStudentInIndustreeDb = industreeDb.table("BatchStudent", {
	id: text().primaryKey().notNull(),
	batch: text().notNull(),
	userMaster: text().notNull(),
	paymentStatus: text(),
	invoiceNumber: text(),
	isDropped: boolean(),
	droppedReason: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	createdUser: text().notNull(),
	updatedUser: text(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	notes: text(),
	iconPic: text(),
	previousId: text(),
	isCompleted: boolean(),
}, (table) => [
	foreignKey({
			columns: [table.batch],
			foreignColumns: [trainingBatchInIndustreeDb.id],
			name: "BatchStudent_batch_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "BatchStudent_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "BatchStudent_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "BatchStudent_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "BatchStudent_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.userMaster],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "BatchStudent_userMaster_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
]);

export const contentLinkedEntityInIndustreeDb = industreeDb.table("ContentLinkedEntity", {
	id: text().primaryKey().notNull(),
	content: text().notNull(),
	entityType: text().notNull(),
	entityValue: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.content],
			foreignColumns: [contentInIndustreeDb.id],
			name: "ContentLinkedEntity_content_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "ContentLinkedEntity_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ContentLinkedEntity_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.entityType],
			foreignColumns: [dataClassInIndustreeDb.code],
			name: "ContentLinkedEntity_entityType_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.entityValue],
			foreignColumns: [masterDataInIndustreeDb.refDataCode],
			name: "ContentLinkedEntity_entityValue_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "ContentLinkedEntity_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "ContentLinkedEntity_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const courseAttachmentInIndustreeDb = industreeDb.table("CourseAttachment", {
	id: text().primaryKey().notNull(),
	course: text().notNull(),
	description: text(),
	attachment: text().notNull(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
	previousId: text(),
}, (table) => [
	foreignKey({
			columns: [table.course],
			foreignColumns: [courseInIndustreeDb.id],
			name: "CourseAttachment_course_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "CourseAttachment_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "CourseAttachment_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "CourseAttachment_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "CourseAttachment_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
]);

export const courseEnrollmentInIndustreeDb = industreeDb.table("CourseEnrollment", {
	id: text().primaryKey().notNull(),
	course: text().notNull(),
	endDate: timestamp({ precision: 3, mode: 'string' }).notNull(),
	isEnrolled: boolean().default(false).notNull(),
	userMaster: text().notNull(),
	isCompleted: boolean().default(false).notNull(),
	invoideNo: text(),
	isActive: boolean().default(true).notNull(),
	createdDateTime: timestamp({ precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedDateTime: timestamp({ precision: 3, mode: 'string' }),
	createdUser: text().notNull(),
	updatedUser: text(),
	createdTenant: text().notNull(),
	updatedTenant: text(),
	notes: text(),
	iconPic: text(),
}, (table) => [
	uniqueIndex("CourseEnrollment_userMaster_course_key").using("btree", table.userMaster.asc().nullsLast().op("text_ops"), table.course.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.course],
			foreignColumns: [courseInIndustreeDb.id],
			name: "CourseEnrollment_course_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "CourseEnrollment_createdTenant_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.createdUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "CourseEnrollment_createdUser_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.updatedTenant],
			foreignColumns: [tenantInIndustreeDb.id],
			name: "CourseEnrollment_updatedTenant_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.updatedUser],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "CourseEnrollment_updatedUser_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.userMaster],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "CourseEnrollment_userMaster_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
]);

export const farmerDairyConditionalResponseInIndustreeDb = industreeDb.table("FarmerDairyConditionalResponse", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	questionId: uuid("question_id").notNull(),
	userId: text("user_id").notNull(),
	responseOption: text("response_option"),
	response: text(),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	previousid: text(),
}, (table) => [
	foreignKey({
			columns: [table.questionId],
			foreignColumns: [farmerDairyQuestionInIndustreeDb.id],
			name: "FarmerDairyConditionalResponse_question_id_fkey"
		}).onUpdate("cascade").onDelete("restrict"),
	foreignKey({
			columns: [table.responseOption],
			foreignColumns: [masterDataInIndustreeDb.id],
			name: "FarmerDairyConditionalResponse_response_option_fkey"
		}).onUpdate("cascade").onDelete("set null"),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userMasterInIndustreeDb.id],
			name: "FarmerDairyConditionalResponse_user_id_fkey"
		}).onUpdate("cascade").onDelete("cascade"),
]);

export const mobilizationMeetingDetailsInIndustreeDb = industreeDb.table("MobilizationMeetingDetails", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	location: text(),
	gramPanchayat: text("gram_panchayat"),
	village: text(),
	meetingVenue: text("meeting_venue"),
	meetingDate: date("meeting_date"),
	farmersMobilizedCount: integer("farmers_mobilized_count"),
	photoMeeting: text("photo_meeting"),
	photoAttendanceSheet: text("photo_attendance_sheet"),
	expectedBaselineRegistrations: integer("expected_baseline_registrations"),
	mobilizationDeadlineGiven: date("mobilization_deadline_given"),
	villagerResponseSummary: text("villager_response_summary"),
	createdtenant: text().notNull(),
	updatedtenant: text(),
	createduser: text().notNull(),
	updateduser: text(),
	isactive: boolean().default(true),
	createddatetime: timestamp({ mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	updateddatetime: timestamp({ mode: 'string' }),
	notes: text(),
	iconpic: text(),
	previousid: text(),
}, (table) => [
	index("idx_mobilizationmeetingdetails_isactive").using("btree", sql`isactive`, sql`date(createddatetime)`),
	foreignKey({
			columns: [table.location],
			foreignColumns: [locationCodesInIndustreeDb.id],
			name: "MobilizationMeetingDetails_location_fkey"
		}),
	check("MobilizationMeetingDetails_expected_baseline_registration_check", sql`(expected_baseline_registrations >= 2) AND (expected_baseline_registrations <= 3)`),
	check("MobilizationMeetingDetails_farmers_mobilized_count_check", sql`(farmers_mobilized_count >= 1) AND (farmers_mobilized_count <= 3)`),
]);
