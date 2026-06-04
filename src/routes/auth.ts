import { Router, Request, Response, NextFunction } from 'express';
import { getDatabase } from '../config/database';
import { sendSuccess } from '../utils/response';
import { LoginSchema, ResetPasswordInputSchema } from '../types/schemas/authSchema';
import { login, resetPassword } from '../services/authService';
import { authMiddleware } from '../middleware/auth';

export function createAuthRoutes(): Router {
  const router = Router();
  const db = getDatabase();

  router.post('/login', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const input = LoginSchema.parse(req.body);
      const response = await login(db, input);
      sendSuccess(res, response, 200);
    } catch (error) {
      next(error);
    }
  });

  router.post('/reset-password', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const input = ResetPasswordInputSchema.parse(req.body);
      const response = await resetPassword(db, input);
      sendSuccess(res, response, 200);
    } catch (error) {
      next(error);
    }
  });

  router.get(
    '/profile',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        sendSuccess(res, { user: req.userInfo}, 200);
      } catch (error) {
        next(error);
      }
    }
  );

  return router;
}