import { MetricsService } from '../../services/metrics.service';
import { cache } from '../../utils/cache';
import * as prometheus from '../../utils/prometheus';

jest.mock('../../utils/prometheus', () => ({
  getPrometheusData: jest.fn(),
}));

const mockGetPrometheusData = prometheus.getPrometheusData as jest.Mock;

describe('MetricsService', () => {
  beforeEach(() => {
    cache.clear();
    jest.clearAllMocks();
  });

  describe('getRequests', () => {
    const queryParams = {
      start: '1000',
      end: '2000',
      step: '30',
      consumers: 'consumer-a',
      services: 'service-b'
    };

    it('should return data from Prometheus and cache it', async () => {
      const fakeData = { data: 'prometheus-data' };
      mockGetPrometheusData.mockResolvedValue(fakeData);

      const result = await MetricsService.getRequests(queryParams);

      expect(mockGetPrometheusData).toHaveBeenCalledWith(
        'apisix_http_status',
        '1000',
        '2000',
        '30'
      );

      expect(result).toEqual(fakeData);

      const cached = cache.get(`requests:apisix_http_status:1000:2000:30:consumer-a:service-b`);
      expect(cached).toEqual(fakeData);
    });

    it('should return cached data if available', async () => {
      const cachedData = { data: 'cached-response' };
      cache.set(`requests:apisix_http_status:1000:2000:30:consumer-a:service-b`, cachedData, 60);

      const result = await MetricsService.getRequests(queryParams);

      expect(result).toEqual(cachedData);
      expect(mockGetPrometheusData).not.toHaveBeenCalled();
    });
  });

  describe('getTotalRequests', () => {
    const now = Math.floor(Date.now() / 1000);
    const params = {
      start: (now - 3600).toString(),
      end: now.toString(),
      step: '60',
    };

    it('should fetch and cache total requests from Prometheus', async () => {
      const fakeData = { total: 1234 };
      mockGetPrometheusData.mockResolvedValue(fakeData);

      const result = await MetricsService.getTotalRequests(params);

      expect(mockGetPrometheusData).toHaveBeenCalledWith(
        'apisix_http_requests_total',
        params.start,
        params.end,
        params.step
      );

      expect(result).toEqual(fakeData);
      const cacheKey = `totalRequests:${params.start}:${params.end}:${params.step}`;
      expect(cache.get(cacheKey)).toEqual(fakeData);
    });

    it('should return cached total requests if available', async () => {
      const fakeData = { total: 5678 };
      const cacheKey = `totalRequests:${params.start}:${params.end}:${params.step}`;
      cache.set(cacheKey, fakeData, 60);

      const result = await MetricsService.getTotalRequests(params);

      expect(result).toEqual(fakeData);
      expect(mockGetPrometheusData).not.toHaveBeenCalled();
    });

    it('should use default time values if not provided', async () => {
      const fakeData = { total: 9999 };
      mockGetPrometheusData.mockResolvedValue(fakeData);

      const result = await MetricsService.getTotalRequests({});

      expect(mockGetPrometheusData).toHaveBeenCalled();
      expect(result).toEqual(fakeData);
    });
  });

  describe('calculateTTL', () => {
    it('should return correct TTL based on duration', () => {
      expect(MetricsService.calculateTTL('0', '1000')).toBe(60);
      expect(MetricsService.calculateTTL('0', '4000')).toBe(180);
      expect(MetricsService.calculateTTL('0', '86400')).toBe(300);
      expect(MetricsService.calculateTTL('0', '604800')).toBe(600);
      expect(MetricsService.calculateTTL('0', '2592000')).toBe(900);
      expect(MetricsService.calculateTTL('0', '9999999')).toBe(1800);
    });
  });
});
