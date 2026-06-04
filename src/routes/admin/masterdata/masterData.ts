import { Router, Request, Response, NextFunction } from 'express';
import { Database } from '../../../config/database';
import { authMiddleware } from '../../../middleware/auth';
import { adminGuard } from '../../../middleware/guard';
import { sendSuccess } from '../../../utils/response';
import {
  CreateMasterDataSchema,
  MasterDataQuerySchema,
  DeleteMasterDataSchema,
  MasterDataOptionRequestSchema,
  EditMasterDataSchema,
  GetOptionTranslationsSchema,
  AddOptionTranslationSchema,
} from '@/types/schemas/admin/masterdata/masterData';
import {
  createMasterData, getMasterData,
  getMasterDataCount,
  updateMasterData,
  deleteMasterData,
  getOptions,
  getOneMasterData,
  addOptionTranslation,
  getOptionTranslations,
  deleteOptionTranslation,
} from '@/models/admin/masterdata/masterDataModel';
import { IdRequestSchema } from '@/types/schemas/common';
import { DeleteItemSchema } from '@/types/schemas/admin/setting/question';

export function createMasterDataRoutes() {
  const router = Router();

  // ✅ GET /master-data
  router.get(
    '/',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database;
        const query = MasterDataQuerySchema.parse(req.query);
        const data = await getMasterData(db, query);
        sendSuccess(res, data, 200);
      } catch (error) {
        next(error);
      }
    }
  );

  // GET /master-data/opt - Get options by data group
  router.get(
    '/opt',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const query = MasterDataOptionRequestSchema.parse(req.query)
        const db = req.app.locals.db as Database;
        const options = await getOptions(db, query);
        sendSuccess(res, options, 200);
      } catch (error) {
        next(error);
      }
    }
  );
  // ✅ GET /master-data/count
  router.get(
    '/count',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database;
        const query = MasterDataQuerySchema.parse(req.query);
        const count = await getMasterDataCount(db, query);
        sendSuccess(res, { count }, 200);
      } catch (error) {
        next(error);
      }
    }
  );

  // ✅ POST /master-data
  router.post(
    '/',
    authMiddleware,
    adminGuard({ userTypes: ['USER_TYPE.USER'] }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database;
        const input = CreateMasterDataSchema.parse(req.body);
        const id = await createMasterData(db, input, req.userInfo!);
        sendSuccess(res, { id, message: 'Master data created successfully' }, 201);
      } catch (error) {
        next(error);
      }
    }
  );

  // ✅ PATCH /master-data/:id
  router.patch(
    '/',
    authMiddleware,
    adminGuard({ userTypes: ['USER_TYPE.USER'] }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database;
        const input = EditMasterDataSchema.parse(req.body);
        await updateMasterData(db, input, req.userInfo!);
        sendSuccess(res, { message: 'Master data updated successfully' }, 200);
      } catch (error) {
        next(error);
      }
    }
  );

  // ✅ GET /master-data/:id
  router.get(
    '/:id',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database;
        const input = IdRequestSchema.parse({ id: req.params.id });
        const data = await getOneMasterData(db, input.id);
        sendSuccess(res, data, 200);
      } catch (error) {
        next(error);
      }
    }
  );
  // ✅ DELETE /master-data/:id
  router.delete(
    '/:id',
    authMiddleware,
    adminGuard({ userTypes: ['USER_TYPE.USER'] }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database;
        const input = DeleteMasterDataSchema.parse({ id: req.params.id });
        await deleteMasterData(db, input.id);
        sendSuccess(res, { message: 'Master data deleted successfully' }, 200);
      } catch (error) {
        next(error);
      }
    }
  );


  // GET /master-data/option-translations/:masterDataId - Get option translations
  router.get(
    '/option-translations/:id',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database;
        const input = GetOptionTranslationsSchema.parse({
          masterDataId: req.params.masterDataId,
        });
        const translations = await getOptionTranslations(
          db,
          input.id,
        );
        sendSuccess(res, { data: translations }, 200);
      } catch (error) {
        next(error);
      }
    }
  );

  // POST /master-data/option-translations - Add option translation
  router.post(
    '/option-translations',
    authMiddleware,
    adminGuard({ userTypes: ['USER_TYPE.USER'] }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database;
        const input = AddOptionTranslationSchema.parse(req.body);
        const result = await addOptionTranslation(
          db,
          input,
          req.userInfo!
        );
        sendSuccess(res, { data: result, message: 'Option translation added successfully' }, 201);
      } catch (error) {
        next(error);
      }
    }
  );

  // DELETE /master-data/option-translations/:id - Delete option translation
  router.delete(
    '/option-translations/:id',
    authMiddleware,
    adminGuard({ userTypes: ['USER_TYPE.USER'] }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database;
        const input = DeleteItemSchema.parse({ id: req.params.id });
        const result = await deleteOptionTranslation(
          db,
          input.id,
        );
        sendSuccess(res, result, 200);
      } catch (error) {
        next(error);
      }
    }
  );

  return router;
}