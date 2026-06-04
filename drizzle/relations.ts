import { relations } from "drizzle-orm/relations";
import { masterDataInIndustreeDb, assessmentInIndustreeDb, tenantInIndustreeDb, userMasterInIndustreeDb, assessmentSectionInIndustreeDb, assessmentQuestionInIndustreeDb, assessmentOptionInIndustreeDb, assessmentInstanceInIndustreeDb, assessmentResponseInIndustreeDb, assessmentSectionInstanceInIndustreeDb, plotMasterInIndustreeDb, baselineConditionalResponseInIndustreeDb, baselineQuestionInIndustreeDb, dataClassInIndustreeDb, baselineLinkedEntityInIndustreeDb, baselineFieldRequirementConfigInIndustreeDb, batchSessionInIndustreeDb, batchAttendeesInIndustreeDb, plantationFollowUpDetailsInIndustreeDb, baselineTransliteratedEntityInIndustreeDb, trainingBatchInIndustreeDb, batchUserApprovalInIndustreeDb, locationCodesInIndustreeDb, communityProfileInIndustreeDb, contentInIndustreeDb, courseInIndustreeDb, contractInIndustreeDb, contractVersionInIndustreeDb, contractProductInIndustreeDb, contractProductPriceInIndustreeDb, productSkuInIndustreeDb, complianceVerificationInIndustreeDb, plantationDetailsInIndustreeDb, courseMetaDataInIndustreeDb, courseModuleContentInIndustreeDb, courseModuleInIndustreeDb, crpSelfRegistrationInIndustreeDb, courseLinkedEntityInIndustreeDb, crpTrainingDetailsInIndustreeDb, customerInIndustreeDb, deliveryNoteItemInIndustreeDb, deliveryNoteInIndustreeDb, itemInIndustreeDb, dataClassHierarchyInIndustreeDb, companyInIndustreeDb, warehouseInIndustreeDb, salesTaxesInIndustreeDb, farmerDairyLinkedEntityInIndustreeDb, invoiceInIndustreeDb, invoiceTemplateInIndustreeDb, orderInIndustreeDb, farmerDairyQuestionTranslationInIndustreeDb, farmerDairyQuestionInIndustreeDb, farmerDiaryPlantationDetailsInIndustreeDb, farmerDocumentationInIndustreeDb, farmerLandMappingInIndustreeDb, farmerTrainingDetailsInIndustreeDb, geographicalConditionsInIndustreeDb, gramPanchayatInIndustreeDb, employeeDataInIndustreeDb, farmerDairyFieldRequirementConfigInIndustreeDb, invoiceItemsInIndustreeDb, itemPriceInIndustreeDb, priceListInIndustreeDb, accountInIndustreeDb, itemTaxesChargesInIndustreeDb, itemTaxesInIndustreeDb, itemTaxesListInIndustreeDb, landAssessmentResultInIndustreeDb, landMappingInIndustreeDb, landAssessmentInIndustreeDb, landPreparationInIndustreeDb, landVerificationConditionalResponseInIndustreeDb, landVerificationQuestionInIndustreeDb, landVerificationInIndustreeDb, landVerificationLinkedEntityInIndustreeDb, landVerificationFieldRequirementConfigInIndustreeDb, learningPlanLinkedEntityInIndustreeDb, learningPlanInIndustreeDb, learningPlanUserListInIndustreeDb, learningPlanAssignmentInIndustreeDb, makeProductDetailsInIndustreeDb, makeInIndustreeDb, productionBomInIndustreeDb, landVerificationQuestionTranslationInIndustreeDb, makeWagesDetailsInIndustreeDb, productionBomOperationsInIndustreeDb, unitLocationInIndustreeDb, masterDataTranslationInIndustreeDb, masterDataStateConfigInIndustreeDb, landVerificationTransliteratedEntityInIndustreeDb, masterDataHierarchyInIndustreeDb, monitoringQuestionInIndustreeDb, notificationInIndustreeDb, monitoringQuestionTranslationInIndustreeDb, operationInIndustreeDb, notificationTemplateInIndustreeDb, paymentInIndustreeDb, plantationQuestionInIndustreeDb, plantationConditionalResponseInIndustreeDb, monitoringFieldRequirementConfigInIndustreeDb, plantationFieldRequirementConfigInIndustreeDb, monitoringTransliteratedEntityInIndustreeDb, monitoringConditionalResponseInIndustreeDb, plantationManagementInIndustreeDb, plantationQuestionTranslationInIndustreeDb, playlistContentInIndustreeDb, resourcePlaylistInIndustreeDb, projectInIndustreeDb, projectAddressInIndustreeDb, productInIndustreeDb, plantationTransliteratedEntityInIndustreeDb, plantationLinkedEntityInIndustreeDb, purchaseInvoiceItemInIndustreeDb, purchaseInvoiceInIndustreeDb, purchaseTaxesInIndustreeDb, supplierInIndustreeDb, purchaseRecieptItemInIndustreeDb, purchaseRecieptInIndustreeDb, purchaseOrderInIndustreeDb, purchaseOrderItemInIndustreeDb, purchaseTaxesChargesInIndustreeDb, resourceCommentInIndustreeDb, salesTaxesChargesInIndustreeDb, projectTranslationInIndustreeDb, projectParticipantInIndustreeDb, roleInIndustreeDb, soilSampleQuestionInIndustreeDb, surveyConditionalQuestionInIndustreeDb, surveyOptionInIndustreeDb, surveyQuestionInIndustreeDb, soilSampleQuestionTranslationInIndustreeDb, soilTestReportInIndustreeDb, surveyInIndustreeDb, surveyDetailsInIndustreeDb, surveyLinkedEntityInIndustreeDb, surveyLocationInIndustreeDb, soilSampleCollectionInIndustreeDb, soilSampleFieldRequirementConfigInIndustreeDb, surveyInstanceInIndustreeDb, soilSampleTransliteratedEntityInIndustreeDb, soilSampleConditionalResponseInIndustreeDb, surveyUserInIndustreeDb, surveySectionDetailsInIndustreeDb, surveySectionInIndustreeDb, surveyProjectInIndustreeDb, surveyResponseInIndustreeDb, surveyUserListInIndustreeDb, taxInformationInIndustreeDb, tenantAddressInIndustreeDb, surveyOptionDetailsInIndustreeDb, tenantContactInIndustreeDb, tenantHierarchyInIndustreeDb, surveyQuestionDetailsInIndustreeDb, trainingFieldRequirementConfigInIndustreeDb, trainingQuestionInIndustreeDb, userAddressInIndustreeDb, trainingInIndustreeDb, trainingQuestionTranslationInIndustreeDb, trainingAttachmentInIndustreeDb, userAgricultureInIndustreeDb, trainingLinkedEntityInIndustreeDb, userBankingInIndustreeDb, userAssetsInIndustreeDb, userAssignmentListInIndustreeDb, villageMasterInIndustreeDb, userAssignmentInIndustreeDb, trainingMetaDataInIndustreeDb, userFeedbackInIndustreeDb, userIdentifierInIndustreeDb, userIncomeSecurityInIndustreeDb, userProfessionalHistoryInIndustreeDb, userLinkedEntityInIndustreeDb, userProfileInIndustreeDb, userRoleMapInIndustreeDb, userRatingInIndustreeDb, villageScopeLinkedEntityInIndustreeDb, userContentInIndustreeDb, userContactInIndustreeDb, userEducationInIndustreeDb, villageScopingFieldRequirementConfigInIndustreeDb, villageScopingQuestionInIndustreeDb, crpassignmentInIndustreeDb, villageScopingQuestionTranslationInIndustreeDb, baselineQuestionTranslationInIndustreeDb, batchAttendanceInIndustreeDb, batchStudentInIndustreeDb, contentLinkedEntityInIndustreeDb, courseAttachmentInIndustreeDb, courseEnrollmentInIndustreeDb, farmerDairyConditionalResponseInIndustreeDb, mobilizationMeetingDetailsInIndustreeDb } from "./schema";

