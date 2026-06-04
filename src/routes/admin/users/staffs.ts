import { Router, type Request, type Response, type NextFunction } from 'express'
import { authMiddleware } from '@/middleware/auth'
import { adminGuard } from '@/middleware/guard'
import { CreateStaffSchema, LatestCrpQuerySchema, ListStaffQuerySchema, UpdateStaffSchema } from '@/types/schemas/users/staffCreation'
import { createStaff, countStaffsForTable, findOneStaff, listStaffsForTable, updateStaff, getLatestCrpNumber } from '@/models/admin/users/personnelModel'
import { sendSuccess } from '@/utils/response'
import { IdRequestSchema } from '@/types/schemas/common'

export function createStaffRoutes() {
  const router = Router()
  const guard = [authMiddleware, adminGuard({ roles: ['role.admin.industree'] })]

  router.post('/', ...guard, async (req: Request, res: Response, next: NextFunction) => {
    try {
      const db = req.app.locals.db
      const input = CreateStaffSchema.parse(req.body)
      const staffId = await createStaff(db, input, req.userInfo!)
      sendSuccess(res, { staffId }, 201)
    } catch (e) { next(e) }
  })

  router.get('/list', ...guard, async (req: Request, res: Response, next: NextFunction) => {
    try {
      const db = req.app.locals.db
      const query = ListStaffQuerySchema.parse(req.query)
      const data = await listStaffsForTable(db, query)
      sendSuccess(res, data)
    } catch (e) { next(e) }
  })

  router.get('/count', ...guard, async (req: Request, res: Response, next: NextFunction) => {
    try {
      const db = req.app.locals.db
      const query = ListStaffQuerySchema.parse(req.query)
      const count = await countStaffsForTable(db, query, req.userInfo!)
      sendSuccess(res, count)
    } catch (e) { next(e) }
  })

  router.get('/latest-crp-id', ...guard, async (req: Request, res: Response, next: NextFunction) => {
    try {
      const db = req.app.locals.db
      const { designation, state, district, block, mbt } = LatestCrpQuerySchema.parse(req.query)
      const crpid = await getLatestCrpNumber(db, designation, { state, district, block, mbt })
      sendSuccess(res, { crpid })
    } catch (e) { next(e) }
  })

  router.get('/:staffId', ...guard, async (req: Request, res: Response, next: NextFunction) => {
    try {
      const db = req.app.locals.db
      const input = IdRequestSchema.parse({ id: req.params.staffId });
      const data = await findOneStaff(db, input.id)
      sendSuccess(res, data)
    } catch (e) { next(e) }
  })

  router.patch('/', ...guard, async (req: Request, res: Response, next: NextFunction) => {
    try {
      const db = req.app.locals.db
      const input = UpdateStaffSchema.parse(req.body)
      await updateStaff(db, input, req.userInfo!)
      sendSuccess(res, { message: 'Staff updated successfully' })
    } catch (e) { next(e) }
  })

  return router
}

export default createStaffRoutes
