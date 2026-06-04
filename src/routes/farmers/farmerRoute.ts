import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { sendSuccess } from '@/utils/response';
import { GetFarmersQuerySchema } from '@/types/schemas/farmers/farmerSchema';
import { getFarmers } from '@/models/farmers/farmerModel';

export function createFarmerRoutes(): Router {
  const router = Router();

  /**
   * GET /farmers
   * List farmers with role-based location scoping and optional filters.
   *
   * Query params:
   *   state, district, block  — text labels (e.g. "Jharkhand")
   *   mbt                     — mbtcode (e.g. "JH-RAN-RAN-001")
   *   panchayath              — gramPanchayat ID
   *   village                 — villageMaster ID
   *   gender, farmerStatus    — masterData IDs
   *   project                 — project UUID (admin only; non-admins are auto-scoped)
   *   search                  — searches name + farmer ID
   *   isActive                — "active" | "inactive"
   *   page (default 1), limit (default 20, max 200)
   */
  router.get('/', authMiddleware, async (req, res, next) => {
    try {
      const db    = req.app.locals.db;
      const input = GetFarmersQuerySchema.parse(req.query);
      const data  = await getFarmers(db, input, req.userInfo!);
      sendSuccess(res, data);
    } catch (err) { next(err); }
  });

  return router;
}
