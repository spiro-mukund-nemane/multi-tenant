import { Elysia } from 'elysia';
import { HealthController } from '../controllers/health.controller';
import { HealthService } from "../services/health.service";
import { HealthResponseDto } from '../dtos/health.dto';

export const HealthRoute = (app: Elysia) => {
  const healthService = new HealthService();
  const healthController = new HealthController(healthService);

  return app.group('/health', (app) =>
    app
      .get(
        '',
        () => healthController.getHealth(),
        {
          response: {
            200: HealthResponseDto
          },
          detail: {
            summary: 'Health Check',
            tags: ['Health'],
          }
        }
      )
  )
}
