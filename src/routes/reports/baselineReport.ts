import ExcelJS from 'exceljs';
import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { sendSuccess } from '@/utils/response';
import { BaselineReportQuerySchema } from '@/types/schemas/reports/baselineReport';
import { getBaselineReport, getBaselineReportWeb } from '@/models/reports/baselineReport';

// Column definitions — keys must match BASE_SELECT / ADMIN_EXTRA field names
const BASE_COLUMNS: Partial<ExcelJS.Column>[] = [
  { header: 'Submitted By ID',                                          key: 'submittedSystemID',                       width: 20 },
  { header: 'Submitted By',                                             key: 'submittedBy',                             width: 20 },
  { header: 'Created Date',                                             key: 'createddate',                             width: 15 },
  { header: 'Farmer ID',                                                key: 'user_code',                               width: 15 },
  { header: 'Farmer Name',                                              key: 'user_name',                               width: 25 },
  { header: 'Farmer Name(Transliterate)',                               key: 'first_name_translitrated',                width: 25 },
  { header: 'Farmer Active',                                            key: 'user_active',                             width: 10 },
  { header: 'Contact No',                                               key: 'contactNo',                               width: 15 },
  { header: 'Gender',                                                   key: 'gender',                                  width: 10 },
  { header: 'Date of Birth',                                            key: 'dateOfBirth',                             width: 15 },
  { header: 'Age',                                                      key: 'age',                                     width: 10 },
  { header: 'Baseline Month',                                           key: 'baselineMonth',                           width: 15 },
  { header: 'Project',                                                  key: 'project',                                 width: 25 },
  { header: 'State',                                                    key: 'state',                                   width: 20 },
  { header: 'District',                                                 key: 'district',                                width: 20 },
  { header: 'Block',                                                    key: 'block',                                   width: 20 },
  { header: 'MBT',                                                      key: 'mbt',                                     width: 15 },
  { header: 'Panchayat',                                                key: 'panchayat',                               width: 20 },
  { header: 'Village',                                                  key: 'village',                                 width: 20 },
  { header: 'Caste',                                                    key: 'caste',                                   width: 15 },
  { header: 'Education',                                                key: 'education',                               width: 25 },
  { header: 'Have MGNREGA/Job Card ID',                                 key: 'mgnregaStatus',                           width: 15 },
  { header: 'Smartphone Access',                                        key: 'smartphoneAccess',                        width: 15 },
  { header: 'Toilet Access',                                            key: 'toiletAccess',                            width: 15 },
  { header: 'Toilet Type',                                              key: 'toiletType',                              width: 15 },
  { header: 'Source of Drinking Water',                                 key: 'assests_Drinking_Water_Source',           width: 25 },
  { header: 'Fuel Type',                                                key: 'assests_Cooking_Fuel_Type',               width: 25 },
  { header: 'Household Assets',                                         key: 'assests_Household_Assets',                width: 30 },
  { header: 'House Owned By',                                           key: 'housingOwnership',                        width: 20 },
  { header: 'House Type',                                               key: 'houseType',                               width: 15 },
  { header: 'Part of any SHG ?',                                        key: 'isPartOfShg',                             width: 15 },
  { header: 'SHG Institution',                                          key: 'shgInstitution',                          width: 20 },
  { header: 'SHG Institution(Transliterate)',                           key: 'shg_institution_translitrated',           width: 20 },
  { header: 'Number of Family Members',                                 key: 'totalFamilyMembers',                      width: 15 },
  { header: 'Total Household Income',                                   key: 'totalHouseholdIncome',                    width: 25 },
  { header: 'Individual Income',                                        key: 'individualIncome',                        width: 20 },
  { header: 'Sources of Income',                                        key: 'income_Income_Source',                    width: 30 },
  { header: 'Ration Card Color',                                        key: 'rationCardColor',                         width: 15 },
  { header: 'Land Unit',                                                key: 'landUnit',                                width: 15 },
  { header: 'Agricultural Land',                                        key: 'agriLand',                                width: 15 },
  { header: 'Barren Land',                                              key: 'barrenLand',                              width: 15 },
  { header: 'Total Land',                                               key: 'totalLand',                               width: 15 },
  { header: 'Have Livestock?',                                          key: 'hasLivestock',                            width: 15 },
  { header: 'Type of Livestock',                                        key: 'agriculture_Livestock_Type',              width: 25 },
  { header: 'Majorly Cultivated Crops',                                 key: 'agriculture_Major_Crops',                 width: 30 },
  { header: 'Cereals/Grains Crops',                                     key: 'agriculture_Crops_Cereals_Grains',        width: 25 },
  { header: 'Pulses/Legumes Crops',                                     key: 'agriculture_Crops_Pulses_Legumes',        width: 25 },
  { header: 'Millets Crops',                                            key: 'agriculture_Crops_Millets',               width: 20 },
  { header: 'Oilseeds Crops',                                           key: 'agriculture_Crops_Oilseeds',              width: 20 },
  { header: 'Fruits Crops',                                             key: 'agriculture_Crops_Fruits',                width: 20 },
  { header: 'Vegetables Crops',                                         key: 'agriculture_Crops_Vegetables',            width: 20 },
  { header: 'Cash Crops',                                               key: 'agriculture_Crops_Cash',                  width: 20 },
  { header: 'Spices Crops',                                             key: 'agriculture_Crops_Spices',                width: 20 },
  { header: 'Plantation Crops',                                         key: 'agriculture_Crops_Plantation',            width: 25 },
  { header: 'Machines/Tools used for agriculture',                      key: 'agriculture_Agriculture_Machinery_Tools', width: 30 },
  { header: 'Type of Land',                                             key: 'landType',                                width: 25 },
  { header: 'Previously Cultivated?',                                   key: 'previousCropCultivation',                 width: 25 },
  { header: 'Previous Crop Details',                                    key: 'previousCropDetails',                     width: 25 },
  { header: 'Previous Crop Details(Transliterate)',                     key: 'previous_cultivated_crop_translitrated',  width: 25 },
  { header: 'Type of Fertilizers used?',                                key: 'plot_Agriculture_Fertilizer_Type',        width: 25 },
  { header: 'Chemical Fertilizers',                                     key: 'plot_Fertilizer_Chemical',                width: 25 },
  { header: 'Organic Manure Fertilizers',                               key: 'plot_Fertilizer_Organic_Manure',          width: 25 },
  { header: 'Other Fertilizers Used',                                   key: 'other_fertilizer_used',                   width: 25 },
  { header: 'Other Fertilizers Used(Transliterate)',                    key: 'other_fertilizer_used_translitrated',     width: 25 },
  { header: 'Type of pesticides used for agriculture',                  key: 'plot_Agriculture_Pesticide_Type',         width: 25 },
  { header: 'Chemical Pesticides',                                      key: 'plot_Pesticide_Chemical',                 width: 25 },
  { header: 'Botanical Extracts Pesticides',                            key: 'plot_Pesticide_Botanical',                width: 25 },
  { header: 'Other Pesticides Used',                                    key: 'other_pesticides_used',                   width: 25 },
  { header: 'Other Pesticides Used(Transliterate)',                     key: 'other_pesticides_used_translitrated',     width: 25 },
  { header: 'Distance b/n land and home (km)',                          key: 'distanceFromHome',                        width: 20 },
  { header: 'Owner of Land-as per Aadhaar Card',                        key: 'landholderNameAadhar',                    width: 25 },
  { header: 'Owner of Land-as per Aadhaar Card(Transliterate)',         key: 'land_ownership_translitrated',            width: 25 },
  { header: 'Relationship with Land Owner',                             key: 'relationshipWithLandholder',              width: 25 },
  { header: 'Land Survey Number',                                       key: 'landSurveyNumber',                        width: 20 },
  { header: 'GeoLocation',                                              key: 'geoLocation',                             width: 25 },
  { header: 'Plot Name',                                                key: 'plotName',                                width: 20 },
  { header: 'Bank Account Number',                                      key: 'bankacc',                                 width: 20 },
  { header: 'Bank Name',                                                key: 'bank',                                    width: 25 },
  { header: 'Bank Name(Transliterate)',                                  key: 'bank_name_translitrated',                 width: 25 },
  { header: 'Bank Account Holder Name (as in Passbook)',                key: 'accname',                                 width: 25 },
  { header: 'Bank Account Holder Name (as in Passbook)(Transliterate)', key: 'account_holder_name_tanslitrated',        width: 25 },
  { header: 'Branch Name',                                              key: 'branch',                                  width: 20 },
  { header: 'Branch Name(Transliterate)',                               key: 'branch_name_translitrated',               width: 20 },
  { header: 'IFSC Code',                                                key: 'brcode',                                  width: 15 },
  { header: 'Bank Passbook Photo',                                      key: 'passbookPhoto',                           width: 20 },
  { header: 'Aadhaar Number',                                           key: 'aadhaarIdentifierNumbers',                width: 20 },
  { header: 'Aadhaar Photo',                                            key: 'aadhaar_attachment',                      width: 25 },
  { header: 'Ration Card Number',                                       key: 'rationcard_identifiernumbers',            width: 20 },
  { header: 'Ration Card Photo',                                        key: 'rationcard_attachment',                   width: 25 },
  { header: 'MGNREGA/Job Card ID Number',                               key: 'MGNREGA_identifiernumbers',               width: 20 },
  { header: 'MGNREGA/Job Card ID Photo',                                key: 'MGNREGA_attachment',                      width: 25 },
];

