import ExcelJS from 'exceljs';
import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { sendSuccess } from '@/utils/response';
import { ReportQuerySchema } from '@/types/schemas/reports/common';
import { getSoilTestReport, getSoilTestReportWeb } from '@/models/reports/soilTestReport';

const COLUMNS: Partial<ExcelJS.Column>[] = [
  { header: 'Submitted By ID',                   key: 'submittedSystemID',              width: 20 },
  { header: 'Submitted By',                       key: 'submittedBy',                    width: 20 },
  { header: 'Created Date',                       key: 'createddate',                    width: 15 },
  { header: 'Farmer ID',                          key: 'user_code',                      width: 15 },
  { header: 'Farmer Name',                        key: 'user_name',                      width: 25 },
  { header: 'Farmer Active',                      key: 'user_active',                    width: 10 },
  { header: 'State',                              key: 'state',                          width: 20 },
  { header: 'District',                           key: 'district',                       width: 20 },
  { header: 'Block',                              key: 'block',                          width: 20 },
  { header: 'MBT',                                key: 'mbt',                            width: 15 },
  { header: 'Panchayat',                          key: 'panchayat',                      width: 20 },
  { header: 'Village',                            key: 'village',                        width: 20 },
  { header: 'Plot Name',                          key: 'plotName',                       width: 20 },
  { header: 'Land Survey Number',                 key: 'report_land_survey_number',      width: 20 },
  { header: 'Above Ground Biomass',               key: 'above_ground_biomass',           width: 20 },
  { header: 'Below Ground Biomass',               key: 'below_ground_biomass',           width: 20 },
  { header: 'Soil Organic Carbon (Long-term)',    key: 'soil_organic_carbon_longterm',   width: 25 },
  { header: 'Net Primary Productivity',           key: 'net_primary_productivity',       width: 25 },
  { header: 'pH Level',                           key: 'ph_level',                       width: 15 },
  { header: 'Soil Moisture',                      key: 'soil_moisture',                  width: 15 },
  { header: 'Organic Matter',                     key: 'organic_matter',                 width: 15 },
  { header: 'Nitrogen',                           key: 'nitrogen',                       width: 15 },
  { header: 'Phosphorous',                        key: 'phosphorous',                    width: 15 },
  { header: 'Potassium',                          key: 'potassium',                      width: 15 },
  { header: 'SOC',                                key: 'soc',                            width: 15 },
  { header: 'Soil Test Report Photo',             key: 'soil_test_report_photo',         width: 30 },
];

export function createSoilTestReportRoutes(): Router {
  const router = Router();

  router.get('/web', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ReportQuerySchema.parse(req.query);
      const data = await getSoilTestReportWeb(db, input, req.userInfo!);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  router.get('/excel', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ReportQuerySchema.parse(req.query);
      const rows = await getSoilTestReport(db, input, req.userInfo!, { paginate: false });

      const filename = `Soil_Test_Report_${new Date().toISOString().split('T')[0]}.xlsx`;
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

      const workbook = new ExcelJS.stream.xlsx.WorkbookWriter({ stream: res });
      const sheet = workbook.addWorksheet('Soil Test Report');
      sheet.columns = COLUMNS;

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
      const data = await getSoilTestReport(db, input, req.userInfo!);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  return router;
}
