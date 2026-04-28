import { HealthService } from "../services/health.service";

export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  getHealth(): {message: string} {
    return this.healthService.getHealth();
  }
}
