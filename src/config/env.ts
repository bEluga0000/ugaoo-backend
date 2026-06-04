import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().default(3000),
  LOG_LEVEL: z.enum(['error', 'warn', 'info', 'debug']).default('info'),
  
  // Database
  DATABASE_URL: z.string().url('Invalid database URL'),
  DATABASE_POOL_MIN: z.coerce.number().default(2),
  DATABASE_POOL_MAX: z.coerce.number().default(10),
  
  // JWT
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 characters'),
  JWT_EXPIRES_IN: z.string().default('30d'),
  
  // API
  API_PREFIX: z.string().default('/api/v1'),
  CORS_ORIGIN: z.string().default('*'),
  
  // Security
  SALT_ROUNDS: z.coerce.number().default(10),
  
  // Roles
  SUPER_ADMIN_ROLE_NAME: z.string().default('role.admin.deedbee'),
  
  // AWS S3
  FILE_AWS_REGION: z.string().optional(),
  FILE_AWS_ACCESS_KEY_ID: z.string().optional(),
  FILE_AWS_SECRET_ACCESS_KEY: z.string().optional(),
  FILE_AWS_S3_BUCKET_NAME: z.string().optional(),
  
  // AWS SES
  AWS_REGION: z.string().optional(),
  SES_AWS_ACCESS_KEY_ID: z.string().optional(),
  SES_AWS_SECRET_ACCESS_KEY: z.string().optional(),
  
  // OpenAI
  OPENAI_API_KEY: z.string().optional(),
  
  // Maps
  NEXT_PUBLIC_MAP_API_KEY: z.string().optional(),
});

export type EnvConfig = z.infer<typeof envSchema>;

let config: EnvConfig;

export function getConfig(): EnvConfig {
  if (!config) {
    config = envSchema.parse(process.env);
  }
  return config;
}

export function validateEnv(): void {
  getConfig();
  console.log('✓ Environment configuration validated');
}