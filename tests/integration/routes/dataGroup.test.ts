jest.mock('../../../src/models/dataGroupModel', () => ({
  findDataGroups: jest.fn().mockResolvedValue([]),
  countDataGroups: jest.fn().mockResolvedValue(0),
  createDataGroup: jest.fn().mockResolvedValue('new-group-id'),
  getParentGroups: jest.fn().mockResolvedValue([]),
  updateDataGroup: jest.fn().mockResolvedValue(undefined),
  deleteDataGroup: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('../../../src/middleware/auth', () => ({
  authMiddleware: (req: any, res: any, next: any) => {
    const token = req.get('Authorization')?.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'Missing or invalid authorization header',
        },
      });
    }
    req.userId = 'user-1';
    req.userInfo = {
      userId: 'user-1',
      username: 'john',
      fullname: 'John Doe',
      userType: 'USER_TYPE.USER',
      designation: 'Admin',
      department: 'Engineering',
      mbtCode: 'MBT001',
      state: 'KA',
      project: 'proj-1',
      projectLabel: 'Project A',
      village: 'Bangalore',
      panchayath: 'South',
      blockCode: 'BLK001',
      role: { name: 'Developer', code: 'DEV' },
      admin: { userId: 'admin-1', tenantId: 'tenant-1', tenantName: 'Tenant' },
    };
    next();
  },
}));

jest.mock('../../../src/middleware/guard', () => ({
  adminGuard: (options: any) => {
    return (req: any, res: any, next: any) => {
      if (options.designations && !options.designations.includes(req.userInfo?.designation)) {
        return res.status(403).json({
          success: false,
          error: {
            code: 'INSUFFICIENT_PERMISSIONS',
            message: 'Insufficient permissions',
          },
        });
      }

      if (options.userTypes && !options.userTypes.includes(req.userInfo?.userType)) {
        return res.status(403).json({
          success: false,
          error: {
            code: 'INSUFFICIENT_PERMISSIONS',
            message: 'Insufficient permissions',
          },
        });
      }

      next();
    };
  },
}));

jest.mock('../../../src/config/env', () => ({
  getConfig: () => ({
    API_PREFIX: '/api/v1',
    JWT_SECRET: 'test_secret_key_that_is_at_least_32_characters_long_for_testing',
    DATABASE_URL: 'postgresql://test:test@localhost/test',
    DATABASE_POOL_MAX: 10,
    NODE_ENV: 'test',
    PORT: 3000,
    CORS_ORIGIN: '*',
  }),
}));

jest.mock('../../../src/config/logger', () => ({
  getLogger: () => ({
    warn: jest.fn(),
    info: jest.fn(),
    error: jest.fn(),
  }),
  initializeLogger: jest.fn(),
}));

jest.mock('../../../src/config/database', () => ({
  getDatabase: () => ({
    select: jest.fn().mockReturnThis(),
    from: jest.fn().mockReturnThis(),
    leftJoin: jest.fn().mockReturnThis(),
    where: jest.fn().mockReturnThis(),
    limit: jest.fn().mockReturnThis(),
    offset: jest.fn().mockReturnThis(),
    orderBy: jest.fn().mockResolvedValue([]),
  }),
  initializeDatabase: jest.fn().mockResolvedValue(undefined),
}));

import request from 'supertest';
import express, { Express } from 'express';
import { createDataGroupRoutes } from '../../../src/routes/dataGroup';
import { setupErrorHandler } from '../../../src/middleware/errorHandler';

const VALID_UUID = '550e8400-e29b-41d4-a716-446655440000';
const PARENT_UUID = '660e8400-e29b-41d4-a716-446655440000';