const ADMIN_EXTRA_COLUMNS: Partial<ExcelJS.Column>[] = [
  { header: 'Last Updated By (Basic Details)',    key: 'basic_details_last_updated_by',   width: 25 },
  { header: 'Last Updated Date (Basic Details)',  key: 'basic_details_last_updated_date', width: 25 },
  { header: 'Last Updated By (Assets)',           key: 'assets_last_updated_by',          width: 25 },
  { header: 'Last Updated Date (Assets)',         key: 'assets_last_updated_date',        width: 25 },
  { header: 'Last Updated By (Income)',           key: 'income_last_updated_by',          width: 25 },
  { header: 'Last Updated Date (Income)',         key: 'income_last_updated_date',        width: 25 },
  { header: 'Last Updated By (Agriculture)',      key: 'aggriculture_last_updated_by',    width: 25 },
  { header: 'Last Updated Date (Agriculture)',    key: 'aggriculture_last_updated_date',  width: 25 },
  { header: 'Last Updated By (Plot)',             key: 'plot_last_updated_by',            width: 25 },
  { header: 'Last Updated Date (Plot)',           key: 'plot_last_updated_date',          width: 25 },
  { header: 'Last Updated By (Banking)',          key: 'bank_last_updated_by',            width: 25 },
  { header: 'Last Updated Date (Banking)',        key: 'bank_last_updated_date',          width: 25 },
];

