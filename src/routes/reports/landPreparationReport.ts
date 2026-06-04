import ExcelJS from 'exceljs';
import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { sendSuccess } from '@/utils/response';
import { ReportQuerySchema } from '@/types/schemas/reports/common';
import { getLandPreparationReport, getLandPreparationReportWeb } from '@/models/reports/landPreparationReport';

const COLUMNS: Partial<ExcelJS.Column>[] = [
  { header: 'Submitted By ID',                      key: 'submittedSystemID',              width: 20 },
  { header: 'Submitted By',                          key: 'submittedBy',                    width: 20 },
  { header: 'Created Date',                          key: 'createddate',                    width: 15 },
  { header: 'Farmer ID',                             key: 'user_code',                      width: 15 },
  { header: 'Farmer Name',                           key: 'user_name',                      width: 25 },
  { header: 'Farmer Active',                         key: 'user_active',                    width: 10 },
  { header: 'State',                                 key: 'state',                          width: 20 },
  { header: 'District',                              key: 'district',                       width: 20 },
  { header: 'Block',                                 key: 'block',                          width: 20 },
  { header: 'MBT',                                   key: 'mbt',                            width: 15 },
  { header: 'Panchayat',                             key: 'panchayat',                      width: 20 },
  { header: 'Village',                               key: 'village',                        width: 20 },
  { header: 'Plot Name',                             key: 'plotName',                       width: 20 },
  { header: 'Land Cleaned',                          key: 'land_cleaned',                   width: 15 },
  { header: 'Land Levelled/Terraced',                key: 'land_levelled_or_terraced',      width: 25 },
  { header: 'Pit Spacing as per Guidelines',         key: 'pit_spacing_as_per_guidelines',  width: 30 },
  { header: 'Pit Spacing Distance',                  key: 'pit_spacing_distance',           width: 20 },
  { header: 'Pit Digging Method',                    key: 'pit_digging_method',             width: 20 },
  { header: 'Pit Digging Month',                     key: 'pit_digging_month',              width: 20 },
  { header: 'Prepared Land Photo',                   key: 'prepared_land_photo',            width: 30 },
];

export function createLandPreparationReportRoutes(): Router {
  const router = Router();

  router.get('/web', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ReportQuerySchema.parse(req.query);
      const data = await getLandPreparationReportWeb(db, input, req.userInfo!);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  router.get('/excel', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ReportQuerySchema.parse(req.query);
      const rows = await getLandPreparationReport(db, input, req.userInfo!, { paginate: false });

      const filename = `Land_Preparation_Report_${new Date().toISOString().split('T')[0]}.xlsx`;
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

      const workbook = new ExcelJS.stream.xlsx.WorkbookWriter({ stream: res });
      const sheet = workbook.addWorksheet('Land Preparation Report');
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
      const data = await getLandPreparationReport(db, input, req.userInfo!);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  return router;
}
