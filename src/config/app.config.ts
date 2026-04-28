type ConfigKey = {
  name: string;
  required: boolean;
  default?: string;
};

const CONFIG_KEYS: ConfigKey[] = [
  { name: 'PROMETHEUS_URL', required: true },
  { name: 'PORT', required: true },
  { name: 'DB_USER', required: true },
  { name: 'DB_PASSWORD', required: true },
  { name: 'DB_NAME', required: true },
  { name: 'DB_HOST', required: true },
  { name: 'DB_PORT', required: true },
  { name: 'ENVIRONMENT', required: false, default: 'development' },
];

type ConfigKeyName = typeof CONFIG_KEYS[number]['name'];

export class AppConfig {
  private readonly config: Record<ConfigKeyName, string>;

  constructor() {
    const result: Partial<Record<ConfigKeyName, string>> = {};

    for (const key of CONFIG_KEYS) {
      const envVal = process.env[key.name];
      if (key.required && !envVal) {
        throw new Error(`Missing required environment variable: ${key.name}`);
      }

      result[key.name] = envVal ?? key.default!;
    }

    this.config = result as Record<ConfigKeyName, string>;
  }

  public get<t = string>(key: ConfigKeyName): t {
    return this.config[key] as t;
  }
}

// Singleton
let instance: AppConfig;

export const appConfig = (): AppConfig => {
  if (!instance) {
    instance = new AppConfig();
  }
  return instance;
};
