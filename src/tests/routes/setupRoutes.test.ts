import { Elysia } from 'elysia';
import { setupRoutes } from '../../routes';
import * as userRoutes from '../../routes/user.routes';
import * as healthRoutes from '../../routes/health.route';
import * as metricsRoutes from '../../routes/metrics.routes';

describe('setupRoutes', () => {
  let app: Elysia;

  beforeEach(() => {
    app = new Elysia();

    jest.spyOn(userRoutes, 'UserRoute').mockImplementation((app: any) => app);
    jest.spyOn(healthRoutes, 'HealthRoute').mockImplementation((app: any) => app);
    jest.spyOn(metricsRoutes, 'setupMetricsRoutes').mockImplementation((app: any) => app);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should register all route modules with the Elysia app', () => {
    const returnedApp = setupRoutes(app);

    expect(userRoutes.UserRoute).toHaveBeenCalledWith(app);
    expect(healthRoutes.HealthRoute).toHaveBeenCalledWith(app);
    expect(metricsRoutes.setupMetricsRoutes).toHaveBeenCalledWith(app);
    expect(returnedApp).toBe(app);
  });
});
