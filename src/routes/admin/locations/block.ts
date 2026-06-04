import { Router, Request, Response, NextFunction } from 'express'
import { authMiddleware } from '../../../middleware/auth'
import { Database } from '../../../config/database'
import { BlockOptions, countFullBlocks, findFullBlocks, findOneBlock } from '../../../models/admin/locations/blockModal'
import { sendSuccess } from '../../../utils/response'
import { BlockQuerySchema } from '../../../types/schemas/admin/locations/block'
import { FilterLocationBaseSchema, IdRequestSchema } from '../../../types/schemas/common'

export function createBlockRoutes() {
  const router = Router()

  router.get(
    '/opt',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database
        const query = FilterLocationBaseSchema.parse(req.query)
        const data = await BlockOptions(db, query)
        sendSuccess(res, data, 200)
      } catch (error) {
        next(error)
      }
    }
  )

  // ✅ GET /Blocks/:id - GET ONE Block BY ID
  router.get(
    '/:id',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database
        const input = IdRequestSchema.parse({ id: req.params.id })
        const Block = await findOneBlock(db, input.id)
        sendSuccess(res, Block, 200)
      } catch (error) {
        next(error)
      }
    }
  )

  // ✅ GET /Blocks - Find all Blocks with filters
  router.get(
    '/',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database
        const query = BlockQuerySchema.parse(req.query)
        const data = await findFullBlocks(db, query)
        sendSuccess(res, data, 200)
      } catch (error) {
        next(error)
      }
    }
  )

  // ✅ GET /Blocks/count - Count Blocks with filters
  router.get(
    '/count',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db as Database
        const query = BlockQuerySchema.parse(req.query)
        const count = await countFullBlocks(db, query)
        sendSuccess(res, { count }, 200)
      } catch (error) {
        next(error)
      }
    }
  )

  return router
}