import { Router } from 'express'
import { authMiddleware } from '@/middleware/auth'
import { adminGuard } from '@/middleware/guard'
import { sendSuccess } from '@/utils/response'
import {
  getLocationAssignmentRefData,
  getLocationAssignments,
  saveLocationAssignments,
} from '@/models/admin/users/locationAssignmentModel'
import {
  LocationAssignmentQuerySchema,
  SaveLocationAssignmentSchema,
} from '@/types/schemas/users/locationAssignment'

const guard = [authMiddleware, adminGuard({ roles: ['role.admin.industree'] })]

export function createLocationAssignmentRoutes(): Router {
  const router = Router()

  // GET /assign-location/get-refdata?staffId=...
  // Returns available parent/child location pairs based on staff's designation + home location
  router.get('/get-refdata', ...guard, async (req, res, next) => {
    try {
      const db = req.app.locals.db
      const { staffId } = LocationAssignmentQuerySchema.parse(req.query)
      const data = await getLocationAssignmentRefData(db, staffId)
      sendSuccess(res, data)
    } catch (err) { next(err) }
  })

  // GET /assign-location/get?staffId=...
  // Returns currently saved location assignments for a staff member
  router.get('/get', ...guard, async (req, res, next) => {
    try {
      const db = req.app.locals.db
      const { staffId } = LocationAssignmentQuerySchema.parse(req.query)
      const data = await getLocationAssignments(db, staffId)
      sendSuccess(res, data)
    } catch (err) { next(err) }
  })

  // POST /assign-location/add
  // Replaces all location assignments for a staff member
  router.post('/add', ...guard, async (req, res, next) => {
    try {
      const db = req.app.locals.db
      const input = SaveLocationAssignmentSchema.parse(req.body)
      await saveLocationAssignments(db, input.staffId, input.locations, req.userInfo!)
      sendSuccess(res, { message: 'Locations assigned successfully' }, 201)
    } catch (err) { next(err) }
  })

  return router
}
