import { z } from 'zod';

// ── Shared sub-schemas ──────────────────────────────────────────────────────

const otherTextSchema = z.object({
  id: z.string().optional(),
  questionId: z.string(),
  response: z.string(),
  plotid: z.string().optional().nullable(),
});

const multiSelectValueSchema = z.object({
  entityType: z.string(),
  entityValue: z.string(),
  section: z.string().optional(),
  plotid: z.string().optional().nullable(),
});

// ── Common ──────────────────────────────────────────────────────────────────

export const candidateGetSchema = z.object({
  candidateId: z.string().min(1),
});
export type CandidateGetInput = z.infer<typeof candidateGetSchema>;

export const plotGetSchema = candidateGetSchema.extend({
  plotId: z.string().min(1),
});
export type PlotGetInput = z.infer<typeof plotGetSchema>;

// ── Update schemas ──────────────────────────────────────────────────────────

export const updateAssetsSchema = z.object({
  candidateId: z.string().min(1),
  smartPhone: z.string().optional().nullable(),
  toiletAccess: z.string().optional().nullable(),
  toiletType: z.string().optional().nullable(),
  houseType: z.string().optional().nullable(),
  houseOwnedBy: z.string().optional().nullable(),
  otherTexts: z.array(otherTextSchema).optional(),
  addNewMultiSelect: z.array(multiSelectValueSchema).optional(),
  inactiveMultiSelect: z.array(z.string()).optional(),
  activeMultiSelect: z.array(z.string()).optional(),
});
export type UpdateAssetsInput = z.infer<typeof updateAssetsSchema>;

export const updateIncomeSchema = z.object({
  candidateId: z.string().min(1),
  anySelfGroup: z.string().optional().nullable(),
  selfGroupName: z.string().optional().nullable(),
  numberOfFamilyNumbers: z.string().optional().nullable(),
  income: z.string().optional().nullable(),
  individualSource: z.string().optional().nullable(),
  rationCardColor: z.string().optional().nullable(),
  addNewMultiSelect: z.array(multiSelectValueSchema).optional(),
  inactiveMultiSelect: z.array(z.string()).optional(),
  activeMultiSelect: z.array(z.string()).optional(),
});
export type UpdateIncomeInput = z.infer<typeof updateIncomeSchema>;

export const updateLocationSchema = z.object({
  candidateId: z.string().min(1),
  education: z.string().optional().nullable(),
  caste: z.string().optional().nullable(),
  baselineMonth: z.string().optional().nullable(),
  dob: z.string().optional().nullable(),
  age: z.number().optional().nullable(),
  mgnregaStatus: z.string().optional().nullable(),
});
export type UpdateLocationInput = z.infer<typeof updateLocationSchema>;

export const updateAgricultureSchema = z.object({
  candidateId: z.string().min(1),
  landUnit: z.string().optional().nullable(),
  totalAgricultureLandHolding: z.string().optional().nullable(),
  totalBarrenLand: z.string().optional().nullable(),
  accessToLiveStack: z.string().optional().nullable(),
  otherTexts: z.array(otherTextSchema).optional(),
  addNewMultiSelect: z.array(multiSelectValueSchema).optional(),
  inactiveMultiSelect: z.array(z.string()).optional(),
  activeMultiSelect: z.array(z.string()).optional(),
});
export type UpdateAgricultureInput = z.infer<typeof updateAgricultureSchema>;

export const updatePlotSchema = z.object({
  candidateId: z.string().min(1),
  userPlotId: z.string().optional().nullable(),
  landtype: z.string().optional().nullable(),
  previouslyCultivated: z.string().optional().nullable(),
  previouslyCultivatedCropDetails: z.string().optional().nullable(),
  distance: z.string().optional().nullable(),
  ownerShip: z.string().optional().nullable(),
  relationWithOwner: z.string().optional().nullable(),
  landSurveyNumber: z.string().optional().nullable(),
  plotName: z.string().optional().nullable(),
  geolocation: z.string().optional().nullable(),
  typeOfLandOwnerShip: z.string().optional().nullable(),
  numberOfBambooSaplingToPlant: z.number().optional().nullable(),
  numberOfBambooSpalingsPlannedToPlant: z.string().optional().nullable(),
  seasonPlanToPlant: z.string().optional().nullable(),
  otherTexts: z.array(otherTextSchema).optional(),
  addNewMultiSelect: z.array(multiSelectValueSchema).optional(),
  inactiveMultiSelect: z.array(z.string()).optional(),
  activeMultiSelect: z.array(z.string()).optional(),
});
export type UpdatePlotInput = z.infer<typeof updatePlotSchema>;

export const updateBankingSchema = z.object({
  candidateId: z.string().min(1),
  accountHolderName: z.string().optional().nullable(),
  bankName: z.string().optional().nullable(),
  accountNumber: z.string().optional().nullable(),
  branch: z.string().optional().nullable(),
  ifscCode: z.string().optional().nullable(),
  passbookPhoto: z.string().optional().nullable(),
});
export type UpdateBankingInput = z.infer<typeof updateBankingSchema>;

export const updateDocumentsSchema = z.object({
  candidateId: z.string().min(1),
  document: z.array(
    z.object({
      docType: z.string(),
      docNumber: z.string(),
      docLink: z.string().optional().nullable(),
    }),
  ),
});
export type UpdateDocumentsInput = z.infer<typeof updateDocumentsSchema>;

