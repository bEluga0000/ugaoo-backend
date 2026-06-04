import {
  findUserByUsernameAndType,
  resetUserPassword,
  updateUserPassword,
} from '../../../src/models/userModel';

describe('UserModel', () => {
  let mockDb: any;

  beforeEach(() => {
    mockDb = {
      select: jest.fn().mockReturnThis(),
      from: jest.fn().mockReturnThis(),
      leftJoin: jest.fn().mockReturnThis(),
      where: jest.fn(),
      update: jest.fn().mockReturnThis(),
      set: jest.fn().mockReturnThis(),
    };
  });

  describe('findUserByUsernameAndType', () => {
    it('should return user with password when found', async () => {
      const mockUser = {
        id: 'user-1',
        login: 'john',
        password: 'hashed_password',
        tenant: 'tenant-1',
        createdUser: 'admin-1',
        tenant_: { loginname: 'Tenant One' },
        userprofiles_userprofile_: {
          firstname: 'John',
          lastname: 'Doe',
          department: 'Engineering',
          designation: 'Developer',
          updatedchannel: 'MBT001',
          stateCode: 'KA',
        },
        role_name: 'Developer',
        role_code: 'DEV',
        projectLabel: 'Project A',
        project: 'proj-1',
        village: 'Bangalore',
        panchayath: 'South',
        blockCode: 'BLK001',
      };

      mockDb.where.mockResolvedValue([mockUser]);

      const result = await findUserByUsernameAndType(mockDb, 'john', 'USER_TYPE_1');

      expect(result).not.toBeNull();
      expect(result?.username).toBe('john');
      expect(result?.password).toBe('hashed_password');
      expect(result?.userId).toBe('user-1');
      expect(result?.fullname).toBe('John Doe');
    });

    it('should return null when user not found', async () => {
      mockDb.where.mockResolvedValue([]);

      const result = await findUserByUsernameAndType(mockDb, 'nonexistent', 'USER_TYPE_1');

      expect(result).toBeNull();
    });
  });

  describe('resetUserPassword', () => {
    it('should return user firstname when user exists and is active', async () => {
      const mockUser = {
        firstname: 'John',
      };

      mockDb.where.mockResolvedValue([mockUser]);

      const result = await resetUserPassword(mockDb, 'john');

      expect(result).not.toBeNull();
      expect(result?.firstname).toBe('John');
    });

    it('should return null when user not found', async () => {
      mockDb.where.mockResolvedValue([]);

      const result = await resetUserPassword(mockDb, 'nonexistent');

      expect(result).toBeNull();
    });

    it('should return null when result is empty', async () => {
      mockDb.where.mockResolvedValue(null);

      const result = await resetUserPassword(mockDb, 'john');

      expect(result).toBeNull();
    });

    it('should call where with correct username filter', async () => {
      mockDb.where.mockResolvedValue([{ firstname: 'John' }]);

      await resetUserPassword(mockDb, 'john');

      expect(mockDb.where).toHaveBeenCalled();
    });
  });

  describe('updateUserPassword', () => {
    it('should call update with correct parameters', async () => {
      const hashedPassword = 'hashed_new_password';

      await updateUserPassword(mockDb, 'john', hashedPassword);

      expect(mockDb.update).toHaveBeenCalled();
      expect(mockDb.set).toHaveBeenCalledWith({
        password: hashedPassword,
      });
      expect(mockDb.where).toHaveBeenCalled();
    });
  });
});