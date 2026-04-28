// src/tests/config/app.config.test.ts

import { appConfig } from '../../config/app.config';

describe('AppConfig Singleton', () => {
  const ORIGINAL_ENV = process.env;

  beforeEach(() => {
    process.env = { ...ORIGINAL_ENV };
    process.env.PROMETHEUS_URL = 'http://localhost:9090';
    process.env.PORT = '3000';
    process.env.DB_USER = 'testuser';
    process.env.DB_PASSWORD = 'testpass';
    process.env.DB_NAME = 'testdb';
    process.env.DB_HOST = 'localhost';
    process.env.DB_PORT = '5432';
    process.env.ENVIRONMENT = 'test';

    // Reset the singleton between tests
    jest.resetModules(); // Important!
  });

  afterEach(() => {
    process.env = ORIGINAL_ENV;
  });

  it('should read env vars correctly', () => {
    const config = appConfig();

    expect(config.get<string>('PORT')).toBe('3000');
    expect(config.get<string>('ENVIRONMENT')).toBe('test');
  });

  it('should fallback to development if ENVIRONMENT is not set', () => {
    delete process.env.ENVIRONMENT;
  
    jest.resetModules();
    const { appConfig } = require('../../config/app.config') as {
      appConfig: () => import('../../config/app.config').AppConfig;
    };
  
    const config = appConfig();
    expect(config.get<string>('ENVIRONMENT')).toBe('development');
  });

  it('should throw if env var is missing', async () => {
    delete process.env.DB_USER;
  
    jest.resetModules();
  
    await expect(async () => {
      const { appConfig } = await import('../../config/app.config');
      appConfig(); // this line will throw
    }).rejects.toThrow('Missing required environment variable: DB_USER');
  });
});
