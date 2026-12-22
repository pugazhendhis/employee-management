import dotenv from 'dotenv';
import { appConfigSchema } from './schema';
import { AppConfig } from './types';

dotenv.config();

export function loadConfig(): AppConfig {
  const config = {
    environment: process.env.NODE_ENV ?? 'development',

    server: {
      port: process.env.PORT ?? 3333,
    },

    database: {
      host: process.env.DB_HOST ?? '',
      port: process.env.DB_PORT ?? 5432,
      username: process.env.DB_USERNAME ?? '',
      password: process.env.DB_PASSWORD ?? '',
      name: process.env.DB_NAME ?? '',
    },

    openai: {
      apiKey: process.env.OPENAI_API_KEY ?? '',
    },
  };

  return appConfigSchema.parse(config);
}
