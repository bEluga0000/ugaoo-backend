import ExcelJS from 'exceljs';
import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { sendSuccess } from '@/utils/response';
import { ReportQuerySchema } from '@/types/schemas/reports/common';
import { getCrpTrainingReport, getCrpTrainingReportWeb } from '@/models/reports/crpTrainingReport';

const COLUMNS: Partial<ExcelJS.Column>[] = [
  { header: 'Submitted By ID',       key: 'submittedSystemID',      width: 20 },
  { header: 'Submitted By',          key: 'submittedBy',            width: 20 },
  { header: 'ID',                    key: 'id',                     width: 15 },
  { header: 'Location Active',       key: 'location_active',        width: 15 },
  { header: 'State',                 key: 'state',                  width: 20 },
  { header: 'District',              key: 'district',               width: 20 },
  { header: 'Block',                 key: 'block',                  width: 20 },
  { header: 'MBT',                   key: 'mbt',                    width: 15 },
  { header: 'Panchayat',             key: 'panchayat',              width: 20 },
  { header: 'Village',               key: 'village',                width: 20 },
  { header: 'Training Date',         key: 'training_date',          width: 15 },
  { header: 'Training Type',         key: 'training_type',          width: 20 },
  { header: 'Total CRPs',            key: 'total_crps',             width: 15 },
  { header: 'CRPs Attended',         key: 'crps_attended',          width: 15 },
  { header: 'Training Photo',        key: 'training_photo',         width: 30 },
  { header: 'Attendance Sheet Photo', key: 'attendance_sheet_photo', width: 30 },
];

export function createCrpTrainingReportRoutes(): Router {
  const router = Router();

  router.get('/web', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ReportQuerySchema.parse(req.query);
      const data = await getCrpTrainingReportWeb(db, input, req.userInfo!);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  router.get('/excel', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ReportQuerySchema.parse(req.query);
      const rows = await getCrpTrainingReport(db, input, req.userInfo!, { paginate: false });

      const filename = `CRP_Training_Report_${new Date().toISOString().split('T')[0]}.xlsx`;
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

      const workbook = new ExcelJS.stream.xlsx.WorkbookWriter({ stream: res });
      const sheet = workbook.addWorksheet('CRP Training Report');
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
      const data = await getCrpTrainingReport(db, input, req.userInfo!);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  return router;
}
