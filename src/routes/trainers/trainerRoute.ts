import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { sendSuccess } from '@/utils/response';
import { TrainerListQuerySchema } from '@/types/schemas/trainers/trainerSchema';
import { listTrainers, countTrainers } from '@/models/trainers/trainerModel';

export function createTrainerRoutes(): Router {
  const router = Router();

  // GET /trainer/list-for-table
  router.get('/list-for-table', authMiddleware, async (req, res, next) => {
    try {
      const db    = req.app.locals.db;
      const input = TrainerListQuerySchema.parse(req.query);
      const result = await listTrainers(db, input, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /trainer/count
  router.get('/count', authMiddleware, async (req, res, next) => {
    try {
      const db    = req.app.locals.db;
      const input = TrainerListQuerySchema.parse(req.query);
      const result = await countTrainers(db, input, req.userInfo!);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  return router;
}
