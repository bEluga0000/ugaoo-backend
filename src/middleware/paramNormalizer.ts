import { Request, Response, NextFunction } from 'express';

export function paramNormalizer(req: Request, _res: Response, next: NextFunction) {
  // ✅ Convert all array params to strings
  Object.keys(req.params).forEach(key => {
    if (Array.isArray(req.params[key])) {
      req.params[key] = req.params[key][0];
    }
  });
  next();
}