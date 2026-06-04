import { Router, Request, Response, NextFunction } from 'express'
import { authMiddleware } from '../../../middleware/auth'
import { Database } from '../../../config/database'
import { countFullDistricts, DistrictOptions, findFullDistricts, findOneDistrict } from '../../../models/admin/locations/districtModal'
import { sendSuccess } from '../../../utils/response'
import { DistrictQuerySchema } from '../../../types/schemas/admin/locations/district'
import { FilterLocationBaseSchema, IdRequestSchema } from '../../../types/schemas/common'

export function createDistrictRoutes() {
  const router = Router()

  // ✅ GET /district - district location option from master data
  router.get(
    '/opt',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database
        const query = FilterLocationBaseSchema.parse(req.query)
        const data = await DistrictOptions(db, query)
        sendSuccess(res, data, 200)
      } catch (error) {
        next(error)
      }
    }
  )

  // ✅ GET /Districts/:id - GET ONE District BY ID
  router.get(
    '/:id',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database
        const input = IdRequestSchema.parse({ id: req.params.id })
        const District = await findOneDistrict(db, input.id)
        sendSuccess(res, District, 200)
      } catch (error) {
        next(error)
      }
    }
  )

  // ✅ GET /Districts Find all Districts with filters
  router.get(
    '/',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database
        const query = DistrictQuerySchema.parse(req.query)
        const data = await findFullDistricts(db, query)
        sendSuccess(res, data, 200)
      } catch (error) {
        next(error)
      }
    }
  )

  // ✅ GET /Districts/count - Count Districts with filters
  router.get(
    '/count',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database
        const query = DistrictQuerySchema.parse(req.query)
        const count = await countFullDistricts(db, query)
        sendSuccess(res, { count }, 200)
      } catch (error) {
        next(error)
      }
    }
  )

  return router
}