export const assessmentInIndustreeDbRelations = relations(assessmentInIndustreeDb, ({one, many}) => ({
	masterDataInIndustreeDb_assessmentLevel: one(masterDataInIndustreeDb, {
		fields: [assessmentInIndustreeDb.assessmentLevel],
		references: [masterDataInIndustreeDb.refDataCode],
		relationName: "assessmentInIndustreeDb_assessmentLevel_masterDataInIndustreeDb_refDataCode"
	}),
	masterDataInIndustreeDb_assessmentType: one(masterDataInIndustreeDb, {
		fields: [assessmentInIndustreeDb.assessmentType],
		references: [masterDataInIndustreeDb.refDataCode],
		relationName: "assessmentInIndustreeDb_assessmentType_masterDataInIndustreeDb_refDataCode"
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [assessmentInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "assessmentInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [assessmentInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "assessmentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_language: one(masterDataInIndustreeDb, {
		fields: [assessmentInIndustreeDb.language],
		references: [masterDataInIndustreeDb.refDataCode],
		relationName: "assessmentInIndustreeDb_language_masterDataInIndustreeDb_refDataCode"
	}),
	tenantInIndustreeDb_tenant: one(tenantInIndustreeDb, {
		fields: [assessmentInIndustreeDb.tenant],
		references: [tenantInIndustreeDb.id],
		relationName: "assessmentInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [assessmentInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "assessmentInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [assessmentInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "assessmentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	assessmentSectionInIndustreeDbs: many(assessmentSectionInIndustreeDb),
	courseModuleInIndustreeDbs: many(courseModuleInIndustreeDb),
	trainingInIndustreeDbs: many(trainingInIndustreeDb),
	assessmentInstanceInIndustreeDbs: many(assessmentInstanceInIndustreeDb),
}));

export const masterDataInIndustreeDbRelations = relations(masterDataInIndustreeDb, ({one, many}) => ({
	assessmentInIndustreeDbs_assessmentLevel: many(assessmentInIndustreeDb, {
		relationName: "assessmentInIndustreeDb_assessmentLevel_masterDataInIndustreeDb_refDataCode"
	}),
	assessmentInIndustreeDbs_assessmentType: many(assessmentInIndustreeDb, {
		relationName: "assessmentInIndustreeDb_assessmentType_masterDataInIndustreeDb_refDataCode"
	}),
	assessmentInIndustreeDbs_language: many(assessmentInIndustreeDb, {
		relationName: "assessmentInIndustreeDb_language_masterDataInIndustreeDb_refDataCode"
	}),
	baselineConditionalResponseInIndustreeDbs: many(baselineConditionalResponseInIndustreeDb),
	baselineQuestionInIndustreeDbs: many(baselineQuestionInIndustreeDb),
	baselineLinkedEntityInIndustreeDbs: many(baselineLinkedEntityInIndustreeDb),
	baselineFieldRequirementConfigInIndustreeDbs: many(baselineFieldRequirementConfigInIndustreeDb),
	contentInIndustreeDbs_contentType: many(contentInIndustreeDb, {
		relationName: "contentInIndustreeDb_contentType_masterDataInIndustreeDb_refDataCode"
	}),
	contentInIndustreeDbs_contentSubType: many(contentInIndustreeDb, {
		relationName: "contentInIndustreeDb_contentSubType_masterDataInIndustreeDb_refDataCode"
	}),
	courseInIndustreeDbs_currency: many(courseInIndustreeDb, {
		relationName: "courseInIndustreeDb_currency_masterDataInIndustreeDb_refDataCode"
	}),
	courseInIndustreeDbs_language: many(courseInIndustreeDb, {
		relationName: "courseInIndustreeDb_language_masterDataInIndustreeDb_refDataCode"
	}),
	courseInIndustreeDbs_level: many(courseInIndustreeDb, {
		relationName: "courseInIndustreeDb_level_masterDataInIndustreeDb_refDataCode"
	}),
	contractProductPriceInIndustreeDbs: many(contractProductPriceInIndustreeDb),
	complianceVerificationInIndustreeDbs_forestDistance: many(complianceVerificationInIndustreeDb, {
		relationName: "complianceVerificationInIndustreeDb_forestDistance_masterDataInIndustreeDb_id"
	}),
	complianceVerificationInIndustreeDbs_heritageSiteDistance: many(complianceVerificationInIndustreeDb, {
		relationName: "complianceVerificationInIndustreeDb_heritageSiteDistance_masterDataInIndustreeDb_id"
	}),
	complianceVerificationInIndustreeDbs_waterBodyDistance: many(complianceVerificationInIndustreeDb, {
		relationName: "complianceVerificationInIndustreeDb_waterBodyDistance_masterDataInIndustreeDb_id"
	}),
	courseMetaDataInIndustreeDbs: many(courseMetaDataInIndustreeDb),
	courseLinkedEntityInIndustreeDbs: many(courseLinkedEntityInIndustreeDb),
	crpTrainingDetailsInIndustreeDbs: many(crpTrainingDetailsInIndustreeDb),
	deliveryNoteItemInIndustreeDbs: many(deliveryNoteItemInIndustreeDb),
	deliveryNoteInIndustreeDbs: many(deliveryNoteInIndustreeDb),
	farmerDairyLinkedEntityInIndustreeDbs: many(farmerDairyLinkedEntityInIndustreeDb),
	invoiceInIndustreeDbs_invoicemajortype: many(invoiceInIndustreeDb, {
		relationName: "invoiceInIndustreeDb_invoicemajortype_masterDataInIndustreeDb_id"
	}),
	invoiceInIndustreeDbs_paymentstaus: many(invoiceInIndustreeDb, {
		relationName: "invoiceInIndustreeDb_paymentstaus_masterDataInIndustreeDb_id"
	}),
	farmerDairyQuestionTranslationInIndustreeDbs: many(farmerDairyQuestionTranslationInIndustreeDb),
	farmerTrainingDetailsInIndustreeDbs: many(farmerTrainingDetailsInIndustreeDb),
	farmerDairyFieldRequirementConfigInIndustreeDbs: many(farmerDairyFieldRequirementConfigInIndustreeDb),
	farmerDairyQuestionInIndustreeDbs_otherParentValue: many(farmerDairyQuestionInIndustreeDb, {
		relationName: "farmerDairyQuestionInIndustreeDb_otherParentValue_masterDataInIndustreeDb_id"
	}),
	farmerDairyQuestionInIndustreeDbs_parentValue: many(farmerDairyQuestionInIndustreeDb, {
		relationName: "farmerDairyQuestionInIndustreeDb_parentValue_masterDataInIndustreeDb_id"
	}),
	itemPriceInIndustreeDbs: many(itemPriceInIndustreeDb),
	landAssessmentInIndustreeDbs_landOwnershipType: many(landAssessmentInIndustreeDb, {
		relationName: "landAssessmentInIndustreeDb_landOwnershipType_masterDataInIndustreeDb_id"
	}),
	landAssessmentInIndustreeDbs_plantationLandType: many(landAssessmentInIndustreeDb, {
		relationName: "landAssessmentInIndustreeDb_plantationLandType_masterDataInIndustreeDb_id"
	}),
	landAssessmentInIndustreeDbs_plantationLandUnit: many(landAssessmentInIndustreeDb, {
		relationName: "landAssessmentInIndustreeDb_plantationLandUnit_masterDataInIndustreeDb_id"
	}),
	landAssessmentInIndustreeDbs_villageOrganisationStatus: many(landAssessmentInIndustreeDb, {
		relationName: "landAssessmentInIndustreeDb_villageOrganisationStatus_masterDataInIndustreeDb_id"
	}),
	landVerificationConditionalResponseInIndustreeDbs: many(landVerificationConditionalResponseInIndustreeDb),
	invoiceTemplateInIndustreeDbs_templatetype: many(invoiceTemplateInIndustreeDb, {
		relationName: "invoiceTemplateInIndustreeDb_templatetype_masterDataInIndustreeDb_id"
	}),
	invoiceTemplateInIndustreeDbs_transactiontype: many(invoiceTemplateInIndustreeDb, {
		relationName: "invoiceTemplateInIndustreeDb_transactiontype_masterDataInIndustreeDb_id"
	}),
	landVerificationQuestionInIndustreeDbs: many(landVerificationQuestionInIndustreeDb),
	landVerificationLinkedEntityInIndustreeDbs: many(landVerificationLinkedEntityInIndustreeDb),
	itemInIndustreeDbs: many(itemInIndustreeDb),
	landVerificationFieldRequirementConfigInIndustreeDbs: many(landVerificationFieldRequirementConfigInIndustreeDb),
	learningPlanLinkedEntityInIndustreeDbs: many(learningPlanLinkedEntityInIndustreeDb),
	landVerificationQuestionTranslationInIndustreeDbs: many(landVerificationQuestionTranslationInIndustreeDb),
	makeInIndustreeDbs: many(makeInIndustreeDb),
	masterDataTranslationInIndustreeDbs_languageCode: many(masterDataTranslationInIndustreeDb, {
		relationName: "masterDataTranslationInIndustreeDb_languageCode_masterDataInIndustreeDb_refDataCode"
	}),
	masterDataTranslationInIndustreeDbs_masterdataId: many(masterDataTranslationInIndustreeDb, {
		relationName: "masterDataTranslationInIndustreeDb_masterdataId_masterDataInIndustreeDb_refDataCode"
	}),
	masterDataStateConfigInIndustreeDbs: many(masterDataStateConfigInIndustreeDb),
	masterDataHierarchyInIndustreeDbs_parentrefdata: many(masterDataHierarchyInIndustreeDb, {
		relationName: "masterDataHierarchyInIndustreeDb_parentrefdata_masterDataInIndustreeDb_id"
	}),
	masterDataHierarchyInIndustreeDbs_refdata: many(masterDataHierarchyInIndustreeDb, {
		relationName: "masterDataHierarchyInIndustreeDb_refdata_masterDataInIndustreeDb_id"
	}),
	learningPlanAssignmentInIndustreeDbs_assignedType: many(learningPlanAssignmentInIndustreeDb, {
		relationName: "learningPlanAssignmentInIndustreeDb_assignedType_masterDataInIndustreeDb_refDataCode"
	}),
	learningPlanAssignmentInIndustreeDbs_assignedValue: many(learningPlanAssignmentInIndustreeDb, {
		relationName: "learningPlanAssignmentInIndustreeDb_assignedValue_masterDataInIndustreeDb_refDataCode"
	}),
	monitoringQuestionInIndustreeDbs: many(monitoringQuestionInIndustreeDb),
	notificationInIndustreeDbs: many(notificationInIndustreeDb),
	monitoringQuestionTranslationInIndustreeDbs: many(monitoringQuestionTranslationInIndustreeDb),
	notificationTemplateInIndustreeDbs: many(notificationTemplateInIndustreeDb),
	plantationConditionalResponseInIndustreeDbs: many(plantationConditionalResponseInIndustreeDb),
	monitoringFieldRequirementConfigInIndustreeDbs: many(monitoringFieldRequirementConfigInIndustreeDb),
	plantationFieldRequirementConfigInIndustreeDbs: many(plantationFieldRequirementConfigInIndustreeDb),
	plantationDetailsInIndustreeDbs_bambooPlantationType: many(plantationDetailsInIndustreeDb, {
		relationName: "plantationDetailsInIndustreeDb_bambooPlantationType_masterDataInIndustreeDb_id"
	}),
	plantationDetailsInIndustreeDbs_farmerStatus: many(plantationDetailsInIndustreeDb, {
		relationName: "plantationDetailsInIndustreeDb_farmerStatus_masterDataInIndustreeDb_id"
	}),
	plantationDetailsInIndustreeDbs_fertilizerApplied: many(plantationDetailsInIndustreeDb, {
		relationName: "plantationDetailsInIndustreeDb_fertilizerApplied_masterDataInIndustreeDb_id"
	}),
	plantationDetailsInIndustreeDbs_fertilizerType: many(plantationDetailsInIndustreeDb, {
		relationName: "plantationDetailsInIndustreeDb_fertilizerType_masterDataInIndustreeDb_id"
	}),
	plantationDetailsInIndustreeDbs_plantationCompleted: many(plantationDetailsInIndustreeDb, {
		relationName: "plantationDetailsInIndustreeDb_plantationCompleted_masterDataInIndustreeDb_id"
	}),
	orderInIndustreeDbs_ordersource: many(orderInIndustreeDb, {
		relationName: "orderInIndustreeDb_ordersource_masterDataInIndustreeDb_id"
	}),
	orderInIndustreeDbs_ordertypestatus: many(orderInIndustreeDb, {
		relationName: "orderInIndustreeDb_ordertypestatus_masterDataInIndustreeDb_id"
	}),
	orderInIndustreeDbs_paymentmode: many(orderInIndustreeDb, {
		relationName: "orderInIndustreeDb_paymentmode_masterDataInIndustreeDb_id"
	}),
	orderInIndustreeDbs_bcity: many(orderInIndustreeDb, {
		relationName: "orderInIndustreeDb_bcity_masterDataInIndustreeDb_id"
	}),
	orderInIndustreeDbs_bcountry: many(orderInIndustreeDb, {
		relationName: "orderInIndustreeDb_bcountry_masterDataInIndustreeDb_id"
	}),
	orderInIndustreeDbs_bdistrict: many(orderInIndustreeDb, {
		relationName: "orderInIndustreeDb_bdistrict_masterDataInIndustreeDb_id"
	}),
	orderInIndustreeDbs_bstate: many(orderInIndustreeDb, {
		relationName: "orderInIndustreeDb_bstate_masterDataInIndustreeDb_id"
	}),
	orderInIndustreeDbs_scity: many(orderInIndustreeDb, {
		relationName: "orderInIndustreeDb_scity_masterDataInIndustreeDb_id"
	}),
	orderInIndustreeDbs_scountry: many(orderInIndustreeDb, {
		relationName: "orderInIndustreeDb_scountry_masterDataInIndustreeDb_id"
	}),
	orderInIndustreeDbs_sdistrict: many(orderInIndustreeDb, {
		relationName: "orderInIndustreeDb_sdistrict_masterDataInIndustreeDb_id"
	}),
	orderInIndustreeDbs_sstate: many(orderInIndustreeDb, {
		relationName: "orderInIndustreeDb_sstate_masterDataInIndustreeDb_id"
	}),
	monitoringConditionalResponseInIndustreeDbs: many(monitoringConditionalResponseInIndustreeDb),
	plantationQuestionTranslationInIndustreeDbs: many(plantationQuestionTranslationInIndustreeDb),
	plantationFollowUpDetailsInIndustreeDbs_farmerStatus: many(plantationFollowUpDetailsInIndustreeDb, {
		relationName: "plantationFollowUpDetailsInIndustreeDb_farmerStatus_masterDataInIndustreeDb_id"
	}),
	plantationFollowUpDetailsInIndustreeDbs_intercropAvailable: many(plantationFollowUpDetailsInIndustreeDb, {
		relationName: "plantationFollowUpDetailsInIndustreeDb_intercropAvailable_masterDataInIndustreeDb_id"
	}),
	plantationFollowUpDetailsInIndustreeDbs_irrigationSupport: many(plantationFollowUpDetailsInIndustreeDb, {
		relationName: "plantationFollowUpDetailsInIndustreeDb_irrigationSupport_masterDataInIndustreeDb_id"
	}),
	plantationFollowUpDetailsInIndustreeDbs_plantProtectionAction: many(plantationFollowUpDetailsInIndustreeDb, {
		relationName: "plantationFollowUpDetailsInIndustreeDb_plantProtectionAction_masterDataInIndustreeDb_id"
	}),
	projectInIndustreeDbs: many(projectInIndustreeDb),
	projectAddressInIndustreeDbs_city: many(projectAddressInIndustreeDb, {
		relationName: "projectAddressInIndustreeDb_city_masterDataInIndustreeDb_id"
	}),
	projectAddressInIndustreeDbs_country: many(projectAddressInIndustreeDb, {
		relationName: "projectAddressInIndustreeDb_country_masterDataInIndustreeDb_id"
	}),
	projectAddressInIndustreeDbs_district: many(projectAddressInIndustreeDb, {
		relationName: "projectAddressInIndustreeDb_district_masterDataInIndustreeDb_id"
	}),
	projectAddressInIndustreeDbs_state: many(projectAddressInIndustreeDb, {
		relationName: "projectAddressInIndustreeDb_state_masterDataInIndustreeDb_id"
	}),
	projectAddressInIndustreeDbs_taluk: many(projectAddressInIndustreeDb, {
		relationName: "projectAddressInIndustreeDb_taluk_masterDataInIndustreeDb_id"
	}),
	plantationQuestionInIndustreeDbs_otherParentValue: many(plantationQuestionInIndustreeDb, {
		relationName: "plantationQuestionInIndustreeDb_otherParentValue_masterDataInIndustreeDb_id"
	}),
	plantationQuestionInIndustreeDbs_parentValue: many(plantationQuestionInIndustreeDb, {
		relationName: "plantationQuestionInIndustreeDb_parentValue_masterDataInIndustreeDb_id"
	}),
	plotMasterInIndustreeDbs_distanceFromHome: many(plotMasterInIndustreeDb, {
		relationName: "plotMasterInIndustreeDb_distanceFromHome_masterDataInIndustreeDb_id"
	}),
	plotMasterInIndustreeDbs_landOwnershipType: many(plotMasterInIndustreeDb, {
		relationName: "plotMasterInIndustreeDb_landOwnershipType_masterDataInIndustreeDb_id"
	}),
	plotMasterInIndustreeDbs_landType: many(plotMasterInIndustreeDb, {
		relationName: "plotMasterInIndustreeDb_landType_masterDataInIndustreeDb_id"
	}),
	plotMasterInIndustreeDbs_previousCropCultivation: many(plotMasterInIndustreeDb, {
		relationName: "plotMasterInIndustreeDb_previousCropCultivation_masterDataInIndustreeDb_id"
	}),
	plotMasterInIndustreeDbs_relationshipWithLandholder: many(plotMasterInIndustreeDb, {
		relationName: "plotMasterInIndustreeDb_relationshipWithLandholder_masterDataInIndustreeDb_id"
	}),
	plantationLinkedEntityInIndustreeDbs: many(plantationLinkedEntityInIndustreeDb),
	purchaseInvoiceInIndustreeDbs: many(purchaseInvoiceInIndustreeDb),
	purchaseOrderInIndustreeDbs: many(purchaseOrderInIndustreeDb),
	purchaseOrderItemInIndustreeDbs: many(purchaseOrderItemInIndustreeDb),
	projectTranslationInIndustreeDbs: many(projectTranslationInIndustreeDb),
	purchaseRecieptInIndustreeDbs: many(purchaseRecieptInIndustreeDb),
	soilSampleQuestionInIndustreeDbs: many(soilSampleQuestionInIndustreeDb),
	soilSampleQuestionTranslationInIndustreeDbs: many(soilSampleQuestionTranslationInIndustreeDb),
	surveyInIndustreeDbs: many(surveyInIndustreeDb),
	surveyDetailsInIndustreeDbs: many(surveyDetailsInIndustreeDb),
	soilSampleFieldRequirementConfigInIndustreeDbs: many(soilSampleFieldRequirementConfigInIndustreeDb),
	soilSampleConditionalResponseInIndustreeDbs: many(soilSampleConditionalResponseInIndustreeDb),
	surveyOptionInIndustreeDbs: many(surveyOptionInIndustreeDb),
	surveyUserInIndustreeDbs: many(surveyUserInIndustreeDb),
	surveySectionDetailsInIndustreeDbs: many(surveySectionDetailsInIndustreeDb),
	surveyQuestionInIndustreeDbs_language: many(surveyQuestionInIndustreeDb, {
		relationName: "surveyQuestionInIndustreeDb_language_masterDataInIndustreeDb_id"
	}),
	surveyQuestionInIndustreeDbs_surveyquestiontype: many(surveyQuestionInIndustreeDb, {
		relationName: "surveyQuestionInIndustreeDb_surveyquestiontype_masterDataInIndustreeDb_id"
	}),
	tenantAddressInIndustreeDbs_city: many(tenantAddressInIndustreeDb, {
		relationName: "tenantAddressInIndustreeDb_city_masterDataInIndustreeDb_id"
	}),
	tenantAddressInIndustreeDbs_country: many(tenantAddressInIndustreeDb, {
		relationName: "tenantAddressInIndustreeDb_country_masterDataInIndustreeDb_id"
	}),
	tenantAddressInIndustreeDbs_district: many(tenantAddressInIndustreeDb, {
		relationName: "tenantAddressInIndustreeDb_district_masterDataInIndustreeDb_id"
	}),
	tenantAddressInIndustreeDbs_state: many(tenantAddressInIndustreeDb, {
		relationName: "tenantAddressInIndustreeDb_state_masterDataInIndustreeDb_id"
	}),
	tenantAddressInIndustreeDbs_tenantaddresstype: many(tenantAddressInIndustreeDb, {
		relationName: "tenantAddressInIndustreeDb_tenantaddresstype_masterDataInIndustreeDb_id"
	}),
	surveyOptionDetailsInIndustreeDbs: many(surveyOptionDetailsInIndustreeDb),
	tenantContactInIndustreeDbs: many(tenantContactInIndustreeDb),
	tenantInIndustreeDbs: many(tenantInIndustreeDb, {
		relationName: "tenantInIndustreeDb_status_masterDataInIndustreeDb_id"
	}),
	surveyQuestionDetailsInIndustreeDbs: many(surveyQuestionDetailsInIndustreeDb),
	trainingFieldRequirementConfigInIndustreeDbs: many(trainingFieldRequirementConfigInIndustreeDb),
	userAddressInIndustreeDbs_city: many(userAddressInIndustreeDb, {
		relationName: "userAddressInIndustreeDb_city_masterDataInIndustreeDb_id"
	}),
	userAddressInIndustreeDbs_country: many(userAddressInIndustreeDb, {
		relationName: "userAddressInIndustreeDb_country_masterDataInIndustreeDb_id"
	}),
	userAddressInIndustreeDbs_userAddressType: many(userAddressInIndustreeDb, {
		relationName: "userAddressInIndustreeDb_userAddressType_masterDataInIndustreeDb_id"
	}),
	userAddressInIndustreeDbs_state: many(userAddressInIndustreeDb, {
		relationName: "userAddressInIndustreeDb_state_masterDataInIndustreeDb_descriptionCode"
	}),
	userAddressInIndustreeDbs_district: many(userAddressInIndustreeDb, {
		relationName: "userAddressInIndustreeDb_district_masterDataInIndustreeDb_descriptionCode"
	}),
	userAddressInIndustreeDbs_taluk: many(userAddressInIndustreeDb, {
		relationName: "userAddressInIndustreeDb_taluk_masterDataInIndustreeDb_descriptionCode"
	}),
	trainingInIndustreeDbs_currency: many(trainingInIndustreeDb, {
		relationName: "trainingInIndustreeDb_currency_masterDataInIndustreeDb_refDataCode"
	}),
	trainingInIndustreeDbs_language: many(trainingInIndustreeDb, {
		relationName: "trainingInIndustreeDb_language_masterDataInIndustreeDb_refDataCode"
	}),
	trainingInIndustreeDbs_level: many(trainingInIndustreeDb, {
		relationName: "trainingInIndustreeDb_level_masterDataInIndustreeDb_refDataCode"
	}),
	trainingInIndustreeDbs_trainingType: many(trainingInIndustreeDb, {
		relationName: "trainingInIndustreeDb_trainingType_masterDataInIndustreeDb_refDataCode"
	}),
	trainingQuestionTranslationInIndustreeDbs: many(trainingQuestionTranslationInIndustreeDb),
	userAgricultureInIndustreeDbs_hasLivestock: many(userAgricultureInIndustreeDb, {
		relationName: "userAgricultureInIndustreeDb_hasLivestock_masterDataInIndustreeDb_id"
	}),
	userAgricultureInIndustreeDbs_landUnit: many(userAgricultureInIndustreeDb, {
		relationName: "userAgricultureInIndustreeDb_landUnit_masterDataInIndustreeDb_id"
	}),
	trainingLinkedEntityInIndustreeDbs: many(trainingLinkedEntityInIndustreeDb),
	userAssetsInIndustreeDbs_houseType: many(userAssetsInIndustreeDb, {
		relationName: "userAssetsInIndustreeDb_houseType_masterDataInIndustreeDb_id"
	}),
	userAssetsInIndustreeDbs_housingOwnership: many(userAssetsInIndustreeDb, {
		relationName: "userAssetsInIndustreeDb_housingOwnership_masterDataInIndustreeDb_id"
	}),
	userAssetsInIndustreeDbs_smartphoneAccess: many(userAssetsInIndustreeDb, {
		relationName: "userAssetsInIndustreeDb_smartphoneAccess_masterDataInIndustreeDb_id"
	}),
	userAssetsInIndustreeDbs_toiletAccess: many(userAssetsInIndustreeDb, {
		relationName: "userAssetsInIndustreeDb_toiletAccess_masterDataInIndustreeDb_id"
	}),
	userAssetsInIndustreeDbs_toiletType: many(userAssetsInIndustreeDb, {
		relationName: "userAssetsInIndustreeDb_toiletType_masterDataInIndustreeDb_id"
	}),
	userAssignmentListInIndustreeDbs_state: many(userAssignmentListInIndustreeDb, {
		relationName: "userAssignmentListInIndustreeDb_state_masterDataInIndustreeDb_descriptionCode"
	}),
	userAssignmentListInIndustreeDbs_district: many(userAssignmentListInIndustreeDb, {
		relationName: "userAssignmentListInIndustreeDb_district_masterDataInIndustreeDb_descriptionCode"
	}),
	userAssignmentListInIndustreeDbs_block: many(userAssignmentListInIndustreeDb, {
		relationName: "userAssignmentListInIndustreeDb_block_masterDataInIndustreeDb_descriptionCode"
	}),
	userAssignmentInIndustreeDbs_block: many(userAssignmentInIndustreeDb, {
		relationName: "userAssignmentInIndustreeDb_block_masterDataInIndustreeDb_id"
	}),
	userAssignmentInIndustreeDbs_district: many(userAssignmentInIndustreeDb, {
		relationName: "userAssignmentInIndustreeDb_district_masterDataInIndustreeDb_id"
	}),
	userAssignmentInIndustreeDbs_state: many(userAssignmentInIndustreeDb, {
		relationName: "userAssignmentInIndustreeDb_state_masterDataInIndustreeDb_id"
	}),
	trainingBatchInIndustreeDbs: many(trainingBatchInIndustreeDb),
	userIncomeSecurityInIndustreeDbs_individualIncome: many(userIncomeSecurityInIndustreeDb, {
		relationName: "userIncomeSecurityInIndustreeDb_individualIncome_masterDataInIndustreeDb_id"
	}),
	userIncomeSecurityInIndustreeDbs_isPartOfShg: many(userIncomeSecurityInIndustreeDb, {
		relationName: "userIncomeSecurityInIndustreeDb_isPartOfShg_masterDataInIndustreeDb_id"
	}),
	userIncomeSecurityInIndustreeDbs_rationCardColor: many(userIncomeSecurityInIndustreeDb, {
		relationName: "userIncomeSecurityInIndustreeDb_rationCardColor_masterDataInIndustreeDb_id"
	}),
	userIncomeSecurityInIndustreeDbs_totalHouseholdIncome: many(userIncomeSecurityInIndustreeDb, {
		relationName: "userIncomeSecurityInIndustreeDb_totalHouseholdIncome_masterDataInIndustreeDb_id"
	}),
	userProfessionalHistoryInIndustreeDbs_jobsector: many(userProfessionalHistoryInIndustreeDb, {
		relationName: "userProfessionalHistoryInIndustreeDb_jobsector_masterDataInIndustreeDb_id"
	}),
	userProfessionalHistoryInIndustreeDbs_reasonforleaving: many(userProfessionalHistoryInIndustreeDb, {
		relationName: "userProfessionalHistoryInIndustreeDb_reasonforleaving_masterDataInIndustreeDb_id"
	}),
	userProfessionalHistoryInIndustreeDbs_worktype: many(userProfessionalHistoryInIndustreeDb, {
		relationName: "userProfessionalHistoryInIndustreeDb_worktype_masterDataInIndustreeDb_id"
	}),
	userLinkedEntityInIndustreeDbs: many(userLinkedEntityInIndustreeDb),
	userProfileInIndustreeDbs_farmerstatus: many(userProfileInIndustreeDb, {
		relationName: "userProfileInIndustreeDb_farmerstatus_masterDataInIndustreeDb_refDataCode"
	}),
	userProfileInIndustreeDbs_mgnregaStatus: many(userProfileInIndustreeDb, {
		relationName: "userProfileInIndustreeDb_mgnregaStatus_masterDataInIndustreeDb_id"
	}),
	userProfileInIndustreeDbs_disabilitystatus: many(userProfileInIndustreeDb, {
		relationName: "userProfileInIndustreeDb_disabilitystatus_masterDataInIndustreeDb_id"
	}),
	userProfileInIndustreeDbs_gender: many(userProfileInIndustreeDb, {
		relationName: "userProfileInIndustreeDb_gender_masterDataInIndustreeDb_id"
	}),
	userProfileInIndustreeDbs_maritialstatus: many(userProfileInIndustreeDb, {
		relationName: "userProfileInIndustreeDb_maritialstatus_masterDataInIndustreeDb_id"
	}),
	userProfileInIndustreeDbs_orgtype: many(userProfileInIndustreeDb, {
		relationName: "userProfileInIndustreeDb_orgtype_masterDataInIndustreeDb_id"
	}),
	userProfileInIndustreeDbs_religion: many(userProfileInIndustreeDb, {
		relationName: "userProfileInIndustreeDb_religion_masterDataInIndustreeDb_id"
	}),
	userProfileInIndustreeDbs_designation: many(userProfileInIndustreeDb, {
		relationName: "userProfileInIndustreeDb_designation_masterDataInIndustreeDb_id"
	}),
	userProfileInIndustreeDbs_department: many(userProfileInIndustreeDb, {
		relationName: "userProfileInIndustreeDb_department_masterDataInIndustreeDb_id"
	}),
	villageScopeLinkedEntityInIndustreeDbs: many(villageScopeLinkedEntityInIndustreeDb),
	userContactInIndustreeDbs: many(userContactInIndustreeDb),
	userMasterInIndustreeDbs_source: many(userMasterInIndustreeDb, {
		relationName: "userMasterInIndustreeDb_source_masterDataInIndustreeDb_id"
	}),
	userMasterInIndustreeDbs_status: many(userMasterInIndustreeDb, {
		relationName: "userMasterInIndustreeDb_status_masterDataInIndustreeDb_id"
	}),
	userMasterInIndustreeDbs_userType: many(userMasterInIndustreeDb, {
		relationName: "userMasterInIndustreeDb_userType_masterDataInIndustreeDb_id"
	}),
	userEducationInIndustreeDbs_education: many(userEducationInIndustreeDb, {
		relationName: "userEducationInIndustreeDb_education_masterDataInIndustreeDb_id"
	}),
	userEducationInIndustreeDbs_educationcategory: many(userEducationInIndustreeDb, {
		relationName: "userEducationInIndustreeDb_educationcategory_masterDataInIndustreeDb_id"
	}),
	userEducationInIndustreeDbs_stream: many(userEducationInIndustreeDb, {
		relationName: "userEducationInIndustreeDb_stream_masterDataInIndustreeDb_id"
	}),
	userEducationInIndustreeDbs_subject: many(userEducationInIndustreeDb, {
		relationName: "userEducationInIndustreeDb_subject_masterDataInIndustreeDb_id"
	}),
	villageScopingFieldRequirementConfigInIndustreeDbs: many(villageScopingFieldRequirementConfigInIndustreeDb),
	villageScopingQuestionTranslationInIndustreeDbs: many(villageScopingQuestionTranslationInIndustreeDb),
	assessmentInstanceInIndustreeDbs: many(assessmentInstanceInIndustreeDb),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [masterDataInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "masterDataInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [masterDataInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "masterDataInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	dataClassInIndustreeDb: one(dataClassInIndustreeDb, {
		fields: [masterDataInIndustreeDb.refclass],
		references: [dataClassInIndustreeDb.id]
	}),
	tenantInIndustreeDb_tenant: one(tenantInIndustreeDb, {
		fields: [masterDataInIndustreeDb.tenant],
		references: [tenantInIndustreeDb.id],
		relationName: "masterDataInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [masterDataInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "masterDataInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [masterDataInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "masterDataInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	baselineQuestionTranslationInIndustreeDbs: many(baselineQuestionTranslationInIndustreeDb),
	contentLinkedEntityInIndustreeDbs: many(contentLinkedEntityInIndustreeDb),
	farmerDairyConditionalResponseInIndustreeDbs: many(farmerDairyConditionalResponseInIndustreeDb),
}));

export const tenantInIndustreeDbRelations = relations(tenantInIndustreeDb, ({one, many}) => ({
	assessmentInIndustreeDbs_createdTenant: many(assessmentInIndustreeDb, {
		relationName: "assessmentInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	assessmentInIndustreeDbs_tenant: many(assessmentInIndustreeDb, {
		relationName: "assessmentInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	assessmentInIndustreeDbs_updatedTenant: many(assessmentInIndustreeDb, {
		relationName: "assessmentInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	assessmentQuestionInIndustreeDbs_createdTenant: many(assessmentQuestionInIndustreeDb, {
		relationName: "assessmentQuestionInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	assessmentQuestionInIndustreeDbs_updatedTenant: many(assessmentQuestionInIndustreeDb, {
		relationName: "assessmentQuestionInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	assessmentOptionInIndustreeDbs_createdTenant: many(assessmentOptionInIndustreeDb, {
		relationName: "assessmentOptionInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	assessmentOptionInIndustreeDbs_updatedTenant: many(assessmentOptionInIndustreeDb, {
		relationName: "assessmentOptionInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	assessmentSectionInIndustreeDbs_createdTenant: many(assessmentSectionInIndustreeDb, {
		relationName: "assessmentSectionInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	assessmentSectionInIndustreeDbs_updatedTenant: many(assessmentSectionInIndustreeDb, {
		relationName: "assessmentSectionInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	assessmentResponseInIndustreeDbs_createdTenant: many(assessmentResponseInIndustreeDb, {
		relationName: "assessmentResponseInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	assessmentResponseInIndustreeDbs_tenant: many(assessmentResponseInIndustreeDb, {
		relationName: "assessmentResponseInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	assessmentResponseInIndustreeDbs_updatedTenant: many(assessmentResponseInIndustreeDb, {
		relationName: "assessmentResponseInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	assessmentSectionInstanceInIndustreeDbs_createdTenant: many(assessmentSectionInstanceInIndustreeDb, {
		relationName: "assessmentSectionInstanceInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	assessmentSectionInstanceInIndustreeDbs_updatedTenant: many(assessmentSectionInstanceInIndustreeDb, {
		relationName: "assessmentSectionInstanceInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	batchAttendeesInIndustreeDbs_createdtenant: many(batchAttendeesInIndustreeDb, {
		relationName: "batchAttendeesInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	batchAttendeesInIndustreeDbs_updatedtenant: many(batchAttendeesInIndustreeDb, {
		relationName: "batchAttendeesInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	batchSessionInIndustreeDbs_createdtenant: many(batchSessionInIndustreeDb, {
		relationName: "batchSessionInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	batchSessionInIndustreeDbs_updatedtenant: many(batchSessionInIndustreeDb, {
		relationName: "batchSessionInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	batchUserApprovalInIndustreeDbs_createdtenant: many(batchUserApprovalInIndustreeDb, {
		relationName: "batchUserApprovalInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	batchUserApprovalInIndustreeDbs_updatedtenant: many(batchUserApprovalInIndustreeDb, {
		relationName: "batchUserApprovalInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	contentInIndustreeDbs_createdTenant: many(contentInIndustreeDb, {
		relationName: "contentInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	contentInIndustreeDbs_tenant: many(contentInIndustreeDb, {
		relationName: "contentInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	contentInIndustreeDbs_updatedTenant: many(contentInIndustreeDb, {
		relationName: "contentInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	courseInIndustreeDbs_createdTenant: many(courseInIndustreeDb, {
		relationName: "courseInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	courseInIndustreeDbs_tenant: many(courseInIndustreeDb, {
		relationName: "courseInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	courseInIndustreeDbs_updatedTenant: many(courseInIndustreeDb, {
		relationName: "courseInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	contractInIndustreeDbs_createdtenant: many(contractInIndustreeDb, {
		relationName: "contractInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	contractInIndustreeDbs_updatedtenant: many(contractInIndustreeDb, {
		relationName: "contractInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	contractVersionInIndustreeDbs_createdtenant: many(contractVersionInIndustreeDb, {
		relationName: "contractVersionInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	contractVersionInIndustreeDbs_updatedtenant: many(contractVersionInIndustreeDb, {
		relationName: "contractVersionInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	contractProductPriceInIndustreeDbs_createdtenant: many(contractProductPriceInIndustreeDb, {
		relationName: "contractProductPriceInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	contractProductPriceInIndustreeDbs_updatedtenant: many(contractProductPriceInIndustreeDb, {
		relationName: "contractProductPriceInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	contractProductInIndustreeDbs_createdtenant: many(contractProductInIndustreeDb, {
		relationName: "contractProductInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	contractProductInIndustreeDbs_updatedtenant: many(contractProductInIndustreeDb, {
		relationName: "contractProductInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	courseMetaDataInIndustreeDbs_createdTenant: many(courseMetaDataInIndustreeDb, {
		relationName: "courseMetaDataInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	courseMetaDataInIndustreeDbs_updatedTenant: many(courseMetaDataInIndustreeDb, {
		relationName: "courseMetaDataInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	courseModuleContentInIndustreeDbs_createdTenant: many(courseModuleContentInIndustreeDb, {
		relationName: "courseModuleContentInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	courseModuleContentInIndustreeDbs_updatedTenant: many(courseModuleContentInIndustreeDb, {
		relationName: "courseModuleContentInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	courseModuleInIndustreeDbs_createdTenant: many(courseModuleInIndustreeDb, {
		relationName: "courseModuleInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	courseModuleInIndustreeDbs_updatedTenant: many(courseModuleInIndustreeDb, {
		relationName: "courseModuleInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	courseLinkedEntityInIndustreeDbs_createdTenant: many(courseLinkedEntityInIndustreeDb, {
		relationName: "courseLinkedEntityInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	courseLinkedEntityInIndustreeDbs_updatedTenant: many(courseLinkedEntityInIndustreeDb, {
		relationName: "courseLinkedEntityInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	invoiceInIndustreeDbs_createdtenant: many(invoiceInIndustreeDb, {
		relationName: "invoiceInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	invoiceInIndustreeDbs_updatedtenant: many(invoiceInIndustreeDb, {
		relationName: "invoiceInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	invoiceItemsInIndustreeDbs_createdtenant: many(invoiceItemsInIndustreeDb, {
		relationName: "invoiceItemsInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	invoiceItemsInIndustreeDbs_updatedtenant: many(invoiceItemsInIndustreeDb, {
		relationName: "invoiceItemsInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	invoiceTemplateInIndustreeDbs_createdtenant: many(invoiceTemplateInIndustreeDb, {
		relationName: "invoiceTemplateInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	invoiceTemplateInIndustreeDbs_updatedtenant: many(invoiceTemplateInIndustreeDb, {
		relationName: "invoiceTemplateInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	learningPlanLinkedEntityInIndustreeDbs_createdTenant: many(learningPlanLinkedEntityInIndustreeDb, {
		relationName: "learningPlanLinkedEntityInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	learningPlanLinkedEntityInIndustreeDbs_updatedTenant: many(learningPlanLinkedEntityInIndustreeDb, {
		relationName: "learningPlanLinkedEntityInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	learningPlanInIndustreeDbs_createdTenant: many(learningPlanInIndustreeDb, {
		relationName: "learningPlanInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	learningPlanInIndustreeDbs_tenant: many(learningPlanInIndustreeDb, {
		relationName: "learningPlanInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	learningPlanInIndustreeDbs_updatedTenant: many(learningPlanInIndustreeDb, {
		relationName: "learningPlanInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	learningPlanUserListInIndustreeDbs_createdTenant: many(learningPlanUserListInIndustreeDb, {
		relationName: "learningPlanUserListInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	learningPlanUserListInIndustreeDbs_updatedTenant: many(learningPlanUserListInIndustreeDb, {
		relationName: "learningPlanUserListInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	learningPlanAssignmentInIndustreeDbs_createdTenant: many(learningPlanAssignmentInIndustreeDb, {
		relationName: "learningPlanAssignmentInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	learningPlanAssignmentInIndustreeDbs_updatedTenant: many(learningPlanAssignmentInIndustreeDb, {
		relationName: "learningPlanAssignmentInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	notificationInIndustreeDbs_createdtenant: many(notificationInIndustreeDb, {
		relationName: "notificationInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	notificationInIndustreeDbs_updatedtenant: many(notificationInIndustreeDb, {
		relationName: "notificationInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	notificationTemplateInIndustreeDbs_createdtenant: many(notificationTemplateInIndustreeDb, {
		relationName: "notificationTemplateInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	notificationTemplateInIndustreeDbs_tenant: many(notificationTemplateInIndustreeDb, {
		relationName: "notificationTemplateInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	notificationTemplateInIndustreeDbs_updatedtenant: many(notificationTemplateInIndustreeDb, {
		relationName: "notificationTemplateInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	paymentInIndustreeDbs_createdtenant: many(paymentInIndustreeDb, {
		relationName: "paymentInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	paymentInIndustreeDbs_updatedtenant: many(paymentInIndustreeDb, {
		relationName: "paymentInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	orderInIndustreeDbs_createdtenant: many(orderInIndustreeDb, {
		relationName: "orderInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	orderInIndustreeDbs_updatedtenant: many(orderInIndustreeDb, {
		relationName: "orderInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	projectInIndustreeDbs_createdtenant: many(projectInIndustreeDb, {
		relationName: "projectInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	projectInIndustreeDbs_facilitator: many(projectInIndustreeDb, {
		relationName: "projectInIndustreeDb_facilitator_tenantInIndustreeDb_id"
	}),
	projectInIndustreeDbs_updatedtenant: many(projectInIndustreeDb, {
		relationName: "projectInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	projectAddressInIndustreeDbs_createdtenant: many(projectAddressInIndustreeDb, {
		relationName: "projectAddressInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	projectAddressInIndustreeDbs_updatedtenant: many(projectAddressInIndustreeDb, {
		relationName: "projectAddressInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	productInIndustreeDbs_createdtenant: many(productInIndustreeDb, {
		relationName: "productInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	productInIndustreeDbs_updatedtenant: many(productInIndustreeDb, {
		relationName: "productInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	productSkuInIndustreeDbs_createdtenant: many(productSkuInIndustreeDb, {
		relationName: "productSkuInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	productSkuInIndustreeDbs_updatedtenant: many(productSkuInIndustreeDb, {
		relationName: "productSkuInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	projectParticipantInIndustreeDbs_createdtenant: many(projectParticipantInIndustreeDb, {
		relationName: "projectParticipantInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	projectParticipantInIndustreeDbs_updatedtenant: many(projectParticipantInIndustreeDb, {
		relationName: "projectParticipantInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	roleInIndustreeDbs_createdtenant: many(roleInIndustreeDb, {
		relationName: "roleInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	roleInIndustreeDbs_updatedtenant: many(roleInIndustreeDb, {
		relationName: "roleInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	surveyConditionalQuestionInIndustreeDbs_createdtenant: many(surveyConditionalQuestionInIndustreeDb, {
		relationName: "surveyConditionalQuestionInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	surveyConditionalQuestionInIndustreeDbs_updatedtenant: many(surveyConditionalQuestionInIndustreeDb, {
		relationName: "surveyConditionalQuestionInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	surveyInIndustreeDbs_createdtenant: many(surveyInIndustreeDb, {
		relationName: "surveyInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	surveyInIndustreeDbs_tenant: many(surveyInIndustreeDb, {
		relationName: "surveyInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	surveyInIndustreeDbs_updatedtenant: many(surveyInIndustreeDb, {
		relationName: "surveyInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	surveyLocationInIndustreeDbs_createdtenant: many(surveyLocationInIndustreeDb, {
		relationName: "surveyLocationInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	surveyLocationInIndustreeDbs_updatedtenant: many(surveyLocationInIndustreeDb, {
		relationName: "surveyLocationInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	surveyInstanceInIndustreeDbs_createdtenant: many(surveyInstanceInIndustreeDb, {
		relationName: "surveyInstanceInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	surveyInstanceInIndustreeDbs_updatedtenant: many(surveyInstanceInIndustreeDb, {
		relationName: "surveyInstanceInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	surveyOptionInIndustreeDbs_createdtenant: many(surveyOptionInIndustreeDb, {
		relationName: "surveyOptionInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	surveyOptionInIndustreeDbs_updatedtenant: many(surveyOptionInIndustreeDb, {
		relationName: "surveyOptionInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	surveyUserInIndustreeDbs_createdtenant: many(surveyUserInIndustreeDb, {
		relationName: "surveyUserInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	surveyUserInIndustreeDbs_updatedtenant: many(surveyUserInIndustreeDb, {
		relationName: "surveyUserInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	surveyQuestionInIndustreeDbs_createdtenant: many(surveyQuestionInIndustreeDb, {
		relationName: "surveyQuestionInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	surveyQuestionInIndustreeDbs_updatedtenant: many(surveyQuestionInIndustreeDb, {
		relationName: "surveyQuestionInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	surveyProjectInIndustreeDbs_createdtenant: many(surveyProjectInIndustreeDb, {
		relationName: "surveyProjectInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	surveyProjectInIndustreeDbs_updatedtenant: many(surveyProjectInIndustreeDb, {
		relationName: "surveyProjectInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	surveySectionInIndustreeDbs_createdtenant: many(surveySectionInIndustreeDb, {
		relationName: "surveySectionInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	surveySectionInIndustreeDbs_updatedtenant: many(surveySectionInIndustreeDb, {
		relationName: "surveySectionInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	surveyUserListInIndustreeDbs_updatedtenant: many(surveyUserListInIndustreeDb, {
		relationName: "surveyUserListInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	surveyUserListInIndustreeDbs_createdtenant: many(surveyUserListInIndustreeDb, {
		relationName: "surveyUserListInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	taxInformationInIndustreeDbs_createdtenant: many(taxInformationInIndustreeDb, {
		relationName: "taxInformationInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	taxInformationInIndustreeDbs_updatedtenant: many(taxInformationInIndustreeDb, {
		relationName: "taxInformationInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	tenantAddressInIndustreeDbs_createdtenant: many(tenantAddressInIndustreeDb, {
		relationName: "tenantAddressInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	tenantAddressInIndustreeDbs_tenant: many(tenantAddressInIndustreeDb, {
		relationName: "tenantAddressInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	tenantAddressInIndustreeDbs_updatedtenant: many(tenantAddressInIndustreeDb, {
		relationName: "tenantAddressInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	tenantContactInIndustreeDbs_createdtenant: many(tenantContactInIndustreeDb, {
		relationName: "tenantContactInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	tenantContactInIndustreeDbs_tenant: many(tenantContactInIndustreeDb, {
		relationName: "tenantContactInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	tenantContactInIndustreeDbs_updatedtenant: many(tenantContactInIndustreeDb, {
		relationName: "tenantContactInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	tenantHierarchyInIndustreeDbs_parenttenant: many(tenantHierarchyInIndustreeDb, {
		relationName: "tenantHierarchyInIndustreeDb_parenttenant_tenantInIndustreeDb_id"
	}),
	tenantHierarchyInIndustreeDbs_tenant: many(tenantHierarchyInIndustreeDb, {
		relationName: "tenantHierarchyInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [tenantInIndustreeDb.status],
		references: [masterDataInIndustreeDb.id],
		relationName: "tenantInIndustreeDb_status_masterDataInIndustreeDb_id"
	}),
	userAddressInIndustreeDbs_createdTenant: many(userAddressInIndustreeDb, {
		relationName: "userAddressInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userAddressInIndustreeDbs_updatedTenant: many(userAddressInIndustreeDb, {
		relationName: "userAddressInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	trainingInIndustreeDbs_createdTenant: many(trainingInIndustreeDb, {
		relationName: "trainingInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	trainingInIndustreeDbs_tenant: many(trainingInIndustreeDb, {
		relationName: "trainingInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	trainingInIndustreeDbs_updatedTenant: many(trainingInIndustreeDb, {
		relationName: "trainingInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	trainingAttachmentInIndustreeDbs_createdtenant: many(trainingAttachmentInIndustreeDb, {
		relationName: "trainingAttachmentInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	trainingAttachmentInIndustreeDbs_updatedtenant: many(trainingAttachmentInIndustreeDb, {
		relationName: "trainingAttachmentInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	trainingLinkedEntityInIndustreeDbs_createdTenant: many(trainingLinkedEntityInIndustreeDb, {
		relationName: "trainingLinkedEntityInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	trainingLinkedEntityInIndustreeDbs_updatedTenant: many(trainingLinkedEntityInIndustreeDb, {
		relationName: "trainingLinkedEntityInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userBankingInIndustreeDbs_createdtenant: many(userBankingInIndustreeDb, {
		relationName: "userBankingInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userBankingInIndustreeDbs_updatedtenant: many(userBankingInIndustreeDb, {
		relationName: "userBankingInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	trainingBatchInIndustreeDbs_createdtenant: many(trainingBatchInIndustreeDb, {
		relationName: "trainingBatchInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	trainingBatchInIndustreeDbs_updatedtenant: many(trainingBatchInIndustreeDb, {
		relationName: "trainingBatchInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	trainingMetaDataInIndustreeDbs_createdTenant: many(trainingMetaDataInIndustreeDb, {
		relationName: "trainingMetaDataInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	trainingMetaDataInIndustreeDbs_updatedTenant: many(trainingMetaDataInIndustreeDb, {
		relationName: "trainingMetaDataInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userFeedbackInIndustreeDbs_createdTenant: many(userFeedbackInIndustreeDb, {
		relationName: "userFeedbackInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userFeedbackInIndustreeDbs_tenant: many(userFeedbackInIndustreeDb, {
		relationName: "userFeedbackInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	userFeedbackInIndustreeDbs_updatedTenant: many(userFeedbackInIndustreeDb, {
		relationName: "userFeedbackInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userIdentifierInIndustreeDbs_createdtenant: many(userIdentifierInIndustreeDb, {
		relationName: "userIdentifierInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userIdentifierInIndustreeDbs_updatedtenant: many(userIdentifierInIndustreeDb, {
		relationName: "userIdentifierInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userProfessionalHistoryInIndustreeDbs_createdtenant: many(userProfessionalHistoryInIndustreeDb, {
		relationName: "userProfessionalHistoryInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userProfessionalHistoryInIndustreeDbs_updatedtenant: many(userProfessionalHistoryInIndustreeDb, {
		relationName: "userProfessionalHistoryInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userLinkedEntityInIndustreeDbs: many(userLinkedEntityInIndustreeDb),
	userProfileInIndustreeDbs_createdtenant: many(userProfileInIndustreeDb, {
		relationName: "userProfileInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userProfileInIndustreeDbs_updatedtenant: many(userProfileInIndustreeDb, {
		relationName: "userProfileInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userRoleMapInIndustreeDbs_createdTenant: many(userRoleMapInIndustreeDb, {
		relationName: "userRoleMapInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userRoleMapInIndustreeDbs_updatedTenant: many(userRoleMapInIndustreeDb, {
		relationName: "userRoleMapInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userContentInIndustreeDbs_createdTenant: many(userContentInIndustreeDb, {
		relationName: "userContentInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userContentInIndustreeDbs_updatedTenant: many(userContentInIndustreeDb, {
		relationName: "userContentInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userContactInIndustreeDbs_createdTenant: many(userContactInIndustreeDb, {
		relationName: "userContactInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userContactInIndustreeDbs_updatedTenant: many(userContactInIndustreeDb, {
		relationName: "userContactInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDbs_createdTenant: many(userMasterInIndustreeDb, {
		relationName: "userMasterInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDbs_updatedTenant: many(userMasterInIndustreeDb, {
		relationName: "userMasterInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userEducationInIndustreeDbs_createdtenant: many(userEducationInIndustreeDb, {
		relationName: "userEducationInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userEducationInIndustreeDbs_updatedtenant: many(userEducationInIndustreeDb, {
		relationName: "userEducationInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	assessmentInstanceInIndustreeDbs_createdTenant: many(assessmentInstanceInIndustreeDb, {
		relationName: "assessmentInstanceInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	assessmentInstanceInIndustreeDbs_tenant: many(assessmentInstanceInIndustreeDb, {
		relationName: "assessmentInstanceInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	assessmentInstanceInIndustreeDbs_updatedTenant: many(assessmentInstanceInIndustreeDb, {
		relationName: "assessmentInstanceInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	masterDataInIndustreeDbs_createdtenant: many(masterDataInIndustreeDb, {
		relationName: "masterDataInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	masterDataInIndustreeDbs_tenant: many(masterDataInIndustreeDb, {
		relationName: "masterDataInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	masterDataInIndustreeDbs_updatedtenant: many(masterDataInIndustreeDb, {
		relationName: "masterDataInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	dataClassInIndustreeDbs_createdTenant: many(dataClassInIndustreeDb, {
		relationName: "dataClassInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	dataClassInIndustreeDbs_tenant: many(dataClassInIndustreeDb, {
		relationName: "dataClassInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	dataClassInIndustreeDbs_updatedTenant: many(dataClassInIndustreeDb, {
		relationName: "dataClassInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	batchAttendanceInIndustreeDbs_createdTenant: many(batchAttendanceInIndustreeDb, {
		relationName: "batchAttendanceInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	batchAttendanceInIndustreeDbs_updatedTenant: many(batchAttendanceInIndustreeDb, {
		relationName: "batchAttendanceInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	batchStudentInIndustreeDbs_createdTenant: many(batchStudentInIndustreeDb, {
		relationName: "batchStudentInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	batchStudentInIndustreeDbs_updatedTenant: many(batchStudentInIndustreeDb, {
		relationName: "batchStudentInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	contentLinkedEntityInIndustreeDbs_createdTenant: many(contentLinkedEntityInIndustreeDb, {
		relationName: "contentLinkedEntityInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	contentLinkedEntityInIndustreeDbs_updatedTenant: many(contentLinkedEntityInIndustreeDb, {
		relationName: "contentLinkedEntityInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	courseAttachmentInIndustreeDbs_createdTenant: many(courseAttachmentInIndustreeDb, {
		relationName: "courseAttachmentInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	courseAttachmentInIndustreeDbs_updatedTenant: many(courseAttachmentInIndustreeDb, {
		relationName: "courseAttachmentInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	courseEnrollmentInIndustreeDbs_createdTenant: many(courseEnrollmentInIndustreeDb, {
		relationName: "courseEnrollmentInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	courseEnrollmentInIndustreeDbs_updatedTenant: many(courseEnrollmentInIndustreeDb, {
		relationName: "courseEnrollmentInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
}));

export const userMasterInIndustreeDbRelations = relations(userMasterInIndustreeDb, ({one, many}) => ({
	assessmentInIndustreeDbs_createdUser: many(assessmentInIndustreeDb, {
		relationName: "assessmentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	assessmentInIndustreeDbs_updatedUser: many(assessmentInIndustreeDb, {
		relationName: "assessmentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	assessmentQuestionInIndustreeDbs_createdUser: many(assessmentQuestionInIndustreeDb, {
		relationName: "assessmentQuestionInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	assessmentQuestionInIndustreeDbs_updatedUser: many(assessmentQuestionInIndustreeDb, {
		relationName: "assessmentQuestionInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	assessmentOptionInIndustreeDbs_createdUser: many(assessmentOptionInIndustreeDb, {
		relationName: "assessmentOptionInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	assessmentOptionInIndustreeDbs_updatedUser: many(assessmentOptionInIndustreeDb, {
		relationName: "assessmentOptionInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	assessmentSectionInIndustreeDbs_createdUser: many(assessmentSectionInIndustreeDb, {
		relationName: "assessmentSectionInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	assessmentSectionInIndustreeDbs_updatedUser: many(assessmentSectionInIndustreeDb, {
		relationName: "assessmentSectionInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	assessmentResponseInIndustreeDbs_createdUser: many(assessmentResponseInIndustreeDb, {
		relationName: "assessmentResponseInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	assessmentResponseInIndustreeDbs_updatedUser: many(assessmentResponseInIndustreeDb, {
		relationName: "assessmentResponseInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	assessmentSectionInstanceInIndustreeDbs_createdUser: many(assessmentSectionInstanceInIndustreeDb, {
		relationName: "assessmentSectionInstanceInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	assessmentSectionInstanceInIndustreeDbs_updatedUser: many(assessmentSectionInstanceInIndustreeDb, {
		relationName: "assessmentSectionInstanceInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	assessmentSectionInstanceInIndustreeDbs_userMaster: many(assessmentSectionInstanceInIndustreeDb, {
		relationName: "assessmentSectionInstanceInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
	baselineConditionalResponseInIndustreeDbs: many(baselineConditionalResponseInIndustreeDb),
	baselineLinkedEntityInIndustreeDbs: many(baselineLinkedEntityInIndustreeDb),
	batchAttendeesInIndustreeDbs_createduser: many(batchAttendeesInIndustreeDb, {
		relationName: "batchAttendeesInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	batchAttendeesInIndustreeDbs_updateduser: many(batchAttendeesInIndustreeDb, {
		relationName: "batchAttendeesInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	baselineTransliteratedEntityInIndustreeDbs: many(baselineTransliteratedEntityInIndustreeDb),
	batchSessionInIndustreeDbs_createduser: many(batchSessionInIndustreeDb, {
		relationName: "batchSessionInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	batchSessionInIndustreeDbs_updateduser: many(batchSessionInIndustreeDb, {
		relationName: "batchSessionInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	batchUserApprovalInIndustreeDbs_createduser: many(batchUserApprovalInIndustreeDb, {
		relationName: "batchUserApprovalInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	batchUserApprovalInIndustreeDbs_updateduser: many(batchUserApprovalInIndustreeDb, {
		relationName: "batchUserApprovalInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	contentInIndustreeDbs_createdUser: many(contentInIndustreeDb, {
		relationName: "contentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	contentInIndustreeDbs_updatedUser: many(contentInIndustreeDb, {
		relationName: "contentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	courseInIndustreeDbs_createdUser: many(courseInIndustreeDb, {
		relationName: "courseInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	courseInIndustreeDbs_updatedUser: many(courseInIndustreeDb, {
		relationName: "courseInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	contractInIndustreeDbs_createduser: many(contractInIndustreeDb, {
		relationName: "contractInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	contractInIndustreeDbs_updateduser: many(contractInIndustreeDb, {
		relationName: "contractInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	contractVersionInIndustreeDbs_createduser: many(contractVersionInIndustreeDb, {
		relationName: "contractVersionInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	contractVersionInIndustreeDbs_updateduser: many(contractVersionInIndustreeDb, {
		relationName: "contractVersionInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	contractProductPriceInIndustreeDbs_createduser: many(contractProductPriceInIndustreeDb, {
		relationName: "contractProductPriceInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	contractProductPriceInIndustreeDbs_updateduser: many(contractProductPriceInIndustreeDb, {
		relationName: "contractProductPriceInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	contractProductInIndustreeDbs_createduser: many(contractProductInIndustreeDb, {
		relationName: "contractProductInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	contractProductInIndustreeDbs_updateduser: many(contractProductInIndustreeDb, {
		relationName: "contractProductInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	complianceVerificationInIndustreeDbs: many(complianceVerificationInIndustreeDb),
	courseMetaDataInIndustreeDbs_createdUser: many(courseMetaDataInIndustreeDb, {
		relationName: "courseMetaDataInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	courseMetaDataInIndustreeDbs_updatedUser: many(courseMetaDataInIndustreeDb, {
		relationName: "courseMetaDataInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	courseModuleContentInIndustreeDbs_createdUser: many(courseModuleContentInIndustreeDb, {
		relationName: "courseModuleContentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	courseModuleContentInIndustreeDbs_updatedUser: many(courseModuleContentInIndustreeDb, {
		relationName: "courseModuleContentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	courseModuleInIndustreeDbs_createdUser: many(courseModuleInIndustreeDb, {
		relationName: "courseModuleInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	courseModuleInIndustreeDbs_updatedUser: many(courseModuleInIndustreeDb, {
		relationName: "courseModuleInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	courseLinkedEntityInIndustreeDbs_createdUser: many(courseLinkedEntityInIndustreeDb, {
		relationName: "courseLinkedEntityInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	courseLinkedEntityInIndustreeDbs_updatedUser: many(courseLinkedEntityInIndustreeDb, {
		relationName: "courseLinkedEntityInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	customerInIndustreeDbs_createdUser: many(customerInIndustreeDb, {
		relationName: "customerInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	customerInIndustreeDbs_updatedUser: many(customerInIndustreeDb, {
		relationName: "customerInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	deliveryNoteItemInIndustreeDbs_createdUser: many(deliveryNoteItemInIndustreeDb, {
		relationName: "deliveryNoteItemInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	deliveryNoteItemInIndustreeDbs_updatedUser: many(deliveryNoteItemInIndustreeDb, {
		relationName: "deliveryNoteItemInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	deliveryNoteInIndustreeDbs_createdUser: many(deliveryNoteInIndustreeDb, {
		relationName: "deliveryNoteInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	deliveryNoteInIndustreeDbs_updatedUser: many(deliveryNoteInIndustreeDb, {
		relationName: "deliveryNoteInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	farmerDairyLinkedEntityInIndustreeDbs: many(farmerDairyLinkedEntityInIndustreeDb),
	invoiceInIndustreeDbs_createduser: many(invoiceInIndustreeDb, {
		relationName: "invoiceInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	invoiceInIndustreeDbs_updateduser: many(invoiceInIndustreeDb, {
		relationName: "invoiceInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	farmerDiaryPlantationDetailsInIndustreeDbs: many(farmerDiaryPlantationDetailsInIndustreeDb),
	farmerDocumentationInIndustreeDbs: many(farmerDocumentationInIndustreeDb),
	farmerLandMappingInIndustreeDbs: many(farmerLandMappingInIndustreeDb),
	employeeDataInIndustreeDbs_createduser: many(employeeDataInIndustreeDb, {
		relationName: "employeeDataInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	employeeDataInIndustreeDbs_updateduser: many(employeeDataInIndustreeDb, {
		relationName: "employeeDataInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	invoiceItemsInIndustreeDbs_createduser: many(invoiceItemsInIndustreeDb, {
		relationName: "invoiceItemsInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	invoiceItemsInIndustreeDbs_updateduser: many(invoiceItemsInIndustreeDb, {
		relationName: "invoiceItemsInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	itemPriceInIndustreeDbs_createdUser: many(itemPriceInIndustreeDb, {
		relationName: "itemPriceInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	itemPriceInIndustreeDbs_updatedUser: many(itemPriceInIndustreeDb, {
		relationName: "itemPriceInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	itemTaxesChargesInIndustreeDbs_createdUser: many(itemTaxesChargesInIndustreeDb, {
		relationName: "itemTaxesChargesInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	itemTaxesChargesInIndustreeDbs_updatedUser: many(itemTaxesChargesInIndustreeDb, {
		relationName: "itemTaxesChargesInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	itemTaxesListInIndustreeDbs_createdUser: many(itemTaxesListInIndustreeDb, {
		relationName: "itemTaxesListInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	itemTaxesListInIndustreeDbs_updatedUser: many(itemTaxesListInIndustreeDb, {
		relationName: "itemTaxesListInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	itemTaxesInIndustreeDbs_createdUser: many(itemTaxesInIndustreeDb, {
		relationName: "itemTaxesInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	itemTaxesInIndustreeDbs_updatedUser: many(itemTaxesInIndustreeDb, {
		relationName: "itemTaxesInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	landAssessmentResultInIndustreeDbs: many(landAssessmentResultInIndustreeDb),
	landMappingInIndustreeDbs: many(landMappingInIndustreeDb),
	landAssessmentInIndustreeDbs: many(landAssessmentInIndustreeDb),
	landPreparationInIndustreeDbs: many(landPreparationInIndustreeDb),
	landVerificationConditionalResponseInIndustreeDbs: many(landVerificationConditionalResponseInIndustreeDb),
	invoiceTemplateInIndustreeDbs_createduser: many(invoiceTemplateInIndustreeDb, {
		relationName: "invoiceTemplateInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	invoiceTemplateInIndustreeDbs_updateduser: many(invoiceTemplateInIndustreeDb, {
		relationName: "invoiceTemplateInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	landVerificationInIndustreeDbs: many(landVerificationInIndustreeDb),
	landVerificationLinkedEntityInIndustreeDbs: many(landVerificationLinkedEntityInIndustreeDb),
	itemInIndustreeDbs_createdUser: many(itemInIndustreeDb, {
		relationName: "itemInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	itemInIndustreeDbs_updatedUser: many(itemInIndustreeDb, {
		relationName: "itemInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	learningPlanLinkedEntityInIndustreeDbs_createdUser: many(learningPlanLinkedEntityInIndustreeDb, {
		relationName: "learningPlanLinkedEntityInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	learningPlanLinkedEntityInIndustreeDbs_updatedUser: many(learningPlanLinkedEntityInIndustreeDb, {
		relationName: "learningPlanLinkedEntityInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	learningPlanInIndustreeDbs_createdUser: many(learningPlanInIndustreeDb, {
		relationName: "learningPlanInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	learningPlanInIndustreeDbs_updatedUser: many(learningPlanInIndustreeDb, {
		relationName: "learningPlanInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	learningPlanUserListInIndustreeDbs_createdUser: many(learningPlanUserListInIndustreeDb, {
		relationName: "learningPlanUserListInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	learningPlanUserListInIndustreeDbs_updatedUser: many(learningPlanUserListInIndustreeDb, {
		relationName: "learningPlanUserListInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	learningPlanUserListInIndustreeDbs_userMaster: many(learningPlanUserListInIndustreeDb, {
		relationName: "learningPlanUserListInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
	makeProductDetailsInIndustreeDbs_createdUser: many(makeProductDetailsInIndustreeDb, {
		relationName: "makeProductDetailsInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	makeProductDetailsInIndustreeDbs_updatedUser: many(makeProductDetailsInIndustreeDb, {
		relationName: "makeProductDetailsInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	makeWagesDetailsInIndustreeDbs_createdUser: many(makeWagesDetailsInIndustreeDb, {
		relationName: "makeWagesDetailsInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	makeWagesDetailsInIndustreeDbs_updatedUser: many(makeWagesDetailsInIndustreeDb, {
		relationName: "makeWagesDetailsInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	makeInIndustreeDbs_createdUser: many(makeInIndustreeDb, {
		relationName: "makeInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	makeInIndustreeDbs_updatedUser: many(makeInIndustreeDb, {
		relationName: "makeInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	locationCodesInIndustreeDbs_createdUser: many(locationCodesInIndustreeDb, {
		relationName: "locationCodesInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	locationCodesInIndustreeDbs_updatedUser: many(locationCodesInIndustreeDb, {
		relationName: "locationCodesInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	landVerificationTransliteratedEntityInIndustreeDbs: many(landVerificationTransliteratedEntityInIndustreeDb),
	learningPlanAssignmentInIndustreeDbs_createdUser: many(learningPlanAssignmentInIndustreeDb, {
		relationName: "learningPlanAssignmentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	learningPlanAssignmentInIndustreeDbs_updatedUser: many(learningPlanAssignmentInIndustreeDb, {
		relationName: "learningPlanAssignmentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	notificationInIndustreeDbs_createduser: many(notificationInIndustreeDb, {
		relationName: "notificationInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	notificationInIndustreeDbs_updateduser: many(notificationInIndustreeDb, {
		relationName: "notificationInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	operationInIndustreeDbs_createdUser: many(operationInIndustreeDb, {
		relationName: "operationInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	operationInIndustreeDbs_updatedUser: many(operationInIndustreeDb, {
		relationName: "operationInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	notificationTemplateInIndustreeDbs_createduser: many(notificationTemplateInIndustreeDb, {
		relationName: "notificationTemplateInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	notificationTemplateInIndustreeDbs_updateduser: many(notificationTemplateInIndustreeDb, {
		relationName: "notificationTemplateInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	paymentInIndustreeDbs_createduser: many(paymentInIndustreeDb, {
		relationName: "paymentInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	paymentInIndustreeDbs_updateduser: many(paymentInIndustreeDb, {
		relationName: "paymentInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	plantationConditionalResponseInIndustreeDbs: many(plantationConditionalResponseInIndustreeDb),
	plantationDetailsInIndustreeDbs: many(plantationDetailsInIndustreeDb),
	orderInIndustreeDbs_createduser: many(orderInIndustreeDb, {
		relationName: "orderInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	orderInIndustreeDbs_orderbyuser: many(orderInIndustreeDb, {
		relationName: "orderInIndustreeDb_orderbyuser_userMasterInIndustreeDb_id"
	}),
	orderInIndustreeDbs_updateduser: many(orderInIndustreeDb, {
		relationName: "orderInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	monitoringTransliteratedEntityInIndustreeDbs: many(monitoringTransliteratedEntityInIndustreeDb),
	monitoringConditionalResponseInIndustreeDbs: many(monitoringConditionalResponseInIndustreeDb),
	plantationManagementInIndustreeDbs: many(plantationManagementInIndustreeDb),
	plantationFollowUpDetailsInIndustreeDbs: many(plantationFollowUpDetailsInIndustreeDb),
	playlistContentInIndustreeDbs_createdUser: many(playlistContentInIndustreeDb, {
		relationName: "playlistContentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	playlistContentInIndustreeDbs_updatedUser: many(playlistContentInIndustreeDb, {
		relationName: "playlistContentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	projectInIndustreeDbs_createduser: many(projectInIndustreeDb, {
		relationName: "projectInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	projectInIndustreeDbs_creatorid: many(projectInIndustreeDb, {
		relationName: "projectInIndustreeDb_creatorid_userMasterInIndustreeDb_id"
	}),
	projectInIndustreeDbs_updateduser: many(projectInIndustreeDb, {
		relationName: "projectInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	priceListInIndustreeDbs_createdUser: many(priceListInIndustreeDb, {
		relationName: "priceListInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	priceListInIndustreeDbs_updatedUser: many(priceListInIndustreeDb, {
		relationName: "priceListInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	productionBomInIndustreeDbs_createdUser: many(productionBomInIndustreeDb, {
		relationName: "productionBomInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	productionBomInIndustreeDbs_updatedUser: many(productionBomInIndustreeDb, {
		relationName: "productionBomInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	projectAddressInIndustreeDbs_createduser: many(projectAddressInIndustreeDb, {
		relationName: "projectAddressInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	projectAddressInIndustreeDbs_updateduser: many(projectAddressInIndustreeDb, {
		relationName: "projectAddressInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	projectAddressInIndustreeDbs_verifiedby: many(projectAddressInIndustreeDb, {
		relationName: "projectAddressInIndustreeDb_verifiedby_userMasterInIndustreeDb_id"
	}),
	productInIndustreeDbs_createduser: many(productInIndustreeDb, {
		relationName: "productInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	productInIndustreeDbs_updateduser: many(productInIndustreeDb, {
		relationName: "productInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	productionBomOperationsInIndustreeDbs_createdUser: many(productionBomOperationsInIndustreeDb, {
		relationName: "productionBomOperationsInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	productionBomOperationsInIndustreeDbs_updatedUser: many(productionBomOperationsInIndustreeDb, {
		relationName: "productionBomOperationsInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	productSkuInIndustreeDbs_createduser: many(productSkuInIndustreeDb, {
		relationName: "productSkuInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	productSkuInIndustreeDbs_updateduser: many(productSkuInIndustreeDb, {
		relationName: "productSkuInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	plantationTransliteratedEntityInIndustreeDbs: many(plantationTransliteratedEntityInIndustreeDb),
	plotMasterInIndustreeDbs: many(plotMasterInIndustreeDb),
	plantationLinkedEntityInIndustreeDbs: many(plantationLinkedEntityInIndustreeDb),
	purchaseInvoiceItemInIndustreeDbs_createdUser: many(purchaseInvoiceItemInIndustreeDb, {
		relationName: "purchaseInvoiceItemInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	purchaseInvoiceItemInIndustreeDbs_updatedUser: many(purchaseInvoiceItemInIndustreeDb, {
		relationName: "purchaseInvoiceItemInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	purchaseTaxesInIndustreeDbs_createdUser: many(purchaseTaxesInIndustreeDb, {
		relationName: "purchaseTaxesInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	purchaseTaxesInIndustreeDbs_updatedUser: many(purchaseTaxesInIndustreeDb, {
		relationName: "purchaseTaxesInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	purchaseInvoiceInIndustreeDbs_createdUser: many(purchaseInvoiceInIndustreeDb, {
		relationName: "purchaseInvoiceInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	purchaseInvoiceInIndustreeDbs_updatedUser: many(purchaseInvoiceInIndustreeDb, {
		relationName: "purchaseInvoiceInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	purchaseRecieptItemInIndustreeDbs_createdUser: many(purchaseRecieptItemInIndustreeDb, {
		relationName: "purchaseRecieptItemInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	purchaseRecieptItemInIndustreeDbs_updatedUser: many(purchaseRecieptItemInIndustreeDb, {
		relationName: "purchaseRecieptItemInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	purchaseOrderInIndustreeDbs_createdUser: many(purchaseOrderInIndustreeDb, {
		relationName: "purchaseOrderInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	purchaseOrderInIndustreeDbs_updatedUser: many(purchaseOrderInIndustreeDb, {
		relationName: "purchaseOrderInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	purchaseOrderItemInIndustreeDbs_createdUser: many(purchaseOrderItemInIndustreeDb, {
		relationName: "purchaseOrderItemInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	purchaseOrderItemInIndustreeDbs_updatedUser: many(purchaseOrderItemInIndustreeDb, {
		relationName: "purchaseOrderItemInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	purchaseTaxesChargesInIndustreeDbs_createdUser: many(purchaseTaxesChargesInIndustreeDb, {
		relationName: "purchaseTaxesChargesInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	purchaseTaxesChargesInIndustreeDbs_updatedUser: many(purchaseTaxesChargesInIndustreeDb, {
		relationName: "purchaseTaxesChargesInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	salesTaxesInIndustreeDbs_createdUser: many(salesTaxesInIndustreeDb, {
		relationName: "salesTaxesInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	salesTaxesInIndustreeDbs_updatedUser: many(salesTaxesInIndustreeDb, {
		relationName: "salesTaxesInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	resourceCommentInIndustreeDbs_createdUser: many(resourceCommentInIndustreeDb, {
		relationName: "resourceCommentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	resourceCommentInIndustreeDbs_updatedUser: many(resourceCommentInIndustreeDb, {
		relationName: "resourceCommentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	salesTaxesChargesInIndustreeDbs_createdUser: many(salesTaxesChargesInIndustreeDb, {
		relationName: "salesTaxesChargesInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	salesTaxesChargesInIndustreeDbs_updatedUser: many(salesTaxesChargesInIndustreeDb, {
		relationName: "salesTaxesChargesInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	purchaseRecieptInIndustreeDbs_createdUser: many(purchaseRecieptInIndustreeDb, {
		relationName: "purchaseRecieptInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	purchaseRecieptInIndustreeDbs_updatedUser: many(purchaseRecieptInIndustreeDb, {
		relationName: "purchaseRecieptInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	projectParticipantInIndustreeDbs_createduser: many(projectParticipantInIndustreeDb, {
		relationName: "projectParticipantInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	projectParticipantInIndustreeDbs_updateduser: many(projectParticipantInIndustreeDb, {
		relationName: "projectParticipantInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	projectParticipantInIndustreeDbs_user: many(projectParticipantInIndustreeDb, {
		relationName: "projectParticipantInIndustreeDb_user_userMasterInIndustreeDb_id"
	}),
	resourcePlaylistInIndustreeDbs_createdUser: many(resourcePlaylistInIndustreeDb, {
		relationName: "resourcePlaylistInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	resourcePlaylistInIndustreeDbs_updatedUser: many(resourcePlaylistInIndustreeDb, {
		relationName: "resourcePlaylistInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	roleInIndustreeDbs_createduser: many(roleInIndustreeDb, {
		relationName: "roleInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	roleInIndustreeDbs_updateduser: many(roleInIndustreeDb, {
		relationName: "roleInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	surveyConditionalQuestionInIndustreeDbs_createduser: many(surveyConditionalQuestionInIndustreeDb, {
		relationName: "surveyConditionalQuestionInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	surveyConditionalQuestionInIndustreeDbs_updateduser: many(surveyConditionalQuestionInIndustreeDb, {
		relationName: "surveyConditionalQuestionInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	soilTestReportInIndustreeDbs: many(soilTestReportInIndustreeDb),
	surveyInIndustreeDbs_createduser: many(surveyInIndustreeDb, {
		relationName: "surveyInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	surveyInIndustreeDbs_updateduser: many(surveyInIndustreeDb, {
		relationName: "surveyInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	surveyDetailsInIndustreeDbs_createdUser: many(surveyDetailsInIndustreeDb, {
		relationName: "surveyDetailsInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	surveyDetailsInIndustreeDbs_updatedUser: many(surveyDetailsInIndustreeDb, {
		relationName: "surveyDetailsInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	surveyLinkedEntityInIndustreeDbs_createdUser: many(surveyLinkedEntityInIndustreeDb, {
		relationName: "surveyLinkedEntityInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	surveyLinkedEntityInIndustreeDbs_updatedUser: many(surveyLinkedEntityInIndustreeDb, {
		relationName: "surveyLinkedEntityInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	surveyLocationInIndustreeDbs_createduser: many(surveyLocationInIndustreeDb, {
		relationName: "surveyLocationInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	surveyLocationInIndustreeDbs_updateduser: many(surveyLocationInIndustreeDb, {
		relationName: "surveyLocationInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	soilSampleCollectionInIndustreeDbs: many(soilSampleCollectionInIndustreeDb),
	surveyInstanceInIndustreeDbs_createduser: many(surveyInstanceInIndustreeDb, {
		relationName: "surveyInstanceInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	surveyInstanceInIndustreeDbs_updateduser: many(surveyInstanceInIndustreeDb, {
		relationName: "surveyInstanceInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	soilSampleTransliteratedEntityInIndustreeDbs: many(soilSampleTransliteratedEntityInIndustreeDb),
	supplierInIndustreeDbs_createdUser: many(supplierInIndustreeDb, {
		relationName: "supplierInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	supplierInIndustreeDbs_updatedUser: many(supplierInIndustreeDb, {
		relationName: "supplierInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	soilSampleConditionalResponseInIndustreeDbs: many(soilSampleConditionalResponseInIndustreeDb),
	surveyOptionInIndustreeDbs_createduser: many(surveyOptionInIndustreeDb, {
		relationName: "surveyOptionInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	surveyOptionInIndustreeDbs_updateduser: many(surveyOptionInIndustreeDb, {
		relationName: "surveyOptionInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	surveyUserInIndustreeDbs_createduser: many(surveyUserInIndustreeDb, {
		relationName: "surveyUserInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	surveyUserInIndustreeDbs_updateduser: many(surveyUserInIndustreeDb, {
		relationName: "surveyUserInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	surveySectionDetailsInIndustreeDbs_createdUser: many(surveySectionDetailsInIndustreeDb, {
		relationName: "surveySectionDetailsInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	surveySectionDetailsInIndustreeDbs_updatedUser: many(surveySectionDetailsInIndustreeDb, {
		relationName: "surveySectionDetailsInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	surveyQuestionInIndustreeDbs_createduser: many(surveyQuestionInIndustreeDb, {
		relationName: "surveyQuestionInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	surveyQuestionInIndustreeDbs_updateduser: many(surveyQuestionInIndustreeDb, {
		relationName: "surveyQuestionInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	surveyProjectInIndustreeDbs_createduser: many(surveyProjectInIndustreeDb, {
		relationName: "surveyProjectInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	surveyProjectInIndustreeDbs_updateduser: many(surveyProjectInIndustreeDb, {
		relationName: "surveyProjectInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	surveySectionInIndustreeDbs_createduser: many(surveySectionInIndustreeDb, {
		relationName: "surveySectionInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	surveySectionInIndustreeDbs_updateduser: many(surveySectionInIndustreeDb, {
		relationName: "surveySectionInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	surveyUserListInIndustreeDbs_updateduser: many(surveyUserListInIndustreeDb, {
		relationName: "surveyUserListInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	surveyUserListInIndustreeDbs_createduser: many(surveyUserListInIndustreeDb, {
		relationName: "surveyUserListInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	surveyUserListInIndustreeDbs_userid: many(surveyUserListInIndustreeDb, {
		relationName: "surveyUserListInIndustreeDb_userid_userMasterInIndustreeDb_id"
	}),
	taxInformationInIndustreeDbs_createduser: many(taxInformationInIndustreeDb, {
		relationName: "taxInformationInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	taxInformationInIndustreeDbs_updateduser: many(taxInformationInIndustreeDb, {
		relationName: "taxInformationInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	tenantAddressInIndustreeDbs_createduser: many(tenantAddressInIndustreeDb, {
		relationName: "tenantAddressInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	tenantAddressInIndustreeDbs_updateduser: many(tenantAddressInIndustreeDb, {
		relationName: "tenantAddressInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	surveyOptionDetailsInIndustreeDbs_createdUser: many(surveyOptionDetailsInIndustreeDb, {
		relationName: "surveyOptionDetailsInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	surveyOptionDetailsInIndustreeDbs_updatedUser: many(surveyOptionDetailsInIndustreeDb, {
		relationName: "surveyOptionDetailsInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	tenantContactInIndustreeDbs_createduser: many(tenantContactInIndustreeDb, {
		relationName: "tenantContactInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	tenantContactInIndustreeDbs_updateduser: many(tenantContactInIndustreeDb, {
		relationName: "tenantContactInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	surveyQuestionDetailsInIndustreeDbs_createdUser: many(surveyQuestionDetailsInIndustreeDb, {
		relationName: "surveyQuestionDetailsInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	surveyQuestionDetailsInIndustreeDbs_updatedUser: many(surveyQuestionDetailsInIndustreeDb, {
		relationName: "surveyQuestionDetailsInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	unitLocationInIndustreeDbs_createdUser: many(unitLocationInIndustreeDb, {
		relationName: "unitLocationInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	unitLocationInIndustreeDbs_updatedUser: many(unitLocationInIndustreeDb, {
		relationName: "unitLocationInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userAddressInIndustreeDbs_createdUser: many(userAddressInIndustreeDb, {
		relationName: "userAddressInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userAddressInIndustreeDbs_updatedUser: many(userAddressInIndustreeDb, {
		relationName: "userAddressInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userAddressInIndustreeDbs_userMaster: many(userAddressInIndustreeDb, {
		relationName: "userAddressInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
	trainingInIndustreeDbs_createdUser: many(trainingInIndustreeDb, {
		relationName: "trainingInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	trainingInIndustreeDbs_updatedUser: many(trainingInIndustreeDb, {
		relationName: "trainingInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	trainingAttachmentInIndustreeDbs_createduser: many(trainingAttachmentInIndustreeDb, {
		relationName: "trainingAttachmentInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	trainingAttachmentInIndustreeDbs_updateduser: many(trainingAttachmentInIndustreeDb, {
		relationName: "trainingAttachmentInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	userAgricultureInIndustreeDbs: many(userAgricultureInIndustreeDb),
	trainingLinkedEntityInIndustreeDbs_createdUser: many(trainingLinkedEntityInIndustreeDb, {
		relationName: "trainingLinkedEntityInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	trainingLinkedEntityInIndustreeDbs_updatedUser: many(trainingLinkedEntityInIndustreeDb, {
		relationName: "trainingLinkedEntityInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userBankingInIndustreeDbs_createduser: many(userBankingInIndustreeDb, {
		relationName: "userBankingInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	userBankingInIndustreeDbs_updateduser: many(userBankingInIndustreeDb, {
		relationName: "userBankingInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	userBankingInIndustreeDbs_userid: many(userBankingInIndustreeDb, {
		relationName: "userBankingInIndustreeDb_userid_userMasterInIndustreeDb_id"
	}),
	userAssetsInIndustreeDbs: many(userAssetsInIndustreeDb),
	userAssignmentListInIndustreeDbs: many(userAssignmentListInIndustreeDb),
	userAssignmentInIndustreeDbs: many(userAssignmentInIndustreeDb),
	trainingBatchInIndustreeDbs_createduser: many(trainingBatchInIndustreeDb, {
		relationName: "trainingBatchInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	trainingBatchInIndustreeDbs_trainer: many(trainingBatchInIndustreeDb, {
		relationName: "trainingBatchInIndustreeDb_trainer_userMasterInIndustreeDb_id"
	}),
	trainingBatchInIndustreeDbs_trainer2: many(trainingBatchInIndustreeDb, {
		relationName: "trainingBatchInIndustreeDb_trainer2_userMasterInIndustreeDb_id"
	}),
	trainingBatchInIndustreeDbs_trainer3: many(trainingBatchInIndustreeDb, {
		relationName: "trainingBatchInIndustreeDb_trainer3_userMasterInIndustreeDb_id"
	}),
	trainingBatchInIndustreeDbs_updateduser: many(trainingBatchInIndustreeDb, {
		relationName: "trainingBatchInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	trainingMetaDataInIndustreeDbs_createdUser: many(trainingMetaDataInIndustreeDb, {
		relationName: "trainingMetaDataInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	trainingMetaDataInIndustreeDbs_updatedUser: many(trainingMetaDataInIndustreeDb, {
		relationName: "trainingMetaDataInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userFeedbackInIndustreeDbs_createdUser: many(userFeedbackInIndustreeDb, {
		relationName: "userFeedbackInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userFeedbackInIndustreeDbs_updatedUser: many(userFeedbackInIndustreeDb, {
		relationName: "userFeedbackInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userFeedbackInIndustreeDbs_userMaster: many(userFeedbackInIndustreeDb, {
		relationName: "userFeedbackInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
	userIdentifierInIndustreeDbs_createduser: many(userIdentifierInIndustreeDb, {
		relationName: "userIdentifierInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	userIdentifierInIndustreeDbs_updateduser: many(userIdentifierInIndustreeDb, {
		relationName: "userIdentifierInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	userIdentifierInIndustreeDbs_userid: many(userIdentifierInIndustreeDb, {
		relationName: "userIdentifierInIndustreeDb_userid_userMasterInIndustreeDb_id"
	}),
	userIncomeSecurityInIndustreeDbs: many(userIncomeSecurityInIndustreeDb),
	userProfessionalHistoryInIndustreeDbs_createduser: many(userProfessionalHistoryInIndustreeDb, {
		relationName: "userProfessionalHistoryInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	userProfessionalHistoryInIndustreeDbs_updateduser: many(userProfessionalHistoryInIndustreeDb, {
		relationName: "userProfessionalHistoryInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	userProfessionalHistoryInIndustreeDbs_userid: many(userProfessionalHistoryInIndustreeDb, {
		relationName: "userProfessionalHistoryInIndustreeDb_userid_userMasterInIndustreeDb_id"
	}),
	userLinkedEntityInIndustreeDbs: many(userLinkedEntityInIndustreeDb),
	userProfileInIndustreeDbs_createduser: many(userProfileInIndustreeDb, {
		relationName: "userProfileInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	userProfileInIndustreeDbs_updateduser: many(userProfileInIndustreeDb, {
		relationName: "userProfileInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	userProfileInIndustreeDbs_userid: many(userProfileInIndustreeDb, {
		relationName: "userProfileInIndustreeDb_userid_userMasterInIndustreeDb_id"
	}),
	userRoleMapInIndustreeDbs_createdUser: many(userRoleMapInIndustreeDb, {
		relationName: "userRoleMapInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userRoleMapInIndustreeDbs_updatedUser: many(userRoleMapInIndustreeDb, {
		relationName: "userRoleMapInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userRoleMapInIndustreeDbs_userMaster: many(userRoleMapInIndustreeDb, {
		relationName: "userRoleMapInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
	userRatingInIndustreeDbs_createdUser: many(userRatingInIndustreeDb, {
		relationName: "userRatingInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userRatingInIndustreeDbs_updatedUser: many(userRatingInIndustreeDb, {
		relationName: "userRatingInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userContentInIndustreeDbs_createdUser: many(userContentInIndustreeDb, {
		relationName: "userContentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userContentInIndustreeDbs_updatedUser: many(userContentInIndustreeDb, {
		relationName: "userContentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userContentInIndustreeDbs_userMaster: many(userContentInIndustreeDb, {
		relationName: "userContentInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
	userContactInIndustreeDbs_createdUser: many(userContactInIndustreeDb, {
		relationName: "userContactInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userContactInIndustreeDbs_updatedUser: many(userContactInIndustreeDb, {
		relationName: "userContactInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userContactInIndustreeDbs_userMaster: many(userContactInIndustreeDb, {
		relationName: "userContactInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [userMasterInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userMasterInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [userMasterInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userMasterInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDbs_createdUser: many(userMasterInIndustreeDb, {
		relationName: "userMasterInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_source: one(masterDataInIndustreeDb, {
		fields: [userMasterInIndustreeDb.source],
		references: [masterDataInIndustreeDb.id],
		relationName: "userMasterInIndustreeDb_source_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_status: one(masterDataInIndustreeDb, {
		fields: [userMasterInIndustreeDb.status],
		references: [masterDataInIndustreeDb.id],
		relationName: "userMasterInIndustreeDb_status_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_userType: one(masterDataInIndustreeDb, {
		fields: [userMasterInIndustreeDb.userType],
		references: [masterDataInIndustreeDb.id],
		relationName: "userMasterInIndustreeDb_userType_masterDataInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [userMasterInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userMasterInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [userMasterInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userMasterInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDbs_updatedUser: many(userMasterInIndustreeDb, {
		relationName: "userMasterInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userEducationInIndustreeDbs_createduser: many(userEducationInIndustreeDb, {
		relationName: "userEducationInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	userEducationInIndustreeDbs_updateduser: many(userEducationInIndustreeDb, {
		relationName: "userEducationInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	userEducationInIndustreeDbs_userid: many(userEducationInIndustreeDb, {
		relationName: "userEducationInIndustreeDb_userid_userMasterInIndustreeDb_id"
	}),
	crpassignmentInIndustreeDbs_crpuserid: many(crpassignmentInIndustreeDb, {
		relationName: "crpassignmentInIndustreeDb_crpuserid_userMasterInIndustreeDb_id"
	}),
	crpassignmentInIndustreeDbs_csiduserid: many(crpassignmentInIndustreeDb, {
		relationName: "crpassignmentInIndustreeDb_csiduserid_userMasterInIndustreeDb_id"
	}),
	crpassignmentInIndustreeDbs_farmerid: many(crpassignmentInIndustreeDb, {
		relationName: "crpassignmentInIndustreeDb_farmerid_userMasterInIndustreeDb_usersystemid"
	}),
	crpassignmentInIndustreeDbs_farmeruserid: many(crpassignmentInIndustreeDb, {
		relationName: "crpassignmentInIndustreeDb_farmeruserid_userMasterInIndustreeDb_id"
	}),
	warehouseInIndustreeDbs_createdUser: many(warehouseInIndustreeDb, {
		relationName: "warehouseInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	warehouseInIndustreeDbs_updatedUser: many(warehouseInIndustreeDb, {
		relationName: "warehouseInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	companyInIndustreeDbs_createdUser: many(companyInIndustreeDb, {
		relationName: "companyInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	companyInIndustreeDbs_updatedUser: many(companyInIndustreeDb, {
		relationName: "companyInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	accountInIndustreeDbs_createdUser: many(accountInIndustreeDb, {
		relationName: "accountInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	accountInIndustreeDbs_updatedUser: many(accountInIndustreeDb, {
		relationName: "accountInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	assessmentInstanceInIndustreeDbs_createdUser: many(assessmentInstanceInIndustreeDb, {
		relationName: "assessmentInstanceInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	assessmentInstanceInIndustreeDbs_updatedUser: many(assessmentInstanceInIndustreeDb, {
		relationName: "assessmentInstanceInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	assessmentInstanceInIndustreeDbs_userMaster: many(assessmentInstanceInIndustreeDb, {
		relationName: "assessmentInstanceInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDbs_createduser: many(masterDataInIndustreeDb, {
		relationName: "masterDataInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDbs_updateduser: many(masterDataInIndustreeDb, {
		relationName: "masterDataInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	dataClassInIndustreeDbs_createdUser: many(dataClassInIndustreeDb, {
		relationName: "dataClassInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	dataClassInIndustreeDbs_updatedUser: many(dataClassInIndustreeDb, {
		relationName: "dataClassInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	batchAttendanceInIndustreeDbs_createdUser: many(batchAttendanceInIndustreeDb, {
		relationName: "batchAttendanceInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	batchAttendanceInIndustreeDbs_updatedUser: many(batchAttendanceInIndustreeDb, {
		relationName: "batchAttendanceInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	batchStudentInIndustreeDbs_createdUser: many(batchStudentInIndustreeDb, {
		relationName: "batchStudentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	batchStudentInIndustreeDbs_updatedUser: many(batchStudentInIndustreeDb, {
		relationName: "batchStudentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	batchStudentInIndustreeDbs_userMaster: many(batchStudentInIndustreeDb, {
		relationName: "batchStudentInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
	contentLinkedEntityInIndustreeDbs_createdUser: many(contentLinkedEntityInIndustreeDb, {
		relationName: "contentLinkedEntityInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	contentLinkedEntityInIndustreeDbs_updatedUser: many(contentLinkedEntityInIndustreeDb, {
		relationName: "contentLinkedEntityInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	courseAttachmentInIndustreeDbs_createdUser: many(courseAttachmentInIndustreeDb, {
		relationName: "courseAttachmentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	courseAttachmentInIndustreeDbs_updatedUser: many(courseAttachmentInIndustreeDb, {
		relationName: "courseAttachmentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	courseEnrollmentInIndustreeDbs_createdUser: many(courseEnrollmentInIndustreeDb, {
		relationName: "courseEnrollmentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	courseEnrollmentInIndustreeDbs_updatedUser: many(courseEnrollmentInIndustreeDb, {
		relationName: "courseEnrollmentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	courseEnrollmentInIndustreeDbs_userMaster: many(courseEnrollmentInIndustreeDb, {
		relationName: "courseEnrollmentInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
	farmerDairyConditionalResponseInIndustreeDbs: many(farmerDairyConditionalResponseInIndustreeDb),
}));

export const assessmentQuestionInIndustreeDbRelations = relations(assessmentQuestionInIndustreeDb, ({one, many}) => ({
	assessmentSectionInIndustreeDb: one(assessmentSectionInIndustreeDb, {
		fields: [assessmentQuestionInIndustreeDb.assessmentSection],
		references: [assessmentSectionInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [assessmentQuestionInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "assessmentQuestionInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [assessmentQuestionInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "assessmentQuestionInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [assessmentQuestionInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "assessmentQuestionInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [assessmentQuestionInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "assessmentQuestionInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	assessmentOptionInIndustreeDbs: many(assessmentOptionInIndustreeDb),
	assessmentResponseInIndustreeDbs: many(assessmentResponseInIndustreeDb),
}));

export const assessmentSectionInIndustreeDbRelations = relations(assessmentSectionInIndustreeDb, ({one, many}) => ({
	assessmentQuestionInIndustreeDbs: many(assessmentQuestionInIndustreeDb),
	assessmentInIndustreeDb: one(assessmentInIndustreeDb, {
		fields: [assessmentSectionInIndustreeDb.assessment],
		references: [assessmentInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [assessmentSectionInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "assessmentSectionInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [assessmentSectionInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "assessmentSectionInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [assessmentSectionInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "assessmentSectionInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [assessmentSectionInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "assessmentSectionInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	assessmentResponseInIndustreeDbs: many(assessmentResponseInIndustreeDb),
	assessmentSectionInstanceInIndustreeDbs: many(assessmentSectionInstanceInIndustreeDb),
}));

export const assessmentOptionInIndustreeDbRelations = relations(assessmentOptionInIndustreeDb, ({one, many}) => ({
	assessmentQuestionInIndustreeDb: one(assessmentQuestionInIndustreeDb, {
		fields: [assessmentOptionInIndustreeDb.assessmentQuestion],
		references: [assessmentQuestionInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [assessmentOptionInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "assessmentOptionInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [assessmentOptionInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "assessmentOptionInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [assessmentOptionInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "assessmentOptionInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [assessmentOptionInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "assessmentOptionInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	assessmentResponseInIndustreeDbs: many(assessmentResponseInIndustreeDb),
}));

export const assessmentResponseInIndustreeDbRelations = relations(assessmentResponseInIndustreeDb, ({one}) => ({
	assessmentInstanceInIndustreeDb: one(assessmentInstanceInIndustreeDb, {
		fields: [assessmentResponseInIndustreeDb.assessmentInstance],
		references: [assessmentInstanceInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [assessmentResponseInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "assessmentResponseInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [assessmentResponseInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "assessmentResponseInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	assessmentOptionInIndustreeDb: one(assessmentOptionInIndustreeDb, {
		fields: [assessmentResponseInIndustreeDb.option],
		references: [assessmentOptionInIndustreeDb.id]
	}),
	assessmentQuestionInIndustreeDb: one(assessmentQuestionInIndustreeDb, {
		fields: [assessmentResponseInIndustreeDb.question],
		references: [assessmentQuestionInIndustreeDb.id]
	}),
	assessmentSectionInIndustreeDb: one(assessmentSectionInIndustreeDb, {
		fields: [assessmentResponseInIndustreeDb.section],
		references: [assessmentSectionInIndustreeDb.id]
	}),
	tenantInIndustreeDb_tenant: one(tenantInIndustreeDb, {
		fields: [assessmentResponseInIndustreeDb.tenant],
		references: [tenantInIndustreeDb.id],
		relationName: "assessmentResponseInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [assessmentResponseInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "assessmentResponseInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [assessmentResponseInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "assessmentResponseInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const assessmentInstanceInIndustreeDbRelations = relations(assessmentInstanceInIndustreeDb, ({one, many}) => ({
	assessmentResponseInIndustreeDbs: many(assessmentResponseInIndustreeDb),
	assessmentSectionInstanceInIndustreeDbs: many(assessmentSectionInstanceInIndustreeDb),
	assessmentInIndustreeDb: one(assessmentInIndustreeDb, {
		fields: [assessmentInstanceInIndustreeDb.assessment],
		references: [assessmentInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [assessmentInstanceInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "assessmentInstanceInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [assessmentInstanceInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "assessmentInstanceInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [assessmentInstanceInIndustreeDb.result],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	tenantInIndustreeDb_tenant: one(tenantInIndustreeDb, {
		fields: [assessmentInstanceInIndustreeDb.tenant],
		references: [tenantInIndustreeDb.id],
		relationName: "assessmentInstanceInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [assessmentInstanceInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "assessmentInstanceInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [assessmentInstanceInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "assessmentInstanceInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_userMaster: one(userMasterInIndustreeDb, {
		fields: [assessmentInstanceInIndustreeDb.userMaster],
		references: [userMasterInIndustreeDb.id],
		relationName: "assessmentInstanceInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
}));

export const assessmentSectionInstanceInIndustreeDbRelations = relations(assessmentSectionInstanceInIndustreeDb, ({one}) => ({
	assessmentInstanceInIndustreeDb: one(assessmentInstanceInIndustreeDb, {
		fields: [assessmentSectionInstanceInIndustreeDb.assessmentInstance],
		references: [assessmentInstanceInIndustreeDb.id]
	}),
	assessmentSectionInIndustreeDb: one(assessmentSectionInIndustreeDb, {
		fields: [assessmentSectionInstanceInIndustreeDb.assessmentSection],
		references: [assessmentSectionInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [assessmentSectionInstanceInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "assessmentSectionInstanceInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [assessmentSectionInstanceInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "assessmentSectionInstanceInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [assessmentSectionInstanceInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "assessmentSectionInstanceInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [assessmentSectionInstanceInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "assessmentSectionInstanceInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_userMaster: one(userMasterInIndustreeDb, {
		fields: [assessmentSectionInstanceInIndustreeDb.userMaster],
		references: [userMasterInIndustreeDb.id],
		relationName: "assessmentSectionInstanceInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
}));

export const baselineConditionalResponseInIndustreeDbRelations = relations(baselineConditionalResponseInIndustreeDb, ({one}) => ({
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [baselineConditionalResponseInIndustreeDb.plotId],
		references: [plotMasterInIndustreeDb.id]
	}),
	baselineQuestionInIndustreeDb: one(baselineQuestionInIndustreeDb, {
		fields: [baselineConditionalResponseInIndustreeDb.questionId],
		references: [baselineQuestionInIndustreeDb.id]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [baselineConditionalResponseInIndustreeDb.responseOption],
		references: [masterDataInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [baselineConditionalResponseInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
}));

export const plotMasterInIndustreeDbRelations = relations(plotMasterInIndustreeDb, ({one, many}) => ({
	baselineConditionalResponseInIndustreeDbs: many(baselineConditionalResponseInIndustreeDb),
	baselineLinkedEntityInIndustreeDbs: many(baselineLinkedEntityInIndustreeDb),
	baselineTransliteratedEntityInIndustreeDbs: many(baselineTransliteratedEntityInIndustreeDb),
	complianceVerificationInIndustreeDbs: many(complianceVerificationInIndustreeDb),
	farmerDairyLinkedEntityInIndustreeDbs: many(farmerDairyLinkedEntityInIndustreeDb),
	farmerDiaryPlantationDetailsInIndustreeDbs: many(farmerDiaryPlantationDetailsInIndustreeDb),
	farmerDocumentationInIndustreeDbs: many(farmerDocumentationInIndustreeDb),
	farmerLandMappingInIndustreeDbs: many(farmerLandMappingInIndustreeDb),
	landAssessmentResultInIndustreeDbs: many(landAssessmentResultInIndustreeDb),
	landMappingInIndustreeDbs: many(landMappingInIndustreeDb),
	landAssessmentInIndustreeDbs: many(landAssessmentInIndustreeDb),
	landPreparationInIndustreeDbs: many(landPreparationInIndustreeDb),
	landVerificationConditionalResponseInIndustreeDbs: many(landVerificationConditionalResponseInIndustreeDb),
	landVerificationInIndustreeDbs: many(landVerificationInIndustreeDb),
	landVerificationLinkedEntityInIndustreeDbs: many(landVerificationLinkedEntityInIndustreeDb),
	landVerificationTransliteratedEntityInIndustreeDbs: many(landVerificationTransliteratedEntityInIndustreeDb),
	plantationDetailsInIndustreeDbs: many(plantationDetailsInIndustreeDb),
	monitoringTransliteratedEntityInIndustreeDbs: many(monitoringTransliteratedEntityInIndustreeDb),
	monitoringConditionalResponseInIndustreeDbs: many(monitoringConditionalResponseInIndustreeDb),
	plantationManagementInIndustreeDbs: many(plantationManagementInIndustreeDb),
	plantationTransliteratedEntityInIndustreeDbs: many(plantationTransliteratedEntityInIndustreeDb),
	masterDataInIndustreeDb_distanceFromHome: one(masterDataInIndustreeDb, {
		fields: [plotMasterInIndustreeDb.distanceFromHome],
		references: [masterDataInIndustreeDb.id],
		relationName: "plotMasterInIndustreeDb_distanceFromHome_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_landOwnershipType: one(masterDataInIndustreeDb, {
		fields: [plotMasterInIndustreeDb.landOwnershipType],
		references: [masterDataInIndustreeDb.id],
		relationName: "plotMasterInIndustreeDb_landOwnershipType_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_landType: one(masterDataInIndustreeDb, {
		fields: [plotMasterInIndustreeDb.landType],
		references: [masterDataInIndustreeDb.id],
		relationName: "plotMasterInIndustreeDb_landType_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_previousCropCultivation: one(masterDataInIndustreeDb, {
		fields: [plotMasterInIndustreeDb.previousCropCultivation],
		references: [masterDataInIndustreeDb.id],
		relationName: "plotMasterInIndustreeDb_previousCropCultivation_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_relationshipWithLandholder: one(masterDataInIndustreeDb, {
		fields: [plotMasterInIndustreeDb.relationshipWithLandholder],
		references: [masterDataInIndustreeDb.id],
		relationName: "plotMasterInIndustreeDb_relationshipWithLandholder_masterDataInIndustreeDb_id"
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [plotMasterInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
	plantationLinkedEntityInIndustreeDbs: many(plantationLinkedEntityInIndustreeDb),
	soilTestReportInIndustreeDbs: many(soilTestReportInIndustreeDb),
	soilSampleCollectionInIndustreeDbs: many(soilSampleCollectionInIndustreeDb),
	soilSampleTransliteratedEntityInIndustreeDbs: many(soilSampleTransliteratedEntityInIndustreeDb),
	soilSampleConditionalResponseInIndustreeDbs: many(soilSampleConditionalResponseInIndustreeDb),
}));

export const baselineQuestionInIndustreeDbRelations = relations(baselineQuestionInIndustreeDb, ({one, many}) => ({
	baselineConditionalResponseInIndustreeDbs: many(baselineConditionalResponseInIndustreeDb),
	baselineQuestionInIndustreeDb: one(baselineQuestionInIndustreeDb, {
		fields: [baselineQuestionInIndustreeDb.parentQuestionId],
		references: [baselineQuestionInIndustreeDb.id],
		relationName: "baselineQuestionInIndustreeDb_parentQuestionId_baselineQuestionInIndustreeDb_id"
	}),
	baselineQuestionInIndustreeDbs: many(baselineQuestionInIndustreeDb, {
		relationName: "baselineQuestionInIndustreeDb_parentQuestionId_baselineQuestionInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [baselineQuestionInIndustreeDb.parentValue],
		references: [masterDataInIndustreeDb.id]
	}),
	baselineFieldRequirementConfigInIndustreeDbs: many(baselineFieldRequirementConfigInIndustreeDb),
	baselineTransliteratedEntityInIndustreeDbs: many(baselineTransliteratedEntityInIndustreeDb),
	baselineQuestionTranslationInIndustreeDbs: many(baselineQuestionTranslationInIndustreeDb),
}));

export const baselineLinkedEntityInIndustreeDbRelations = relations(baselineLinkedEntityInIndustreeDb, ({one}) => ({
	dataClassInIndustreeDb: one(dataClassInIndustreeDb, {
		fields: [baselineLinkedEntityInIndustreeDb.entityType],
		references: [dataClassInIndustreeDb.id]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [baselineLinkedEntityInIndustreeDb.entityValue],
		references: [masterDataInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [baselineLinkedEntityInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [baselineLinkedEntityInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
}));

export const dataClassInIndustreeDbRelations = relations(dataClassInIndustreeDb, ({one, many}) => ({
	baselineLinkedEntityInIndustreeDbs: many(baselineLinkedEntityInIndustreeDb),
	courseLinkedEntityInIndustreeDbs: many(courseLinkedEntityInIndustreeDb),
	dataClassHierarchyInIndustreeDbs_parentrefclass: many(dataClassHierarchyInIndustreeDb, {
		relationName: "dataClassHierarchyInIndustreeDb_parentrefclass_dataClassInIndustreeDb_id"
	}),
	dataClassHierarchyInIndustreeDbs_refclass: many(dataClassHierarchyInIndustreeDb, {
		relationName: "dataClassHierarchyInIndustreeDb_refclass_dataClassInIndustreeDb_id"
	}),
	farmerDairyLinkedEntityInIndustreeDbs: many(farmerDairyLinkedEntityInIndustreeDb),
	landVerificationLinkedEntityInIndustreeDbs: many(landVerificationLinkedEntityInIndustreeDb),
	plantationLinkedEntityInIndustreeDbs: many(plantationLinkedEntityInIndustreeDb),
	trainingLinkedEntityInIndustreeDbs: many(trainingLinkedEntityInIndustreeDb),
	trainingMetaDataInIndustreeDbs: many(trainingMetaDataInIndustreeDb),
	userLinkedEntityInIndustreeDbs: many(userLinkedEntityInIndustreeDb),
	villageScopeLinkedEntityInIndustreeDbs: many(villageScopeLinkedEntityInIndustreeDb),
	masterDataInIndustreeDbs: many(masterDataInIndustreeDb),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [dataClassInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "dataClassInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [dataClassInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "dataClassInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_tenant: one(tenantInIndustreeDb, {
		fields: [dataClassInIndustreeDb.tenant],
		references: [tenantInIndustreeDb.id],
		relationName: "dataClassInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [dataClassInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "dataClassInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [dataClassInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "dataClassInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	contentLinkedEntityInIndustreeDbs: many(contentLinkedEntityInIndustreeDb),
}));

export const baselineFieldRequirementConfigInIndustreeDbRelations = relations(baselineFieldRequirementConfigInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [baselineFieldRequirementConfigInIndustreeDb.locationcode],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	baselineQuestionInIndustreeDb: one(baselineQuestionInIndustreeDb, {
		fields: [baselineFieldRequirementConfigInIndustreeDb.questionId],
		references: [baselineQuestionInIndustreeDb.id]
	}),
}));

export const batchAttendeesInIndustreeDbRelations = relations(batchAttendeesInIndustreeDb, ({one}) => ({
	batchSessionInIndustreeDb: one(batchSessionInIndustreeDb, {
		fields: [batchAttendeesInIndustreeDb.batchsession],
		references: [batchSessionInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [batchAttendeesInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "batchAttendeesInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [batchAttendeesInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "batchAttendeesInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [batchAttendeesInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "batchAttendeesInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [batchAttendeesInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "batchAttendeesInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
}));

export const batchSessionInIndustreeDbRelations = relations(batchSessionInIndustreeDb, ({one, many}) => ({
	batchAttendeesInIndustreeDbs: many(batchAttendeesInIndustreeDb),
	trainingBatchInIndustreeDb: one(trainingBatchInIndustreeDb, {
		fields: [batchSessionInIndustreeDb.batch],
		references: [trainingBatchInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [batchSessionInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "batchSessionInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [batchSessionInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "batchSessionInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [batchSessionInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "batchSessionInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [batchSessionInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "batchSessionInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	batchAttendanceInIndustreeDbs: many(batchAttendanceInIndustreeDb),
}));

export const baselineTransliteratedEntityInIndustreeDbRelations = relations(baselineTransliteratedEntityInIndustreeDb, ({one}) => ({
	plantationFollowUpDetailsInIndustreeDb: one(plantationFollowUpDetailsInIndustreeDb, {
		fields: [baselineTransliteratedEntityInIndustreeDb.plantationid],
		references: [plantationFollowUpDetailsInIndustreeDb.id]
	}),
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [baselineTransliteratedEntityInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
	baselineQuestionInIndustreeDb: one(baselineQuestionInIndustreeDb, {
		fields: [baselineTransliteratedEntityInIndustreeDb.questionid],
		references: [baselineQuestionInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [baselineTransliteratedEntityInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
}));

export const plantationFollowUpDetailsInIndustreeDbRelations = relations(plantationFollowUpDetailsInIndustreeDb, ({one, many}) => ({
	baselineTransliteratedEntityInIndustreeDbs: many(baselineTransliteratedEntityInIndustreeDb),
	landVerificationTransliteratedEntityInIndustreeDbs: many(landVerificationTransliteratedEntityInIndustreeDb),
	monitoringConditionalResponseInIndustreeDbs: many(monitoringConditionalResponseInIndustreeDb),
	masterDataInIndustreeDb_farmerStatus: one(masterDataInIndustreeDb, {
		fields: [plantationFollowUpDetailsInIndustreeDb.farmerStatus],
		references: [masterDataInIndustreeDb.id],
		relationName: "plantationFollowUpDetailsInIndustreeDb_farmerStatus_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_intercropAvailable: one(masterDataInIndustreeDb, {
		fields: [plantationFollowUpDetailsInIndustreeDb.intercropAvailable],
		references: [masterDataInIndustreeDb.id],
		relationName: "plantationFollowUpDetailsInIndustreeDb_intercropAvailable_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_irrigationSupport: one(masterDataInIndustreeDb, {
		fields: [plantationFollowUpDetailsInIndustreeDb.irrigationSupport],
		references: [masterDataInIndustreeDb.id],
		relationName: "plantationFollowUpDetailsInIndustreeDb_irrigationSupport_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_plantProtectionAction: one(masterDataInIndustreeDb, {
		fields: [plantationFollowUpDetailsInIndustreeDb.plantProtectionAction],
		references: [masterDataInIndustreeDb.id],
		relationName: "plantationFollowUpDetailsInIndustreeDb_plantProtectionAction_masterDataInIndustreeDb_id"
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [plantationFollowUpDetailsInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
	plantationDetailsInIndustreeDb: one(plantationDetailsInIndustreeDb, {
		fields: [plantationFollowUpDetailsInIndustreeDb.plantationid],
		references: [plantationDetailsInIndustreeDb.id]
	}),
	plantationTransliteratedEntityInIndustreeDbs: many(plantationTransliteratedEntityInIndustreeDb),
	plantationLinkedEntityInIndustreeDbs: many(plantationLinkedEntityInIndustreeDb),
	soilSampleTransliteratedEntityInIndustreeDbs: many(soilSampleTransliteratedEntityInIndustreeDb),
}));

export const trainingBatchInIndustreeDbRelations = relations(trainingBatchInIndustreeDb, ({one, many}) => ({
	batchSessionInIndustreeDbs: many(batchSessionInIndustreeDb),
	batchUserApprovalInIndustreeDbs: many(batchUserApprovalInIndustreeDb),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [trainingBatchInIndustreeDb.batchstatus],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [trainingBatchInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "trainingBatchInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [trainingBatchInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "trainingBatchInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_trainer: one(userMasterInIndustreeDb, {
		fields: [trainingBatchInIndustreeDb.trainer],
		references: [userMasterInIndustreeDb.id],
		relationName: "trainingBatchInIndustreeDb_trainer_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_trainer2: one(userMasterInIndustreeDb, {
		fields: [trainingBatchInIndustreeDb.trainer2],
		references: [userMasterInIndustreeDb.id],
		relationName: "trainingBatchInIndustreeDb_trainer2_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_trainer3: one(userMasterInIndustreeDb, {
		fields: [trainingBatchInIndustreeDb.trainer3],
		references: [userMasterInIndustreeDb.id],
		relationName: "trainingBatchInIndustreeDb_trainer3_userMasterInIndustreeDb_id"
	}),
	trainingInIndustreeDb: one(trainingInIndustreeDb, {
		fields: [trainingBatchInIndustreeDb.training],
		references: [trainingInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [trainingBatchInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "trainingBatchInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [trainingBatchInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "trainingBatchInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	batchStudentInIndustreeDbs: many(batchStudentInIndustreeDb),
}));

export const batchUserApprovalInIndustreeDbRelations = relations(batchUserApprovalInIndustreeDb, ({one}) => ({
	trainingBatchInIndustreeDb: one(trainingBatchInIndustreeDb, {
		fields: [batchUserApprovalInIndustreeDb.batch],
		references: [trainingBatchInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [batchUserApprovalInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "batchUserApprovalInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [batchUserApprovalInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "batchUserApprovalInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [batchUserApprovalInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "batchUserApprovalInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [batchUserApprovalInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "batchUserApprovalInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
}));

export const communityProfileInIndustreeDbRelations = relations(communityProfileInIndustreeDb, ({one}) => ({
	locationCodesInIndustreeDb: one(locationCodesInIndustreeDb, {
		fields: [communityProfileInIndustreeDb.location],
		references: [locationCodesInIndustreeDb.id]
	}),
}));

export const locationCodesInIndustreeDbRelations = relations(locationCodesInIndustreeDb, ({one, many}) => ({
	communityProfileInIndustreeDbs: many(communityProfileInIndustreeDb),
	crpSelfRegistrationInIndustreeDbs: many(crpSelfRegistrationInIndustreeDb),
	geographicalConditionsInIndustreeDbs: many(geographicalConditionsInIndustreeDb),
	gramPanchayatInIndustreeDbs: many(gramPanchayatInIndustreeDb),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [locationCodesInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "locationCodesInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [locationCodesInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "locationCodesInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userAssignmentListInIndustreeDbs: many(userAssignmentListInIndustreeDb),
	userAssignmentInIndustreeDbs: many(userAssignmentInIndustreeDb),
	userProfileInIndustreeDbs: many(userProfileInIndustreeDb),
	villageScopeLinkedEntityInIndustreeDbs: many(villageScopeLinkedEntityInIndustreeDb),
	mobilizationMeetingDetailsInIndustreeDbs: many(mobilizationMeetingDetailsInIndustreeDb),
}));

export const contentInIndustreeDbRelations = relations(contentInIndustreeDb, ({one, many}) => ({
	masterDataInIndustreeDb_contentType: one(masterDataInIndustreeDb, {
		fields: [contentInIndustreeDb.contentType],
		references: [masterDataInIndustreeDb.refDataCode],
		relationName: "contentInIndustreeDb_contentType_masterDataInIndustreeDb_refDataCode"
	}),
	masterDataInIndustreeDb_contentSubType: one(masterDataInIndustreeDb, {
		fields: [contentInIndustreeDb.contentSubType],
		references: [masterDataInIndustreeDb.refDataCode],
		relationName: "contentInIndustreeDb_contentSubType_masterDataInIndustreeDb_refDataCode"
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [contentInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "contentInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [contentInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "contentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_tenant: one(tenantInIndustreeDb, {
		fields: [contentInIndustreeDb.tenant],
		references: [tenantInIndustreeDb.id],
		relationName: "contentInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [contentInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "contentInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [contentInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "contentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	courseModuleContentInIndustreeDbs: many(courseModuleContentInIndustreeDb),
	playlistContentInIndustreeDbs: many(playlistContentInIndustreeDb),
	resourceCommentInIndustreeDbs: many(resourceCommentInIndustreeDb),
	userContentInIndustreeDbs: many(userContentInIndustreeDb),
	contentLinkedEntityInIndustreeDbs: many(contentLinkedEntityInIndustreeDb),
}));

export const courseInIndustreeDbRelations = relations(courseInIndustreeDb, ({one, many}) => ({
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [courseInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "courseInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [courseInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "courseInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_currency: one(masterDataInIndustreeDb, {
		fields: [courseInIndustreeDb.currency],
		references: [masterDataInIndustreeDb.refDataCode],
		relationName: "courseInIndustreeDb_currency_masterDataInIndustreeDb_refDataCode"
	}),
	masterDataInIndustreeDb_language: one(masterDataInIndustreeDb, {
		fields: [courseInIndustreeDb.language],
		references: [masterDataInIndustreeDb.refDataCode],
		relationName: "courseInIndustreeDb_language_masterDataInIndustreeDb_refDataCode"
	}),
	masterDataInIndustreeDb_level: one(masterDataInIndustreeDb, {
		fields: [courseInIndustreeDb.level],
		references: [masterDataInIndustreeDb.refDataCode],
		relationName: "courseInIndustreeDb_level_masterDataInIndustreeDb_refDataCode"
	}),
	tenantInIndustreeDb_tenant: one(tenantInIndustreeDb, {
		fields: [courseInIndustreeDb.tenant],
		references: [tenantInIndustreeDb.id],
		relationName: "courseInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [courseInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "courseInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [courseInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "courseInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	courseMetaDataInIndustreeDbs: many(courseMetaDataInIndustreeDb),
	courseModuleInIndustreeDbs: many(courseModuleInIndustreeDb),
	courseLinkedEntityInIndustreeDbs: many(courseLinkedEntityInIndustreeDb),
	userFeedbackInIndustreeDbs: many(userFeedbackInIndustreeDb),
	courseAttachmentInIndustreeDbs: many(courseAttachmentInIndustreeDb),
	courseEnrollmentInIndustreeDbs: many(courseEnrollmentInIndustreeDb),
}));

export const contractInIndustreeDbRelations = relations(contractInIndustreeDb, ({one, many}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [contractInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "contractInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [contractInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "contractInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [contractInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "contractInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [contractInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "contractInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	contractVersionInIndustreeDbs: many(contractVersionInIndustreeDb),
}));

export const contractVersionInIndustreeDbRelations = relations(contractVersionInIndustreeDb, ({one, many}) => ({
	contractInIndustreeDb: one(contractInIndustreeDb, {
		fields: [contractVersionInIndustreeDb.contract],
		references: [contractInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [contractVersionInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "contractVersionInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [contractVersionInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "contractVersionInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [contractVersionInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "contractVersionInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [contractVersionInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "contractVersionInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	contractProductInIndustreeDbs: many(contractProductInIndustreeDb),
	invoiceInIndustreeDbs: many(invoiceInIndustreeDb),
}));

export const contractProductPriceInIndustreeDbRelations = relations(contractProductPriceInIndustreeDb, ({one}) => ({
	contractProductInIndustreeDb: one(contractProductInIndustreeDb, {
		fields: [contractProductPriceInIndustreeDb.contractproduct],
		references: [contractProductInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [contractProductPriceInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "contractProductPriceInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [contractProductPriceInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "contractProductPriceInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [contractProductPriceInIndustreeDb.currency],
		references: [masterDataInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [contractProductPriceInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "contractProductPriceInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [contractProductPriceInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "contractProductPriceInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
}));

export const contractProductInIndustreeDbRelations = relations(contractProductInIndustreeDb, ({one, many}) => ({
	contractProductPriceInIndustreeDbs: many(contractProductPriceInIndustreeDb),
	contractVersionInIndustreeDb: one(contractVersionInIndustreeDb, {
		fields: [contractProductInIndustreeDb.contractversion],
		references: [contractVersionInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [contractProductInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "contractProductInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [contractProductInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "contractProductInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	productSkuInIndustreeDb: one(productSkuInIndustreeDb, {
		fields: [contractProductInIndustreeDb.productsku],
		references: [productSkuInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [contractProductInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "contractProductInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [contractProductInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "contractProductInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
}));

export const productSkuInIndustreeDbRelations = relations(productSkuInIndustreeDb, ({one, many}) => ({
	contractProductInIndustreeDbs: many(contractProductInIndustreeDb),
	invoiceItemsInIndustreeDbs: many(invoiceItemsInIndustreeDb),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [productSkuInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "productSkuInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [productSkuInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "productSkuInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	productInIndustreeDb: one(productInIndustreeDb, {
		fields: [productSkuInIndustreeDb.product],
		references: [productInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [productSkuInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "productSkuInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [productSkuInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "productSkuInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
}));

export const complianceVerificationInIndustreeDbRelations = relations(complianceVerificationInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [complianceVerificationInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
	masterDataInIndustreeDb_forestDistance: one(masterDataInIndustreeDb, {
		fields: [complianceVerificationInIndustreeDb.forestDistance],
		references: [masterDataInIndustreeDb.id],
		relationName: "complianceVerificationInIndustreeDb_forestDistance_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_heritageSiteDistance: one(masterDataInIndustreeDb, {
		fields: [complianceVerificationInIndustreeDb.heritageSiteDistance],
		references: [masterDataInIndustreeDb.id],
		relationName: "complianceVerificationInIndustreeDb_heritageSiteDistance_masterDataInIndustreeDb_id"
	}),
	plantationDetailsInIndustreeDb: one(plantationDetailsInIndustreeDb, {
		fields: [complianceVerificationInIndustreeDb.plantationid],
		references: [plantationDetailsInIndustreeDb.id]
	}),
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [complianceVerificationInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
	masterDataInIndustreeDb_waterBodyDistance: one(masterDataInIndustreeDb, {
		fields: [complianceVerificationInIndustreeDb.waterBodyDistance],
		references: [masterDataInIndustreeDb.id],
		relationName: "complianceVerificationInIndustreeDb_waterBodyDistance_masterDataInIndustreeDb_id"
	}),
}));

export const plantationDetailsInIndustreeDbRelations = relations(plantationDetailsInIndustreeDb, ({one, many}) => ({
	complianceVerificationInIndustreeDbs: many(complianceVerificationInIndustreeDb),
	farmerDairyLinkedEntityInIndustreeDbs: many(farmerDairyLinkedEntityInIndustreeDb),
	farmerDiaryPlantationDetailsInIndustreeDbs: many(farmerDiaryPlantationDetailsInIndustreeDb),
	farmerDocumentationInIndustreeDbs: many(farmerDocumentationInIndustreeDb),
	farmerLandMappingInIndustreeDbs: many(farmerLandMappingInIndustreeDb),
	masterDataInIndustreeDb_bambooPlantationType: one(masterDataInIndustreeDb, {
		fields: [plantationDetailsInIndustreeDb.bambooPlantationType],
		references: [masterDataInIndustreeDb.id],
		relationName: "plantationDetailsInIndustreeDb_bambooPlantationType_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_farmerStatus: one(masterDataInIndustreeDb, {
		fields: [plantationDetailsInIndustreeDb.farmerStatus],
		references: [masterDataInIndustreeDb.id],
		relationName: "plantationDetailsInIndustreeDb_farmerStatus_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_fertilizerApplied: one(masterDataInIndustreeDb, {
		fields: [plantationDetailsInIndustreeDb.fertilizerApplied],
		references: [masterDataInIndustreeDb.id],
		relationName: "plantationDetailsInIndustreeDb_fertilizerApplied_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_fertilizerType: one(masterDataInIndustreeDb, {
		fields: [plantationDetailsInIndustreeDb.fertilizerType],
		references: [masterDataInIndustreeDb.id],
		relationName: "plantationDetailsInIndustreeDb_fertilizerType_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_plantationCompleted: one(masterDataInIndustreeDb, {
		fields: [plantationDetailsInIndustreeDb.plantationCompleted],
		references: [masterDataInIndustreeDb.id],
		relationName: "plantationDetailsInIndustreeDb_plantationCompleted_masterDataInIndustreeDb_id"
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [plantationDetailsInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [plantationDetailsInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
	monitoringTransliteratedEntityInIndustreeDbs: many(monitoringTransliteratedEntityInIndustreeDb),
	plantationManagementInIndustreeDbs: many(plantationManagementInIndustreeDb),
	plantationFollowUpDetailsInIndustreeDbs: many(plantationFollowUpDetailsInIndustreeDb),
	plantationLinkedEntityInIndustreeDbs: many(plantationLinkedEntityInIndustreeDb),
}));

export const courseMetaDataInIndustreeDbRelations = relations(courseMetaDataInIndustreeDb, ({one}) => ({
	courseInIndustreeDb: one(courseInIndustreeDb, {
		fields: [courseMetaDataInIndustreeDb.course],
		references: [courseInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [courseMetaDataInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "courseMetaDataInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [courseMetaDataInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "courseMetaDataInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [courseMetaDataInIndustreeDb.entityType],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [courseMetaDataInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "courseMetaDataInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [courseMetaDataInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "courseMetaDataInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const courseModuleContentInIndustreeDbRelations = relations(courseModuleContentInIndustreeDb, ({one}) => ({
	contentInIndustreeDb: one(contentInIndustreeDb, {
		fields: [courseModuleContentInIndustreeDb.content],
		references: [contentInIndustreeDb.id]
	}),
	courseModuleInIndustreeDb: one(courseModuleInIndustreeDb, {
		fields: [courseModuleContentInIndustreeDb.courseModule],
		references: [courseModuleInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [courseModuleContentInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "courseModuleContentInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [courseModuleContentInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "courseModuleContentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [courseModuleContentInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "courseModuleContentInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [courseModuleContentInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "courseModuleContentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const courseModuleInIndustreeDbRelations = relations(courseModuleInIndustreeDb, ({one, many}) => ({
	courseModuleContentInIndustreeDbs: many(courseModuleContentInIndustreeDb),
	assessmentInIndustreeDb: one(assessmentInIndustreeDb, {
		fields: [courseModuleInIndustreeDb.assessment],
		references: [assessmentInIndustreeDb.id]
	}),
	courseInIndustreeDb: one(courseInIndustreeDb, {
		fields: [courseModuleInIndustreeDb.course],
		references: [courseInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [courseModuleInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "courseModuleInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [courseModuleInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "courseModuleInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [courseModuleInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "courseModuleInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [courseModuleInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "courseModuleInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const crpSelfRegistrationInIndustreeDbRelations = relations(crpSelfRegistrationInIndustreeDb, ({one}) => ({
	locationCodesInIndustreeDb: one(locationCodesInIndustreeDb, {
		fields: [crpSelfRegistrationInIndustreeDb.location],
		references: [locationCodesInIndustreeDb.id]
	}),
}));

export const courseLinkedEntityInIndustreeDbRelations = relations(courseLinkedEntityInIndustreeDb, ({one}) => ({
	courseInIndustreeDb: one(courseInIndustreeDb, {
		fields: [courseLinkedEntityInIndustreeDb.course],
		references: [courseInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [courseLinkedEntityInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "courseLinkedEntityInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [courseLinkedEntityInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "courseLinkedEntityInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	dataClassInIndustreeDb: one(dataClassInIndustreeDb, {
		fields: [courseLinkedEntityInIndustreeDb.entityType],
		references: [dataClassInIndustreeDb.code]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [courseLinkedEntityInIndustreeDb.entityValue],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [courseLinkedEntityInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "courseLinkedEntityInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [courseLinkedEntityInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "courseLinkedEntityInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const crpTrainingDetailsInIndustreeDbRelations = relations(crpTrainingDetailsInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [crpTrainingDetailsInIndustreeDb.trainingType],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
}));

export const customerInIndustreeDbRelations = relations(customerInIndustreeDb, ({one, many}) => ({
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [customerInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "customerInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [customerInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "customerInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	deliveryNoteInIndustreeDbs: many(deliveryNoteInIndustreeDb),
}));

export const deliveryNoteItemInIndustreeDbRelations = relations(deliveryNoteItemInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [deliveryNoteItemInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "deliveryNoteItemInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	deliveryNoteInIndustreeDb: one(deliveryNoteInIndustreeDb, {
		fields: [deliveryNoteItemInIndustreeDb.deliverynote],
		references: [deliveryNoteInIndustreeDb.id]
	}),
	itemInIndustreeDb: one(itemInIndustreeDb, {
		fields: [deliveryNoteItemInIndustreeDb.item],
		references: [itemInIndustreeDb.id]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [deliveryNoteItemInIndustreeDb.uom],
		references: [masterDataInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [deliveryNoteItemInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "deliveryNoteItemInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const deliveryNoteInIndustreeDbRelations = relations(deliveryNoteInIndustreeDb, ({one, many}) => ({
	deliveryNoteItemInIndustreeDbs: many(deliveryNoteItemInIndustreeDb),
	companyInIndustreeDb: one(companyInIndustreeDb, {
		fields: [deliveryNoteInIndustreeDb.company],
		references: [companyInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [deliveryNoteInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "deliveryNoteInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [deliveryNoteInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "deliveryNoteInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	warehouseInIndustreeDb: one(warehouseInIndustreeDb, {
		fields: [deliveryNoteInIndustreeDb.warehouse],
		references: [warehouseInIndustreeDb.id]
	}),
	customerInIndustreeDb: one(customerInIndustreeDb, {
		fields: [deliveryNoteInIndustreeDb.customer],
		references: [customerInIndustreeDb.id]
	}),
	salesTaxesInIndustreeDb: one(salesTaxesInIndustreeDb, {
		fields: [deliveryNoteInIndustreeDb.salesAndTaxTemplate],
		references: [salesTaxesInIndustreeDb.id]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [deliveryNoteInIndustreeDb.valuechain],
		references: [masterDataInIndustreeDb.id]
	}),
}));

export const itemInIndustreeDbRelations = relations(itemInIndustreeDb, ({one, many}) => ({
	deliveryNoteItemInIndustreeDbs: many(deliveryNoteItemInIndustreeDb),
	itemPriceInIndustreeDbs: many(itemPriceInIndustreeDb),
	itemTaxesListInIndustreeDbs: many(itemTaxesListInIndustreeDb),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [itemInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "itemInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [itemInIndustreeDb.uom],
		references: [masterDataInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [itemInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "itemInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	makeProductDetailsInIndustreeDbs: many(makeProductDetailsInIndustreeDb),
	makeWagesDetailsInIndustreeDbs: many(makeWagesDetailsInIndustreeDb),
	productionBomInIndustreeDbs: many(productionBomInIndustreeDb),
	purchaseInvoiceItemInIndustreeDbs: many(purchaseInvoiceItemInIndustreeDb),
	purchaseRecieptItemInIndustreeDbs: many(purchaseRecieptItemInIndustreeDb),
	purchaseOrderItemInIndustreeDbs: many(purchaseOrderItemInIndustreeDb),
}));

export const dataClassHierarchyInIndustreeDbRelations = relations(dataClassHierarchyInIndustreeDb, ({one}) => ({
	dataClassInIndustreeDb_parentrefclass: one(dataClassInIndustreeDb, {
		fields: [dataClassHierarchyInIndustreeDb.parentrefclass],
		references: [dataClassInIndustreeDb.id],
		relationName: "dataClassHierarchyInIndustreeDb_parentrefclass_dataClassInIndustreeDb_id"
	}),
	dataClassInIndustreeDb_refclass: one(dataClassInIndustreeDb, {
		fields: [dataClassHierarchyInIndustreeDb.refclass],
		references: [dataClassInIndustreeDb.id],
		relationName: "dataClassHierarchyInIndustreeDb_refclass_dataClassInIndustreeDb_id"
	}),
}));

export const companyInIndustreeDbRelations = relations(companyInIndustreeDb, ({one, many}) => ({
	deliveryNoteInIndustreeDbs: many(deliveryNoteInIndustreeDb),
	itemTaxesInIndustreeDbs: many(itemTaxesInIndustreeDb),
	makeInIndustreeDbs: many(makeInIndustreeDb),
	operationInIndustreeDbs: many(operationInIndustreeDb),
	productionBomInIndustreeDbs: many(productionBomInIndustreeDb),
	purchaseTaxesInIndustreeDbs: many(purchaseTaxesInIndustreeDb),
	purchaseInvoiceInIndustreeDbs: many(purchaseInvoiceInIndustreeDb),
	purchaseOrderInIndustreeDbs: many(purchaseOrderInIndustreeDb),
	salesTaxesInIndustreeDbs: many(salesTaxesInIndustreeDb),
	purchaseRecieptInIndustreeDbs: many(purchaseRecieptInIndustreeDb),
	unitLocationInIndustreeDbs: many(unitLocationInIndustreeDb),
	warehouseInIndustreeDbs: many(warehouseInIndustreeDb),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [companyInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "companyInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [companyInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "companyInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	accountInIndustreeDbs: many(accountInIndustreeDb),
}));

export const warehouseInIndustreeDbRelations = relations(warehouseInIndustreeDb, ({one, many}) => ({
	deliveryNoteInIndustreeDbs: many(deliveryNoteInIndustreeDb),
	purchaseOrderInIndustreeDbs: many(purchaseOrderInIndustreeDb),
	purchaseRecieptInIndustreeDbs_acceptedwarehouse: many(purchaseRecieptInIndustreeDb, {
		relationName: "purchaseRecieptInIndustreeDb_acceptedwarehouse_warehouseInIndustreeDb_id"
	}),
	purchaseRecieptInIndustreeDbs_rejectedwarehouse: many(purchaseRecieptInIndustreeDb, {
		relationName: "purchaseRecieptInIndustreeDb_rejectedwarehouse_warehouseInIndustreeDb_id"
	}),
	companyInIndustreeDb: one(companyInIndustreeDb, {
		fields: [warehouseInIndustreeDb.company],
		references: [companyInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [warehouseInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "warehouseInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [warehouseInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "warehouseInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const salesTaxesInIndustreeDbRelations = relations(salesTaxesInIndustreeDb, ({one, many}) => ({
	deliveryNoteInIndustreeDbs: many(deliveryNoteInIndustreeDb),
	companyInIndustreeDb: one(companyInIndustreeDb, {
		fields: [salesTaxesInIndustreeDb.company],
		references: [companyInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [salesTaxesInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "salesTaxesInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [salesTaxesInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "salesTaxesInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	salesTaxesChargesInIndustreeDbs: many(salesTaxesChargesInIndustreeDb),
}));

export const farmerDairyLinkedEntityInIndustreeDbRelations = relations(farmerDairyLinkedEntityInIndustreeDb, ({one}) => ({
	dataClassInIndustreeDb: one(dataClassInIndustreeDb, {
		fields: [farmerDairyLinkedEntityInIndustreeDb.entityType],
		references: [dataClassInIndustreeDb.id]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [farmerDairyLinkedEntityInIndustreeDb.entityValue],
		references: [masterDataInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [farmerDairyLinkedEntityInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
	plantationDetailsInIndustreeDb: one(plantationDetailsInIndustreeDb, {
		fields: [farmerDairyLinkedEntityInIndustreeDb.plantationid],
		references: [plantationDetailsInIndustreeDb.id]
	}),
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [farmerDairyLinkedEntityInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
}));

export const invoiceInIndustreeDbRelations = relations(invoiceInIndustreeDb, ({one, many}) => ({
	contractVersionInIndustreeDb: one(contractVersionInIndustreeDb, {
		fields: [invoiceInIndustreeDb.contractversion],
		references: [contractVersionInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [invoiceInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "invoiceInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [invoiceInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "invoiceInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_invoicemajortype: one(masterDataInIndustreeDb, {
		fields: [invoiceInIndustreeDb.invoicemajortype],
		references: [masterDataInIndustreeDb.id],
		relationName: "invoiceInIndustreeDb_invoicemajortype_masterDataInIndustreeDb_id"
	}),
	invoiceTemplateInIndustreeDb: one(invoiceTemplateInIndustreeDb, {
		fields: [invoiceInIndustreeDb.invoicetemplate],
		references: [invoiceTemplateInIndustreeDb.id]
	}),
	orderInIndustreeDb: one(orderInIndustreeDb, {
		fields: [invoiceInIndustreeDb.order],
		references: [orderInIndustreeDb.id]
	}),
	masterDataInIndustreeDb_paymentstaus: one(masterDataInIndustreeDb, {
		fields: [invoiceInIndustreeDb.paymentstaus],
		references: [masterDataInIndustreeDb.id],
		relationName: "invoiceInIndustreeDb_paymentstaus_masterDataInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [invoiceInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "invoiceInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [invoiceInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "invoiceInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	invoiceItemsInIndustreeDbs: many(invoiceItemsInIndustreeDb),
	paymentInIndustreeDbs: many(paymentInIndustreeDb),
}));

export const invoiceTemplateInIndustreeDbRelations = relations(invoiceTemplateInIndustreeDb, ({one, many}) => ({
	invoiceInIndustreeDbs: many(invoiceInIndustreeDb),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [invoiceTemplateInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "invoiceTemplateInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [invoiceTemplateInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "invoiceTemplateInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_templatetype: one(masterDataInIndustreeDb, {
		fields: [invoiceTemplateInIndustreeDb.templatetype],
		references: [masterDataInIndustreeDb.id],
		relationName: "invoiceTemplateInIndustreeDb_templatetype_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_transactiontype: one(masterDataInIndustreeDb, {
		fields: [invoiceTemplateInIndustreeDb.transactiontype],
		references: [masterDataInIndustreeDb.id],
		relationName: "invoiceTemplateInIndustreeDb_transactiontype_masterDataInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [invoiceTemplateInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "invoiceTemplateInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [invoiceTemplateInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "invoiceTemplateInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
}));

export const orderInIndustreeDbRelations = relations(orderInIndustreeDb, ({one, many}) => ({
	invoiceInIndustreeDbs: many(invoiceInIndustreeDb),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [orderInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "orderInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [orderInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "orderInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_orderbyuser: one(userMasterInIndustreeDb, {
		fields: [orderInIndustreeDb.orderbyuser],
		references: [userMasterInIndustreeDb.id],
		relationName: "orderInIndustreeDb_orderbyuser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_ordersource: one(masterDataInIndustreeDb, {
		fields: [orderInIndustreeDb.ordersource],
		references: [masterDataInIndustreeDb.id],
		relationName: "orderInIndustreeDb_ordersource_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_ordertypestatus: one(masterDataInIndustreeDb, {
		fields: [orderInIndustreeDb.ordertypestatus],
		references: [masterDataInIndustreeDb.id],
		relationName: "orderInIndustreeDb_ordertypestatus_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_paymentmode: one(masterDataInIndustreeDb, {
		fields: [orderInIndustreeDb.paymentmode],
		references: [masterDataInIndustreeDb.id],
		relationName: "orderInIndustreeDb_paymentmode_masterDataInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [orderInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "orderInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [orderInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "orderInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_bcity: one(masterDataInIndustreeDb, {
		fields: [orderInIndustreeDb.bcity],
		references: [masterDataInIndustreeDb.id],
		relationName: "orderInIndustreeDb_bcity_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_bcountry: one(masterDataInIndustreeDb, {
		fields: [orderInIndustreeDb.bcountry],
		references: [masterDataInIndustreeDb.id],
		relationName: "orderInIndustreeDb_bcountry_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_bdistrict: one(masterDataInIndustreeDb, {
		fields: [orderInIndustreeDb.bdistrict],
		references: [masterDataInIndustreeDb.id],
		relationName: "orderInIndustreeDb_bdistrict_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_bstate: one(masterDataInIndustreeDb, {
		fields: [orderInIndustreeDb.bstate],
		references: [masterDataInIndustreeDb.id],
		relationName: "orderInIndustreeDb_bstate_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_scity: one(masterDataInIndustreeDb, {
		fields: [orderInIndustreeDb.scity],
		references: [masterDataInIndustreeDb.id],
		relationName: "orderInIndustreeDb_scity_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_scountry: one(masterDataInIndustreeDb, {
		fields: [orderInIndustreeDb.scountry],
		references: [masterDataInIndustreeDb.id],
		relationName: "orderInIndustreeDb_scountry_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_sdistrict: one(masterDataInIndustreeDb, {
		fields: [orderInIndustreeDb.sdistrict],
		references: [masterDataInIndustreeDb.id],
		relationName: "orderInIndustreeDb_sdistrict_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_sstate: one(masterDataInIndustreeDb, {
		fields: [orderInIndustreeDb.sstate],
		references: [masterDataInIndustreeDb.id],
		relationName: "orderInIndustreeDb_sstate_masterDataInIndustreeDb_id"
	}),
}));

export const farmerDairyQuestionTranslationInIndustreeDbRelations = relations(farmerDairyQuestionTranslationInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [farmerDairyQuestionTranslationInIndustreeDb.languageCode],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	farmerDairyQuestionInIndustreeDb: one(farmerDairyQuestionInIndustreeDb, {
		fields: [farmerDairyQuestionTranslationInIndustreeDb.questionId],
		references: [farmerDairyQuestionInIndustreeDb.id]
	}),
}));

export const farmerDairyQuestionInIndustreeDbRelations = relations(farmerDairyQuestionInIndustreeDb, ({one, many}) => ({
	farmerDairyQuestionTranslationInIndustreeDbs: many(farmerDairyQuestionTranslationInIndustreeDb),
	farmerDairyFieldRequirementConfigInIndustreeDbs: many(farmerDairyFieldRequirementConfigInIndustreeDb),
	masterDataInIndustreeDb_otherParentValue: one(masterDataInIndustreeDb, {
		fields: [farmerDairyQuestionInIndustreeDb.otherParentValue],
		references: [masterDataInIndustreeDb.id],
		relationName: "farmerDairyQuestionInIndustreeDb_otherParentValue_masterDataInIndustreeDb_id"
	}),
	farmerDairyQuestionInIndustreeDb: one(farmerDairyQuestionInIndustreeDb, {
		fields: [farmerDairyQuestionInIndustreeDb.parentQuestionId],
		references: [farmerDairyQuestionInIndustreeDb.id],
		relationName: "farmerDairyQuestionInIndustreeDb_parentQuestionId_farmerDairyQuestionInIndustreeDb_id"
	}),
	farmerDairyQuestionInIndustreeDbs: many(farmerDairyQuestionInIndustreeDb, {
		relationName: "farmerDairyQuestionInIndustreeDb_parentQuestionId_farmerDairyQuestionInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_parentValue: one(masterDataInIndustreeDb, {
		fields: [farmerDairyQuestionInIndustreeDb.parentValue],
		references: [masterDataInIndustreeDb.id],
		relationName: "farmerDairyQuestionInIndustreeDb_parentValue_masterDataInIndustreeDb_id"
	}),
	farmerDairyConditionalResponseInIndustreeDbs: many(farmerDairyConditionalResponseInIndustreeDb),
}));

export const farmerDiaryPlantationDetailsInIndustreeDbRelations = relations(farmerDiaryPlantationDetailsInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [farmerDiaryPlantationDetailsInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
	plantationDetailsInIndustreeDb: one(plantationDetailsInIndustreeDb, {
		fields: [farmerDiaryPlantationDetailsInIndustreeDb.plantationid],
		references: [plantationDetailsInIndustreeDb.id]
	}),
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [farmerDiaryPlantationDetailsInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
}));

export const farmerDocumentationInIndustreeDbRelations = relations(farmerDocumentationInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [farmerDocumentationInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
	plantationDetailsInIndustreeDb: one(plantationDetailsInIndustreeDb, {
		fields: [farmerDocumentationInIndustreeDb.plantationid],
		references: [plantationDetailsInIndustreeDb.id]
	}),
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [farmerDocumentationInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
}));

export const farmerLandMappingInIndustreeDbRelations = relations(farmerLandMappingInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [farmerLandMappingInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
	plantationDetailsInIndustreeDb: one(plantationDetailsInIndustreeDb, {
		fields: [farmerLandMappingInIndustreeDb.plantationid],
		references: [plantationDetailsInIndustreeDb.id]
	}),
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [farmerLandMappingInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
}));

export const farmerTrainingDetailsInIndustreeDbRelations = relations(farmerTrainingDetailsInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [farmerTrainingDetailsInIndustreeDb.trainingType],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
}));

export const geographicalConditionsInIndustreeDbRelations = relations(geographicalConditionsInIndustreeDb, ({one}) => ({
	locationCodesInIndustreeDb: one(locationCodesInIndustreeDb, {
		fields: [geographicalConditionsInIndustreeDb.location],
		references: [locationCodesInIndustreeDb.id]
	}),
}));

export const gramPanchayatInIndustreeDbRelations = relations(gramPanchayatInIndustreeDb, ({one, many}) => ({
	locationCodesInIndustreeDb: one(locationCodesInIndustreeDb, {
		fields: [gramPanchayatInIndustreeDb.locationcode],
		references: [locationCodesInIndustreeDb.id]
	}),
	userAssignmentListInIndustreeDbs: many(userAssignmentListInIndustreeDb),
	userAssignmentInIndustreeDbs: many(userAssignmentInIndustreeDb),
	villageMasterInIndustreeDbs: many(villageMasterInIndustreeDb),
}));

export const employeeDataInIndustreeDbRelations = relations(employeeDataInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [employeeDataInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "employeeDataInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [employeeDataInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "employeeDataInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
}));

export const farmerDairyFieldRequirementConfigInIndustreeDbRelations = relations(farmerDairyFieldRequirementConfigInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [farmerDairyFieldRequirementConfigInIndustreeDb.locationcode],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	farmerDairyQuestionInIndustreeDb: one(farmerDairyQuestionInIndustreeDb, {
		fields: [farmerDairyFieldRequirementConfigInIndustreeDb.questionId],
		references: [farmerDairyQuestionInIndustreeDb.id]
	}),
}));

export const invoiceItemsInIndustreeDbRelations = relations(invoiceItemsInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [invoiceItemsInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "invoiceItemsInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [invoiceItemsInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "invoiceItemsInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	invoiceInIndustreeDb: one(invoiceInIndustreeDb, {
		fields: [invoiceItemsInIndustreeDb.invoice],
		references: [invoiceInIndustreeDb.id]
	}),
	productSkuInIndustreeDb: one(productSkuInIndustreeDb, {
		fields: [invoiceItemsInIndustreeDb.productsku],
		references: [productSkuInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [invoiceItemsInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "invoiceItemsInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [invoiceItemsInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "invoiceItemsInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
}));

export const itemPriceInIndustreeDbRelations = relations(itemPriceInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [itemPriceInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "itemPriceInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	itemInIndustreeDb: one(itemInIndustreeDb, {
		fields: [itemPriceInIndustreeDb.itemcode],
		references: [itemInIndustreeDb.id]
	}),
	priceListInIndustreeDb: one(priceListInIndustreeDb, {
		fields: [itemPriceInIndustreeDb.pricelist],
		references: [priceListInIndustreeDb.id]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [itemPriceInIndustreeDb.uom],
		references: [masterDataInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [itemPriceInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "itemPriceInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const priceListInIndustreeDbRelations = relations(priceListInIndustreeDb, ({one, many}) => ({
	itemPriceInIndustreeDbs: many(itemPriceInIndustreeDb),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [priceListInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "priceListInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [priceListInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "priceListInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const itemTaxesChargesInIndustreeDbRelations = relations(itemTaxesChargesInIndustreeDb, ({one}) => ({
	accountInIndustreeDb: one(accountInIndustreeDb, {
		fields: [itemTaxesChargesInIndustreeDb.account],
		references: [accountInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [itemTaxesChargesInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "itemTaxesChargesInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	itemTaxesInIndustreeDb: one(itemTaxesInIndustreeDb, {
		fields: [itemTaxesChargesInIndustreeDb.itemtaxtemplate],
		references: [itemTaxesInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [itemTaxesChargesInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "itemTaxesChargesInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const accountInIndustreeDbRelations = relations(accountInIndustreeDb, ({one, many}) => ({
	itemTaxesChargesInIndustreeDbs: many(itemTaxesChargesInIndustreeDb),
	purchaseTaxesChargesInIndustreeDbs: many(purchaseTaxesChargesInIndustreeDb),
	salesTaxesChargesInIndustreeDbs: many(salesTaxesChargesInIndustreeDb),
	companyInIndustreeDb: one(companyInIndustreeDb, {
		fields: [accountInIndustreeDb.company],
		references: [companyInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [accountInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "accountInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [accountInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "accountInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const itemTaxesInIndustreeDbRelations = relations(itemTaxesInIndustreeDb, ({one, many}) => ({
	itemTaxesChargesInIndustreeDbs: many(itemTaxesChargesInIndustreeDb),
	itemTaxesListInIndustreeDbs: many(itemTaxesListInIndustreeDb),
	companyInIndustreeDb: one(companyInIndustreeDb, {
		fields: [itemTaxesInIndustreeDb.company],
		references: [companyInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [itemTaxesInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "itemTaxesInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [itemTaxesInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "itemTaxesInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const itemTaxesListInIndustreeDbRelations = relations(itemTaxesListInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [itemTaxesListInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "itemTaxesListInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	itemTaxesInIndustreeDb: one(itemTaxesInIndustreeDb, {
		fields: [itemTaxesListInIndustreeDb.itemtaxtemplate],
		references: [itemTaxesInIndustreeDb.id]
	}),
	itemInIndustreeDb: one(itemInIndustreeDb, {
		fields: [itemTaxesListInIndustreeDb.item],
		references: [itemInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [itemTaxesListInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "itemTaxesListInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const landAssessmentResultInIndustreeDbRelations = relations(landAssessmentResultInIndustreeDb, ({one}) => ({
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [landAssessmentResultInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [landAssessmentResultInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
}));

export const landMappingInIndustreeDbRelations = relations(landMappingInIndustreeDb, ({one}) => ({
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [landMappingInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [landMappingInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
}));

export const landAssessmentInIndustreeDbRelations = relations(landAssessmentInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb_landOwnershipType: one(masterDataInIndustreeDb, {
		fields: [landAssessmentInIndustreeDb.landOwnershipType],
		references: [masterDataInIndustreeDb.id],
		relationName: "landAssessmentInIndustreeDb_landOwnershipType_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_plantationLandType: one(masterDataInIndustreeDb, {
		fields: [landAssessmentInIndustreeDb.plantationLandType],
		references: [masterDataInIndustreeDb.id],
		relationName: "landAssessmentInIndustreeDb_plantationLandType_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_plantationLandUnit: one(masterDataInIndustreeDb, {
		fields: [landAssessmentInIndustreeDb.plantationLandUnit],
		references: [masterDataInIndustreeDb.id],
		relationName: "landAssessmentInIndustreeDb_plantationLandUnit_masterDataInIndustreeDb_id"
	}),
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [landAssessmentInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [landAssessmentInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
	masterDataInIndustreeDb_villageOrganisationStatus: one(masterDataInIndustreeDb, {
		fields: [landAssessmentInIndustreeDb.villageOrganisationStatus],
		references: [masterDataInIndustreeDb.id],
		relationName: "landAssessmentInIndustreeDb_villageOrganisationStatus_masterDataInIndustreeDb_id"
	}),
}));

export const landPreparationInIndustreeDbRelations = relations(landPreparationInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [landPreparationInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [landPreparationInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
}));

export const landVerificationConditionalResponseInIndustreeDbRelations = relations(landVerificationConditionalResponseInIndustreeDb, ({one}) => ({
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [landVerificationConditionalResponseInIndustreeDb.plotId],
		references: [plotMasterInIndustreeDb.id]
	}),
	landVerificationQuestionInIndustreeDb: one(landVerificationQuestionInIndustreeDb, {
		fields: [landVerificationConditionalResponseInIndustreeDb.questionId],
		references: [landVerificationQuestionInIndustreeDb.id]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [landVerificationConditionalResponseInIndustreeDb.responseOption],
		references: [masterDataInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [landVerificationConditionalResponseInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
}));

export const landVerificationQuestionInIndustreeDbRelations = relations(landVerificationQuestionInIndustreeDb, ({one, many}) => ({
	landVerificationConditionalResponseInIndustreeDbs: many(landVerificationConditionalResponseInIndustreeDb),
	landVerificationQuestionInIndustreeDb: one(landVerificationQuestionInIndustreeDb, {
		fields: [landVerificationQuestionInIndustreeDb.parentQuestionId],
		references: [landVerificationQuestionInIndustreeDb.id],
		relationName: "landVerificationQuestionInIndustreeDb_parentQuestionId_landVerificationQuestionInIndustreeDb_id"
	}),
	landVerificationQuestionInIndustreeDbs: many(landVerificationQuestionInIndustreeDb, {
		relationName: "landVerificationQuestionInIndustreeDb_parentQuestionId_landVerificationQuestionInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [landVerificationQuestionInIndustreeDb.parentValue],
		references: [masterDataInIndustreeDb.id]
	}),
	landVerificationFieldRequirementConfigInIndustreeDbs: many(landVerificationFieldRequirementConfigInIndustreeDb),
	landVerificationQuestionTranslationInIndustreeDbs: many(landVerificationQuestionTranslationInIndustreeDb),
	landVerificationTransliteratedEntityInIndustreeDbs: many(landVerificationTransliteratedEntityInIndustreeDb),
}));

export const landVerificationInIndustreeDbRelations = relations(landVerificationInIndustreeDb, ({one}) => ({
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [landVerificationInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [landVerificationInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
}));

export const landVerificationLinkedEntityInIndustreeDbRelations = relations(landVerificationLinkedEntityInIndustreeDb, ({one}) => ({
	dataClassInIndustreeDb: one(dataClassInIndustreeDb, {
		fields: [landVerificationLinkedEntityInIndustreeDb.entityType],
		references: [dataClassInIndustreeDb.id]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [landVerificationLinkedEntityInIndustreeDb.entityValue],
		references: [masterDataInIndustreeDb.id]
	}),
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [landVerificationLinkedEntityInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [landVerificationLinkedEntityInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
}));

export const landVerificationFieldRequirementConfigInIndustreeDbRelations = relations(landVerificationFieldRequirementConfigInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [landVerificationFieldRequirementConfigInIndustreeDb.locationcode],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	landVerificationQuestionInIndustreeDb: one(landVerificationQuestionInIndustreeDb, {
		fields: [landVerificationFieldRequirementConfigInIndustreeDb.questionId],
		references: [landVerificationQuestionInIndustreeDb.id]
	}),
}));

export const learningPlanLinkedEntityInIndustreeDbRelations = relations(learningPlanLinkedEntityInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [learningPlanLinkedEntityInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "learningPlanLinkedEntityInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [learningPlanLinkedEntityInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "learningPlanLinkedEntityInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [learningPlanLinkedEntityInIndustreeDb.entityType],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	learningPlanInIndustreeDb: one(learningPlanInIndustreeDb, {
		fields: [learningPlanLinkedEntityInIndustreeDb.learningPlan],
		references: [learningPlanInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [learningPlanLinkedEntityInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "learningPlanLinkedEntityInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [learningPlanLinkedEntityInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "learningPlanLinkedEntityInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const learningPlanInIndustreeDbRelations = relations(learningPlanInIndustreeDb, ({one, many}) => ({
	learningPlanLinkedEntityInIndustreeDbs: many(learningPlanLinkedEntityInIndustreeDb),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [learningPlanInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "learningPlanInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [learningPlanInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "learningPlanInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_tenant: one(tenantInIndustreeDb, {
		fields: [learningPlanInIndustreeDb.tenant],
		references: [tenantInIndustreeDb.id],
		relationName: "learningPlanInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [learningPlanInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "learningPlanInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [learningPlanInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "learningPlanInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	learningPlanAssignmentInIndustreeDbs: many(learningPlanAssignmentInIndustreeDb),
}));

export const learningPlanUserListInIndustreeDbRelations = relations(learningPlanUserListInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [learningPlanUserListInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "learningPlanUserListInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [learningPlanUserListInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "learningPlanUserListInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	learningPlanAssignmentInIndustreeDb: one(learningPlanAssignmentInIndustreeDb, {
		fields: [learningPlanUserListInIndustreeDb.learningPlanAssignment],
		references: [learningPlanAssignmentInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [learningPlanUserListInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "learningPlanUserListInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [learningPlanUserListInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "learningPlanUserListInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_userMaster: one(userMasterInIndustreeDb, {
		fields: [learningPlanUserListInIndustreeDb.userMaster],
		references: [userMasterInIndustreeDb.id],
		relationName: "learningPlanUserListInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
}));

export const learningPlanAssignmentInIndustreeDbRelations = relations(learningPlanAssignmentInIndustreeDb, ({one, many}) => ({
	learningPlanUserListInIndustreeDbs: many(learningPlanUserListInIndustreeDb),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [learningPlanAssignmentInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "learningPlanAssignmentInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [learningPlanAssignmentInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "learningPlanAssignmentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	learningPlanInIndustreeDb: one(learningPlanInIndustreeDb, {
		fields: [learningPlanAssignmentInIndustreeDb.learningPlan],
		references: [learningPlanInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [learningPlanAssignmentInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "learningPlanAssignmentInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [learningPlanAssignmentInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "learningPlanAssignmentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_assignedType: one(masterDataInIndustreeDb, {
		fields: [learningPlanAssignmentInIndustreeDb.assignedType],
		references: [masterDataInIndustreeDb.refDataCode],
		relationName: "learningPlanAssignmentInIndustreeDb_assignedType_masterDataInIndustreeDb_refDataCode"
	}),
	masterDataInIndustreeDb_assignedValue: one(masterDataInIndustreeDb, {
		fields: [learningPlanAssignmentInIndustreeDb.assignedValue],
		references: [masterDataInIndustreeDb.refDataCode],
		relationName: "learningPlanAssignmentInIndustreeDb_assignedValue_masterDataInIndustreeDb_refDataCode"
	}),
}));

export const makeProductDetailsInIndustreeDbRelations = relations(makeProductDetailsInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [makeProductDetailsInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "makeProductDetailsInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	itemInIndustreeDb: one(itemInIndustreeDb, {
		fields: [makeProductDetailsInIndustreeDb.item],
		references: [itemInIndustreeDb.id]
	}),
	makeInIndustreeDb: one(makeInIndustreeDb, {
		fields: [makeProductDetailsInIndustreeDb.make],
		references: [makeInIndustreeDb.id]
	}),
	productionBomInIndustreeDb: one(productionBomInIndustreeDb, {
		fields: [makeProductDetailsInIndustreeDb.productionbom],
		references: [productionBomInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [makeProductDetailsInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "makeProductDetailsInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const makeInIndustreeDbRelations = relations(makeInIndustreeDb, ({one, many}) => ({
	makeProductDetailsInIndustreeDbs: many(makeProductDetailsInIndustreeDb),
	makeWagesDetailsInIndustreeDbs: many(makeWagesDetailsInIndustreeDb),
	companyInIndustreeDb: one(companyInIndustreeDb, {
		fields: [makeInIndustreeDb.company],
		references: [companyInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [makeInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "makeInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	unitLocationInIndustreeDb: one(unitLocationInIndustreeDb, {
		fields: [makeInIndustreeDb.location],
		references: [unitLocationInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [makeInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "makeInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [makeInIndustreeDb.valuechain],
		references: [masterDataInIndustreeDb.id]
	}),
}));

export const productionBomInIndustreeDbRelations = relations(productionBomInIndustreeDb, ({one, many}) => ({
	makeProductDetailsInIndustreeDbs: many(makeProductDetailsInIndustreeDb),
	makeWagesDetailsInIndustreeDbs: many(makeWagesDetailsInIndustreeDb),
	itemInIndustreeDb: one(itemInIndustreeDb, {
		fields: [productionBomInIndustreeDb.item],
		references: [itemInIndustreeDb.id]
	}),
	companyInIndustreeDb: one(companyInIndustreeDb, {
		fields: [productionBomInIndustreeDb.company],
		references: [companyInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [productionBomInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "productionBomInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [productionBomInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "productionBomInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	productionBomOperationsInIndustreeDbs: many(productionBomOperationsInIndustreeDb),
}));

export const landVerificationQuestionTranslationInIndustreeDbRelations = relations(landVerificationQuestionTranslationInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [landVerificationQuestionTranslationInIndustreeDb.languageCode],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	landVerificationQuestionInIndustreeDb: one(landVerificationQuestionInIndustreeDb, {
		fields: [landVerificationQuestionTranslationInIndustreeDb.questionId],
		references: [landVerificationQuestionInIndustreeDb.id]
	}),
}));

export const makeWagesDetailsInIndustreeDbRelations = relations(makeWagesDetailsInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [makeWagesDetailsInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "makeWagesDetailsInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	itemInIndustreeDb: one(itemInIndustreeDb, {
		fields: [makeWagesDetailsInIndustreeDb.item],
		references: [itemInIndustreeDb.id]
	}),
	makeInIndustreeDb: one(makeInIndustreeDb, {
		fields: [makeWagesDetailsInIndustreeDb.make],
		references: [makeInIndustreeDb.id]
	}),
	productionBomOperationsInIndustreeDb: one(productionBomOperationsInIndustreeDb, {
		fields: [makeWagesDetailsInIndustreeDb.operation],
		references: [productionBomOperationsInIndustreeDb.id]
	}),
	productionBomInIndustreeDb: one(productionBomInIndustreeDb, {
		fields: [makeWagesDetailsInIndustreeDb.productionbom],
		references: [productionBomInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [makeWagesDetailsInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "makeWagesDetailsInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const productionBomOperationsInIndustreeDbRelations = relations(productionBomOperationsInIndustreeDb, ({one, many}) => ({
	makeWagesDetailsInIndustreeDbs: many(makeWagesDetailsInIndustreeDb),
	productionBomInIndustreeDb: one(productionBomInIndustreeDb, {
		fields: [productionBomOperationsInIndustreeDb.productionBom],
		references: [productionBomInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [productionBomOperationsInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "productionBomOperationsInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [productionBomOperationsInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "productionBomOperationsInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const unitLocationInIndustreeDbRelations = relations(unitLocationInIndustreeDb, ({one, many}) => ({
	makeInIndustreeDbs: many(makeInIndustreeDb),
	companyInIndustreeDb: one(companyInIndustreeDb, {
		fields: [unitLocationInIndustreeDb.company],
		references: [companyInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [unitLocationInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "unitLocationInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [unitLocationInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "unitLocationInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const masterDataTranslationInIndustreeDbRelations = relations(masterDataTranslationInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb_languageCode: one(masterDataInIndustreeDb, {
		fields: [masterDataTranslationInIndustreeDb.languageCode],
		references: [masterDataInIndustreeDb.refDataCode],
		relationName: "masterDataTranslationInIndustreeDb_languageCode_masterDataInIndustreeDb_refDataCode"
	}),
	masterDataInIndustreeDb_masterdataId: one(masterDataInIndustreeDb, {
		fields: [masterDataTranslationInIndustreeDb.masterdataId],
		references: [masterDataInIndustreeDb.refDataCode],
		relationName: "masterDataTranslationInIndustreeDb_masterdataId_masterDataInIndustreeDb_refDataCode"
	}),
}));

export const masterDataStateConfigInIndustreeDbRelations = relations(masterDataStateConfigInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [masterDataStateConfigInIndustreeDb.masterdatacode],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
}));

export const landVerificationTransliteratedEntityInIndustreeDbRelations = relations(landVerificationTransliteratedEntityInIndustreeDb, ({one}) => ({
	plantationFollowUpDetailsInIndustreeDb: one(plantationFollowUpDetailsInIndustreeDb, {
		fields: [landVerificationTransliteratedEntityInIndustreeDb.plantationid],
		references: [plantationFollowUpDetailsInIndustreeDb.id]
	}),
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [landVerificationTransliteratedEntityInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
	landVerificationQuestionInIndustreeDb: one(landVerificationQuestionInIndustreeDb, {
		fields: [landVerificationTransliteratedEntityInIndustreeDb.questionid],
		references: [landVerificationQuestionInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [landVerificationTransliteratedEntityInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
}));

export const masterDataHierarchyInIndustreeDbRelations = relations(masterDataHierarchyInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb_parentrefdata: one(masterDataInIndustreeDb, {
		fields: [masterDataHierarchyInIndustreeDb.parentrefdata],
		references: [masterDataInIndustreeDb.id],
		relationName: "masterDataHierarchyInIndustreeDb_parentrefdata_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_refdata: one(masterDataInIndustreeDb, {
		fields: [masterDataHierarchyInIndustreeDb.refdata],
		references: [masterDataInIndustreeDb.id],
		relationName: "masterDataHierarchyInIndustreeDb_refdata_masterDataInIndustreeDb_id"
	}),
}));

export const monitoringQuestionInIndustreeDbRelations = relations(monitoringQuestionInIndustreeDb, ({one, many}) => ({
	monitoringQuestionInIndustreeDb: one(monitoringQuestionInIndustreeDb, {
		fields: [monitoringQuestionInIndustreeDb.parentQuestionId],
		references: [monitoringQuestionInIndustreeDb.id],
		relationName: "monitoringQuestionInIndustreeDb_parentQuestionId_monitoringQuestionInIndustreeDb_id"
	}),
	monitoringQuestionInIndustreeDbs: many(monitoringQuestionInIndustreeDb, {
		relationName: "monitoringQuestionInIndustreeDb_parentQuestionId_monitoringQuestionInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [monitoringQuestionInIndustreeDb.parentValue],
		references: [masterDataInIndustreeDb.id]
	}),
	monitoringQuestionTranslationInIndustreeDbs: many(monitoringQuestionTranslationInIndustreeDb),
	monitoringFieldRequirementConfigInIndustreeDbs: many(monitoringFieldRequirementConfigInIndustreeDb),
	monitoringTransliteratedEntityInIndustreeDbs: many(monitoringTransliteratedEntityInIndustreeDb),
	monitoringConditionalResponseInIndustreeDbs: many(monitoringConditionalResponseInIndustreeDb),
}));

export const notificationInIndustreeDbRelations = relations(notificationInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [notificationInIndustreeDb.actiontype],
		references: [masterDataInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [notificationInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "notificationInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [notificationInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "notificationInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [notificationInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "notificationInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [notificationInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "notificationInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
}));

export const monitoringQuestionTranslationInIndustreeDbRelations = relations(monitoringQuestionTranslationInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [monitoringQuestionTranslationInIndustreeDb.languageCode],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	monitoringQuestionInIndustreeDb: one(monitoringQuestionInIndustreeDb, {
		fields: [monitoringQuestionTranslationInIndustreeDb.questionId],
		references: [monitoringQuestionInIndustreeDb.id]
	}),
}));

export const operationInIndustreeDbRelations = relations(operationInIndustreeDb, ({one}) => ({
	companyInIndustreeDb: one(companyInIndustreeDb, {
		fields: [operationInIndustreeDb.company],
		references: [companyInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [operationInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "operationInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [operationInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "operationInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const notificationTemplateInIndustreeDbRelations = relations(notificationTemplateInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [notificationTemplateInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "notificationTemplateInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [notificationTemplateInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "notificationTemplateInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [notificationTemplateInIndustreeDb.language],
		references: [masterDataInIndustreeDb.id]
	}),
	tenantInIndustreeDb_tenant: one(tenantInIndustreeDb, {
		fields: [notificationTemplateInIndustreeDb.tenant],
		references: [tenantInIndustreeDb.id],
		relationName: "notificationTemplateInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [notificationTemplateInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "notificationTemplateInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [notificationTemplateInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "notificationTemplateInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
}));

export const paymentInIndustreeDbRelations = relations(paymentInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [paymentInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "paymentInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [paymentInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "paymentInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	invoiceInIndustreeDb: one(invoiceInIndustreeDb, {
		fields: [paymentInIndustreeDb.invoice],
		references: [invoiceInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [paymentInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "paymentInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [paymentInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "paymentInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
}));

export const plantationConditionalResponseInIndustreeDbRelations = relations(plantationConditionalResponseInIndustreeDb, ({one}) => ({
	plantationQuestionInIndustreeDb: one(plantationQuestionInIndustreeDb, {
		fields: [plantationConditionalResponseInIndustreeDb.questionId],
		references: [plantationQuestionInIndustreeDb.id]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [plantationConditionalResponseInIndustreeDb.responseOption],
		references: [masterDataInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [plantationConditionalResponseInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
}));

export const plantationQuestionInIndustreeDbRelations = relations(plantationQuestionInIndustreeDb, ({one, many}) => ({
	plantationConditionalResponseInIndustreeDbs: many(plantationConditionalResponseInIndustreeDb),
	plantationFieldRequirementConfigInIndustreeDbs: many(plantationFieldRequirementConfigInIndustreeDb),
	plantationQuestionTranslationInIndustreeDbs: many(plantationQuestionTranslationInIndustreeDb),
	masterDataInIndustreeDb_otherParentValue: one(masterDataInIndustreeDb, {
		fields: [plantationQuestionInIndustreeDb.otherParentValue],
		references: [masterDataInIndustreeDb.id],
		relationName: "plantationQuestionInIndustreeDb_otherParentValue_masterDataInIndustreeDb_id"
	}),
	plantationQuestionInIndustreeDb: one(plantationQuestionInIndustreeDb, {
		fields: [plantationQuestionInIndustreeDb.parentQuestionId],
		references: [plantationQuestionInIndustreeDb.id],
		relationName: "plantationQuestionInIndustreeDb_parentQuestionId_plantationQuestionInIndustreeDb_id"
	}),
	plantationQuestionInIndustreeDbs: many(plantationQuestionInIndustreeDb, {
		relationName: "plantationQuestionInIndustreeDb_parentQuestionId_plantationQuestionInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_parentValue: one(masterDataInIndustreeDb, {
		fields: [plantationQuestionInIndustreeDb.parentValue],
		references: [masterDataInIndustreeDb.id],
		relationName: "plantationQuestionInIndustreeDb_parentValue_masterDataInIndustreeDb_id"
	}),
	plantationTransliteratedEntityInIndustreeDbs: many(plantationTransliteratedEntityInIndustreeDb),
}));

export const monitoringFieldRequirementConfigInIndustreeDbRelations = relations(monitoringFieldRequirementConfigInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [monitoringFieldRequirementConfigInIndustreeDb.locationcode],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	monitoringQuestionInIndustreeDb: one(monitoringQuestionInIndustreeDb, {
		fields: [monitoringFieldRequirementConfigInIndustreeDb.questionId],
		references: [monitoringQuestionInIndustreeDb.id]
	}),
}));

export const plantationFieldRequirementConfigInIndustreeDbRelations = relations(plantationFieldRequirementConfigInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [plantationFieldRequirementConfigInIndustreeDb.locationcode],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	plantationQuestionInIndustreeDb: one(plantationQuestionInIndustreeDb, {
		fields: [plantationFieldRequirementConfigInIndustreeDb.questionId],
		references: [plantationQuestionInIndustreeDb.id]
	}),
}));

export const monitoringTransliteratedEntityInIndustreeDbRelations = relations(monitoringTransliteratedEntityInIndustreeDb, ({one}) => ({
	plantationDetailsInIndustreeDb: one(plantationDetailsInIndustreeDb, {
		fields: [monitoringTransliteratedEntityInIndustreeDb.plantationid],
		references: [plantationDetailsInIndustreeDb.id]
	}),
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [monitoringTransliteratedEntityInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
	monitoringQuestionInIndustreeDb: one(monitoringQuestionInIndustreeDb, {
		fields: [monitoringTransliteratedEntityInIndustreeDb.questionid],
		references: [monitoringQuestionInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [monitoringTransliteratedEntityInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
}));

export const monitoringConditionalResponseInIndustreeDbRelations = relations(monitoringConditionalResponseInIndustreeDb, ({one}) => ({
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [monitoringConditionalResponseInIndustreeDb.plotId],
		references: [plotMasterInIndustreeDb.id]
	}),
	monitoringQuestionInIndustreeDb: one(monitoringQuestionInIndustreeDb, {
		fields: [monitoringConditionalResponseInIndustreeDb.questionId],
		references: [monitoringQuestionInIndustreeDb.id]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [monitoringConditionalResponseInIndustreeDb.responseOption],
		references: [masterDataInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [monitoringConditionalResponseInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
	plantationFollowUpDetailsInIndustreeDb: one(plantationFollowUpDetailsInIndustreeDb, {
		fields: [monitoringConditionalResponseInIndustreeDb.monitoringId],
		references: [plantationFollowUpDetailsInIndustreeDb.id]
	}),
}));

export const plantationManagementInIndustreeDbRelations = relations(plantationManagementInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [plantationManagementInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
	plantationDetailsInIndustreeDb: one(plantationDetailsInIndustreeDb, {
		fields: [plantationManagementInIndustreeDb.plantationid],
		references: [plantationDetailsInIndustreeDb.id]
	}),
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [plantationManagementInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
}));

export const plantationQuestionTranslationInIndustreeDbRelations = relations(plantationQuestionTranslationInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [plantationQuestionTranslationInIndustreeDb.languageCode],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	plantationQuestionInIndustreeDb: one(plantationQuestionInIndustreeDb, {
		fields: [plantationQuestionTranslationInIndustreeDb.questionId],
		references: [plantationQuestionInIndustreeDb.id]
	}),
}));

export const playlistContentInIndustreeDbRelations = relations(playlistContentInIndustreeDb, ({one}) => ({
	contentInIndustreeDb: one(contentInIndustreeDb, {
		fields: [playlistContentInIndustreeDb.contentId],
		references: [contentInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [playlistContentInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "playlistContentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	resourcePlaylistInIndustreeDb: one(resourcePlaylistInIndustreeDb, {
		fields: [playlistContentInIndustreeDb.resourcePlaylist],
		references: [resourcePlaylistInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [playlistContentInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "playlistContentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const resourcePlaylistInIndustreeDbRelations = relations(resourcePlaylistInIndustreeDb, ({one, many}) => ({
	playlistContentInIndustreeDbs: many(playlistContentInIndustreeDb),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [resourcePlaylistInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "resourcePlaylistInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [resourcePlaylistInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "resourcePlaylistInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const projectInIndustreeDbRelations = relations(projectInIndustreeDb, ({one, many}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [projectInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "projectInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [projectInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "projectInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_creatorid: one(userMasterInIndustreeDb, {
		fields: [projectInIndustreeDb.creatorid],
		references: [userMasterInIndustreeDb.id],
		relationName: "projectInIndustreeDb_creatorid_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_facilitator: one(tenantInIndustreeDb, {
		fields: [projectInIndustreeDb.facilitator],
		references: [tenantInIndustreeDb.id],
		relationName: "projectInIndustreeDb_facilitator_tenantInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [projectInIndustreeDb.status],
		references: [masterDataInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [projectInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "projectInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [projectInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "projectInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	projectAddressInIndustreeDbs: many(projectAddressInIndustreeDb),
	projectTranslationInIndustreeDbs: many(projectTranslationInIndustreeDb),
	projectParticipantInIndustreeDbs: many(projectParticipantInIndustreeDb),
}));

export const projectAddressInIndustreeDbRelations = relations(projectAddressInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb_city: one(masterDataInIndustreeDb, {
		fields: [projectAddressInIndustreeDb.city],
		references: [masterDataInIndustreeDb.id],
		relationName: "projectAddressInIndustreeDb_city_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_country: one(masterDataInIndustreeDb, {
		fields: [projectAddressInIndustreeDb.country],
		references: [masterDataInIndustreeDb.id],
		relationName: "projectAddressInIndustreeDb_country_masterDataInIndustreeDb_id"
	}),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [projectAddressInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "projectAddressInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [projectAddressInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "projectAddressInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_district: one(masterDataInIndustreeDb, {
		fields: [projectAddressInIndustreeDb.district],
		references: [masterDataInIndustreeDb.id],
		relationName: "projectAddressInIndustreeDb_district_masterDataInIndustreeDb_id"
	}),
	projectInIndustreeDb: one(projectInIndustreeDb, {
		fields: [projectAddressInIndustreeDb.project],
		references: [projectInIndustreeDb.id]
	}),
	masterDataInIndustreeDb_state: one(masterDataInIndustreeDb, {
		fields: [projectAddressInIndustreeDb.state],
		references: [masterDataInIndustreeDb.id],
		relationName: "projectAddressInIndustreeDb_state_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_taluk: one(masterDataInIndustreeDb, {
		fields: [projectAddressInIndustreeDb.taluk],
		references: [masterDataInIndustreeDb.id],
		relationName: "projectAddressInIndustreeDb_taluk_masterDataInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [projectAddressInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "projectAddressInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [projectAddressInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "projectAddressInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_verifiedby: one(userMasterInIndustreeDb, {
		fields: [projectAddressInIndustreeDb.verifiedby],
		references: [userMasterInIndustreeDb.id],
		relationName: "projectAddressInIndustreeDb_verifiedby_userMasterInIndustreeDb_id"
	}),
}));

export const productInIndustreeDbRelations = relations(productInIndustreeDb, ({one, many}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [productInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "productInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [productInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "productInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [productInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "productInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [productInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "productInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	productSkuInIndustreeDbs: many(productSkuInIndustreeDb),
}));

export const plantationTransliteratedEntityInIndustreeDbRelations = relations(plantationTransliteratedEntityInIndustreeDb, ({one}) => ({
	plantationFollowUpDetailsInIndustreeDb: one(plantationFollowUpDetailsInIndustreeDb, {
		fields: [plantationTransliteratedEntityInIndustreeDb.plantationid],
		references: [plantationFollowUpDetailsInIndustreeDb.id]
	}),
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [plantationTransliteratedEntityInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
	plantationQuestionInIndustreeDb: one(plantationQuestionInIndustreeDb, {
		fields: [plantationTransliteratedEntityInIndustreeDb.questionid],
		references: [plantationQuestionInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [plantationTransliteratedEntityInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
}));

export const plantationLinkedEntityInIndustreeDbRelations = relations(plantationLinkedEntityInIndustreeDb, ({one}) => ({
	dataClassInIndustreeDb: one(dataClassInIndustreeDb, {
		fields: [plantationLinkedEntityInIndustreeDb.entityType],
		references: [dataClassInIndustreeDb.id]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [plantationLinkedEntityInIndustreeDb.entityValue],
		references: [masterDataInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [plantationLinkedEntityInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
	plantationFollowUpDetailsInIndustreeDb: one(plantationFollowUpDetailsInIndustreeDb, {
		fields: [plantationLinkedEntityInIndustreeDb.monitoringId],
		references: [plantationFollowUpDetailsInIndustreeDb.id]
	}),
	plantationDetailsInIndustreeDb: one(plantationDetailsInIndustreeDb, {
		fields: [plantationLinkedEntityInIndustreeDb.plantationdetailsid],
		references: [plantationDetailsInIndustreeDb.id]
	}),
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [plantationLinkedEntityInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
}));

export const purchaseInvoiceItemInIndustreeDbRelations = relations(purchaseInvoiceItemInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [purchaseInvoiceItemInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "purchaseInvoiceItemInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	itemInIndustreeDb: one(itemInIndustreeDb, {
		fields: [purchaseInvoiceItemInIndustreeDb.item],
		references: [itemInIndustreeDb.id]
	}),
	purchaseInvoiceInIndustreeDb: one(purchaseInvoiceInIndustreeDb, {
		fields: [purchaseInvoiceItemInIndustreeDb.purchaseinvoice],
		references: [purchaseInvoiceInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [purchaseInvoiceItemInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "purchaseInvoiceItemInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const purchaseInvoiceInIndustreeDbRelations = relations(purchaseInvoiceInIndustreeDb, ({one, many}) => ({
	purchaseInvoiceItemInIndustreeDbs: many(purchaseInvoiceItemInIndustreeDb),
	companyInIndustreeDb: one(companyInIndustreeDb, {
		fields: [purchaseInvoiceInIndustreeDb.company],
		references: [companyInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [purchaseInvoiceInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "purchaseInvoiceInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	purchaseTaxesInIndustreeDb: one(purchaseTaxesInIndustreeDb, {
		fields: [purchaseInvoiceInIndustreeDb.purchaseAndTaxTemplate],
		references: [purchaseTaxesInIndustreeDb.id]
	}),
	supplierInIndustreeDb: one(supplierInIndustreeDb, {
		fields: [purchaseInvoiceInIndustreeDb.supplier],
		references: [supplierInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [purchaseInvoiceInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "purchaseInvoiceInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [purchaseInvoiceInIndustreeDb.valuechain],
		references: [masterDataInIndustreeDb.id]
	}),
}));

export const purchaseTaxesInIndustreeDbRelations = relations(purchaseTaxesInIndustreeDb, ({one, many}) => ({
	companyInIndustreeDb: one(companyInIndustreeDb, {
		fields: [purchaseTaxesInIndustreeDb.company],
		references: [companyInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [purchaseTaxesInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "purchaseTaxesInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [purchaseTaxesInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "purchaseTaxesInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	purchaseInvoiceInIndustreeDbs: many(purchaseInvoiceInIndustreeDb),
	purchaseOrderInIndustreeDbs: many(purchaseOrderInIndustreeDb),
	purchaseTaxesChargesInIndustreeDbs: many(purchaseTaxesChargesInIndustreeDb),
	purchaseRecieptInIndustreeDbs: many(purchaseRecieptInIndustreeDb),
}));

export const supplierInIndustreeDbRelations = relations(supplierInIndustreeDb, ({one, many}) => ({
	purchaseInvoiceInIndustreeDbs: many(purchaseInvoiceInIndustreeDb),
	purchaseOrderInIndustreeDbs: many(purchaseOrderInIndustreeDb),
	purchaseRecieptInIndustreeDbs: many(purchaseRecieptInIndustreeDb),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [supplierInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "supplierInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [supplierInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "supplierInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const purchaseRecieptItemInIndustreeDbRelations = relations(purchaseRecieptItemInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [purchaseRecieptItemInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "purchaseRecieptItemInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	itemInIndustreeDb: one(itemInIndustreeDb, {
		fields: [purchaseRecieptItemInIndustreeDb.item],
		references: [itemInIndustreeDb.id]
	}),
	purchaseRecieptInIndustreeDb: one(purchaseRecieptInIndustreeDb, {
		fields: [purchaseRecieptItemInIndustreeDb.purchasereciept],
		references: [purchaseRecieptInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [purchaseRecieptItemInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "purchaseRecieptItemInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const purchaseRecieptInIndustreeDbRelations = relations(purchaseRecieptInIndustreeDb, ({one, many}) => ({
	purchaseRecieptItemInIndustreeDbs: many(purchaseRecieptItemInIndustreeDb),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [purchaseRecieptInIndustreeDb.valuechain],
		references: [masterDataInIndustreeDb.id]
	}),
	warehouseInIndustreeDb_acceptedwarehouse: one(warehouseInIndustreeDb, {
		fields: [purchaseRecieptInIndustreeDb.acceptedwarehouse],
		references: [warehouseInIndustreeDb.id],
		relationName: "purchaseRecieptInIndustreeDb_acceptedwarehouse_warehouseInIndustreeDb_id"
	}),
	companyInIndustreeDb: one(companyInIndustreeDb, {
		fields: [purchaseRecieptInIndustreeDb.company],
		references: [companyInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [purchaseRecieptInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "purchaseRecieptInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	purchaseTaxesInIndustreeDb: one(purchaseTaxesInIndustreeDb, {
		fields: [purchaseRecieptInIndustreeDb.purchaseAndTaxesTemplate],
		references: [purchaseTaxesInIndustreeDb.id]
	}),
	warehouseInIndustreeDb_rejectedwarehouse: one(warehouseInIndustreeDb, {
		fields: [purchaseRecieptInIndustreeDb.rejectedwarehouse],
		references: [warehouseInIndustreeDb.id],
		relationName: "purchaseRecieptInIndustreeDb_rejectedwarehouse_warehouseInIndustreeDb_id"
	}),
	supplierInIndustreeDb: one(supplierInIndustreeDb, {
		fields: [purchaseRecieptInIndustreeDb.supplier],
		references: [supplierInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [purchaseRecieptInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "purchaseRecieptInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const purchaseOrderInIndustreeDbRelations = relations(purchaseOrderInIndustreeDb, ({one, many}) => ({
	companyInIndustreeDb: one(companyInIndustreeDb, {
		fields: [purchaseOrderInIndustreeDb.company],
		references: [companyInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [purchaseOrderInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "purchaseOrderInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	purchaseTaxesInIndustreeDb: one(purchaseTaxesInIndustreeDb, {
		fields: [purchaseOrderInIndustreeDb.purchaseAndTaxTemplate],
		references: [purchaseTaxesInIndustreeDb.id]
	}),
	supplierInIndustreeDb: one(supplierInIndustreeDb, {
		fields: [purchaseOrderInIndustreeDb.supplier],
		references: [supplierInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [purchaseOrderInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "purchaseOrderInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [purchaseOrderInIndustreeDb.valuechain],
		references: [masterDataInIndustreeDb.id]
	}),
	warehouseInIndustreeDb: one(warehouseInIndustreeDb, {
		fields: [purchaseOrderInIndustreeDb.warehouse],
		references: [warehouseInIndustreeDb.id]
	}),
	purchaseOrderItemInIndustreeDbs: many(purchaseOrderItemInIndustreeDb),
}));

export const purchaseOrderItemInIndustreeDbRelations = relations(purchaseOrderItemInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [purchaseOrderItemInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "purchaseOrderItemInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	itemInIndustreeDb: one(itemInIndustreeDb, {
		fields: [purchaseOrderItemInIndustreeDb.item],
		references: [itemInIndustreeDb.id]
	}),
	purchaseOrderInIndustreeDb: one(purchaseOrderInIndustreeDb, {
		fields: [purchaseOrderItemInIndustreeDb.purchaseorder],
		references: [purchaseOrderInIndustreeDb.id]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [purchaseOrderItemInIndustreeDb.uom],
		references: [masterDataInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [purchaseOrderItemInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "purchaseOrderItemInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const purchaseTaxesChargesInIndustreeDbRelations = relations(purchaseTaxesChargesInIndustreeDb, ({one}) => ({
	accountInIndustreeDb: one(accountInIndustreeDb, {
		fields: [purchaseTaxesChargesInIndustreeDb.account],
		references: [accountInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [purchaseTaxesChargesInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "purchaseTaxesChargesInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	purchaseTaxesInIndustreeDb: one(purchaseTaxesInIndustreeDb, {
		fields: [purchaseTaxesChargesInIndustreeDb.purchasetaxtemplate],
		references: [purchaseTaxesInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [purchaseTaxesChargesInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "purchaseTaxesChargesInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const resourceCommentInIndustreeDbRelations = relations(resourceCommentInIndustreeDb, ({one}) => ({
	contentInIndustreeDb: one(contentInIndustreeDb, {
		fields: [resourceCommentInIndustreeDb.contentId],
		references: [contentInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [resourceCommentInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "resourceCommentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [resourceCommentInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "resourceCommentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const salesTaxesChargesInIndustreeDbRelations = relations(salesTaxesChargesInIndustreeDb, ({one}) => ({
	accountInIndustreeDb: one(accountInIndustreeDb, {
		fields: [salesTaxesChargesInIndustreeDb.account],
		references: [accountInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [salesTaxesChargesInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "salesTaxesChargesInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	salesTaxesInIndustreeDb: one(salesTaxesInIndustreeDb, {
		fields: [salesTaxesChargesInIndustreeDb.salestaxtemplate],
		references: [salesTaxesInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [salesTaxesChargesInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "salesTaxesChargesInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const projectTranslationInIndustreeDbRelations = relations(projectTranslationInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [projectTranslationInIndustreeDb.languageCode],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	projectInIndustreeDb: one(projectInIndustreeDb, {
		fields: [projectTranslationInIndustreeDb.projectId],
		references: [projectInIndustreeDb.id]
	}),
}));

export const projectParticipantInIndustreeDbRelations = relations(projectParticipantInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [projectParticipantInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "projectParticipantInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [projectParticipantInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "projectParticipantInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	projectInIndustreeDb: one(projectInIndustreeDb, {
		fields: [projectParticipantInIndustreeDb.project],
		references: [projectInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [projectParticipantInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "projectParticipantInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [projectParticipantInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "projectParticipantInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_user: one(userMasterInIndustreeDb, {
		fields: [projectParticipantInIndustreeDb.user],
		references: [userMasterInIndustreeDb.id],
		relationName: "projectParticipantInIndustreeDb_user_userMasterInIndustreeDb_id"
	}),
}));

export const roleInIndustreeDbRelations = relations(roleInIndustreeDb, ({one, many}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [roleInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "roleInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [roleInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "roleInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [roleInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "roleInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [roleInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "roleInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	userRoleMapInIndustreeDbs: many(userRoleMapInIndustreeDb),
}));

export const soilSampleQuestionInIndustreeDbRelations = relations(soilSampleQuestionInIndustreeDb, ({one, many}) => ({
	soilSampleQuestionInIndustreeDb: one(soilSampleQuestionInIndustreeDb, {
		fields: [soilSampleQuestionInIndustreeDb.parentQuestionId],
		references: [soilSampleQuestionInIndustreeDb.id],
		relationName: "soilSampleQuestionInIndustreeDb_parentQuestionId_soilSampleQuestionInIndustreeDb_id"
	}),
	soilSampleQuestionInIndustreeDbs: many(soilSampleQuestionInIndustreeDb, {
		relationName: "soilSampleQuestionInIndustreeDb_parentQuestionId_soilSampleQuestionInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [soilSampleQuestionInIndustreeDb.parentValue],
		references: [masterDataInIndustreeDb.id]
	}),
	soilSampleQuestionTranslationInIndustreeDbs: many(soilSampleQuestionTranslationInIndustreeDb),
	soilSampleFieldRequirementConfigInIndustreeDbs: many(soilSampleFieldRequirementConfigInIndustreeDb),
	soilSampleTransliteratedEntityInIndustreeDbs: many(soilSampleTransliteratedEntityInIndustreeDb),
	soilSampleConditionalResponseInIndustreeDbs: many(soilSampleConditionalResponseInIndustreeDb),
}));

export const surveyConditionalQuestionInIndustreeDbRelations = relations(surveyConditionalQuestionInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [surveyConditionalQuestionInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveyConditionalQuestionInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [surveyConditionalQuestionInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyConditionalQuestionInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	surveyOptionInIndustreeDb: one(surveyOptionInIndustreeDb, {
		fields: [surveyConditionalQuestionInIndustreeDb.optionid],
		references: [surveyOptionInIndustreeDb.id]
	}),
	surveyQuestionInIndustreeDb: one(surveyQuestionInIndustreeDb, {
		fields: [surveyConditionalQuestionInIndustreeDb.questionid],
		references: [surveyQuestionInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [surveyConditionalQuestionInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveyConditionalQuestionInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [surveyConditionalQuestionInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyConditionalQuestionInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
}));

export const surveyOptionInIndustreeDbRelations = relations(surveyOptionInIndustreeDb, ({one, many}) => ({
	surveyConditionalQuestionInIndustreeDbs: many(surveyConditionalQuestionInIndustreeDb),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [surveyOptionInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveyOptionInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [surveyOptionInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyOptionInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [surveyOptionInIndustreeDb.language],
		references: [masterDataInIndustreeDb.id]
	}),
	surveyQuestionInIndustreeDb: one(surveyQuestionInIndustreeDb, {
		fields: [surveyOptionInIndustreeDb.question],
		references: [surveyQuestionInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [surveyOptionInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveyOptionInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [surveyOptionInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyOptionInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	surveyOptionDetailsInIndustreeDbs: many(surveyOptionDetailsInIndustreeDb),
}));

export const surveyQuestionInIndustreeDbRelations = relations(surveyQuestionInIndustreeDb, ({one, many}) => ({
	surveyConditionalQuestionInIndustreeDbs: many(surveyConditionalQuestionInIndustreeDb),
	surveyOptionInIndustreeDbs: many(surveyOptionInIndustreeDb),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [surveyQuestionInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveyQuestionInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [surveyQuestionInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyQuestionInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_language: one(masterDataInIndustreeDb, {
		fields: [surveyQuestionInIndustreeDb.language],
		references: [masterDataInIndustreeDb.id],
		relationName: "surveyQuestionInIndustreeDb_language_masterDataInIndustreeDb_id"
	}),
	surveySectionInIndustreeDb: one(surveySectionInIndustreeDb, {
		fields: [surveyQuestionInIndustreeDb.surveysection],
		references: [surveySectionInIndustreeDb.id]
	}),
	masterDataInIndustreeDb_surveyquestiontype: one(masterDataInIndustreeDb, {
		fields: [surveyQuestionInIndustreeDb.surveyquestiontype],
		references: [masterDataInIndustreeDb.id],
		relationName: "surveyQuestionInIndustreeDb_surveyquestiontype_masterDataInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [surveyQuestionInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveyQuestionInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [surveyQuestionInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyQuestionInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	surveyResponseInIndustreeDbs: many(surveyResponseInIndustreeDb),
	surveyQuestionDetailsInIndustreeDbs: many(surveyQuestionDetailsInIndustreeDb),
}));

export const soilSampleQuestionTranslationInIndustreeDbRelations = relations(soilSampleQuestionTranslationInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [soilSampleQuestionTranslationInIndustreeDb.languageCode],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	soilSampleQuestionInIndustreeDb: one(soilSampleQuestionInIndustreeDb, {
		fields: [soilSampleQuestionTranslationInIndustreeDb.questionId],
		references: [soilSampleQuestionInIndustreeDb.id]
	}),
}));

export const soilTestReportInIndustreeDbRelations = relations(soilTestReportInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [soilTestReportInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [soilTestReportInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
}));

export const surveyInIndustreeDbRelations = relations(surveyInIndustreeDb, ({one, many}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [surveyInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveyInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [surveyInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [surveyInIndustreeDb.language],
		references: [masterDataInIndustreeDb.id]
	}),
	tenantInIndustreeDb_tenant: one(tenantInIndustreeDb, {
		fields: [surveyInIndustreeDb.tenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveyInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [surveyInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveyInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [surveyInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	surveyDetailsInIndustreeDbs: many(surveyDetailsInIndustreeDb),
	surveyLinkedEntityInIndustreeDbs: many(surveyLinkedEntityInIndustreeDb),
	surveyLocationInIndustreeDbs: many(surveyLocationInIndustreeDb),
	surveyInstanceInIndustreeDbs: many(surveyInstanceInIndustreeDb),
	surveyUserInIndustreeDbs: many(surveyUserInIndustreeDb),
	surveyProjectInIndustreeDbs: many(surveyProjectInIndustreeDb),
	surveySectionInIndustreeDbs: many(surveySectionInIndustreeDb),
}));

export const surveyDetailsInIndustreeDbRelations = relations(surveyDetailsInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [surveyDetailsInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyDetailsInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [surveyDetailsInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyDetailsInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [surveyDetailsInIndustreeDb.language],
		references: [masterDataInIndustreeDb.id]
	}),
	surveyInIndustreeDb: one(surveyInIndustreeDb, {
		fields: [surveyDetailsInIndustreeDb.survey],
		references: [surveyInIndustreeDb.id]
	}),
}));

export const surveyLinkedEntityInIndustreeDbRelations = relations(surveyLinkedEntityInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [surveyLinkedEntityInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyLinkedEntityInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	surveyInIndustreeDb: one(surveyInIndustreeDb, {
		fields: [surveyLinkedEntityInIndustreeDb.survey],
		references: [surveyInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [surveyLinkedEntityInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyLinkedEntityInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const surveyLocationInIndustreeDbRelations = relations(surveyLocationInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [surveyLocationInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveyLocationInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [surveyLocationInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyLocationInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	surveyInIndustreeDb: one(surveyInIndustreeDb, {
		fields: [surveyLocationInIndustreeDb.survey],
		references: [surveyInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [surveyLocationInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveyLocationInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [surveyLocationInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyLocationInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
}));

export const soilSampleCollectionInIndustreeDbRelations = relations(soilSampleCollectionInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [soilSampleCollectionInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [soilSampleCollectionInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
}));

export const soilSampleFieldRequirementConfigInIndustreeDbRelations = relations(soilSampleFieldRequirementConfigInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [soilSampleFieldRequirementConfigInIndustreeDb.locationcode],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	soilSampleQuestionInIndustreeDb: one(soilSampleQuestionInIndustreeDb, {
		fields: [soilSampleFieldRequirementConfigInIndustreeDb.questionId],
		references: [soilSampleQuestionInIndustreeDb.id]
	}),
}));

export const surveyInstanceInIndustreeDbRelations = relations(surveyInstanceInIndustreeDb, ({one, many}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [surveyInstanceInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveyInstanceInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [surveyInstanceInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyInstanceInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [surveyInstanceInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveyInstanceInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [surveyInstanceInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyInstanceInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	surveyInIndustreeDb: one(surveyInIndustreeDb, {
		fields: [surveyInstanceInIndustreeDb.survey],
		references: [surveyInIndustreeDb.id]
	}),
	surveyResponseInIndustreeDbs: many(surveyResponseInIndustreeDb),
}));

export const soilSampleTransliteratedEntityInIndustreeDbRelations = relations(soilSampleTransliteratedEntityInIndustreeDb, ({one}) => ({
	plantationFollowUpDetailsInIndustreeDb: one(plantationFollowUpDetailsInIndustreeDb, {
		fields: [soilSampleTransliteratedEntityInIndustreeDb.plantationid],
		references: [plantationFollowUpDetailsInIndustreeDb.id]
	}),
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [soilSampleTransliteratedEntityInIndustreeDb.plotid],
		references: [plotMasterInIndustreeDb.id]
	}),
	soilSampleQuestionInIndustreeDb: one(soilSampleQuestionInIndustreeDb, {
		fields: [soilSampleTransliteratedEntityInIndustreeDb.questionid],
		references: [soilSampleQuestionInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [soilSampleTransliteratedEntityInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
}));

export const soilSampleConditionalResponseInIndustreeDbRelations = relations(soilSampleConditionalResponseInIndustreeDb, ({one}) => ({
	plotMasterInIndustreeDb: one(plotMasterInIndustreeDb, {
		fields: [soilSampleConditionalResponseInIndustreeDb.plotId],
		references: [plotMasterInIndustreeDb.id]
	}),
	soilSampleQuestionInIndustreeDb: one(soilSampleQuestionInIndustreeDb, {
		fields: [soilSampleConditionalResponseInIndustreeDb.questionId],
		references: [soilSampleQuestionInIndustreeDb.id]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [soilSampleConditionalResponseInIndustreeDb.responseOption],
		references: [masterDataInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [soilSampleConditionalResponseInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
}));

export const surveyUserInIndustreeDbRelations = relations(surveyUserInIndustreeDb, ({one, many}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [surveyUserInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveyUserInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [surveyUserInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyUserInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	surveyInIndustreeDb: one(surveyInIndustreeDb, {
		fields: [surveyUserInIndustreeDb.survey],
		references: [surveyInIndustreeDb.id]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [surveyUserInIndustreeDb.surveyusertype],
		references: [masterDataInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [surveyUserInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveyUserInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [surveyUserInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyUserInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	surveyUserListInIndustreeDbs: many(surveyUserListInIndustreeDb),
}));

export const surveySectionDetailsInIndustreeDbRelations = relations(surveySectionDetailsInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [surveySectionDetailsInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveySectionDetailsInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [surveySectionDetailsInIndustreeDb.language],
		references: [masterDataInIndustreeDb.id]
	}),
	surveySectionInIndustreeDb: one(surveySectionInIndustreeDb, {
		fields: [surveySectionDetailsInIndustreeDb.surveysection],
		references: [surveySectionInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [surveySectionDetailsInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveySectionDetailsInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const surveySectionInIndustreeDbRelations = relations(surveySectionInIndustreeDb, ({one, many}) => ({
	surveySectionDetailsInIndustreeDbs: many(surveySectionDetailsInIndustreeDb),
	surveyQuestionInIndustreeDbs: many(surveyQuestionInIndustreeDb),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [surveySectionInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveySectionInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [surveySectionInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveySectionInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	surveyInIndustreeDb: one(surveyInIndustreeDb, {
		fields: [surveySectionInIndustreeDb.survey],
		references: [surveyInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [surveySectionInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveySectionInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [surveySectionInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveySectionInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
}));

export const surveyProjectInIndustreeDbRelations = relations(surveyProjectInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [surveyProjectInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveyProjectInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [surveyProjectInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyProjectInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	surveyInIndustreeDb: one(surveyInIndustreeDb, {
		fields: [surveyProjectInIndustreeDb.survey],
		references: [surveyInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [surveyProjectInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveyProjectInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [surveyProjectInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyProjectInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
}));

export const surveyResponseInIndustreeDbRelations = relations(surveyResponseInIndustreeDb, ({one}) => ({
	surveyInstanceInIndustreeDb: one(surveyInstanceInIndustreeDb, {
		fields: [surveyResponseInIndustreeDb.surveyinstance],
		references: [surveyInstanceInIndustreeDb.id]
	}),
	surveyQuestionInIndustreeDb: one(surveyQuestionInIndustreeDb, {
		fields: [surveyResponseInIndustreeDb.question],
		references: [surveyQuestionInIndustreeDb.id]
	}),
}));

export const surveyUserListInIndustreeDbRelations = relations(surveyUserListInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [surveyUserListInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveyUserListInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [surveyUserListInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyUserListInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [surveyUserListInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "surveyUserListInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [surveyUserListInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyUserListInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	surveyUserInIndustreeDb: one(surveyUserInIndustreeDb, {
		fields: [surveyUserListInIndustreeDb.surveyuser],
		references: [surveyUserInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_userid: one(userMasterInIndustreeDb, {
		fields: [surveyUserListInIndustreeDb.userid],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyUserListInIndustreeDb_userid_userMasterInIndustreeDb_id"
	}),
}));

export const taxInformationInIndustreeDbRelations = relations(taxInformationInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [taxInformationInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "taxInformationInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [taxInformationInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "taxInformationInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [taxInformationInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "taxInformationInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [taxInformationInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "taxInformationInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
}));

export const tenantAddressInIndustreeDbRelations = relations(tenantAddressInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb_city: one(masterDataInIndustreeDb, {
		fields: [tenantAddressInIndustreeDb.city],
		references: [masterDataInIndustreeDb.id],
		relationName: "tenantAddressInIndustreeDb_city_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_country: one(masterDataInIndustreeDb, {
		fields: [tenantAddressInIndustreeDb.country],
		references: [masterDataInIndustreeDb.id],
		relationName: "tenantAddressInIndustreeDb_country_masterDataInIndustreeDb_id"
	}),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [tenantAddressInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "tenantAddressInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [tenantAddressInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "tenantAddressInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_district: one(masterDataInIndustreeDb, {
		fields: [tenantAddressInIndustreeDb.district],
		references: [masterDataInIndustreeDb.id],
		relationName: "tenantAddressInIndustreeDb_district_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_state: one(masterDataInIndustreeDb, {
		fields: [tenantAddressInIndustreeDb.state],
		references: [masterDataInIndustreeDb.id],
		relationName: "tenantAddressInIndustreeDb_state_masterDataInIndustreeDb_id"
	}),
	tenantInIndustreeDb_tenant: one(tenantInIndustreeDb, {
		fields: [tenantAddressInIndustreeDb.tenant],
		references: [tenantInIndustreeDb.id],
		relationName: "tenantAddressInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_tenantaddresstype: one(masterDataInIndustreeDb, {
		fields: [tenantAddressInIndustreeDb.tenantaddresstype],
		references: [masterDataInIndustreeDb.id],
		relationName: "tenantAddressInIndustreeDb_tenantaddresstype_masterDataInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [tenantAddressInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "tenantAddressInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [tenantAddressInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "tenantAddressInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
}));

export const surveyOptionDetailsInIndustreeDbRelations = relations(surveyOptionDetailsInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [surveyOptionDetailsInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyOptionDetailsInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [surveyOptionDetailsInIndustreeDb.language],
		references: [masterDataInIndustreeDb.id]
	}),
	surveyOptionInIndustreeDb: one(surveyOptionInIndustreeDb, {
		fields: [surveyOptionDetailsInIndustreeDb.option],
		references: [surveyOptionInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [surveyOptionDetailsInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyOptionDetailsInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const tenantContactInIndustreeDbRelations = relations(tenantContactInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [tenantContactInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "tenantContactInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [tenantContactInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "tenantContactInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_tenant: one(tenantInIndustreeDb, {
		fields: [tenantContactInIndustreeDb.tenant],
		references: [tenantInIndustreeDb.id],
		relationName: "tenantContactInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [tenantContactInIndustreeDb.tenantcontacttype],
		references: [masterDataInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [tenantContactInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "tenantContactInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [tenantContactInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "tenantContactInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
}));

export const tenantHierarchyInIndustreeDbRelations = relations(tenantHierarchyInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_parenttenant: one(tenantInIndustreeDb, {
		fields: [tenantHierarchyInIndustreeDb.parenttenant],
		references: [tenantInIndustreeDb.id],
		relationName: "tenantHierarchyInIndustreeDb_parenttenant_tenantInIndustreeDb_id"
	}),
	tenantInIndustreeDb_tenant: one(tenantInIndustreeDb, {
		fields: [tenantHierarchyInIndustreeDb.tenant],
		references: [tenantInIndustreeDb.id],
		relationName: "tenantHierarchyInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
}));

export const surveyQuestionDetailsInIndustreeDbRelations = relations(surveyQuestionDetailsInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [surveyQuestionDetailsInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyQuestionDetailsInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [surveyQuestionDetailsInIndustreeDb.language],
		references: [masterDataInIndustreeDb.id]
	}),
	surveyQuestionInIndustreeDb: one(surveyQuestionInIndustreeDb, {
		fields: [surveyQuestionDetailsInIndustreeDb.surveyquestion],
		references: [surveyQuestionInIndustreeDb.id]
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [surveyQuestionDetailsInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "surveyQuestionDetailsInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const trainingFieldRequirementConfigInIndustreeDbRelations = relations(trainingFieldRequirementConfigInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [trainingFieldRequirementConfigInIndustreeDb.locationcode],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	trainingQuestionInIndustreeDb: one(trainingQuestionInIndustreeDb, {
		fields: [trainingFieldRequirementConfigInIndustreeDb.questionId],
		references: [trainingQuestionInIndustreeDb.id]
	}),
}));

export const trainingQuestionInIndustreeDbRelations = relations(trainingQuestionInIndustreeDb, ({many}) => ({
	trainingFieldRequirementConfigInIndustreeDbs: many(trainingFieldRequirementConfigInIndustreeDb),
	trainingQuestionTranslationInIndustreeDbs: many(trainingQuestionTranslationInIndustreeDb),
}));

export const userAddressInIndustreeDbRelations = relations(userAddressInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb_city: one(masterDataInIndustreeDb, {
		fields: [userAddressInIndustreeDb.city],
		references: [masterDataInIndustreeDb.id],
		relationName: "userAddressInIndustreeDb_city_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_country: one(masterDataInIndustreeDb, {
		fields: [userAddressInIndustreeDb.country],
		references: [masterDataInIndustreeDb.id],
		relationName: "userAddressInIndustreeDb_country_masterDataInIndustreeDb_id"
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [userAddressInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userAddressInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [userAddressInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userAddressInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_userAddressType: one(masterDataInIndustreeDb, {
		fields: [userAddressInIndustreeDb.userAddressType],
		references: [masterDataInIndustreeDb.id],
		relationName: "userAddressInIndustreeDb_userAddressType_masterDataInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [userAddressInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userAddressInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [userAddressInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userAddressInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_userMaster: one(userMasterInIndustreeDb, {
		fields: [userAddressInIndustreeDb.userMaster],
		references: [userMasterInIndustreeDb.id],
		relationName: "userAddressInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_state: one(masterDataInIndustreeDb, {
		fields: [userAddressInIndustreeDb.state],
		references: [masterDataInIndustreeDb.descriptionCode],
		relationName: "userAddressInIndustreeDb_state_masterDataInIndustreeDb_descriptionCode"
	}),
	masterDataInIndustreeDb_district: one(masterDataInIndustreeDb, {
		fields: [userAddressInIndustreeDb.district],
		references: [masterDataInIndustreeDb.descriptionCode],
		relationName: "userAddressInIndustreeDb_district_masterDataInIndustreeDb_descriptionCode"
	}),
	masterDataInIndustreeDb_taluk: one(masterDataInIndustreeDb, {
		fields: [userAddressInIndustreeDb.taluk],
		references: [masterDataInIndustreeDb.descriptionCode],
		relationName: "userAddressInIndustreeDb_taluk_masterDataInIndustreeDb_descriptionCode"
	}),
}));

export const trainingInIndustreeDbRelations = relations(trainingInIndustreeDb, ({one, many}) => ({
	assessmentInIndustreeDb: one(assessmentInIndustreeDb, {
		fields: [trainingInIndustreeDb.assessment],
		references: [assessmentInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [trainingInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "trainingInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [trainingInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "trainingInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_currency: one(masterDataInIndustreeDb, {
		fields: [trainingInIndustreeDb.currency],
		references: [masterDataInIndustreeDb.refDataCode],
		relationName: "trainingInIndustreeDb_currency_masterDataInIndustreeDb_refDataCode"
	}),
	masterDataInIndustreeDb_language: one(masterDataInIndustreeDb, {
		fields: [trainingInIndustreeDb.language],
		references: [masterDataInIndustreeDb.refDataCode],
		relationName: "trainingInIndustreeDb_language_masterDataInIndustreeDb_refDataCode"
	}),
	masterDataInIndustreeDb_level: one(masterDataInIndustreeDb, {
		fields: [trainingInIndustreeDb.level],
		references: [masterDataInIndustreeDb.refDataCode],
		relationName: "trainingInIndustreeDb_level_masterDataInIndustreeDb_refDataCode"
	}),
	tenantInIndustreeDb_tenant: one(tenantInIndustreeDb, {
		fields: [trainingInIndustreeDb.tenant],
		references: [tenantInIndustreeDb.id],
		relationName: "trainingInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_trainingType: one(masterDataInIndustreeDb, {
		fields: [trainingInIndustreeDb.trainingType],
		references: [masterDataInIndustreeDb.refDataCode],
		relationName: "trainingInIndustreeDb_trainingType_masterDataInIndustreeDb_refDataCode"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [trainingInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "trainingInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [trainingInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "trainingInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	trainingAttachmentInIndustreeDbs: many(trainingAttachmentInIndustreeDb),
	trainingLinkedEntityInIndustreeDbs: many(trainingLinkedEntityInIndustreeDb),
	trainingBatchInIndustreeDbs: many(trainingBatchInIndustreeDb),
	trainingMetaDataInIndustreeDbs: many(trainingMetaDataInIndustreeDb),
	userFeedbackInIndustreeDbs: many(userFeedbackInIndustreeDb),
}));

export const trainingQuestionTranslationInIndustreeDbRelations = relations(trainingQuestionTranslationInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [trainingQuestionTranslationInIndustreeDb.languageCode],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	trainingQuestionInIndustreeDb: one(trainingQuestionInIndustreeDb, {
		fields: [trainingQuestionTranslationInIndustreeDb.questionId],
		references: [trainingQuestionInIndustreeDb.id]
	}),
}));

export const trainingAttachmentInIndustreeDbRelations = relations(trainingAttachmentInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [trainingAttachmentInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "trainingAttachmentInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [trainingAttachmentInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "trainingAttachmentInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	trainingInIndustreeDb: one(trainingInIndustreeDb, {
		fields: [trainingAttachmentInIndustreeDb.training],
		references: [trainingInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [trainingAttachmentInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "trainingAttachmentInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [trainingAttachmentInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "trainingAttachmentInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
}));

export const userAgricultureInIndustreeDbRelations = relations(userAgricultureInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb_hasLivestock: one(masterDataInIndustreeDb, {
		fields: [userAgricultureInIndustreeDb.hasLivestock],
		references: [masterDataInIndustreeDb.id],
		relationName: "userAgricultureInIndustreeDb_hasLivestock_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_landUnit: one(masterDataInIndustreeDb, {
		fields: [userAgricultureInIndustreeDb.landUnit],
		references: [masterDataInIndustreeDb.id],
		relationName: "userAgricultureInIndustreeDb_landUnit_masterDataInIndustreeDb_id"
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [userAgricultureInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
}));

export const trainingLinkedEntityInIndustreeDbRelations = relations(trainingLinkedEntityInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [trainingLinkedEntityInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "trainingLinkedEntityInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [trainingLinkedEntityInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "trainingLinkedEntityInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	dataClassInIndustreeDb: one(dataClassInIndustreeDb, {
		fields: [trainingLinkedEntityInIndustreeDb.entityType],
		references: [dataClassInIndustreeDb.code]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [trainingLinkedEntityInIndustreeDb.entityValue],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	trainingInIndustreeDb: one(trainingInIndustreeDb, {
		fields: [trainingLinkedEntityInIndustreeDb.training],
		references: [trainingInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [trainingLinkedEntityInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "trainingLinkedEntityInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [trainingLinkedEntityInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "trainingLinkedEntityInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const userBankingInIndustreeDbRelations = relations(userBankingInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [userBankingInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userBankingInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [userBankingInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userBankingInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [userBankingInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userBankingInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [userBankingInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userBankingInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_userid: one(userMasterInIndustreeDb, {
		fields: [userBankingInIndustreeDb.userid],
		references: [userMasterInIndustreeDb.id],
		relationName: "userBankingInIndustreeDb_userid_userMasterInIndustreeDb_id"
	}),
}));

export const userAssetsInIndustreeDbRelations = relations(userAssetsInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb_houseType: one(masterDataInIndustreeDb, {
		fields: [userAssetsInIndustreeDb.houseType],
		references: [masterDataInIndustreeDb.id],
		relationName: "userAssetsInIndustreeDb_houseType_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_housingOwnership: one(masterDataInIndustreeDb, {
		fields: [userAssetsInIndustreeDb.housingOwnership],
		references: [masterDataInIndustreeDb.id],
		relationName: "userAssetsInIndustreeDb_housingOwnership_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_smartphoneAccess: one(masterDataInIndustreeDb, {
		fields: [userAssetsInIndustreeDb.smartphoneAccess],
		references: [masterDataInIndustreeDb.id],
		relationName: "userAssetsInIndustreeDb_smartphoneAccess_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_toiletAccess: one(masterDataInIndustreeDb, {
		fields: [userAssetsInIndustreeDb.toiletAccess],
		references: [masterDataInIndustreeDb.id],
		relationName: "userAssetsInIndustreeDb_toiletAccess_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_toiletType: one(masterDataInIndustreeDb, {
		fields: [userAssetsInIndustreeDb.toiletType],
		references: [masterDataInIndustreeDb.id],
		relationName: "userAssetsInIndustreeDb_toiletType_masterDataInIndustreeDb_id"
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [userAssetsInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
}));

export const userAssignmentListInIndustreeDbRelations = relations(userAssignmentListInIndustreeDb, ({one}) => ({
	gramPanchayatInIndustreeDb: one(gramPanchayatInIndustreeDb, {
		fields: [userAssignmentListInIndustreeDb.panchayat],
		references: [gramPanchayatInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [userAssignmentListInIndustreeDb.userassignment],
		references: [userMasterInIndustreeDb.id]
	}),
	villageMasterInIndustreeDb: one(villageMasterInIndustreeDb, {
		fields: [userAssignmentListInIndustreeDb.village],
		references: [villageMasterInIndustreeDb.id]
	}),
	locationCodesInIndustreeDb: one(locationCodesInIndustreeDb, {
		fields: [userAssignmentListInIndustreeDb.mbt],
		references: [locationCodesInIndustreeDb.mbt]
	}),
	masterDataInIndustreeDb_state: one(masterDataInIndustreeDb, {
		fields: [userAssignmentListInIndustreeDb.state],
		references: [masterDataInIndustreeDb.descriptionCode],
		relationName: "userAssignmentListInIndustreeDb_state_masterDataInIndustreeDb_descriptionCode"
	}),
	masterDataInIndustreeDb_district: one(masterDataInIndustreeDb, {
		fields: [userAssignmentListInIndustreeDb.district],
		references: [masterDataInIndustreeDb.descriptionCode],
		relationName: "userAssignmentListInIndustreeDb_district_masterDataInIndustreeDb_descriptionCode"
	}),
	masterDataInIndustreeDb_block: one(masterDataInIndustreeDb, {
		fields: [userAssignmentListInIndustreeDb.block],
		references: [masterDataInIndustreeDb.descriptionCode],
		relationName: "userAssignmentListInIndustreeDb_block_masterDataInIndustreeDb_descriptionCode"
	}),
}));

export const villageMasterInIndustreeDbRelations = relations(villageMasterInIndustreeDb, ({one, many}) => ({
	userAssignmentListInIndustreeDbs: many(userAssignmentListInIndustreeDb),
	gramPanchayatInIndustreeDb: one(gramPanchayatInIndustreeDb, {
		fields: [villageMasterInIndustreeDb.grampanchayat],
		references: [gramPanchayatInIndustreeDb.id]
	}),
}));

export const userAssignmentInIndustreeDbRelations = relations(userAssignmentInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb_block: one(masterDataInIndustreeDb, {
		fields: [userAssignmentInIndustreeDb.block],
		references: [masterDataInIndustreeDb.id],
		relationName: "userAssignmentInIndustreeDb_block_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_district: one(masterDataInIndustreeDb, {
		fields: [userAssignmentInIndustreeDb.district],
		references: [masterDataInIndustreeDb.id],
		relationName: "userAssignmentInIndustreeDb_district_masterDataInIndustreeDb_id"
	}),
	locationCodesInIndustreeDb: one(locationCodesInIndustreeDb, {
		fields: [userAssignmentInIndustreeDb.mbt],
		references: [locationCodesInIndustreeDb.mbt]
	}),
	gramPanchayatInIndustreeDb: one(gramPanchayatInIndustreeDb, {
		fields: [userAssignmentInIndustreeDb.panchayat],
		references: [gramPanchayatInIndustreeDb.id]
	}),
	masterDataInIndustreeDb_state: one(masterDataInIndustreeDb, {
		fields: [userAssignmentInIndustreeDb.state],
		references: [masterDataInIndustreeDb.id],
		relationName: "userAssignmentInIndustreeDb_state_masterDataInIndustreeDb_id"
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [userAssignmentInIndustreeDb.userid],
		references: [userMasterInIndustreeDb.id]
	}),
}));

export const trainingMetaDataInIndustreeDbRelations = relations(trainingMetaDataInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [trainingMetaDataInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "trainingMetaDataInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [trainingMetaDataInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "trainingMetaDataInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	dataClassInIndustreeDb: one(dataClassInIndustreeDb, {
		fields: [trainingMetaDataInIndustreeDb.entitiType],
		references: [dataClassInIndustreeDb.code]
	}),
	trainingInIndustreeDb: one(trainingInIndustreeDb, {
		fields: [trainingMetaDataInIndustreeDb.training],
		references: [trainingInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [trainingMetaDataInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "trainingMetaDataInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [trainingMetaDataInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "trainingMetaDataInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const userFeedbackInIndustreeDbRelations = relations(userFeedbackInIndustreeDb, ({one}) => ({
	courseInIndustreeDb: one(courseInIndustreeDb, {
		fields: [userFeedbackInIndustreeDb.course],
		references: [courseInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [userFeedbackInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userFeedbackInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [userFeedbackInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userFeedbackInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_tenant: one(tenantInIndustreeDb, {
		fields: [userFeedbackInIndustreeDb.tenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userFeedbackInIndustreeDb_tenant_tenantInIndustreeDb_id"
	}),
	trainingInIndustreeDb: one(trainingInIndustreeDb, {
		fields: [userFeedbackInIndustreeDb.training],
		references: [trainingInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [userFeedbackInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userFeedbackInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [userFeedbackInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userFeedbackInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_userMaster: one(userMasterInIndustreeDb, {
		fields: [userFeedbackInIndustreeDb.userMaster],
		references: [userMasterInIndustreeDb.id],
		relationName: "userFeedbackInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
}));

export const userIdentifierInIndustreeDbRelations = relations(userIdentifierInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [userIdentifierInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userIdentifierInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [userIdentifierInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userIdentifierInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [userIdentifierInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userIdentifierInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [userIdentifierInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userIdentifierInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_userid: one(userMasterInIndustreeDb, {
		fields: [userIdentifierInIndustreeDb.userid],
		references: [userMasterInIndustreeDb.id],
		relationName: "userIdentifierInIndustreeDb_userid_userMasterInIndustreeDb_id"
	}),
}));

export const userIncomeSecurityInIndustreeDbRelations = relations(userIncomeSecurityInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb_individualIncome: one(masterDataInIndustreeDb, {
		fields: [userIncomeSecurityInIndustreeDb.individualIncome],
		references: [masterDataInIndustreeDb.id],
		relationName: "userIncomeSecurityInIndustreeDb_individualIncome_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_isPartOfShg: one(masterDataInIndustreeDb, {
		fields: [userIncomeSecurityInIndustreeDb.isPartOfShg],
		references: [masterDataInIndustreeDb.id],
		relationName: "userIncomeSecurityInIndustreeDb_isPartOfShg_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_rationCardColor: one(masterDataInIndustreeDb, {
		fields: [userIncomeSecurityInIndustreeDb.rationCardColor],
		references: [masterDataInIndustreeDb.id],
		relationName: "userIncomeSecurityInIndustreeDb_rationCardColor_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_totalHouseholdIncome: one(masterDataInIndustreeDb, {
		fields: [userIncomeSecurityInIndustreeDb.totalHouseholdIncome],
		references: [masterDataInIndustreeDb.id],
		relationName: "userIncomeSecurityInIndustreeDb_totalHouseholdIncome_masterDataInIndustreeDb_id"
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [userIncomeSecurityInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
}));

export const userProfessionalHistoryInIndustreeDbRelations = relations(userProfessionalHistoryInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [userProfessionalHistoryInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userProfessionalHistoryInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [userProfessionalHistoryInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userProfessionalHistoryInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_jobsector: one(masterDataInIndustreeDb, {
		fields: [userProfessionalHistoryInIndustreeDb.jobsector],
		references: [masterDataInIndustreeDb.id],
		relationName: "userProfessionalHistoryInIndustreeDb_jobsector_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_reasonforleaving: one(masterDataInIndustreeDb, {
		fields: [userProfessionalHistoryInIndustreeDb.reasonforleaving],
		references: [masterDataInIndustreeDb.id],
		relationName: "userProfessionalHistoryInIndustreeDb_reasonforleaving_masterDataInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [userProfessionalHistoryInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userProfessionalHistoryInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [userProfessionalHistoryInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userProfessionalHistoryInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_userid: one(userMasterInIndustreeDb, {
		fields: [userProfessionalHistoryInIndustreeDb.userid],
		references: [userMasterInIndustreeDb.id],
		relationName: "userProfessionalHistoryInIndustreeDb_userid_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_worktype: one(masterDataInIndustreeDb, {
		fields: [userProfessionalHistoryInIndustreeDb.worktype],
		references: [masterDataInIndustreeDb.id],
		relationName: "userProfessionalHistoryInIndustreeDb_worktype_masterDataInIndustreeDb_id"
	}),
}));

export const userLinkedEntityInIndustreeDbRelations = relations(userLinkedEntityInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [userLinkedEntityInIndustreeDb.userid],
		references: [userMasterInIndustreeDb.id]
	}),
	tenantInIndustreeDb: one(tenantInIndustreeDb, {
		fields: [userLinkedEntityInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id]
	}),
	dataClassInIndustreeDb: one(dataClassInIndustreeDb, {
		fields: [userLinkedEntityInIndustreeDb.entitytype],
		references: [dataClassInIndustreeDb.id]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [userLinkedEntityInIndustreeDb.entityvalue],
		references: [masterDataInIndustreeDb.id]
	}),
}));

export const userProfileInIndustreeDbRelations = relations(userProfileInIndustreeDb, ({one, many}) => ({
	masterDataInIndustreeDb_farmerstatus: one(masterDataInIndustreeDb, {
		fields: [userProfileInIndustreeDb.farmerstatus],
		references: [masterDataInIndustreeDb.refDataCode],
		relationName: "userProfileInIndustreeDb_farmerstatus_masterDataInIndustreeDb_refDataCode"
	}),
	locationCodesInIndustreeDb: one(locationCodesInIndustreeDb, {
		fields: [userProfileInIndustreeDb.location],
		references: [locationCodesInIndustreeDb.id]
	}),
	masterDataInIndustreeDb_mgnregaStatus: one(masterDataInIndustreeDb, {
		fields: [userProfileInIndustreeDb.mgnregaStatus],
		references: [masterDataInIndustreeDb.id],
		relationName: "userProfileInIndustreeDb_mgnregaStatus_masterDataInIndustreeDb_id"
	}),
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [userProfileInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userProfileInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [userProfileInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userProfileInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_disabilitystatus: one(masterDataInIndustreeDb, {
		fields: [userProfileInIndustreeDb.disabilitystatus],
		references: [masterDataInIndustreeDb.id],
		relationName: "userProfileInIndustreeDb_disabilitystatus_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_gender: one(masterDataInIndustreeDb, {
		fields: [userProfileInIndustreeDb.gender],
		references: [masterDataInIndustreeDb.id],
		relationName: "userProfileInIndustreeDb_gender_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_maritialstatus: one(masterDataInIndustreeDb, {
		fields: [userProfileInIndustreeDb.maritialstatus],
		references: [masterDataInIndustreeDb.id],
		relationName: "userProfileInIndustreeDb_maritialstatus_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_orgtype: one(masterDataInIndustreeDb, {
		fields: [userProfileInIndustreeDb.orgtype],
		references: [masterDataInIndustreeDb.id],
		relationName: "userProfileInIndustreeDb_orgtype_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_religion: one(masterDataInIndustreeDb, {
		fields: [userProfileInIndustreeDb.religion],
		references: [masterDataInIndustreeDb.id],
		relationName: "userProfileInIndustreeDb_religion_masterDataInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [userProfileInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userProfileInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [userProfileInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userProfileInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_userid: one(userMasterInIndustreeDb, {
		fields: [userProfileInIndustreeDb.userid],
		references: [userMasterInIndustreeDb.id],
		relationName: "userProfileInIndustreeDb_userid_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_designation: one(masterDataInIndustreeDb, {
		fields: [userProfileInIndustreeDb.designation],
		references: [masterDataInIndustreeDb.id],
		relationName: "userProfileInIndustreeDb_designation_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_department: one(masterDataInIndustreeDb, {
		fields: [userProfileInIndustreeDb.department],
		references: [masterDataInIndustreeDb.id],
		relationName: "userProfileInIndustreeDb_department_masterDataInIndustreeDb_id"
	}),
	crpassignmentInIndustreeDbs_crpid: many(crpassignmentInIndustreeDb, {
		relationName: "crpassignmentInIndustreeDb_crpid_userProfileInIndustreeDb_crpid"
	}),
	crpassignmentInIndustreeDbs_csid: many(crpassignmentInIndustreeDb, {
		relationName: "crpassignmentInIndustreeDb_csid_userProfileInIndustreeDb_crpid"
	}),
}));

export const userRoleMapInIndustreeDbRelations = relations(userRoleMapInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [userRoleMapInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userRoleMapInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [userRoleMapInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userRoleMapInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	roleInIndustreeDb: one(roleInIndustreeDb, {
		fields: [userRoleMapInIndustreeDb.role],
		references: [roleInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [userRoleMapInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userRoleMapInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [userRoleMapInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userRoleMapInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_userMaster: one(userMasterInIndustreeDb, {
		fields: [userRoleMapInIndustreeDb.userMaster],
		references: [userMasterInIndustreeDb.id],
		relationName: "userRoleMapInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
}));

export const userRatingInIndustreeDbRelations = relations(userRatingInIndustreeDb, ({one}) => ({
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [userRatingInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userRatingInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [userRatingInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userRatingInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const villageScopeLinkedEntityInIndustreeDbRelations = relations(villageScopeLinkedEntityInIndustreeDb, ({one}) => ({
	dataClassInIndustreeDb: one(dataClassInIndustreeDb, {
		fields: [villageScopeLinkedEntityInIndustreeDb.entityType],
		references: [dataClassInIndustreeDb.id]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [villageScopeLinkedEntityInIndustreeDb.entityValue],
		references: [masterDataInIndustreeDb.id]
	}),
	locationCodesInIndustreeDb: one(locationCodesInIndustreeDb, {
		fields: [villageScopeLinkedEntityInIndustreeDb.location],
		references: [locationCodesInIndustreeDb.id]
	}),
}));

export const userContentInIndustreeDbRelations = relations(userContentInIndustreeDb, ({one}) => ({
	contentInIndustreeDb: one(contentInIndustreeDb, {
		fields: [userContentInIndustreeDb.content],
		references: [contentInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [userContentInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userContentInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [userContentInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userContentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [userContentInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userContentInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [userContentInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userContentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_userMaster: one(userMasterInIndustreeDb, {
		fields: [userContentInIndustreeDb.userMaster],
		references: [userMasterInIndustreeDb.id],
		relationName: "userContentInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
}));

export const userContactInIndustreeDbRelations = relations(userContactInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [userContactInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userContactInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [userContactInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userContactInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [userContactInIndustreeDb.userContactType],
		references: [masterDataInIndustreeDb.id]
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [userContactInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userContactInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [userContactInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userContactInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_userMaster: one(userMasterInIndustreeDb, {
		fields: [userContactInIndustreeDb.userMaster],
		references: [userMasterInIndustreeDb.id],
		relationName: "userContactInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
}));

export const userEducationInIndustreeDbRelations = relations(userEducationInIndustreeDb, ({one}) => ({
	tenantInIndustreeDb_createdtenant: one(tenantInIndustreeDb, {
		fields: [userEducationInIndustreeDb.createdtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userEducationInIndustreeDb_createdtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createduser: one(userMasterInIndustreeDb, {
		fields: [userEducationInIndustreeDb.createduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userEducationInIndustreeDb_createduser_userMasterInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_education: one(masterDataInIndustreeDb, {
		fields: [userEducationInIndustreeDb.education],
		references: [masterDataInIndustreeDb.id],
		relationName: "userEducationInIndustreeDb_education_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_educationcategory: one(masterDataInIndustreeDb, {
		fields: [userEducationInIndustreeDb.educationcategory],
		references: [masterDataInIndustreeDb.id],
		relationName: "userEducationInIndustreeDb_educationcategory_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_stream: one(masterDataInIndustreeDb, {
		fields: [userEducationInIndustreeDb.stream],
		references: [masterDataInIndustreeDb.id],
		relationName: "userEducationInIndustreeDb_stream_masterDataInIndustreeDb_id"
	}),
	masterDataInIndustreeDb_subject: one(masterDataInIndustreeDb, {
		fields: [userEducationInIndustreeDb.subject],
		references: [masterDataInIndustreeDb.id],
		relationName: "userEducationInIndustreeDb_subject_masterDataInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedtenant: one(tenantInIndustreeDb, {
		fields: [userEducationInIndustreeDb.updatedtenant],
		references: [tenantInIndustreeDb.id],
		relationName: "userEducationInIndustreeDb_updatedtenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updateduser: one(userMasterInIndustreeDb, {
		fields: [userEducationInIndustreeDb.updateduser],
		references: [userMasterInIndustreeDb.id],
		relationName: "userEducationInIndustreeDb_updateduser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_userid: one(userMasterInIndustreeDb, {
		fields: [userEducationInIndustreeDb.userid],
		references: [userMasterInIndustreeDb.id],
		relationName: "userEducationInIndustreeDb_userid_userMasterInIndustreeDb_id"
	}),
}));

export const villageScopingFieldRequirementConfigInIndustreeDbRelations = relations(villageScopingFieldRequirementConfigInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [villageScopingFieldRequirementConfigInIndustreeDb.locationcode],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	villageScopingQuestionInIndustreeDb: one(villageScopingQuestionInIndustreeDb, {
		fields: [villageScopingFieldRequirementConfigInIndustreeDb.questionId],
		references: [villageScopingQuestionInIndustreeDb.id]
	}),
}));

export const villageScopingQuestionInIndustreeDbRelations = relations(villageScopingQuestionInIndustreeDb, ({many}) => ({
	villageScopingFieldRequirementConfigInIndustreeDbs: many(villageScopingFieldRequirementConfigInIndustreeDb),
	villageScopingQuestionTranslationInIndustreeDbs: many(villageScopingQuestionTranslationInIndustreeDb),
}));

export const crpassignmentInIndustreeDbRelations = relations(crpassignmentInIndustreeDb, ({one}) => ({
	userProfileInIndustreeDb_crpid: one(userProfileInIndustreeDb, {
		fields: [crpassignmentInIndustreeDb.crpid],
		references: [userProfileInIndustreeDb.crpid],
		relationName: "crpassignmentInIndustreeDb_crpid_userProfileInIndustreeDb_crpid"
	}),
	userMasterInIndustreeDb_crpuserid: one(userMasterInIndustreeDb, {
		fields: [crpassignmentInIndustreeDb.crpuserid],
		references: [userMasterInIndustreeDb.id],
		relationName: "crpassignmentInIndustreeDb_crpuserid_userMasterInIndustreeDb_id"
	}),
	userProfileInIndustreeDb_csid: one(userProfileInIndustreeDb, {
		fields: [crpassignmentInIndustreeDb.csid],
		references: [userProfileInIndustreeDb.crpid],
		relationName: "crpassignmentInIndustreeDb_csid_userProfileInIndustreeDb_crpid"
	}),
	userMasterInIndustreeDb_csiduserid: one(userMasterInIndustreeDb, {
		fields: [crpassignmentInIndustreeDb.csiduserid],
		references: [userMasterInIndustreeDb.id],
		relationName: "crpassignmentInIndustreeDb_csiduserid_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_farmerid: one(userMasterInIndustreeDb, {
		fields: [crpassignmentInIndustreeDb.farmerid],
		references: [userMasterInIndustreeDb.usersystemid],
		relationName: "crpassignmentInIndustreeDb_farmerid_userMasterInIndustreeDb_usersystemid"
	}),
	userMasterInIndustreeDb_farmeruserid: one(userMasterInIndustreeDb, {
		fields: [crpassignmentInIndustreeDb.farmeruserid],
		references: [userMasterInIndustreeDb.id],
		relationName: "crpassignmentInIndustreeDb_farmeruserid_userMasterInIndustreeDb_id"
	}),
}));

export const villageScopingQuestionTranslationInIndustreeDbRelations = relations(villageScopingQuestionTranslationInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [villageScopingQuestionTranslationInIndustreeDb.languageCode],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	villageScopingQuestionInIndustreeDb: one(villageScopingQuestionInIndustreeDb, {
		fields: [villageScopingQuestionTranslationInIndustreeDb.questionId],
		references: [villageScopingQuestionInIndustreeDb.id]
	}),
}));

export const baselineQuestionTranslationInIndustreeDbRelations = relations(baselineQuestionTranslationInIndustreeDb, ({one}) => ({
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [baselineQuestionTranslationInIndustreeDb.languageCode],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	baselineQuestionInIndustreeDb: one(baselineQuestionInIndustreeDb, {
		fields: [baselineQuestionTranslationInIndustreeDb.questionId],
		references: [baselineQuestionInIndustreeDb.id]
	}),
}));

export const batchAttendanceInIndustreeDbRelations = relations(batchAttendanceInIndustreeDb, ({one}) => ({
	batchSessionInIndustreeDb: one(batchSessionInIndustreeDb, {
		fields: [batchAttendanceInIndustreeDb.batchSession],
		references: [batchSessionInIndustreeDb.id]
	}),
	batchStudentInIndustreeDb: one(batchStudentInIndustreeDb, {
		fields: [batchAttendanceInIndustreeDb.batchStudent],
		references: [batchStudentInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [batchAttendanceInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "batchAttendanceInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [batchAttendanceInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "batchAttendanceInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [batchAttendanceInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "batchAttendanceInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [batchAttendanceInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "batchAttendanceInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const batchStudentInIndustreeDbRelations = relations(batchStudentInIndustreeDb, ({one, many}) => ({
	batchAttendanceInIndustreeDbs: many(batchAttendanceInIndustreeDb),
	trainingBatchInIndustreeDb: one(trainingBatchInIndustreeDb, {
		fields: [batchStudentInIndustreeDb.batch],
		references: [trainingBatchInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [batchStudentInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "batchStudentInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [batchStudentInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "batchStudentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [batchStudentInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "batchStudentInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [batchStudentInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "batchStudentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_userMaster: one(userMasterInIndustreeDb, {
		fields: [batchStudentInIndustreeDb.userMaster],
		references: [userMasterInIndustreeDb.id],
		relationName: "batchStudentInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
}));

export const contentLinkedEntityInIndustreeDbRelations = relations(contentLinkedEntityInIndustreeDb, ({one}) => ({
	contentInIndustreeDb: one(contentInIndustreeDb, {
		fields: [contentLinkedEntityInIndustreeDb.content],
		references: [contentInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [contentLinkedEntityInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "contentLinkedEntityInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [contentLinkedEntityInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "contentLinkedEntityInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	dataClassInIndustreeDb: one(dataClassInIndustreeDb, {
		fields: [contentLinkedEntityInIndustreeDb.entityType],
		references: [dataClassInIndustreeDb.code]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [contentLinkedEntityInIndustreeDb.entityValue],
		references: [masterDataInIndustreeDb.refDataCode]
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [contentLinkedEntityInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "contentLinkedEntityInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [contentLinkedEntityInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "contentLinkedEntityInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const courseAttachmentInIndustreeDbRelations = relations(courseAttachmentInIndustreeDb, ({one}) => ({
	courseInIndustreeDb: one(courseInIndustreeDb, {
		fields: [courseAttachmentInIndustreeDb.course],
		references: [courseInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [courseAttachmentInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "courseAttachmentInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [courseAttachmentInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "courseAttachmentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [courseAttachmentInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "courseAttachmentInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [courseAttachmentInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "courseAttachmentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
}));

export const courseEnrollmentInIndustreeDbRelations = relations(courseEnrollmentInIndustreeDb, ({one}) => ({
	courseInIndustreeDb: one(courseInIndustreeDb, {
		fields: [courseEnrollmentInIndustreeDb.course],
		references: [courseInIndustreeDb.id]
	}),
	tenantInIndustreeDb_createdTenant: one(tenantInIndustreeDb, {
		fields: [courseEnrollmentInIndustreeDb.createdTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "courseEnrollmentInIndustreeDb_createdTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_createdUser: one(userMasterInIndustreeDb, {
		fields: [courseEnrollmentInIndustreeDb.createdUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "courseEnrollmentInIndustreeDb_createdUser_userMasterInIndustreeDb_id"
	}),
	tenantInIndustreeDb_updatedTenant: one(tenantInIndustreeDb, {
		fields: [courseEnrollmentInIndustreeDb.updatedTenant],
		references: [tenantInIndustreeDb.id],
		relationName: "courseEnrollmentInIndustreeDb_updatedTenant_tenantInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_updatedUser: one(userMasterInIndustreeDb, {
		fields: [courseEnrollmentInIndustreeDb.updatedUser],
		references: [userMasterInIndustreeDb.id],
		relationName: "courseEnrollmentInIndustreeDb_updatedUser_userMasterInIndustreeDb_id"
	}),
	userMasterInIndustreeDb_userMaster: one(userMasterInIndustreeDb, {
		fields: [courseEnrollmentInIndustreeDb.userMaster],
		references: [userMasterInIndustreeDb.id],
		relationName: "courseEnrollmentInIndustreeDb_userMaster_userMasterInIndustreeDb_id"
	}),
}));

export const farmerDairyConditionalResponseInIndustreeDbRelations = relations(farmerDairyConditionalResponseInIndustreeDb, ({one}) => ({
	farmerDairyQuestionInIndustreeDb: one(farmerDairyQuestionInIndustreeDb, {
		fields: [farmerDairyConditionalResponseInIndustreeDb.questionId],
		references: [farmerDairyQuestionInIndustreeDb.id]
	}),
	masterDataInIndustreeDb: one(masterDataInIndustreeDb, {
		fields: [farmerDairyConditionalResponseInIndustreeDb.responseOption],
		references: [masterDataInIndustreeDb.id]
	}),
	userMasterInIndustreeDb: one(userMasterInIndustreeDb, {
		fields: [farmerDairyConditionalResponseInIndustreeDb.userId],
		references: [userMasterInIndustreeDb.id]
	}),
}));

export const mobilizationMeetingDetailsInIndustreeDbRelations = relations(mobilizationMeetingDetailsInIndustreeDb, ({one}) => ({
	locationCodesInIndustreeDb: one(locationCodesInIndustreeDb, {
		fields: [mobilizationMeetingDetailsInIndustreeDb.location],
		references: [locationCodesInIndustreeDb.id]
	}),
}));