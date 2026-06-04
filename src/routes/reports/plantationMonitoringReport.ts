import ExcelJS from 'exceljs';
import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { sendSuccess } from '@/utils/response';
import { ReportQuerySchema } from '@/types/schemas/reports/common';
import { getPlantationMonitoringReport, getPlantationMonitoringReportWeb } from '@/models/reports/plantationMonitoringReport';

const COLUMNS: Partial<ExcelJS.Column>[] = [
  { header: 'Submitted By ID',                         key: 'submittedSystemID',          width: 20 },
  { header: 'Submitted By',                             key: 'submittedBy',                width: 20 },
  { header: 'Created Date',                             key: 'createddate',                width: 15 },
  { header: 'Farmer ID',                                key: 'user_code',                  width: 15 },
  { header: 'Farmer Name',                              key: 'user_name',                  width: 25 },
  { header: 'Farmer Active',                            key: 'user_active',                width: 10 },
  { header: 'State',                                    key: 'state',                      width: 20 },
  { header: 'District',                                 key: 'district',                   width: 20 },
  { header: 'Block',                                    key: 'block',                      width: 20 },
  { header: 'MBT',                                      key: 'mbt',                        width: 15 },
  { header: 'Panchayat',                                key: 'panchayat',                  width: 20 },
  { header: 'Village',                                  key: 'village',                    width: 20 },
  { header: 'Plot Name',                                key: 'plot_name',                  width: 20 },
  { header: 'Year of Plantation',                       key: 'year_of_plantation',         width: 20 },
  { header: 'Visit Date',                               key: 'visit_date',                 width: 15 },
  { header: 'Average Sapling Height',                   key: 'avg_sapling_height',         width: 20 },
  { header: 'New Shoots Appeared',                      key: 'new_shoots_appeared',        width: 20 },
  { header: 'Average New Shoots Count',                 key: 'avg_new_shoots_count',       width: 25 },
  { header: 'Plants Survived',                          key: 'plants_survived',            width: 15 },
  { header: 'Sapling Mortality',                        key: 'sapling_mortality',          width: 20 },
  { header: 'Mortality Count',                          key: 'mortality_count',            width: 15 },
  { header: 'Mortality Reasons',                        key: 'mortality_reasons',          width: 25 },
  { header: 'Received Replacement Saplings',            key: 'received_replacement_saplings', width: 30 },
  { header: 'Replacement Saplings Count',               key: 'replacement_saplings_count', width: 25 },
  { header: 'Has irrigation support been provided?',    key: 'irrigationSupport',          width: 20 },
  { header: 'Does the plot have intercrop?',            key: 'intercropAvailable',         width: 20 },
  { header: 'Precautionary actions for plant protection?', key: 'plantProtectionAction',  width: 20 },
  { header: 'Plantation Condition',                     key: 'plantation_condition',       width: 20 },
  { header: 'Plantation Followup Photo',                key: 'plantation_followup_photo',  width: 30 },
  { header: 'Farmer Interested',                        key: 'farmer_interested',          width: 20 },
  { header: 'Performance Rating',                       key: 'performance_rating',         width: 20 },
  { header: 'Location',                                 key: 'monitoringLocation',         width: 20 },
  { header: 'Status of the farmer',                     key: 'farmerStatus',               width: 20 },
  { header: 'If Dropout, then justify the reason',      key: 'farmerDropoutReason',        width: 20 },
];

export function createPlantationMonitoringReportRoutes(): Router {
  const router = Router();

  router.get('/web', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ReportQuerySchema.parse(req.query);
      const data = await getPlantationMonitoringReportWeb(db, input, req.userInfo!);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  router.get('/excel', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ReportQuerySchema.parse(req.query);
      const rows = await getPlantationMonitoringReport(db, input, req.userInfo!, { paginate: false });

      const filename = `Plantation_Monitoring_Report_${new Date().toISOString().split('T')[0]}.xlsx`;
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

      const workbook = new ExcelJS.stream.xlsx.WorkbookWriter({ stream: res });
      const sheet = workbook.addWorksheet('Plantation Monitoring Report');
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
      const data = await getPlantationMonitoringReport(db, input, req.userInfo!);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  return router;
}
