import { supabase } from '@/infrastructure/supabase/client';

import { zustandStorage } from '../storage/mmkv';
import type { UserPreferencesRecord } from './types';

const PREFERENCES_STORAGE_KEY = 'odyssey_user_preferences';

export class PreferencesService {
  static async initializePreferences(userId: string): Promise<UserPreferencesRecord> {
    const now = new Date().toISOString();

    const record: UserPreferencesRecord = {
      user_id: userId,
      language: 'en',
      theme: 'dark',
      notifications_enabled: true,
      sound_enabled: true,
      haptics_enabled: true,
      created_at: now,
      updated_at: now,
    };

    // 1. Local MMKV Storage Cache
    zustandStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(record));

    // 2. Supabase normalized upsert
    try {
      await supabase.from('user_preferences').upsert(record, { onConflict: 'user_id' });
    } catch {
      // Offline fallback handling
    }

    return record;
  }
}
