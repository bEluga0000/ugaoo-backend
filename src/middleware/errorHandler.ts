import type { Express, NextFunction, Request, Response } from 'express';
import { getLogger } from '../config/logger';
import { AppError, ErrorCodes } from '../types/domain';
import { sendError } from '../utils/response';
import { ZodError } from 'zod';

export function setupErrorHandler(app: Express): void {
  // Error handler (4 parameters)
  app.use((err: Error | AppError, req: Request, res: Response, _next: NextFunction): void => {
    const logger = getLogger();
    if (err instanceof AppError) {
      logger.warn({
        code: err.code,
        statusCode: err.statusCode,
        message: err.message,
        path: req.path,
        method: req.method,
      });

      sendError(res, err.code, err.message, err.statusCode, err.details);
      return;
    }

    if (err instanceof ZodError) {
      const details = err.issues.map((e) => ({
        path: e.path.join('.'),
        message: e.message,
      }));

      sendError(
        res,
        ErrorCodes.VALIDATION_ERROR,
        'Validation failed',
        400,
        details,
      );
      return;
    }

    logger.error({
      message: err.message,
      stack: err.stack,
      path: req.path,
      method: req.method,
    });

    sendError(
      res,
      ErrorCodes.INTERNAL_SERVER_ERROR,
      'Internal server error',
      500,
    );
  });

  // 404 handler (must be last)
  app.use((_req: Request, res: Response) => {
    sendError(res, 'NOT_FOUND', 'Route not found', 404);
  });
}