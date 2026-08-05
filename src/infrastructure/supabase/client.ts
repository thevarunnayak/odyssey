import { createClient } from '@supabase/supabase-js';

import { env } from '@/core/config/env';
import { storage } from '@/core/storage/mmkv';

/**
 * MMKV adapter for Supabase auth token storage persistence.
 */
const SupabaseMMKVStorage = {
  getItem: (key: string): string | null => {
    return storage.getString(key) ?? null;
  },
  setItem: (key: string, value: string): void => {
    storage.set(key, value);
  },
  removeItem: (key: string): void => {
    storage.remove(key);
  },
};

/**
 * Singleton Supabase Client instance for Odyssey application.
 */
export const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
  auth: {
    storage: SupabaseMMKVStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
