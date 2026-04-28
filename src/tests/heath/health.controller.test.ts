// tests/health.controller.test.ts
import { HealthController } from '../../controllers/health.controller.js';
import { HealthService } from '../../services/health.service.js';

describe('HealthController', () => {
  it('should call HealthService and return the health message', () => {
    const mockService: jest.Mocked<HealthService> = {
      getHealth: jest.fn().mockReturnValue({ message: 'Mocked OK' }),
    } as any;

    const controller = new HealthController(mockService);
    const result = controller.getHealth();

    expect(mockService.getHealth).toHaveBeenCalled();
    expect(result).toEqual({ message: 'Mocked OK' });
  });
});
