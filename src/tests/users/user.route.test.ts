import { Elysia } from 'elysia';
import { UserRoute } from '../../routes/user.routes';
import { User } from '../../db/models/user.model';
import * as userControllerModule from '../../controllers/user.controller';
import { UserRole } from '../../common/constants';

// Create mock for the controller class
const mockUserController = {
  createUser: jest.fn(),
  getUsers: jest.fn(),
  updateUser: jest.fn(),
  getUser: jest.fn(),
  deleteUser: jest.fn(),
  restoreUser: jest.fn(),
};

// Mock UserController to use the above mock
jest.spyOn(userControllerModule, 'UserController').mockImplementation(() => mockUserController as any);

// Sample mock user
const mockUser: User = {
  id: '1ae4b993-5756-4124-bf74-1bf151167124',
  fullName: 'Test User',
  email: 'test@example.com',
  role: UserRole.USER,
  password: 'StrongP@ss1',
  isActive: true,
  organisationId: null,
} as any;

describe('User Routes with Bun Fetch', () => {
  let app: Elysia;

  beforeEach(() => {
    app = new Elysia();
    UserRoute(app); // assuming route is mounted properly
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('POST /users - should create a user', async () => {
    mockUserController.createUser.mockResolvedValue(mockUser);

    const res = await app.handle(new Request('http://localhost/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Test User',
        email: 'test@example.com',
        password: 'StrongP@ss1',
        role: UserRole.USER,
        isActive: true
      })
    }));

    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.fullName).toBe('Test User');
    expect(mockUserController.createUser).toHaveBeenCalled();
  });

  it('GET /users - should fetch users', async () => {
    mockUserController.getUsers.mockResolvedValue([mockUser]);

    const res = await app.handle(new Request('http://localhost/users', {
      method: 'GET'
    }));

    const body = await res.json();
    expect(res.status).toBe(200);
    expect(Array.isArray(body)).toBe(true);
    expect(body[0].email).toBe('test@example.com');
  });

  it('GET /users/:id - should fetch single user', async () => {
    mockUserController.getUser.mockResolvedValue(mockUser);

    const res = await app.handle(new Request('http://localhost/users/1ae4b993-5756-4124-bf74-1bf151167124', {
      method: 'GET'
    }));

    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.id).toBe('1ae4b993-5756-4124-bf74-1bf151167124');
  });

  it('PUT /users/:id - should update user', async () => {
    mockUserController.updateUser.mockResolvedValue(mockUser);

    const res = await app.handle(new Request('http://localhost/users/1ae4b993-5756-4124-bf74-1bf151167124', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName: 'Updated Name' })
    }));

    const body = await res.json();
    expect(res.status).toBe(200);
    expect(mockUserController.updateUser).toHaveBeenCalledWith('1ae4b993-5756-4124-bf74-1bf151167124', { fullName: 'Updated Name' });
  });

  it('DELETE /users/:id - should delete user', async () => {
    mockUserController.deleteUser.mockResolvedValue({ message: 'User deleted successfully' });

    const res = await app.handle(new Request('http://localhost/users/1ae4b993-5756-4124-bf74-1bf151167124', {
      method: 'DELETE'
    }));

    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.message).toBe('User deleted successfully');
  });

  it('PATCH /users/restore/:id - should restore user', async () => {
    mockUserController.restoreUser.mockResolvedValue({ message: 'User restored successfully' });

    const res = await app.handle(new Request('http://localhost/users/restore/1ae4b993-5756-4124-bf74-1bf151167124', {
      method: 'PATCH'
    }));

    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.message).toBe('User restored successfully');
  });
});
