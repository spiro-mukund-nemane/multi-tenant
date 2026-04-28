import { t } from 'elysia';

export const ConflictResponse = t.Object({
  error: t.String({ example: 'Email is already in use' }),
  code: t.String({ example: 'Conflict' }),
});

export const BadRequestResponse = t.Object({
  error: t.String({example: 'Expected string to match \'email\' format'}),
  code: t.String({ example: 'VALIDATION' }),
});

export const NotFoundResponse = t.Object({
  error: t.String({ example: 'User not found'}),
  code: t.String({ example: 'NOT_FOUND' }),
});

export const InternalServerErrorResponse = t.Object({
  error: t.String({example: 'Something went wrong'}),
  code: t.String({ example: 'INTERNAL_SERVER_ERROR' }),
});
