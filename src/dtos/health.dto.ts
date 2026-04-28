import { t } from 'elysia';

export const HealthResponseDto = t.Object({
  message: t.String({ example: 'Service is up' })
});