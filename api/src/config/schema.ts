import { z } from 'zod';

export const appConfigSchema = z.object({
  environment: z.string(),

  server: z.object({
    port: z.coerce.number().int().positive(),
  }),

  database: z.object({
    host: z.string(),
    port: z.coerce.number().int().positive(),
    username: z.string(),
    password: z.string(),
    name: z.string(),
  }),

  openai: z.object({
    apiKey: z.string(),
  }),
});

export type AppConfigSchema = z.infer<typeof appConfigSchema>;
