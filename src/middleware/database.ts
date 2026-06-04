import { Request, Response, NextFunction } from 'express';
import { getDatabase } from '../config/database';

// ✅ Simple middleware - no classes, no services
export function databaseMiddleware(req: Request, _res: Response, next: NextFunction): void {
  req.app.locals.db = getDatabase();
  next();
}