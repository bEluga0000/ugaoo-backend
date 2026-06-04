import ExcelJS from 'exceljs';
import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { sendSuccess } from '@/utils/response';
import { ReportQuerySchema } from '@/types/schemas/reports/common';
import { getFarmerDiaryReport, getFarmerDiaryReportWeb } from '@/models/reports/farmerDiaryReport';

const COLUMNS: Partial<ExcelJS.Column>[] = [
  { header: 'Submitted By ID',                        key: 'submittedSystemID',                  width: 20 },
  { header: 'Submitted By',                            key: 'submittedBy',                        width: 20 },
  { header: 'Created Date',                            key: 'createddate',                        width: 15 },
  { header: 'Farmer ID',                               key: 'user_code',                          width: 15 },
  { header: 'Farmer Name',                             key: 'user_name',                          width: 25 },
  { header: 'Farmer Active',                           key: 'user_active',                        width: 10 },
  { header: 'Project',                                 key: 'project',                            width: 20 },
  { header: 'Plot Name',                               key: 'plotName',                           width: 20 },
  { header: 'State',                                   key: 'state',                              width: 20 },
  { header: 'District',                                key: 'district',                           width: 20 },
  { header: 'Block',                                   key: 'block',                              width: 20 },
  { header: 'MBT',                                     key: 'mbt',                                width: 15 },
  { header: 'Panchayat',                               key: 'panchayat',                          width: 20 },
  { header: 'Village',                                 key: 'village',                            width: 20 },
  { header: 'Year of Plantation',                      key: 'yearOfPlantation',                   width: 20 },
  { header: 'Alive Plant Count',                       key: 'alivePlantCount',                    width: 20 },
  { header: 'Plant Spacing',                           key: 'plantSpacing',                       width: 20 },
  { header: 'Avg Culm Count',                          key: 'avgCulmCount',                       width: 20 },
  { header: 'Avg Culm Height',                         key: 'avgCulmHeight',                      width: 20 },
  { header: 'Other Fertilizer Name',                   key: 'otherFertilizerName',                width: 25 },
  { header: 'Water Drainage Available',                key: 'waterDrainageAvailable',             width: 25 },
  { header: 'Diseases Observed',                       key: 'diseasesObserved',                   width: 20 },
  { header: 'Disease Control Measures',                key: 'diseaseControlMeasures',             width: 25 },
  { header: 'Fire Incident Occurred',                  key: 'fireIncidentOccurred',               width: 25 },
  { header: 'Fire Control Measures',                   key: 'fireControlMeasures',                width: 25 },
  { header: 'Falls Under Protected Area',              key: 'fallsUnderProtectedArea',            width: 25 },
  { header: 'Protected Area Name',                     key: 'protectedAreaName',                  width: 25 },
  { header: 'Heritage Site Nearby',                    key: 'heritageSiteNearby',                 width: 25 },
  { header: 'Heritage Site Names',                     key: 'heritageSiteNames',                  width: 25 },
  { header: 'Heritage Site Distance',                  key: 'heritageSiteDistance',               width: 25 },
  { header: 'Adjoining Forest Area',                   key: 'adjoiningForestArea',                width: 25 },
  { header: 'Forest Distance',                         key: 'forestDistance',                     width: 20 },
  { header: 'Adjoining Water Body',                    key: 'adjoiningWaterBody',                 width: 25 },
  { header: 'Water Body Distance',                     key: 'waterBodyDistance',                  width: 25 },
  { header: 'Adjoining Threatened Ecosystem',          key: 'adjoiningThreatenedEcosystem',       width: 30 },
  { header: 'Threatened Ecosystem Names',              key: 'threatenedEcosystemNames',           width: 30 },
  { header: 'RET Species Found',                       key: 'retSpeciesFound',                    width: 20 },
  { header: 'RET Species Plants',                      key: 'retSpeciesPlants',                   width: 20 },
  { header: 'RET Species Animals',                     key: 'retSpeciesAnimals',                  width: 20 },
  { header: 'RET Species Birds',                       key: 'retSpeciesBirds',                    width: 20 },
  { header: 'Land Area (Acres)',                        key: 'landAreaAcres',                      width: 20 },
  { header: 'Location',                                key: 'location',                           width: 20 },
  { header: 'Altitude',                                key: 'altitude',                           width: 15 },
  { header: 'Land Photo URL',                          key: 'landPhotoUrl',                       width: 30 },
  { header: 'FSC Declaration Form Submitted',          key: 'fscDeclarationFormSubmitted',        width: 30 },
  { header: 'MBT Membership Certificate Received',     key: 'mbtMembershipCertificateReceived',   width: 35 },
];

export function createFarmerDiaryReportRoutes(): Router {
  const router = Router();

  router.get('/web', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ReportQuerySchema.parse(req.query);
      const data = await getFarmerDiaryReportWeb(db, input, req.userInfo!);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  router.get('/excel', authMiddleware, async (req, res, next) => {
    try {
      const db = req.app.locals.db;
      const input = ReportQuerySchema.parse(req.query);
      const rows = await getFarmerDiaryReport(db, input, req.userInfo!, { paginate: false });

      const filename = `Farmer_Diary_Report_${new Date().toISOString().split('T')[0]}.xlsx`;
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

      const workbook = new ExcelJS.stream.xlsx.WorkbookWriter({ stream: res });
      const sheet = workbook.addWorksheet('Farmer Diary Report');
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
      const data = await getFarmerDiaryReport(db, input, req.userInfo!);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  return router;
}
