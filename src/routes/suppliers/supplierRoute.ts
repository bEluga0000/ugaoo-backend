import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { sendSuccess } from '@/utils/response';
import { SupplierListQuerySchema } from '@/types/schemas/suppliers/supplierSchema';
import { listSuppliers, countSuppliers } from '@/models/suppliers/supplierModel';

export function createSupplierRoutes(): Router {
  const router = Router();

  // GET /supplier-details/supplier-list
  router.get('/supplier-list', authMiddleware, async (req, res, next) => {
    try {
      const db     = req.app.locals.db;
      const input  = SupplierListQuerySchema.parse(req.query);
      const result = await listSuppliers(db, input);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  // GET /supplier-details/supplier-count
  router.get('/supplier-count', authMiddleware, async (req, res, next) => {
    try {
      const db     = req.app.locals.db;
      const input  = SupplierListQuerySchema.parse(req.query);
      const result = await countSuppliers(db, input);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  });

  return router;
}
