import { Router, Request, Response, NextFunction } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { adminGuard } from '@/middleware/guard';
import { sendSuccess } from '@/utils/response';
import {
  deleteDataGroup, findDataGroups,
  countDataGroups,
  createDataGroup,
  updateDataGroup,
  getDataGroupOptions,
  findDataOneGroup,
} from '@/models/admin/masterdata/dataGroupModel';
import { Database } from '@/config/database';
import {
  CreateDataGroupSchema,
  EditDataGroupSchema,
  DeleteDataGroupSchema,
  DataGroupsQuerySchema,
} from '@/types/schemas/admin/masterdata/dataGroup';
import { commonOptionRequestSchema, IdRequestSchema } from '@/types/schemas/common';

export function createDataGroupRoutes(): Router {
  const router = Router();

  // ✅ GET /data-groups
  router.get(
    '/',
    authMiddleware,
    adminGuard({ designations: ['Admin'], userTypes: ['USER_TYPE.USER'] }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        // ✅ Get db from middleware (already set)
        const db = req.app.locals.db as Database;
        const query = DataGroupsQuerySchema.parse(req.query);
        const groups = await findDataGroups(db, query);
        // const count = await countDataGroups(db, query);

        sendSuccess(res, groups, 200);
      } catch (error) {
        next(error);
      }
    }
  );

  // ✅ GET /data-groups/count
  router.get(
    '/count',
    authMiddleware,
    adminGuard({ userTypes: ['USER_TYPE.USER'] }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database;
        const query = DataGroupsQuerySchema.parse(req.query);
        const count = await countDataGroups(db, query);

        sendSuccess(res, { count }, 200);
      } catch (error) {
        next(error);
      }
    }
  );

  // ✅ GET /data-groups/opt
  router.get(
    '/opt',
    authMiddleware,
    adminGuard({ designations: ['Admin'], userTypes: ['USER_TYPE.USER'] }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        // ✅ Validate query with Zod
        const query = commonOptionRequestSchema.parse(req.query)
        const valueType = query.value // ✅ Type-safe: 'id' | 'code'

        const db = req.app.locals.db as Database
        const groups = await getDataGroupOptions(db, valueType)

        res.json({
          success: true,
          data: groups,
        })
      } catch (error) {
        next(error)
      }
    }
  )

  // ✅ GET /data-groups/:id - find one data group
  router.get(
    '/:id',
    authMiddleware,
    adminGuard({ designations: ['Admin'], userTypes: ['USER_TYPE.USER'] }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        // ✅ Get db from middleware (already set)
        const db = req.app.locals.db as Database;
        console.log(req.params.id)
        const input = IdRequestSchema.parse({ id: req.params.id });
        const groups = await findDataOneGroup(db, input.id);
        sendSuccess(res, groups, 200);
      } catch (error) {
        next(error);
      }
    }
  );

  // ✅ POST /data-groups
  router.post(
    '/',
    authMiddleware,
    adminGuard({ roles: ['role.admin.industree'] }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database;
        const input = CreateDataGroupSchema.parse(req.body);
        const groupId = await createDataGroup(db, input, req.userId!, req.userInfo?.admin?.tenantId!);

        sendSuccess(res, { id: groupId, message: 'Data group created successfully' }, 201);
      } catch (error) {
        next(error);
      }
    }
  );

  // ✅ PATCH /data-groups/
  router.patch(
    '/',
    authMiddleware,
    adminGuard({ roles: ['role.admin.industree'] }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database;
        const input = EditDataGroupSchema.parse({
          ...req.body,
        });

        await updateDataGroup(db, input, req.userId!, req.userInfo?.admin?.tenantId!);

        sendSuccess(res, { message: 'Data group updated successfully' }, 200);
      } catch (error) {
        next(error);
      }
    }
  );

  // ✅ DELETE /data-groups/:id
  router.delete(
    '/:id',
    authMiddleware,
    adminGuard({ roles: ['role.admin.industree'] }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database;
        const input = DeleteDataGroupSchema.parse({ id: req.params.id });

        await deleteDataGroup(db, input.id);

        sendSuccess(res, { message: 'Data group deleted successfully' }, 200);
      } catch (error) {
        next(error);
      }
    }
  );

  return router;
}