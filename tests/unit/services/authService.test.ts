
jest.mock('../../../src/utils/jwt', () => ({
  generateToken: jest.fn(),
  verifyToken: jest.fn(),
  extractToken: jest.fn(),
}));
jest.mock('../../../src/config/env', () => ({
  getConfig: () => ({
    JWT_SECRET: 'test_secret_key_that_is_at_least_32_characters_long_for_testing',
    SES_AWS_ACCESS_KEY_ID: 'test_key',
    SES_AWS_SECRET_ACCESS_KEY: 'test_secret',
    NODE_ENV: 'test',
  }),
}));

import { login, resetPassword } from '../../../src/services/authService';
import * as userModel from '../../../src/models/userModel';
import * as jwtUtils from '../../../src/utils/jwt';
import * as passwordUtils from '../../../src/utils/password';
import * as emailService from '../../../src/utils/email/emailClient';
import { AppError, ErrorCodes } from '../../../src/types/domain';

jest.mock('../../../src/models/userModel');
jest.mock('../../../src/utils/jwt');
jest.mock('../../../src/utils/password');
jest.mock('../../../src/utils/email/emailClient');
jest.mock('../../../src/config/logger', () => ({
  getLogger: () => ({
    warn: jest.fn(),
    info: jest.fn(),
    error: jest.fn(),
  }),
}));

