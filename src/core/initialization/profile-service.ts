import { supabase } from '@/infrastructure/supabase/client';
import type { SpiritGuideId } from '@/engine/personalization/spirit-guide.types';
import { useAuthStore } from '@/features/auth/store/use-auth-store';

import { zustandStorage } from '../storage/mmkv';
import type { ProfileRecord, UserJourneyProfileRecord } from './types';

const PROFILES_STORAGE_KEY = 'odyssey_user_profile';
const JOURNEY_PROFILE_STORAGE_KEY = 'odyssey_user_journey_profile';

export class ProfileService {
  static async persistProfile(
    userId: string,
    fullName: string | null,
    spiritGuide: SpiritGuideId,
    secondarySpiritGuide: SpiritGuideId,
  ): Promise<ProfileRecord> {
    const now = new Date().toISOString();
    const activeFullName = fullName ?? 'Explorer';

    const record: ProfileRecord = {
      id: userId,
      full_name: activeFullName,
      avatar_url: null,
      spirit_guide: spiritGuide,
      secondary_spirit_guide: secondarySpiritGuide,
      onboarding_completed: true,
      created_at: now,
      updated_at: now,
    };

    // 1. Local MMKV Storage Cache
    await zustandStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(record));

    // 2. Sync useAuthStore state so NavigationGuard allows navigation to /(tabs)
    useAuthStore.setState((state) => ({
      profile: {
        ...(state.profile ?? {
          id: userId,
          full_name: activeFullName,
          avatar_url: null,
          created_at: now,
          updated_at: now,
        }),
        full_name: state.profile?.full_name ?? activeFullName,
        spirit_guide: spiritGuide,
        secondary_spirit_guide: secondarySpiritGuide,
        onboarding_completed: true,
      },
    }));

    // 3. Supabase normalized upsert
    try {
      const { error } = await supabase.from('profiles').upsert(record, { onConflict: 'id' });
      if (error) {
        // Retry with update if row exists
        await supabase
          .from('profiles')
          .update({
            full_name: activeFullName,
            spirit_guide: spiritGuide,
            secondary_spirit_guide: secondarySpiritGuide,
            onboarding_completed: true,
            updated_at: now,
          })
          .eq('id', userId);
      }
    } catch {
      // Offline fallback handling
    }

    return record;
  }

  static async persistJourneyProfile(
    userId: string,
    data: {
      goals: string[];
      lifeStage: string | null;
      motivation: string | null;
      customMotivation: string | null;
      dailyMinutes: number | null;
      journeyStyle: string | null;
      obstacles: string[];
      customObstacle: string | null;
    },
  ): Promise<UserJourneyProfileRecord> {
    const now = new Date().toISOString();

    const record: UserJourneyProfileRecord = {
      user_id: userId,
      goals: data.goals,
      life_stage: data.lifeStage,
      motivation: data.motivation,
      custom_motivation: data.customMotivation,
      daily_minutes: data.dailyMinutes,
      journey_style: data.journeyStyle,
      obstacles: data.obstacles,
      custom_obstacle: data.customObstacle,
      created_at: now,
      updated_at: now,
    };

    // 1. Local MMKV Storage Cache
    await zustandStorage.setItem(JOURNEY_PROFILE_STORAGE_KEY, JSON.stringify(record));

    // 2. Supabase normalized upsert
    try {
      await supabase.from('user_journey_profile').upsert(record, { onConflict: 'user_id' });
    } catch {
      // Offline fallback handling
    }

    return record;
  }
}
