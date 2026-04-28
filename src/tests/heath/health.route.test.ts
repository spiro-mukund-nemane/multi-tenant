import { Elysia } from 'elysia';
import { HealthRoute } from '../../routes/health.route';
import * as healthControllerModule from '../../controllers/health.controller';

// Mock the controller class
const mockHealthController = {
  getHealth: jest.fn()
};

// Replace the real controller with the mock
jest.spyOn(healthControllerModule, 'HealthController').mockImplementation(() => mockHealthController as any);

describe('Health Route with Bun Fetch', () => {
  let app: Elysia;

  beforeEach(() => {
    app = new Elysia();
    HealthRoute(app); // mount health route
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('GET /health - should return health status', async () => {
    const mockResponse = { message: 'Service is up' };
    mockHealthController.getHealth.mockReturnValue(mockResponse);

    const res = await app.handle(new Request('http://localhost/health', {
      method: 'GET'
    }));

    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.message).toBe('Service is up');
    expect(mockHealthController.getHealth).toHaveBeenCalled();
  });
});
