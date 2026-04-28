import { getPrometheusData } from '../utils/prometheus';
import { cache } from '../utils/cache';

export class MetricsService {
  static async getRequests({ start, end, step, consumers, services }: Record<string, string>) {
    const query = 'apisix_http_status';
    const cacheKey = `requests:${query}:${start}:${end}:${step}:${consumers || 'all'}:${services || 'all'}`;
    const ttl = MetricsService.calculateTTL(start, end);

    const cached = cache.get(cacheKey);
    if (cached) return cached;

    const response = await getPrometheusData(query, start, end, step);
    cache.set(cacheKey, response, ttl);
    return response;
  }

  static async getTotalRequests({ start, end, step }: Record<string, string>) {
    const query = 'apisix_http_requests_total';

    const now = Math.floor(Date.now() / 1000);
    const _end = end || now.toString();
    const _start = start || (now - 3600).toString();
    const _step = step || '60';

    const cacheKey = `totalRequests:${_start}:${_end}:${_step}`;
    const ttl = MetricsService.calculateTTL(_start, _end);

    const cached = cache.get(cacheKey);
    if (cached) return cached;

    const response = await getPrometheusData(query, _start, _end, _step);
    cache.set(cacheKey, response, ttl);
    return response;
  }

  static calculateTTL(start: string, end: string): number {
    const s = parseInt(start);
    const e = parseInt(end);
    const duration = e - s;

    if (duration <= 3600) return 60;         // 1 hour → 1 min cache
    if (duration <= 43200) return 180;       // 12 hours → 3 min
    if (duration <= 86400) return 300;       // 1 day → 5 min
    if (duration <= 604800) return 600;      // 1 week → 10 min
    if (duration <= 2592000) return 900;     // 1 month → 15 min
    return 1800;                             // default 30 min
  }
}
