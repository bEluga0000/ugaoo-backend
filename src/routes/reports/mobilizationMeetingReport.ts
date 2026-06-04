import ExcelJS from 'exceljs';
import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { sendSuccess } from '@/utils/response';
import { ReportQuerySchema } from '@/types/schemas/reports/common';
import { getMobilizationMeetingReport, getMobilizationMeetingReportWeb } from '@/models/reports/mobilizationMeetingReport';

const COLUMNS: Partial<ExcelJS.Column>[] = [
  { header: 'Submitted By ID',                   key: 'submittedSystemID',                    width: 20 },
  { header: 'Submitted By',                       key: 'submittedBy',                          width: 20 },
  { header: 'ID',                                 key: 'id',                                   width: 15 },
  { header: 'Location Active',                    key: 'location_active',                      width: 15 },
  { header: 'Is Active',                          key: 'isActive',                             width: 15 },
  { header: 'State',                              key: 'state',                                width: 20 },
  { header: 'District',                           key: 'district',                             width: 20 },
  { header: 'Block',                              key: 'block',                                width: 20 },
  { header: 'MBT',                                key: 'mbt',                                  width: 15 },
  { header: 'Panchayat',                          key: 'panchayat',                            width: 20 },
  { header: 'Village',                            key: 'village',                              width: 20 },
  { header: 'Meeting Venue',                      key: 'meeting_venue',                        width: 25 },
  { header: 'Meeting Date',                       key: 'meeting_date',                         width: 15 },
  { header: 'Farmers Mobilized Count',            key: 'farmers_mobilized_count',              width: 25 },
  { header: 'Expected Baseline Registrations',    key: 'expected_baseline_registrations',      width: 30 },
  { header: 'Mobilization Deadline Given',        key: 'mobilization_deadline_given',          width: 25 },
  { header: 'Villager Response Summary',          key: 'villager_response_summary',            width: 35 },
  { header: 'Meeting Photo',                      key: 'photo_meeting',                        width: 30 },
  { header: 'Attendance Sheet Photo',             key: 'photo_attendance_sheet',               width: 30 },
];

export function createMobilizationMeetingReportRoutes(): Router {
  const router = Router();

  router.get('/web', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ReportQuerySchema.parse(req.query);
      const data = await getMobilizationMeetingReportWeb(db, input, req.userInfo!);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  router.get('/excel', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ReportQuerySchema.parse(req.query);
      const rows = await getMobilizationMeetingReport(db, input, req.userInfo!, { paginate: false });

      const filename = `Mobilization_Meeting_Report_${new Date().toISOString().split('T')[0]}.xlsx`;
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

      const workbook = new ExcelJS.stream.xlsx.WorkbookWriter({ stream: res });
      const sheet = workbook.addWorksheet('Mobilization Meeting Report');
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
      const data = await getMobilizationMeetingReport(db, input, req.userInfo!);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  return router;
}
