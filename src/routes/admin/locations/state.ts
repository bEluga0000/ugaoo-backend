import { Router, Request, Response, NextFunction } from 'express'
import { authMiddleware } from '../../../middleware/auth'
import { Database } from '../../../config/database'
import { countFullStates, findFullStates, findOneState, StatesOptions } from '../../../models/admin/locations/stateModel'
import { sendSuccess } from '../../../utils/response'
import { StateQuerySchema } from '../../../types/schemas/admin/locations/state'
import { IdRequestSchema } from '../../../types/schemas/common'

export function createStateRoutes() {
  const router = Router()

  // ✅ GET /state/opt - state location option from  master data
  router.get(
    '/opt',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database
        const data = await StatesOptions(db)
        sendSuccess(res, data, 200)
      } catch (error) {
        next(error)
      }
    }
  )
  // ✅ GET /states/:id - GET ONE STATE BY ID
  router.get(
    '/:id',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database
        const input = IdRequestSchema.parse({ id: req.params.id })
        const state = await findOneState(db, input.id)
        sendSuccess(res, state, 200)
      } catch (error) {
        next(error)
      }
    }
  )

  // ✅ GET /states - Find all states with filters
  router.get(
    '/',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database
        const query = StateQuerySchema.parse(req.query)
        const data = await findFullStates(db, query)
        sendSuccess(res, data, 200)
      } catch (error) {
        next(error)
      }
    }
  )

  // ✅ GET /states/count - Count states with filters
  router.get(
    '/count',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database
        const query = StateQuerySchema.parse(req.query)
        const count = await countFullStates(db, query)
        sendSuccess(res, { count }, 200)
      } catch (error) {
        next(error)
      }
    }
  )

  return router
}