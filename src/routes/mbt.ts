import { Router, Request, Response, NextFunction } from 'express';
import { Database } from '../config/database';
import { authMiddleware } from '../middleware/auth';
import { adminGuard } from '../middleware/guard';
import { sendSuccess } from '../utils/response';
import { CreateMBTQuerySchema, DeleteMBTQuerySchema, MBTQuerySchema, UpdateMBTQuerySchema } from '../types/schemas/mbtSchema';
import { countMBT, createMBT, deleteMBT, findManyMBT, findOneMBT, updateMBT } from '../models/admin/locations/mbtModel';
import { IdRequestSchema } from '../types/schemas/common';



export function createMBTRoutes() {
    const router = Router();

    // ✅ GET Find many MBTS with filters - /mbt
    router.get(
        '/',
        authMiddleware,
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database;
                const input = MBTQuerySchema.parse(req.query);
                const data = await findManyMBT(db, input);
                sendSuccess(res, data, 200);
            } catch (error) {
                next(error);
            }
        }
    );

    // ✅ GET /mbt/:id - GET ONE MBT
    router.get(
        '/:id',
        authMiddleware,
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database
                const input = IdRequestSchema.parse({ id: req.params.id })
                const location = await findOneMBT(db, input.id)
                sendSuccess(res, location, 200)
            } catch (error) {
                next(error)
            }
        }
    )

    // ✅ GET /mbt/count - Count MBT
    router.get(
        '/count',
        authMiddleware,
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database;
                const input = MBTQuerySchema.parse(req.query);
                const count = await countMBT(db, input);
                sendSuccess(res, { count }, 200);
            } catch (error) {
                next(error);
            }
        }
    );

    // ✅ DELETE /mbt - Delete MBT
    router.delete(
        '/',
        authMiddleware,
        adminGuard({ roles: ['role.admin.industree'] }),
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database;
                const input = DeleteMBTQuerySchema.parse(req.body);
                const msg = await deleteMBT(db, input.id);
                sendSuccess(res, { msg }, 200);
            } catch (error) {
                next(error);
            }
        }
    );

    // ✅ POST /mbt - Create MBT
    router.post(
        '/',
        authMiddleware,
        adminGuard({ userTypes: ['USER_TYPE.USER'] }),
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database;
                const input = CreateMBTQuerySchema.parse(req.body);
                const id = await createMBT(db, input, req.userInfo!);
                sendSuccess(res, id, 201);
            } catch (error) {
                next(error);
            }
        }
    );

    // ✅ PATCH /locations/updateMbt - Update location
    router.patch(
        '/',
        authMiddleware,
        adminGuard({ userTypes: ['USER_TYPE.USER'] }),
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database;
                const input = UpdateMBTQuerySchema.parse(req.body);
                const mes = await updateMBT(db, input, req.userInfo!);
                sendSuccess(res, mes, 200);
            } catch (error) {
                next(error);
            }
        }
    );

    return router;
}

