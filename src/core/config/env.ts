import { z } from 'zod';

const envSchema = z.object({
  SUPABASE_URL: z
    .string()
    .url('Invalid Supabase URL')
    .optional()
    .default('https://placeholder.supabase.co'),
  SUPABASE_ANON_KEY: z
    .string()
    .min(1, 'Supabase Anon Key is required')
    .optional()
    .default('placeholder-anon-key'),
});

export const env = envSchema.parse({
  SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
  SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
});

export type Env = z.infer<typeof envSchema>;