export function createBaselineReportRoutes(): Router {
  const router = Router();

  // ── Summary — only the fields the web table needs (fast) ──
  router.get('/web', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = BaselineReportQuerySchema.parse(req.query);
      const data = await getBaselineReportWeb(db, input, req.userInfo!);
      sendSuccess(res, data);
    } catch (err) {
      next(err);
    }
  });

  // ── Excel download — streams all columns as .xlsx ─────────
  router.get('/excel', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = BaselineReportQuerySchema.parse(req.query);

      // Fetch all matching rows (no pagination)
      const rows = await getBaselineReport(db, input, req.userInfo!, { paginate: false });

      const filename = `Baseline_Report_${new Date().toISOString().split('T')[0]}.xlsx`;
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

      // Determine columns based on role (admin gets audit columns appended)
      const isAdmin = (req.userInfo as any).role?.name === 'Admin' ||
        !req.userInfo!.designation;
      const columns = isAdmin
        ? [...BASE_COLUMNS, ...ADMIN_EXTRA_COLUMNS]
        : BASE_COLUMNS;

      // Stream directly to the response
      const workbook = new ExcelJS.stream.xlsx.WorkbookWriter({ stream: res });
      const sheet = workbook.addWorksheet('Baseline Report');
      sheet.columns = columns;

      for (const row of rows) {
        sheet.addRow(row).commit();
      }

      await sheet.commit();
      await workbook.commit();
    } catch (err) {
      next(err);
    }
  });

  // ── Full JSON — all columns (kept for internal use) ───────
  router.get('/', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = BaselineReportQuerySchema.parse(req.query);
      const data = await getBaselineReport(db, input, req.userInfo!);
      sendSuccess(res, data);
    } catch (err) {
      next(err);
    }
  });

  return router;
}
