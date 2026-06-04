import type { NextFunction, Request, Response } from 'express';
import { extractToken, verifyToken } from '../utils/jwt';
import { AppError, ErrorCodes } from '../types/domain';
import { getLogger } from '../config/logger';

export function authMiddleware(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  try {
    const token = extractToken(req.headers.authorization);

    (async () => {
      try {
        const payload = await verifyToken(token);

        req.auth = {
          userId: payload.userId,
          username: payload.username,
          iat: Math.floor(Date.now() / 1000),
          exp: Math.floor(Date.now() / 1000) + (30 * 24 * 60 * 60),
        };
        req.userId = payload.userId;

        // ✅ Set userInfo directly from full payload
        req.userInfo = {
          userId: payload.userId,
          username: payload.username,
          fullname: payload.fullname ?? null,
          userType: payload.userType ?? '',
          designation: payload.designation ?? null,
          department: payload.department ?? null,
          mbtCode: payload.mbtCode ?? null,
          state: payload.state ?? null,
          project: payload.project ?? null,
          projectLabel: payload.projectLabel ?? null,
          village: payload.village ?? null,
          panchayath: payload.panchayath ?? null,
          blockCode: payload.blockCode ?? null,
          role: payload.role ?? { name: null, code: null },
          admin: payload.admin ?? { userId: null, tenantId: null, tenantName: null },
        };

        next();
      } catch (error) {
        const logger = getLogger();
        logger.warn({
          message: 'Token verification failed',
          error: error instanceof Error ? error.message : 'Unknown error',
        });

        next(
          new AppError(
            ErrorCodes.UNAUTHORIZED,
            401,
            'Authentication failed',
          )
        );
      }
    })();
  } catch (error) {
    const logger = getLogger();
    logger.warn({
      message: 'Token extraction failed',
      error: error instanceof Error ? error.message : 'Unknown error',
    });

    next(
      new AppError(
        ErrorCodes.UNAUTHORIZED,
        401,
        'Authentication failed',
      )
    );
  }
}

export function requireAuth(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  if (!req.auth || !req.userId) {
    throw new AppError(
      ErrorCodes.UNAUTHORIZED,
      401,
      'Authentication required',
    );
  }
  next();
}