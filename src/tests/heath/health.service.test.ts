// tests/health.service.test.ts
import { HealthService } from '../../services/health.service.js';

describe('HealthService', () => {
  it('should return service health message', () => {
    const service = new HealthService();
    const result = service.getHealth();
    expect(result).toEqual({ message: 'Service is up' });
  });
});
