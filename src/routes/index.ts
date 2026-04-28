import { Elysia } from 'elysia';
import { HealthRoute } from './health.route';
import { UserRoute } from './user.routes';
import { setupMetricsRoutes } from './metrics.routes';

export const setupRoutes = (app: Elysia) => {
  UserRoute(app);
  setupMetricsRoutes(app);
  HealthRoute(app);
  return app
}
