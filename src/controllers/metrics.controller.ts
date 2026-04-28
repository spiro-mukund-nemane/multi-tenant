import { MetricsService } from '../services/metrics.service';

export class MetricsController {
  static async getRequests(query: Record<string, string>) {
    return await MetricsService.getRequests(query);
  }

  static async getTotalRequests(query: Record<string, string>) {
    return await MetricsService.getTotalRequests(query);
  }
}
