// user.dto.ts
import { t } from 'elysia';
import { UserRole } from '../common/constants';

// Dynamically create union of enum values
const roleEnum = t.Union(
  (Object.values(UserRole) as string[]).map((role) => t.Literal(role))
);

export const CreateUserSchema = t.Object({
  fullName: t.String({
    example: 'John Doe',
    pattern: '^\\s*\\S.*$',
    error: 'Full name must not be empty or just spaces',
  }),
  email: t.String({
    format: 'email',
    example: 'john@example.com',
  }),
  password: t.String({
    minLength: 8,
    example: 'Pass@123',
    pattern: "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[\\W_]).{8,}$",
    error: 'Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.',
  }),
  role: t.Optional(t.Enum(UserRole, { default: UserRole.USER, example: 'admin' })),
  organisationId: t.Optional(t.String({ format: 'uuid', example: '3d314352-56f5-41d4-891a-ad4768bbad4a' })),
  isActive: t.Optional(t.Boolean({ default: false, example: true }))
});

export const UpdateUserSchema = t.Object({
  fullName: t.Optional(
    t.String({
      example: 'John Doe',
      pattern: '^\\s*\\S.*$',
      error: 'Full name must not be empty or just whitespace',
    })
  ),
  email: t.Optional(t.String({ format: 'email', example: 'john@example.com' })),
  password: t.Optional(t.String({
    minLength: 8,
    example: 'Pass@123',
    pattern: "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[\\W_]).{8,}$",
    error: 'Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.',
  })),
  role: t.Optional(t.Enum(UserRole, { example: 'internal' })),
  organisationId: t.Optional(t.String({ format: 'uuid', example: '3d314352-56f5-41d4-891a-ad4768bbad4a' })),
  isActive: t.Optional(t.Boolean({ example: false }))
});

export const UserResponseSchema = t.Object({
  id: t.String({ format: 'uuid', examples: '1ae4b993-5756-4124-bf74-1bf151167124' }),
  fullName: t.String({ example: 'John Doe'}),
  email: t.String({ format: 'email', example: 'john@example.com' }),
  role: t.String({ example: 'user' }),
  organisationId: t.Union([
    t.String({ example: '3d314352-56f5-41d4-891a-ad4768bbad4a' }),
    t.Null()
  ]),
  isActive: t.Boolean({ example: true }),
  createdAt: t.Optional(t.Date({ example: '2025-06-12 09:00:57.244+00' })),
  updatedAt: t.Optional(t.Date({ example: '2025-06-12 09:00:57.244+00' })),
  deletedAt: t.Optional(
    t.Union([
      t.Date({ example: '2025-06-12 09:00:57.244+00' }),
      t.Null(),
    ]),
  ),
});

export const GetUsersQuerySchema = t.Object({
  isActive: t.Optional(t.Boolean({ description: 'Filter by active status' })),
  includeDeleted: t.Optional(t.Boolean({ description: 'Include soft-deleted users' }))
});

export const DeleteUserResponseSchema = t.Object({
  message: t.String({ example: 'User deleted successfully' })
});

export const RestoreUserResponseSchema = t.Object({
  message: t.String({ example: 'User restored successfully' })
});
