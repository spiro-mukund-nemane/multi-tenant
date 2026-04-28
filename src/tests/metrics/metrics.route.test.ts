import { Elysia } from 'elysia';
import { setupMetricsRoutes } from '../../routes/metrics.routes';
import { MetricsController } from '../../controllers/metrics.controller';

describe('Metrics Routes', () => {
  let app: Elysia;

  beforeEach(() => {
    jest.clearAllMocks();
    app = new Elysia();
    setupMetricsRoutes(app);
  });

  it('GET /metrics/requests - should call getRequests with query params', async () => {
    const mockResponse = { data: 'request-metrics' };
    const getRequestsSpy = jest
      .spyOn(MetricsController, 'getRequests')
      .mockResolvedValue(mockResponse);

    const url = new URL('http://localhost/metrics/requests');
    url.searchParams.set('start', '2024-01-01');
    url.searchParams.set('end', '2024-01-02');
    url.searchParams.set('step', '5m');
    url.searchParams.set('consumers', 'test-consumer');
    url.searchParams.set('services', 'test-service');

    const res = await app.handle(new Request(url.toString(), { method: 'GET' }));
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body).toEqual(mockResponse);
    expect(getRequestsSpy).toHaveBeenCalledWith({
      start: '2024-01-01',
      end: '2024-01-02',
      step: '5m',
      consumers: 'test-consumer',
      services: 'test-service'
    });
  });

  it('GET /metrics/total-requests - should call getTotalRequests with optional query params', async () => {
    const mockResponse = { total: 12345 };
    const getTotalRequestsSpy = jest
      .spyOn(MetricsController, 'getTotalRequests')
      .mockResolvedValue(mockResponse);

    const url = new URL('http://localhost/metrics/total-requests');
    url.searchParams.set('start', '2024-01-01');
    url.searchParams.set('end', '2024-01-02');
    url.searchParams.set('step', '5m');

    const res = await app.handle(new Request(url.toString(), { method: 'GET' }));
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body).toEqual(mockResponse);
    expect(getTotalRequestsSpy).toHaveBeenCalledWith({
      start: '2024-01-01',
      end: '2024-01-02',
      step: '5m'
    });
  });
});
