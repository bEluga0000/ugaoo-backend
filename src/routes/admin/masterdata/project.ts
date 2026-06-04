import { Router, Request, Response, NextFunction } from 'express';
import { authMiddleware } from '../../../middleware/auth';
import { adminGuard } from '../../../middleware/guard';
import { sendSuccess } from '../../../utils/response';
import {
  createProject,
  updateProject,
  findManyProjects,
  countProjects,
  getParentGroups,
  getProjectOptions,
  getProjectTranslations,
  addProjectTranslations,
  deleteProjectTranslation,
  findOneProject,
} from '../../../models/admin/masterdata/projectModel';
import {
  ProjectOneQuerySchema, CreateProjectSchema,
  UpdateProjectSchema,
  ProjectQuerySchema,
  AddProjectTranslationSchema,
} from '@/types/schemas/admin/masterdata/project';
import { IdRequestSchema } from '@/types/schemas/common';
import { DeleteMasterDataSchema } from '@/types/schemas/admin/masterdata/masterData';

export function createProjectRoutes() {
  const router = Router();

  // POST /project
  router.post(
    '/',
    authMiddleware,
    adminGuard({ roles: ['role.admin.industree'] }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db;
        const input = CreateProjectSchema.parse(req.body);
        const result = await createProject(db, input, req.userInfo!);
        sendSuccess(res, { ...result, message: 'Project created successfully' }, 201);
      } catch (e) { next(e) }
    }
  );

  // PATCH /project
  router.patch(
    '/',
    authMiddleware,
    adminGuard({ userTypes: ['USER_TYPE.USER'] }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db;
        const input = UpdateProjectSchema.parse(req.body);
        await updateProject(db, input, req.userInfo!);
        sendSuccess(res, { message: 'Project updated successfully' });
      } catch (e) { next(e) }
    }
  );

  // GET /project
  router.get(
    '/',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db;
        const query = ProjectQuerySchema.parse(req.query);
        const projects = await findManyProjects(db, query);
        sendSuccess(res, projects);
      } catch (e) { next(e) }
    }
  );

  // GET /project/count  — before /:id
  router.get(
    '/count',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db;
        const query = ProjectQuerySchema.parse(req.query);
        const count = await countProjects(db, query);
        sendSuccess(res, count);
      } catch (e) { next(e) }
    }
  );

  // GET /project/opt  — before /:id
  router.get(
    '/opt',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db;
        const options = await getProjectOptions(db);
        sendSuccess(res, options);
      } catch (e) { next(e) }
    }
  );

  // GET /project/parent-group  — before /:id
  router.get(
    '/parent-group',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db;
        const groups = await getParentGroups(db);
        sendSuccess(res, { options: groups });
      } catch (e) { next(e) }
    }
  );

  // GET /project/translation/:id  — before /:id
  router.get(
    '/translation/:id',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db;
        const input = IdRequestSchema.parse({ id: req.params.id });
        const translations = await getProjectTranslations(db, input);
        sendSuccess(res, translations);
      } catch (e) { next(e) }
    }
  );

  // POST /project/translation
  router.post(
    '/translation',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db;
        const input = AddProjectTranslationSchema.parse(req.body);
        const projectId = await addProjectTranslations(db, input, req.userInfo!);
        sendSuccess(res, { projectId, message: 'Translations added successfully' }, 201);
      } catch (e) { next(e) }
    }
  );

  // DELETE /project/translation/:id
  router.delete(
    '/translation/:id',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db;
        const input = DeleteMasterDataSchema.parse({ id: req.params.id });
        await deleteProjectTranslation(db, input);
        sendSuccess(res, { message: 'Translation deleted successfully' });
      } catch (e) { next(e) }
    }
  );

  // GET /project/:id  — must be last
  router.get(
    '/:id',
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const db = req.app.locals.db;
        const query = ProjectOneQuerySchema.parse({ id: req.params.id });
        const project = await findOneProject(db, query);
        sendSuccess(res, project);
      } catch (e) { next(e) }
    }
  );

  return router;
}
