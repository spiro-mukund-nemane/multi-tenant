import { Elysia, t } from 'elysia';
import { MetricsController } from '../controllers/metrics.controller';

export const setupMetricsRoutes = (app: Elysia) => {
  app.get(
    '/metrics/requests',
    async ({ query }) => {
      return await MetricsController.getRequests(query);
    },
    {
      query: t.Object({
        start: t.String(),
        end: t.String(),
        step: t.String(),
        consumers: t.Optional(t.String()),
        services: t.Optional(t.String()),
      }),
      detail: {
        summary: 'Api Metrics',
        tags: ['Metrics'],
      }
    }
  );

  app.get(
    '/metrics/total-requests',
    async ({ query }) => {
      return await MetricsController.getTotalRequests(query);
    },
    {
      query: t.Object({
        start: t.Optional(t.String()),
        end: t.Optional(t.String()),
        step: t.Optional(t.String()),
      }),
      detail: {
        summary: 'Api Metrics',
        tags: ['Metrics'],
      }
    }
  );
};
