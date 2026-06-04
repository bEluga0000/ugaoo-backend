import { Router, Request, Response, NextFunction } from 'express'
import { Database } from '@/config/database'
import { authMiddleware } from '@/middleware/auth'
import { adminGuard } from '@/middleware/guard'
import { sendSuccess } from '@/utils/response'
import {
    // BulkUploadVillageSchema,
     FindVillageQuerySchema,
    CreateVillageSchema,
    UpdateVillageSchema,
    DeleteVillageSchema,
} from '@/types/schemas/admin/locations/villages'
import {
    // bulkUploadVillages,
     findManyVillages,
    countVillages,
    createVillage,
    updateVillage,
    deleteVillage,
    findOneVillages,
} from '@/models/admin/locations/villageModal'
import { IdRequestSchema } from '@/types/schemas/common'

export function createVillageRoutes() {
    const router = Router()

    // ✅ GET /villages - Find many villages
    router.get(
        '/',
        authMiddleware,
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database
                const query = FindVillageQuerySchema.parse(req.query)
                const villages = await findManyVillages(db, query)
                sendSuccess(res, villages, 200)
            } catch (error) {
                next(error)
            }
        }
    )

    // ✅ GET /villages/:id - Find one village
    router.get(
        '/:id',
        authMiddleware,
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database
                const input = IdRequestSchema.parse({ id: req.params.id })
                const villages = await findOneVillages(db, input.id)
                sendSuccess(res,  villages , 200)
            } catch (error) {
                next(error)
            }
        }
    )

    // ✅ GET /villages/count - Count villages
    router.get(
        '/count',
        authMiddleware,
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database
                const query = FindVillageQuerySchema.parse(req.query)
                const count = await countVillages(db, query)
                sendSuccess(res, { count }, 200)
            } catch (error) {
                next(error)
            }
        }
    )

    // ✅ POST /villages - Create village
    router.post(
        '/',
        authMiddleware,
        adminGuard({ userTypes: ['USER_TYPE.USER'] }),
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database
                const input = CreateVillageSchema.parse(req.body)
                const id = await createVillage(db, input, req.userInfo!)
                sendSuccess(res, { message: 'Village created successfully', id }, 201)
            } catch (error) {
                next(error)
            }
        }
    )

    // ✅ PATCH /village - Update village (id in body)
    router.patch(
        '/',
        authMiddleware,
        adminGuard({ userTypes: ['USER_TYPE.USER'] }),
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database
                const input = UpdateVillageSchema.parse(req.body)
                const message = await updateVillage(db, input, req.userInfo!)
                sendSuccess(res, { message }, 200)
            } catch (error) {
                next(error)
            }
        }
    )

    // ✅ DELETE /villages/:id - Delete village (soft delete)
    router.delete(
        '/:id',
        authMiddleware,
        adminGuard({ userTypes: ['USER_TYPE.USER'] }),
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database
                const input = DeleteVillageSchema.parse({ id: req.params.id })
                const message = await deleteVillage(db, input)
                sendSuccess(res, { message }, 200)
            } catch (error) {
                next(error)
            }
        }
    )

    // ✅ POST /villages/bulk-upload - Bulk upload villages
    // router.post(
    //     '/bulk-upload',
    //     authMiddleware,
    //     adminGuard({ userTypes: ['USER_TYPE.USER'] }),
    //     async (req: Request, res: Response, next: NextFunction) => {
    //         try {
    //             const db = req.app.locals.db as Database
    //             const input = BulkUploadVillageSchema.parse(req.body)
    //             const result = await bulkUploadVillages(db, input, req.userInfo!)
    //             sendSuccess(res, result, 200)
    //         } catch (error) {
    //             next(error)
    //         }
    //     }
    // )

    return router
}