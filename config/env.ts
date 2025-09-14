import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  NEXT_PUBLIC_BASE_URL: z.string().url().default('http://localhost:3000'),
  CLOUDFLARE_ACCOUNT_ID: z.string().optional(),
  CLOUDFLARE_API_TOKEN: z.string().optional(),
  KV_NAMESPACE_ID: z.string().optional(),
  D1_DATABASE_ID: z.string().optional(),
  QUEUE_NAME: z.string().default('email-queue'),
  MAILCHANNELS_API_KEY: z.string().optional(),
  ADMIN_PASSWORD: z.string().default('admin123'),
})

export const env = envSchema.parse(process.env)

export type Env = z.infer<typeof envSchema>