describe('AuthService', () => {
  const mockDb = {};

  const mockUser = {
    userId: 'user-1',
    username: 'john',
    fullname: 'John Doe',
    password: 'hashed_password',
    userType: 'USER_TYPE_1',
    admin: {
      userId: 'admin-1',
      tenantId: 'tenant-1',
      tenantName: 'Tenant One',
    },
    role: {
      name: 'Developer',
      code: 'DEV',
    },
    designation: 'Senior Developer',
    department: 'Engineering',
    mbtCode: 'MBT001',
    state: 'KA',
    project: 'proj-1',
    projectLabel: 'Project A',
    village: 'Bangalore',
    panchayath: 'South',
    blockCode: 'BLK001',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('should return accessToken and full user info', async () => {
      const mockUser = {
        userId: 'user-1',
        username: 'john',
        fullname: 'John Doe',
        password: 'hashed_password',
        userType: 'USER_TYPE_1',
        admin: { userId: 'admin-1', tenantId: 'tenant-1', tenantName: 'Tenant One' },
        role: { name: 'Developer', code: 'DEV' },
        designation: 'Senior Developer',
        department: 'Engineering',
        mbtCode: 'MBT001',
        state: 'KA',
        project: 'proj-1',
        projectLabel: 'Project A',
        village: 'Bangalore',
        panchayath: 'South',
        blockCode: 'BLK001',
      };
  
      (userModel.findUserByUsernameAndType as jest.Mock).mockResolvedValue(mockUser);
      (passwordUtils.comparePassword as jest.Mock).mockResolvedValue(true);
      (jwtUtils.generateToken as jest.Mock).mockResolvedValue('mock_token_with_full_user_data');
  
      const result = await login(mockDb, {
        username: 'john',
        password: 'password123',
        userType: 'USER_TYPE_1',
      });
  
      // ✅ Verify token is generated with full user object
      expect(jwtUtils.generateToken).toHaveBeenCalledWith(mockUser);
      expect(result.accessToken).toBe('mock_token_with_full_user_data');
      expect(result.user.userId).toBe('user-1');
      expect(result.user.designation).toBe('Senior Developer');
      expect(result.user.department).toBe('Engineering');
    });
  
    it('should include all user fields in token', async () => {
      const mockUser = {
        userId: 'user-1',
        username: 'john',
        fullname: 'John Doe',
        password: 'hashed_password',
        userType: 'USER_TYPE_1',
        admin: { userId: 'admin-1', tenantId: 'tenant-1', tenantName: 'Tenant One' },
        role: { name: 'Developer', code: 'DEV' },
        designation: 'Senior Developer',
        department: 'Engineering',
        mbtCode: 'MBT001',
        state: 'KA',
        project: 'proj-1',
        projectLabel: 'Project A',
        village: 'Bangalore',
        panchayath: 'South',
        blockCode: 'BLK001',
      };
  
      (userModel.findUserByUsernameAndType as jest.Mock).mockResolvedValue(mockUser);
      (passwordUtils.comparePassword as jest.Mock).mockResolvedValue(true);
      (jwtUtils.generateToken as jest.Mock).mockResolvedValue('token');
  
      await login(mockDb, {
        username: 'john',
        password: 'password123',
        userType: 'USER_TYPE_1',
      });
  
      // ✅ Verify all user fields are passed to generateToken
      const tokenCall = (jwtUtils.generateToken as jest.Mock).mock.calls[0][0];
      expect(tokenCall).toHaveProperty('userId');
      expect(tokenCall).toHaveProperty('username');
      expect(tokenCall).toHaveProperty('designation');
      expect(tokenCall).toHaveProperty('department');
      expect(tokenCall).toHaveProperty('admin');
      expect(tokenCall).toHaveProperty('role');
    });
  });

  describe('resetPassword', () => {
    it('should reset password and send email successfully', async () => {
      (userModel.resetUserPassword as jest.Mock).mockResolvedValue({
        firstname: 'John',
      });
      (passwordUtils.hashPassword as jest.Mock).mockResolvedValue('hashed_temp_password');
      (emailService.sendEmail as jest.Mock).mockResolvedValue(undefined);

      const result = await resetPassword(mockDb, { username: 'john' });

      expect(result.message).toBe(
        'Password reset successful. Check your email for the new password.'
      );
      expect(userModel.resetUserPassword).toHaveBeenCalledWith(mockDb, 'john');
      expect(userModel.updateUserPassword).toHaveBeenCalled();
      expect(emailService.sendEmail).toHaveBeenCalled();
    });

    it('should throw USER_NOT_FOUND when user does not exist', async () => {
      (userModel.resetUserPassword as jest.Mock).mockResolvedValue(null);

      await expect(
        resetPassword(mockDb, { username: 'nonexistent' })
      ).rejects.toThrow(AppError);

      await expect(
        resetPassword(mockDb, { username: 'nonexistent' })
      ).rejects.toMatchObject({
        code: ErrorCodes.USER_NOT_FOUND,
        statusCode: 404,
      });
    });

    it('should hash the temporary password before updating', async () => {
      (userModel.resetUserPassword as jest.Mock).mockResolvedValue({
        firstname: 'John',
      });
      (passwordUtils.hashPassword as jest.Mock).mockResolvedValue('hashed_password');
      (emailService.sendEmail as jest.Mock).mockResolvedValue(undefined);

      await resetPassword(mockDb, { username: 'john' });

      expect(passwordUtils.hashPassword).toHaveBeenCalled();
      expect(userModel.updateUserPassword).toHaveBeenCalledWith(
        mockDb,
        'john',
        'hashed_password'
      );
    });

    it('should continue even if email sending fails', async () => {
      (userModel.resetUserPassword as jest.Mock).mockResolvedValue({
        firstname: 'John',
      });
      (passwordUtils.hashPassword as jest.Mock).mockResolvedValue('hashed_password');
      (emailService.sendEmail as jest.Mock).mockRejectedValue(
        new Error('Email service failed')
      );

      const result = await resetPassword(mockDb, { username: 'john' });

      // Should still return success even if email fails
      expect(result.message).toBeDefined();
      expect(userModel.updateUserPassword).toHaveBeenCalled();
    });

    it('should call resetUserPassword with correct username', async () => {
      (userModel.resetUserPassword as jest.Mock).mockResolvedValue({
        firstname: 'John',
      });
      (passwordUtils.hashPassword as jest.Mock).mockResolvedValue('hashed_password');
      (emailService.sendEmail as jest.Mock).mockResolvedValue(undefined);

      await resetPassword(mockDb, { username: 'john_doe' });

      expect(userModel.resetUserPassword).toHaveBeenCalledWith(mockDb, 'john_doe');
    });

    it('should generate temporary password with correct format', async () => {
      (userModel.resetUserPassword as jest.Mock).mockResolvedValue({
        firstname: 'John',
      });
      (passwordUtils.hashPassword as jest.Mock).mockResolvedValue('hashed_password');
      (emailService.sendEmail as jest.Mock).mockResolvedValue(undefined);

      await resetPassword(mockDb, { username: 'john' });

      // Verify hashPassword was called (password was generated)
      expect(passwordUtils.hashPassword).toHaveBeenCalled();
      const tempPassword = (passwordUtils.hashPassword as jest.Mock).mock.calls[0][0];
      
      // Verify password starts with first 3 letters of name
      expect(tempPassword).toMatch(/^JOH/);
    });
  });
});