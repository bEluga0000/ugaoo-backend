import { Router, Request, Response, NextFunction } from 'express'
import { Database } from '@/config/database'
import { authMiddleware } from '@/middleware/auth'
import { adminGuard } from '@/middleware/guard'
import { sendSuccess } from '@/utils/response'
import {
    FindPanchayatQuerySchema,
    GetOnePanchayatQuerySchema,
    CreatePanchayatSchema,
    UpdatePanchayatSchema,
    DeletePanchayatSchema,
    // BulkUploadPanchayatSchema,
} from '@/types/schemas/admin/locations/panchayat'
import {
    findOnePanchayat,
    findManyPanchayats,
    countPanchayats,
    createPanchayat,
    updatePanchayat,
    deletePanchayat,
    //   bulkUploadPanchayats,
} from '@/models/admin/locations/panchayatModel'

export function createPanchayatRoutes() {
    const router = Router()

    // ✅ GET /panchayats/:id - GET ONE PANCHAYAT BY ID
    router.get(
        '/:id',
        authMiddleware,
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database
                const input = GetOnePanchayatQuerySchema.parse({ id: req.params.id })
                const panchayat = await findOnePanchayat(db, input)
                sendSuccess(res, panchayat, 200)
            } catch (error) {
                next(error)
            }
        }
    )

    // ✅ GET /panchayats - Find many panchayats
    router.get(
        '/',
        authMiddleware,
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database
                const query = FindPanchayatQuerySchema.parse(req.query)
                const panchayats = await findManyPanchayats(db, query)
                sendSuccess(res, panchayats , 200)
            } catch (error) {
                next(error)
            }
        }
    )

    // ✅ GET /panchayats/count - Count panchayats
    router.get(
        '/count',
        authMiddleware,
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database
                const query = FindPanchayatQuerySchema.parse(req.query)
                const count = await countPanchayats(db, query)
                sendSuccess(res, { count }, 200)
            } catch (error) {
                next(error)
            }
        }
    )

    // ✅ POST /panchayats - Create panchayat
    router.post(
        '/',
        authMiddleware,
        adminGuard({ userTypes: ['USER_TYPE.USER'] }),
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database
                const input = CreatePanchayatSchema.parse(req.body)
                const id = await createPanchayat(db, input, req.userInfo!)
                sendSuccess(res, { message: 'Panchayat created successfully', id }, 201)
            } catch (error) {
                next(error)
            }
        }
    )

    // ✅ PATCH /panchayats - Update panchayat (id in body)
    router.patch(
        '/',
        authMiddleware,
        adminGuard({ userTypes: ['USER_TYPE.USER'] }),
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database
                const input = UpdatePanchayatSchema.parse(req.body)
                const message = await updatePanchayat(db, input, req.userInfo!)
                sendSuccess(res, { message }, 200)
            } catch (error) {
                next(error)
            }
        }
    )

    // ✅ DELETE /panchayats/:id - Delete panchayat (soft delete)
    router.delete(
        '/:id',
        authMiddleware,
        adminGuard({ userTypes: ['USER_TYPE.USER'] }),
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const db = req.app.locals.db as Database
                const input = DeletePanchayatSchema.parse({ id: req.params.id })
                const message = await deletePanchayat(db, input)
                sendSuccess(res, { message }, 200)
            } catch (error) {
                next(error)
            }
        }
    )

    // ✅ POST /panchayats/bulk-upload - Bulk upload panchayats
    //   router.post(
    //     '/bulk-upload',
    //     authMiddleware,
    //     adminGuard({ userTypes: ['USER_TYPE.USER'] }),
    //     async (req: Request, res: Response, next: NextFunction) => {
    //       try {
    //         const db = req.app.locals.db as Database
    //         const input = BulkUploadPanchayatSchema.parse(req.body)
    //         const result = await bulkUploadPanchayats(db, input, req.userInfo!)
    //         sendSuccess(res, result, 200)
    //       } catch (error) {
    //         next(error)
    //       }
    //     }
    //   )

    return router
}