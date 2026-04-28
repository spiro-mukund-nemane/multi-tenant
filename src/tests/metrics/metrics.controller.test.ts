import { MetricsController } from '../../controllers/metrics.controller';
import { MetricsService } from '../../services/metrics.service';

jest.mock('../../services/metrics.service');

const mockGetRequests = MetricsService.getRequests as jest.Mock;
const mockGetTotalRequests = MetricsService.getTotalRequests as jest.Mock;

describe('MetricsController', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getRequests', () => {
    it('should return response from MetricsService.getRequests', async () => {
      const query = { start: '1000', end: '2000', step: '60' };
      const mockResponse = { metrics: 'request-data' };

      mockGetRequests.mockResolvedValue(mockResponse);

      const result = await MetricsController.getRequests(query);

      expect(mockGetRequests).toHaveBeenCalledWith(query);
      expect(result).toEqual(mockResponse);
    });
  });

  describe('getTotalRequests', () => {
    it('should return response from MetricsService.getTotalRequests', async () => {
      const query = { start: '0', end: '1000', step: '30' };
      const mockResponse = { metrics: 'total-request-data' };

      mockGetTotalRequests.mockResolvedValue(mockResponse);

      const result = await MetricsController.getTotalRequests(query);

      expect(mockGetTotalRequests).toHaveBeenCalledWith(query);
      expect(result).toEqual(mockResponse);
    });
  });
});
