import { supabase } from '@/infrastructure/supabase/client';

import { zustandStorage } from '../storage/mmkv';
import type { UserProgressRecord } from './types';

const PROGRESS_STORAGE_KEY = 'odyssey_user_progress';

export class ProgressService {
  static async initializeProgress(userId: string): Promise<UserProgressRecord> {
    const now = new Date().toISOString();

    const record: UserProgressRecord = {
      user_id: userId,
      level: 1,
      xp: 0,
      coins: 0,
      streak: 0,
      bond_level: 1,
      completed_quests: 0,
      total_quests: 0,
      created_at: now,
      updated_at: now,
    };

    // 1. Local MMKV Storage Cache
    zustandStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(record));

    // 2. Supabase normalized upsert
    try {
      await supabase.from('user_progress').upsert(record, { onConflict: 'user_id' });
    } catch {
      // Offline fallback handling
    }

    return record;
  }
}
