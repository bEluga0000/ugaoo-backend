// ✅ Mock EVERYTHING before any imports
jest.mock('../../../src/config/env', () => ({
    getConfig: () => ({
      API_PREFIX: '/api/v1',
      JWT_SECRET: 'test_secret_key_that_is_at_least_32_characters_long_for_testing',
      SES_AWS_ACCESS_KEY_ID: 'test_key',
      SES_AWS_SECRET_ACCESS_KEY: 'test_secret',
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
      where: jest.fn(),
      update: jest.fn().mockReturnThis(),
      set: jest.fn().mockReturnThis(),
    }),
    initializeDatabase: jest.fn().mockResolvedValue(undefined),
  }));
  
  jest.mock('../../../src/utils/jwt', () => ({
    generateToken: jest.fn(),
    verifyToken: jest.fn(),
    extractToken: jest.fn(),
  }));
  
  jest.mock('../../../src/utils/password', () => ({
    hashPassword: jest.fn(),
    comparePassword: jest.fn(),
  }));
  
  jest.mock('../../../src/utils/email/emailClient', () => ({
    sendEmail: jest.fn().mockResolvedValue(undefined),
    getEmailClient: jest.fn(),
    initializeEmailClient: jest.fn(),
  }));
  
  jest.mock('../../../src/models/userModel', () => ({
    findUserByUsernameAndType: jest.fn(),
    resetUserPassword: jest.fn(),
    updateUserPassword: jest.fn(),
  }));
  
  // ✅ NOW import after all mocks
  import request from 'supertest';
  import express, { Express } from 'express';
  import { createAuthRoutes } from '../../../src/routes/auth';
  import { setupErrorHandler } from '../../../src/middleware/errorHandler';
  import * as userModel from '../../../src/models/userModel';
  import * as passwordUtils from '../../../src/utils/password';
  import * as jwtUtils from '../../../src/utils/jwt';
  import * as emailService from '../../../src/utils/email/emailClient';
