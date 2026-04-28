import { UserController } from '../../controllers/user.controller';
import { UserService } from '../../services/user.service';
import type { CreateUser, UpdateUser } from '../../types/user.types';
import type { User } from '../../db/models/user.model';
import { UserRole } from '../../common/constants';

describe('UserController', () => {
  const mockUserService: jest.Mocked<UserService> = {
    createUser: jest.fn(),
    updateUser: jest.fn(),
    getUsers: jest.fn(),
    getUser: jest.fn(),
    deleteUser: jest.fn(),
    restoreUser: jest.fn()
  } as any;

  const controller = new UserController(mockUserService);

  const mockUser = {
    id: '123',
    fullName: 'John Doe',
    email: 'john@example.com',
    role: 'USER',
    isActive: true
  } as unknown as User;

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should create a user', async () => {
    mockUserService.createUser.mockResolvedValue(mockUser);

    const payload: CreateUser = {
      fullName: 'John Doe',
      email: 'john@example.com',
      password: 'StrongP@ss1',
      role: UserRole.USER,
      isActive: true
    };

    const result = await controller.createUser(payload);

    expect(mockUserService.createUser).toHaveBeenCalledWith(payload);
    expect(result).toEqual(mockUser);
  });

  it('should update a user', async () => {
    mockUserService.updateUser.mockResolvedValue(mockUser);

    const payload: UpdateUser = {
      fullName: 'Updated Name'
    };

    const result = await controller.updateUser('123', payload);

    expect(mockUserService.updateUser).toHaveBeenCalledWith('123', payload);
    expect(result).toEqual(mockUser);
  });

  it('should get users', async () => {
    mockUserService.getUsers.mockResolvedValue([mockUser]);

    const result = await controller.getUsers({ isActive: true });

    expect(mockUserService.getUsers).toHaveBeenCalledWith({ isActive: true });
    expect(result).toEqual([mockUser]);
  });

  it('should get single user', async () => {
    mockUserService.getUser.mockResolvedValue(mockUser);

    const result = await controller.getUser('123');

    expect(mockUserService.getUser).toHaveBeenCalledWith('123');
    expect(result).toEqual(mockUser);
  });

  it('should delete user', async () => {
    const message = { message: 'User deleted successfully' };
    mockUserService.deleteUser.mockResolvedValue(message);

    const result = await controller.deleteUser('123');

    expect(mockUserService.deleteUser).toHaveBeenCalledWith('123');
    expect(result).toEqual(message);
  });

  it('should restore user', async () => {
    const message = { message: 'User restored successfully' };
    mockUserService.restoreUser.mockResolvedValue(message);

    const result = await controller.restoreUser('123');

    expect(mockUserService.restoreUser).toHaveBeenCalledWith('123');
    expect(result).toEqual(message);
  });
});
