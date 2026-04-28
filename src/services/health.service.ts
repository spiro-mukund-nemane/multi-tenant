export class HealthService {
  constructor() { }

  public getHealth(): {message: string} {
    return {message: "Service is up"}
  }
}
