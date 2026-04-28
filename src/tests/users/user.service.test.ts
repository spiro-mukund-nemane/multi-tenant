import { UserService } from '../../services/user.service';
import { User } from '../../db/models/user.model';
import { ConflictException, BadRequestException } from '../../common/custom.error';
import { UniqueConstraintError, ValidationError, ForeignKeyConstraintError } from 'sequelize';
import { UserRole } from '../../common/constants';
import { InternalServerError, NotFoundError } from 'elysia';

// Mock the User model methods
jest.mock('../../db/models/user.model');

const mockUser = {
  id: '123',
  fullName: 'John Doe',
  email: 'john@example.com',
  role: 'USER',
  isActive: true,
  update: jest.fn().mockResolvedValue(this),
  destroy: jest.fn(),
  restore: jest.fn(),
};

describe('UserService', () => {
  const service = new UserService();

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('createUser', () => {
    it('should create a user', async () => {
      (User.create as jest.Mock).mockResolvedValue(mockUser);

      const user = await service.createUser({
        fullName: 'John Doe',
        email: 'john@example.com',
        password: 'StrongP@ss1',
        role: UserRole.USER,
        isActive: true
      });

      expect(User.create).toHaveBeenCalled();
      expect(user).toEqual(mockUser);
    });

    it('should throw ConflictException on UniqueConstraintError', async () => {
      (User.create as jest.Mock).mockRejectedValue(new UniqueConstraintError({ errors: [] }));

      await expect(service.createUser({} as any)).rejects.toThrow(ConflictException);
    });

    it('should throw BadRequestException on ValidationError', async () => {
      const error = new ValidationError('Validation failed', [
        { message: 'Invalid email' } as any,
      ]);
      (User.create as jest.Mock).mockRejectedValue(error);

      await expect(service.createUser({} as any)).rejects.toThrow(BadRequestException);
    });

    it('should throw ForeignKeyConstraintError on not found organisation od', async () => {

      (User.create as jest.Mock).mockRejectedValue(new ForeignKeyConstraintError({}));

      await expect(service.createUser({} as any)).rejects.toThrow(BadRequestException);
    });

    it('should throw InternalServerError', async () => {
      (User.create as jest.Mock).mockRejectedValue(new InternalServerError('InternalServerError'));

      await expect(service.createUser({} as any)).rejects.toThrow(InternalServerError);
    });
  });

  describe('updateUser', () => {
    const updatePayload = { fullName: 'Updated Name' };
  
    it('should update and return the user', async () => {
      const updatedUser = { ...mockUser, fullName: 'Updated Name' };
      mockUser.update.mockResolvedValue(updatedUser);
      (User.findByPk as jest.Mock).mockResolvedValue(mockUser);
  
      const result = await service.updateUser('123', updatePayload);
  
      expect(User.findByPk).toHaveBeenCalledWith('123', { paranoid: false });
      expect(mockUser.update).toHaveBeenCalledWith(updatePayload);
      expect(result).toEqual(updatedUser);
    });
  
    it('should throw NotFoundError if user not found', async () => {
      (User.findByPk as jest.Mock).mockResolvedValue(null);
  
      await expect(service.updateUser('999', updatePayload)).rejects.toThrow(NotFoundError);
    });
  
    it('should throw ConflictException on UniqueConstraintError', async () => {
      (User.findByPk as jest.Mock).mockResolvedValue(mockUser);
      mockUser.update.mockRejectedValue(new UniqueConstraintError({ errors: [] }));
  
      await expect(service.updateUser('123', updatePayload)).rejects.toThrow(ConflictException);
    });
  
    it('should throw BadRequestException on ValidationError', async () => {
      const error = new ValidationError('Validation failed', [
        { message: 'Invalid name' } as any,
      ]);
      (User.findByPk as jest.Mock).mockResolvedValue(mockUser);
      mockUser.update.mockRejectedValue(error);
  
      await expect(service.updateUser('123', updatePayload)).rejects.toThrow(BadRequestException);
    });
  
    it('should throw BadRequestException on ForeignKeyConstraintError', async () => {
      (User.findByPk as jest.Mock).mockResolvedValue(mockUser);
      mockUser.update.mockRejectedValue(new ForeignKeyConstraintError({}));
  
      await expect(service.updateUser('123', updatePayload)).rejects.toThrow(BadRequestException);
    });
  
    it('should throw InternalServerError on unknown error', async () => {
      (User.findByPk as jest.Mock).mockResolvedValue(mockUser);
      mockUser.update.mockRejectedValue(new Error('Unknown error'));
  
      await expect(service.updateUser('123', updatePayload)).rejects.toThrow(InternalServerError);
    });
  });

  describe('getUsers', () => {
    it('should return all users with scope', async () => {
      const findAllMock = jest.fn().mockResolvedValue([mockUser]);
      (User.scope as any) = jest.fn().mockReturnValue({ findAll: findAllMock });

      const users = await service.getUsers({ isActive: true });
      expect(users).toEqual([mockUser]);
      expect(User.scope).toHaveBeenCalledWith('withAll');
    });

    it('should return all users with scope', async () => {
      const findAllMock = jest.fn().mockResolvedValue([mockUser]);
      (User.scope as any) = jest.fn().mockReturnValue({ findAll: findAllMock });

      const users = await service.getUsers({});
      expect(users).toEqual([mockUser]);
      expect(User.scope).toHaveBeenCalledWith('withAll');
    });
  });

  describe('getUser', () => {
    it('should return user by ID', async () => {
      const findByPkMock = jest.fn().mockResolvedValue(mockUser);
      (User.scope as any) = jest.fn().mockReturnValue({ findByPk: findByPkMock });

      const user = await service.getUser('123');
      expect(user).toEqual(mockUser);
      expect(findByPkMock).toHaveBeenCalledWith('123', { paranoid: false });
    });

    it('should throw user not found', async () => {
      const findByPkMock = jest.fn().mockResolvedValue(null);
      (User.scope as any) = jest.fn().mockReturnValue({ findByPk: findByPkMock });
      await expect(service.getUser('123')).rejects.toThrow(NotFoundError);
    });
  });

  describe('deleteUser', () => {
    it('should delete a user', async () => {
      (User.findByPk as jest.Mock).mockResolvedValue(mockUser);
      const result = await service.deleteUser('123');
      expect(mockUser.destroy).toHaveBeenCalled();
      expect(result).toEqual({ message: 'User deleted successfully' });
    });

    it('should throw user not found', async () => {
      (User.findByPk as jest.Mock).mockResolvedValue(null);
      await expect(service.deleteUser('123')).rejects.toThrow(NotFoundError);
    });
  });

  describe('restoreUser', () => {
    it('should restore a user', async () => {
      (User.findByPk as jest.Mock).mockResolvedValue(mockUser);
      const result = await service.restoreUser('123');
      expect(mockUser.restore).toHaveBeenCalled();
      expect(result).toEqual({ message: 'User restored successfully' });
    });

    it('should throw user not found', async () => {
      (User.findByPk as jest.Mock).mockResolvedValue(null);
      await expect(service.restoreUser('123')).rejects.toThrow(NotFoundError);
    });
  });
});
