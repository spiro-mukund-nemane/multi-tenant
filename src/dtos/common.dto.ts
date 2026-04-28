import { t } from 'elysia';

export const UUIDParamSchema = t.Object({
  id: t.String({
    format: 'uuid',
    example: '1ae4b993-5756-4124-bf74-1bf151167124',
    error: 'Expected string to match \'uuid\' format',
  })
});
