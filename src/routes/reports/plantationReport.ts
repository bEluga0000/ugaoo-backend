import ExcelJS from 'exceljs';
import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { sendSuccess } from '@/utils/response';
import { ReportQuerySchema } from '@/types/schemas/reports/common';
import { getPlantationReport, getPlantationReportWeb } from '@/models/reports/plantationReport';

const COLUMNS: Partial<ExcelJS.Column>[] = [
  { header: 'Submitted By ID',                                                key: 'submittedSystemID',            width: 20 },
  { header: 'Submitted By',                                                    key: 'submittedBy',                  width: 20 },
  { header: 'Created Date',                                                    key: 'createddate',                  width: 15 },
  { header: 'Farmer ID',                                                       key: 'user_code',                    width: 15 },
  { header: 'Farmer Name',                                                     key: 'user_name',                    width: 25 },
  { header: 'Farmer Active',                                                   key: 'user_active',                  width: 10 },
  { header: 'State',                                                           key: 'state',                        width: 20 },
  { header: 'District',                                                        key: 'district',                     width: 20 },
  { header: 'Block',                                                           key: 'block',                        width: 20 },
  { header: 'MBT',                                                             key: 'mbt',                          width: 15 },
  { header: 'Panchayat',                                                       key: 'panchayat',                    width: 20 },
  { header: 'Village',                                                         key: 'village',                      width: 20 },
  { header: 'Plot Name',                                                       key: 'plotName',                     width: 20 },
  { header: 'No. of saplings received?',                                       key: 'saplingsReceived',             width: 20 },
  { header: 'Has the plantation completed?',                                   key: 'plantationCompleted',          width: 20 },
  { header: 'If No, then justify the reason',                                  key: 'plantationNotCompletedReason', width: 20 },
  { header: 'Number of Saplings Planted',                                      key: 'number_of_saplings_planted',   width: 25 },
  { header: 'No. of planted saplings currently alive?',                        key: 'saplingsAlive',                width: 25 },
  { header: 'Is any fertilizer applied for each sapling?',                     key: 'fertilizerApplied',            width: 20 },
  { header: 'If chemicals are used, please specify the chemicals used',        key: 'chemicalName',                 width: 20 },
  { header: 'Vermicompost used per sapling? (In Kg)',                          key: 'vermicompostQuantityKg',       width: 20 },
  { header: 'Cow Dung/Farm Yard Manure used per sapling? (In Kg)',             key: 'cowDungManureQuantityKg',      width: 20 },
  { header: 'Jeevamrutam used per sapling? (In Kg)',                           key: 'jeevamrutamQuantityKg',        width: 20 },
  { header: 'Chemical used per sapling? (In Kg)',                              key: 'chemicalQuantityKg',           width: 20 },
  { header: 'Fertilizer per Sapling',                                          key: 'fertilizer_per_sapling',       width: 20 },
  { header: 'Type of Bamboo plantation?',                                      key: 'bambooPlantationType',         width: 20 },
  { header: 'Plant Spacing',                                                   key: 'plant_spacing',                width: 15 },
  { header: 'When was the plantation started?',                                key: 'plantationStartDate',          width: 15 },
  { header: 'When was the plantation ended?',                                  key: 'plantationEndDate',            width: 15 },
  { header: 'Plantation Date',                                                 key: 'plantation_date',              width: 15 },
  { header: 'Plantation Rating',                                               key: 'plantation_rating',            width: 15 },
  { header: 'Plantation Photo',                                                key: 'plantation_photo',             width: 30 },
  { header: 'Location',                                                        key: 'plantationLocation',           width: 30 },
  { header: 'Status of the farmer',                                            key: 'farmerStatus',                 width: 30 },
  { header: 'If Dropout, then justify the reason',                             key: 'farmerDropoutReason',          width: 30 },
];

export function createPlantationReportRoutes(): Router {
  const router = Router();

  router.get('/web', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ReportQuerySchema.parse(req.query);
      const data = await getPlantationReportWeb(db, input, req.userInfo!);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  router.get('/excel', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ReportQuerySchema.parse(req.query);
      const rows = await getPlantationReport(db, input, req.userInfo!, { paginate: false });

      const filename = `Plantation_Evaluation_Report_${new Date().toISOString().split('T')[0]}.xlsx`;
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

      const workbook = new ExcelJS.stream.xlsx.WorkbookWriter({ stream: res });
      const sheet = workbook.addWorksheet('Plantation Evaluation Report');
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
      const data = await getPlantationReport(db, input, req.userInfo!);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  return router;
}
