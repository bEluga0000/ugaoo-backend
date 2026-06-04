import ExcelJS from 'exceljs';
import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { sendSuccess } from '@/utils/response';
import { ReportQuerySchema } from '@/types/schemas/reports/common';
import { getSoilSampleReport, getSoilSampleReportWeb } from '@/models/reports/soilSampleReport';

const COLUMNS: Partial<ExcelJS.Column>[] = [
  { header: 'Submitted By ID',          key: 'submittedSystemID',         width: 20 },
  { header: 'Submitted By',             key: 'submittedBy',               width: 20 },
  { header: 'Created Date',             key: 'createddate',               width: 15 },
  { header: 'Farmer ID',                key: 'user_code',                 width: 15 },
  { header: 'Farmer Name',              key: 'user_name',                 width: 25 },
  { header: 'Farmer Active',            key: 'user_active',               width: 10 },
  { header: 'State',                    key: 'state',                     width: 20 },
  { header: 'District',                 key: 'district',                  width: 20 },
  { header: 'Block',                    key: 'block',                     width: 20 },
  { header: 'MBT',                      key: 'mbt',                       width: 15 },
  { header: 'Panchayat',                key: 'panchayat',                 width: 20 },
  { header: 'Village',                  key: 'village',                   width: 20 },
  { header: 'Plot Name',                key: 'plotName',                  width: 20 },
  { header: 'Land Survey Number',       key: 'land_survey_number',        width: 20 },
  { header: 'Soil Color',               key: 'soil_color',                width: 15 },
  { header: 'Sample Collection Date',   key: 'sample_collection_date',    width: 20 },
  { header: 'Last Season Crop Grown',   key: 'crop_grown_last_season',    width: 25 },
  { header: 'Crop Name',                key: 'crop_name',                 width: 20 },
  { header: 'Soil Sample Photo',        key: 'soil_sample_photo',         width: 30 },
];

export function createSoilSampleReportRoutes(): Router {
  const router = Router();

  router.get('/web', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ReportQuerySchema.parse(req.query);
      const data = await getSoilSampleReportWeb(db, input, req.userInfo!);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  router.get('/excel', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ReportQuerySchema.parse(req.query);
      const rows = await getSoilSampleReport(db, input, req.userInfo!, { paginate: false });

      const filename = `Soil_Sample_Report_${new Date().toISOString().split('T')[0]}.xlsx`;
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

      const workbook = new ExcelJS.stream.xlsx.WorkbookWriter({ stream: res });
      const sheet = workbook.addWorksheet('Soil Sample Report');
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
      const data = await getSoilSampleReport(db, input, req.userInfo!);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  return router;
}
