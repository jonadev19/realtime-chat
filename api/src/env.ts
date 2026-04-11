import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.url(),
  CLIENT_URL: z.url().default('http://localhost:5173'),
  JWT_SECRET: z
    .string()
    .min(64, 'JWT_SECRET debe tener al menos 64 caracteres'),
})

export const env = envSchema.parse(process.env)
