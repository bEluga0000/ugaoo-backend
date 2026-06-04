import ExcelJS from 'exceljs';
import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { sendSuccess } from '@/utils/response';
import { ReportQuerySchema } from '@/types/schemas/reports/common';
import { getLandAssessmentReport, getLandAssessmentReportWeb } from '@/models/reports/landAssessmentReport';
import type { Partial as ExcelColumn } from 'exceljs';

const BASE_COLUMNS: Partial<ExcelJS.Column>[] = [
  { header: 'Submitted By ID',                                              key: 'submittedSystemID',           width: 20 },
  { header: 'Submitted By',                                                 key: 'submittedBy',                 width: 20 },
  { header: 'Created Date',                                                 key: 'createddate',                 width: 15 },
  { header: 'Farmer ID',                                                    key: 'user_code',                   width: 15 },
  { header: 'Farmer Name',                                                  key: 'user_name',                   width: 25 },
  { header: 'Farmer Active',                                                key: 'user_active',                 width: 10 },
  { header: 'Gender',                                                       key: 'gender',                      width: 10 },
  { header: 'State',                                                        key: 'state',                       width: 20 },
  { header: 'District',                                                     key: 'district',                    width: 20 },
  { header: 'Block',                                                        key: 'block',                       width: 20 },
  { header: 'MBT',                                                          key: 'mbt',                         width: 15 },
  { header: 'Panchayat',                                                    key: 'panchayat',                   width: 20 },
  { header: 'Village',                                                      key: 'village',                     width: 20 },
  { header: 'Project',                                                      key: 'project',                     width: 25 },
  { header: 'Plot Name',                                                    key: 'plotName',                    width: 20 },
  { header: 'Do you belong to Village Organisation?',                       key: 'villageOrgStratus',           width: 20 },
  { header: 'Name of the village organisation',                             key: 'villageName',                 width: 20 },
  { header: 'Topography',                                                   key: 'topography',                  width: 20 },
  { header: 'Landform',                                                     key: 'landform',                    width: 20 },
  { header: 'Soil Type',                                                    key: 'soil_type',                   width: 20 },
  { header: 'Soil Color',                                                   key: 'soil_color',                  width: 20 },
  { header: 'Soil Condition',                                               key: 'soil_condition',              width: 20 },
  { header: 'Irrigation facility available?',                               key: 'irrigation_available',        width: 20 },
  { header: 'Type of land ownership',                                       key: 'landOwnershipType',           width: 25 },
  { header: 'Type of Land Unit',                                            key: 'plantationLandUnit',          width: 25 },
  { header: 'How much land is selected for bamboo plantation?',             key: 'howMuchPlantationLandSelected', width: 25 },
  { header: 'Type of land selected for plantation?',                        key: 'landType',                    width: 25 },
  { header: 'Distance b/n land and home (km)',                              key: 'distance_to_home',            width: 20 },
  { header: 'Owner of Land-as per Aadhaar Card',                           key: 'landholder_name',             width: 25 },
  { header: 'Relationship with Land Owner',                                 key: 'farmer_landholder_relationship', width: 30 },
  { header: 'Land Survey Number',                                           key: 'land_survey_number',          width: 20 },
  { header: 'Land Area(Acres)',                                             key: 'land_area_acres',             width: 15 },
  { header: 'GeoFence',                                                     key: 'geo_fence',                   width: 20 },
  { header: 'GeoLocation',                                                  key: 'location',                    width: 25 },
  { header: 'Altitude',                                                     key: 'altitude',                    width: 15 },
  { header: 'Land Photo',                                                   key: 'land_photo_url',              width: 30 },
  { header: 'Total Score',                                                  key: 'total_score',                 width: 15 },
  { header: 'Is Land Suitable for Bamboo',                                  key: 'suitable_for_bamboo',         width: 20 },
  { header: 'Remarks',                                                      key: 'remarks',                     width: 30 },
];

export function createLandAssessmentReportRoutes(): Router {
  const router = Router();

  router.get('/web', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ReportQuerySchema.parse(req.query);
      const data = await getLandAssessmentReportWeb(db, input, req.userInfo);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  router.get('/excel', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ReportQuerySchema.parse(req.query);
      const rows = await getLandAssessmentReport(db, input, req.userInfo, { paginate: false });

      const filename = `Land_Assessment_Report_${new Date().toISOString().split('T')[0]}.xlsx`;
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

      const workbook = new ExcelJS.stream.xlsx.WorkbookWriter({ stream: res });
      const sheet = workbook.addWorksheet('Land Assessment Report');
      sheet.columns = BASE_COLUMNS;

      for (const row of rows) {
        sheet.addRow(row).commit();
      }
      await sheet.commit();
      await workbook.commit();
    } catch (err) { next(err); }
  });

  router.get('/', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ReportQuerySchema.parse(req.query);
      const data = await getLandAssessmentReport(db, input, req.userInfo);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  return router;
}