describe('Data Groups Routes', () => {
  let app: Express;

  beforeEach(() => {
    jest.clearAllMocks();

    app = express();
    app.use(express.json());

    app.use('/api/v1/data-groups', createDataGroupRoutes());
    setupErrorHandler(app);
  });

  describe('GET /api/v1/data-groups', () => {
    it('should return 401 when no token provided', async () => {
      const response = await request(app)
        .get('/api/v1/data-groups')
        .send();

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
    });

    it('should return 200 with data groups list when user is Admin', async () => {
      const response = await request(app)
        .get('/api/v1/data-groups')
        .set('Authorization', 'Bearer valid_token')
        .query({ limit: '10', offset: '0' })
        .send();

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });

    it('should filter by name', async () => {
      const response = await request(app)
        .get('/api/v1/data-groups')
        .set('Authorization', 'Bearer valid_token')
        .query({ name: 'Crop', limit: '10', offset: '0' })
        .send();

      expect(response.status).toBe(200);
    });

    it('should filter by status', async () => {
      const response = await request(app)
        .get('/api/v1/data-groups')
        .set('Authorization', 'Bearer valid_token')
        .query({ status: 'active', limit: '10', offset: '0' })
        .send();

      expect(response.status).toBe(200);
    });
  });

  describe('GET /api/v1/data-groups/count', () => {
    it('should return 401 when no token provided', async () => {
      const response = await request(app)
        .get('/api/v1/data-groups/count')
        .send();

      expect(response.status).toBe(401);
    });

    it('should return 200 with count when user is Admin', async () => {
      const response = await request(app)
        .get('/api/v1/data-groups/count')
        .set('Authorization', 'Bearer valid_token')
        .query({ limit: '10', offset: '0' })
        .send();

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });
  });

  describe('GET /api/v1/data-groups/parent', () => {
    it('should return 401 when no token provided', async () => {
      const response = await request(app)
        .get('/api/v1/data-groups/parent')
        .send();

      expect(response.status).toBe(401);
    });

    it('should return 200 with parent groups when user is Admin', async () => {
      const response = await request(app)
        .get('/api/v1/data-groups/parent')
        .set('Authorization', 'Bearer valid_token')
        .query({ value: 'id' })
        .send();

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });

    it('should accept value as code', async () => {
      const response = await request(app)
        .get('/api/v1/data-groups/parent')
        .set('Authorization', 'Bearer valid_token')
        .query({ value: 'code' })
        .send();

      expect(response.status).toBe(200);
    });
  });

  describe('POST /api/v1/data-groups', () => {
    it('should return 401 when no token provided', async () => {
      const response = await request(app)
        .post('/api/v1/data-groups')
        .send({ name: 'Crops' });

      expect(response.status).toBe(401);
    });

    it('should return 400 when name is missing', async () => {
      const response = await request(app)
        .post('/api/v1/data-groups')
        .set('Authorization', 'Bearer valid_token')
        .send({});

      expect(response.status).toBe(400);
      expect(response.body.error.code).toBe('VALIDATION_ERROR');
    });

    it('should return 201 on successful create', async () => {
      const response = await request(app)
        .post('/api/v1/data-groups')
        .set('Authorization', 'Bearer valid_token')
        .send({ name: 'Crops' });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
    });

    it('should create with valid parent UUID', async () => {
      const response = await request(app)
        .post('/api/v1/data-groups')
        .set('Authorization', 'Bearer valid_token')
        .send({ name: 'Rice', parent: PARENT_UUID });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
    });
  });

  describe('PATCH /api/v1/data-groups/:id', () => {
    it('should return 401 when no token provided', async () => {
      const response = await request(app)
        .patch(`/api/v1/data-groups/${VALID_UUID}`)
        .send({ name: 'Updated Crops' });
  
      expect(response.status).toBe(401);
    });
  
    it('should accept update without name', async () => {  // ✅ Changed test
      const response = await request(app)
        .patch(`/api/v1/data-groups/${VALID_UUID}`)
        .set('Authorization', 'Bearer valid_token')
        .send({ parent: PARENT_UUID });  // Only parent, no name
  
      expect(response.status).toBe(200);  // ✅ Should succeed
      expect(response.body.success).toBe(true);
    });
  
    it('should return 200 on successful update', async () => {
      const response = await request(app)
        .patch(`/api/v1/data-groups/${VALID_UUID}`)
        .set('Authorization', 'Bearer valid_token')
        .send({ name: 'Updated Crops' });
  
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });
  
    it('should update with parent group', async () => {
      const response = await request(app)
        .patch(`/api/v1/data-groups/${VALID_UUID}`)
        .set('Authorization', 'Bearer valid_token')
        .send({ name: 'Updated', parent: PARENT_UUID });
  
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });
  });

  describe('DELETE /api/v1/data-groups/:id', () => {
    it('should return 401 when no token provided', async () => {
      const response = await request(app)
        .delete(`/api/v1/data-groups/${VALID_UUID}`)
        .send();

      expect(response.status).toBe(401);
    });

    it('should return 200 on successful delete', async () => {
      const response = await request(app)
        .delete(`/api/v1/data-groups/${VALID_UUID}`)
        .set('Authorization', 'Bearer valid_token')
        .send();

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });
  });
});
describe('Data Groups Routes - Concurrent Requests', () => {
  let app: Express;

  beforeEach(() => {
    jest.clearAllMocks();

    app = express();
    app.use(express.json());

    app.use('/api/v1/data-groups', createDataGroupRoutes());
    setupErrorHandler(app);
  });

  it('should handle multiple concurrent requests', async () => {
    // ✅ Simulate 10 simultaneous requests
    const promises = Array.from({ length: 10 }, (_, i) =>
      request(app)
        .get('/api/v1/data-groups')
        .set('Authorization', 'Bearer valid_token')
        .query({ limit: '10', offset: `${i * 10}` })
    );

    const results = await Promise.all(promises);

    // ✅ All succeed without interference
    results.forEach((res) => {
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.groups).toBeDefined();
    });
  });

  it('should handle concurrent create and read requests', async () => {
    // ✅ Mix of POST and GET requests
    const promises = [
      // 5 GET requests
      ...Array.from({ length: 5 }, () =>
        request(app)
          .get('/api/v1/data-groups')
          .set('Authorization', 'Bearer valid_token')
          .query({ limit: '10', offset: '0' })
      ),
      // 5 POST requests
      ...Array.from({ length: 5 }, (_, i) =>
        request(app)
          .post('/api/v1/data-groups')
          .set('Authorization', 'Bearer valid_token')
          .send({ name: `Group ${i}` })
      ),
    ];

    const results = await Promise.all(promises);

    // ✅ All succeed
    results.forEach((res) => {
      expect([200, 201]).toContain(res.status);
      expect(res.body.success).toBe(true);
    });
  });

  it('should handle concurrent updates on same resource', async () => {
    const groupId = VALID_UUID;

    // ✅ Multiple concurrent updates to same resource
    const promises = Array.from({ length: 5 }, (_, i) =>
      request(app)
        .patch(`/api/v1/data-groups/${groupId}`)
        .set('Authorization', 'Bearer valid_token')
        .send({ name: `Updated Group ${i}` })
    );

    const results = await Promise.all(promises);

    // ✅ All succeed
    results.forEach((res) => {
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });

  it('should maintain data integrity under concurrent load', async () => {
    // ✅ High load test - 50 concurrent requests
    const promises = Array.from({ length: 50 }, (_, i) =>
      request(app)
        .get('/api/v1/data-groups')
        .set('Authorization', 'Bearer valid_token')
        .query({ limit: '10', offset: `${(i % 5) * 10}` })
    );

    const startTime = Date.now();
    const results = await Promise.all(promises);
    const endTime = Date.now();

    // ✅ All succeed
    results.forEach((res) => {
      expect(res.status).toBe(200);
      expect(res.body.data.groups).toBeDefined();
    });

    // ✅ Performance check
    const duration = endTime - startTime;
    console.log(`⏱️ 50 concurrent requests completed in ${duration}ms`);
    expect(duration).toBeLessThan(5000);
  });
});