import { extractToken } from '../../../src/utils/jwt';
import { AppError, ErrorCodes } from '../../../src/types/domain';
  
  describe('Auth Routes - Integration', () => {
    let app: Express;
  
    beforeEach(() => {
      jest.clearAllMocks();
  
      app = express();
      app.use(express.json());
  
      // Add routes
      app.use('/api/v1/auth', createAuthRoutes());
  
      // Error handler
      setupErrorHandler(app);
    });  
    describe('POST /api/v1/auth/reset-password', () => {
      it('should return 400 when username is missing', async () => {
        const response = await request(app)
          .post('/api/v1/auth/reset-password')
          .send({});
  
        expect(response.status).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.error.code).toBe('VALIDATION_ERROR');
      });
  
      it('should return 400 when username is empty string', async () => {
        const response = await request(app)
          .post('/api/v1/auth/reset-password')
          .send({
            username: '',
          });
  
        expect(response.status).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.error.code).toBe('VALIDATION_ERROR');
      });
  
      it('should return 404 when user not found', async () => {
        (userModel.resetUserPassword as jest.Mock).mockResolvedValue(null);
  
        const response = await request(app)
          .post('/api/v1/auth/reset-password')
          .send({
            username: 'nonexistent',
          });
  
        expect(response.status).toBe(404);
        expect(response.body.success).toBe(false);
        expect(response.body.error.code).toBe('USER_NOT_FOUND');
      });
  
      it('should return 200 and send email on successful reset', async () => {
        (userModel.resetUserPassword as jest.Mock).mockResolvedValue({
          firstname: 'John',
        });
        (passwordUtils.hashPassword as jest.Mock).mockResolvedValue('hashed_temp_password');
        (emailService.sendEmail as jest.Mock).mockResolvedValue(undefined);
  
        const response = await request(app)
          .post('/api/v1/auth/reset-password')
          .send({
            username: 'john',
          });
  
        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data.message).toContain('Password reset successful');
      });
  
      it('should return 200 even if email fails', async () => {
        (userModel.resetUserPassword as jest.Mock).mockResolvedValue({
          firstname: 'John',
        });
        (passwordUtils.hashPassword as jest.Mock).mockResolvedValue('hashed_temp_password');
        (emailService.sendEmail as jest.Mock).mockRejectedValue(
          new Error('Email service down')
        );
  
        const response = await request(app)
          .post('/api/v1/auth/reset-password')
          .send({
            username: 'john',
          });
  
        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
      });
  
      it('should trim whitespace from username', async () => {
        (userModel.resetUserPassword as jest.Mock).mockResolvedValue({
          firstname: 'John',
        });
        (passwordUtils.hashPassword as jest.Mock).mockResolvedValue('hashed_temp_password');
        (emailService.sendEmail as jest.Mock).mockResolvedValue(undefined);
  
        const response = await request(app)
          .post('/api/v1/auth/reset-password')
          .send({
            username: '  john_doe  ',
          });
  
        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
      });
  
      it('should call hashPassword with generated temporary password', async () => {
        (userModel.resetUserPassword as jest.Mock).mockResolvedValue({
          firstname: 'John',
        });
        (passwordUtils.hashPassword as jest.Mock).mockResolvedValue('hashed_temp_password');
        (emailService.sendEmail as jest.Mock).mockResolvedValue(undefined);
  
        await request(app)
          .post('/api/v1/auth/reset-password')
          .send({
            username: 'john',
          });
  
        expect(passwordUtils.hashPassword).toHaveBeenCalled();
        const tempPassword = (passwordUtils.hashPassword as jest.Mock).mock.calls[0][0];
        expect(tempPassword).toMatch(/^JOH/);
      });
  
      it('should call updateUserPassword with hashed password', async () => {
        (userModel.resetUserPassword as jest.Mock).mockResolvedValue({
          firstname: 'John',
        });
        (passwordUtils.hashPassword as jest.Mock).mockResolvedValue('hashed_temp_password');
        (emailService.sendEmail as jest.Mock).mockResolvedValue(undefined);
  
        await request(app)
          .post('/api/v1/auth/reset-password')
          .send({
            username: 'john',
          });
  
        expect(userModel.updateUserPassword).toHaveBeenCalledWith(
          expect.anything(),
          'john',
          'hashed_temp_password'
        );
      });
    });
    describe('GET /api/v1/auth/profile', () => {
      beforeEach(() => {
        jest.clearAllMocks();
      });
    
      it('should return 401 when no token provided', async () => {
        (extractToken as jest.Mock).mockImplementation(() => {
          throw new AppError(
            ErrorCodes.UNAUTHORIZED,
            401,
            'Missing or invalid authorization header'
          );
        });
    
        const response = await request(app)
          .get('/api/v1/auth/profile')
          .send();
    
        expect(response.status).toBe(401);
        expect(response.body.success).toBe(false);
        expect(response.body.error.code).toBe('UNAUTHORIZED');
      });
    
      it('should return 401 when token is invalid', async () => {
        (extractToken as jest.Mock).mockReturnValue('invalid_token');
        (jwtUtils.verifyToken as jest.Mock).mockRejectedValue(
          new AppError(ErrorCodes.UNAUTHORIZED, 401, 'Invalid token')
        );
    
        const response = await request(app)
          .get('/api/v1/auth/profile')
          .set('Authorization', 'Bearer invalid_token')
          .send();
    
        expect(response.status).toBe(401);
        expect(response.body.success).toBe(false);
        expect(response.body.error.code).toBe('UNAUTHORIZED');
      });
    
      it('should return 401 when authorization header is malformed', async () => {
        (extractToken as jest.Mock).mockImplementation(() => {
          throw new AppError(
            ErrorCodes.UNAUTHORIZED,
            401,
            'Missing or invalid authorization header'
          );
        });
    
        const response = await request(app)
          .get('/api/v1/auth/profile')
          .set('Authorization', 'InvalidToken')
          .send();
    
        expect(response.status).toBe(401);
        expect(response.body.success).toBe(false);
      });
    
      it('should return 200 with full user auth data from token', async () => {
        const mockPayload = {
          userId: 'user-1',
          username: 'john',
          fullname: 'John Doe',
          userType: 'USER_TYPE_1',
          designation: 'Senior Developer',
          department: 'Engineering',
          mbtCode: 'MBT001',
          state: 'KA',
          project: 'proj-1',
          projectLabel: 'Project A',
          village: 'Bangalore',
          panchayath: 'South',
          blockCode: 'BLK001',
          role: { name: 'Developer', code: 'DEV' },
          admin: { userId: 'admin-1', tenantId: 'tenant-1', tenantName: 'Tenant One' },
        };
    
        (extractToken as jest.Mock).mockReturnValue('valid_token');
        (jwtUtils.verifyToken as jest.Mock).mockResolvedValue(mockPayload);
    
        const response = await request(app)
          .get('/api/v1/auth/profile')
          .set('Authorization', 'Bearer valid_token_12345')
          .send();
    
        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data.user.userId).toBe('user-1');
        expect(response.body.data.user.designation).toBe('Senior Developer');
        expect(response.body.data.user.department).toBe('Engineering');
      });
    
      it('should return all user fields in profile', async () => {
        const mockPayload = {
          userId: 'user-1',
          username: 'john',
          fullname: 'John Doe',
          userType: 'USER_TYPE_1',
          designation: 'Senior Developer',
          department: 'Engineering',
          mbtCode: 'MBT001',
          state: 'KA',
          project: 'proj-1',
          projectLabel: 'Project A',
          village: 'Bangalore',
          panchayath: 'South',
          blockCode: 'BLK001',
          role: { name: 'Developer', code: 'DEV' },
          admin: { userId: 'admin-1', tenantId: 'tenant-1', tenantName: 'Tenant One' },
        };
    
        (extractToken as jest.Mock).mockReturnValue('token');
        (jwtUtils.verifyToken as jest.Mock).mockResolvedValue(mockPayload);
    
        const response = await request(app)
          .get('/api/v1/auth/profile')
          .set('Authorization', 'Bearer token')
          .send();
    
        const user = response.body.data.user;
    
        expect(user).toHaveProperty('userId');
        expect(user).toHaveProperty('username');
        expect(user).toHaveProperty('fullname');
        expect(user).toHaveProperty('userType');
        expect(user).toHaveProperty('designation');
        expect(user).toHaveProperty('department');
        expect(user).toHaveProperty('mbtCode');
        expect(user).toHaveProperty('state');
        expect(user).toHaveProperty('project');
        expect(user).toHaveProperty('role');
        expect(user).toHaveProperty('admin');
      });
    });
  });