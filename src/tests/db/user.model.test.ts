import { Sequelize } from 'sequelize-typescript';
import { User, Organisation } from '../../db/models';
import { UserRole } from '../../common/constants';
import { UniqueConstraintError, type CreationAttributes } from 'sequelize';
import * as bcrypt from 'bcryptjs';
import { ValidationError } from 'elysia';

// Mock bcrypt.hash properly before imports use it
jest.mock('bcryptjs', () => ({
  ...jest.requireActual('bcryptjs'),
  hash: jest.fn().mockResolvedValue('mocked-hash'),
}));

beforeEach(() => {
  (bcrypt.hash as jest.Mock).mockResolvedValue('mocked-hash');
});

describe('User Model', () => {
  let sequelize: Sequelize;

  beforeAll(async () => {
    sequelize = new Sequelize({
      dialect: 'sqlite',
      storage: ':memory:',
      logging: false,
    });

    sequelize.addModels([User, Organisation]);
    await sequelize.sync();
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe('User Model - Field Validations & Defaults', () => {
    it('should fail if fullName is null', async () => {
      const user = User.build({
        email: 'test@example.com',
        password: 'StrongP@ss1',
        role: UserRole.USER,
        isActive: true,
      } as CreationAttributes<User>);

      await expect(user.validate()).rejects.toThrow(/notNull Violation: User.fullName cannot be null/);
    });

    it('should fail if email is not valid', async () => {
      const user = User.build({
        fullName: 'Test User',
        email: 'invalid-email',
        password: 'StrongP@ss1',
        role: UserRole.USER,
        isActive: true,
      } as CreationAttributes<User>);

      await expect(user.validate()).rejects.toThrow(/Validation error: Validation isEmail on email failed/);
    });

    it('should fail if email is not unique', async () => {
      const user = {
        fullName: 'User A',
        email: 'unique@example.com',
        password: 'StrongP@ss1',
        role: UserRole.USER,
        isActive: true,
      } as CreationAttributes<User>;

      await User.create(user);

      await expect(User.create(user)).rejects.toThrow(UniqueConstraintError);
    });

    it('should default role to USER', async () => {
      const user = await User.create({
        fullName: 'Default Role',
        email: 'role@example.com',
        password: 'StrongP@ss1',
        isActive: true,
      } as CreationAttributes<User>);

      expect(user.role).toBe(UserRole.USER);
    });

    it('should fail if role is invalid', async () => {
      await expect(
        User.create({
          fullName: 'Test User',
          email: 'test2@example.com',
          password: 'StrongP@ss1',
          role: 'INVALID_ROLE' as any,
          isActive: true,
        } as CreationAttributes<User>)
      ).rejects.toThrow(/Role must be one of the allowed values/);
    });

    it('should default isActive to false', async () => {
      const user = await User.create({
        fullName: 'Inactive User',
        email: 'inactive@example.com',
        password: 'StrongP@ss1',
      } as CreationAttributes<User>);

      expect(user.isActive).toBe(false);
    });
  });

  describe('Password Validation (isStrongPassword)', () => {
    it('should pass with a strong password', async () => {
      const user = User.build({
        fullName: 'John Doe',
        email: 'john@example.com',
        password: 'StrongP@ss1',
        role: UserRole.USER,
        isActive: true,
      } as CreationAttributes<User>);

      await expect(user.validate()).resolves.not.toThrow();
    });

    it('should fail with a weak password', async () => {
      const user = User.build({
        fullName: 'John Doe',
        email: 'john@example.com',
        password: 'weakpass',
        role: UserRole.USER,
        isActive: true,
      } as CreationAttributes<User>);

      await expect(user.validate()).rejects.toThrow(
        'Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.'
      );
    });
  });

  describe('Password Hashing', () => {
    it('should hash password on create', async () => {
      const plainPassword = 'StrongP@ss1';

      // Simulate resolved hash
      (bcrypt.hash as jest.Mock).mockResolvedValue('hashed-password');

      const user = User.build({
        fullName: 'John Doe',
        email: 'john@example.com',
        password: plainPassword,
        role: UserRole.USER,
        isActive: true,
      } as CreationAttributes<User>);

      // Simulate change detection
      user.changed = (((key?: string) => key === 'password') as unknown) as typeof user.changed;

      await User.hashPassword(user);

      expect(bcrypt.hash).toHaveBeenCalledWith(plainPassword, expect.any(String));
      expect(user.password).toBe('hashed-password');
    });

    it('should not hash password if it has not changed', async () => {
      (bcrypt.hash as jest.Mock).mockClear(); // reset call count

      const user = User.build({
        fullName: 'John Doe',
        email: 'john@example.com',
        password: 'StrongP@ss1',
        role: UserRole.USER,
        isActive: true,
      } as CreationAttributes<User>);

      // Simulate password not changed
      user.changed = (((key?: string) => key === 'password' ? false : true) as unknown) as typeof user.changed;

      await User.hashPassword(user);

      expect(bcrypt.hash).not.toHaveBeenCalled();
    });
  });
});