// ── Farmer list ─────────────────────────────────────────────────────────────

export const baselineFarmerListSchema = z.object({
  state: z.string().optional(),
  district: z.string().optional(),
  block: z.string().optional(),
  mbt: z.string().optional(),
  panchayath: z.string().optional(),
  village: z.string().optional(),
  gender: z.string().optional(),
});
export type BaselineFarmerListInput = z.infer<typeof baselineFarmerListSchema>;

// ── Bulk update ─────────────────────────────────────────────────────────────

const bulkUpdateRowSchema = z.object({
  __rowNumber: z.number(),
  __uiStatus: z.string().optional(),
  __uiError: z.string().optional().nullable(),
  farmerId: z.string(),
  farmerName: z.string().optional().nullable(),
  baselineMonth: z.string().optional().nullable(),
  dob: z.string().optional().nullable(),
  caste: z.string().optional().nullable(),
  status: z.boolean().optional(),
  phone: z.string().optional().nullable(),
  panchayath: z.string().optional().nullable(),
  village: z.string().optional().nullable(),
  education: z.string().optional().nullable(),
  smartphoneAccess: z.string().optional().nullable(),
  toiletAccess: z.string().optional().nullable(),
  toiletType: z.string().optional().nullable(),
  houseOwnedBy: z.string().optional().nullable(),
  houseType: z.string().optional().nullable(),
  partOfAnyShg: z.string().optional().nullable(),
  shgInstiution: z.string().optional().nullable(),
  numberOfFamilyMembers: z.number().optional().nullable(),
  totalHouseHoldIncome: z.string().optional().nullable(),
  individualFarmerIncome: z.string().optional().nullable(),
  rationCardColor: z.string().optional().nullable(),
  landUnit: z.string().optional().nullable(),
  agricultureLand: z.number().optional().nullable(),
  barrenLand: z.number().optional().nullable(),
  haveLiveStock: z.string().optional().nullable(),
  aadharNumber: z.string().optional().nullable(),
  mgnregaCardNumber: z.string().optional().nullable(),
  bankaccounholdername: z.string().optional().nullable(),
  bankName: z.string().optional().nullable(),
  bankAccountNumber: z.string().optional().nullable(),
  ifscCode: z.string().optional().nullable(),
  branchName: z.string().optional().nullable(),
  plotName: z.string().optional().nullable(),
  typeOfLand: z.string().optional().nullable(),
  previouslyCultivated: z.string().optional().nullable(),
  previousCropsDetails: z.string().optional().nullable(),
  distanceBWLandAndHome: z.string().optional().nullable(),
  ownerOfLandAsPerAdhaarCard: z.string().optional().nullable(),
  relationWithLandOwner: z.string().optional().nullable(),
  landSurveyNumber: z.string().optional().nullable(),
  typeOfLandOwnership: z.string().optional().nullable(),
  otherFetilizerUsed: z.string().optional().nullable(),
  otherPesticideUsed: z.string().optional().nullable(),
  otherLiveStock: z.string().optional().nullable(),
  sourceOfIncome: z.array(multiSelectValueSchema).optional(),
  householdAssests: z.array(multiSelectValueSchema).optional(),
  fuelType: z.array(multiSelectValueSchema).optional(),
  sourceOfDrinkingWater: z.array(multiSelectValueSchema).optional(),
  typesOfLiveStock: z.array(multiSelectValueSchema).optional(),
  majorlyCultivatedCrops: z.array(multiSelectValueSchema).optional(),
  cerealsGrainsCrops: z.array(multiSelectValueSchema).optional(),
  pulsesLegumesCrops: z.array(multiSelectValueSchema).optional(),
  milletCrops: z.array(multiSelectValueSchema).optional(),
  oilSeedsCrops: z.array(multiSelectValueSchema).optional(),
  fruitsCrops: z.array(multiSelectValueSchema).optional(),
  vegetableCrops: z.array(multiSelectValueSchema).optional(),
  cashCrops: z.array(multiSelectValueSchema).optional(),
  spicesCrops: z.array(multiSelectValueSchema).optional(),
  plantationCrops: z.array(multiSelectValueSchema).optional(),
  machinesToolsUsedForAgriculture: z.array(multiSelectValueSchema).optional(),
  previousCropsDetailsMulti: z.array(multiSelectValueSchema).optional(),
  typesOfFetilizerUsed: z.array(multiSelectValueSchema).optional(),
  chemicalFetilizers: z.array(multiSelectValueSchema).optional(),
  organicManureFertilizers: z.array(multiSelectValueSchema).optional(),
  typesOfPesticiedsUsedForAgriculture: z.array(multiSelectValueSchema).optional(),
  checmicalPesticides: z.array(multiSelectValueSchema).optional(),
  botanicalPesticides: z.array(multiSelectValueSchema).optional(),
});
export type BulkUpdateRow = z.infer<typeof bulkUpdateRowSchema>;

export const bulkUpdateSchema = z.object({
  rows: z.array(bulkUpdateRowSchema),
});
export type BulkUpdateInput = z.infer<typeof bulkUpdateSchema>;

export const deletePlotSchema = z.object({ id: z.string().min(1) });
