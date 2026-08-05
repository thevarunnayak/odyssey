import type { SpiritGuideId } from '@/engine/personalization/spirit-guide.types';

export interface ProfileRecord {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
  spirit_guide: SpiritGuideId;
  secondary_spirit_guide: SpiritGuideId;
  onboarding_completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserJourneyProfileRecord {
  user_id: string;
  goals: string[];
  life_stage: string | null;
  motivation: string | null;
  custom_motivation: string | null;
  daily_minutes: number | null;
  journey_style: string | null;
  obstacles: string[];
  custom_obstacle: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserProgressRecord {
  user_id: string;
  level: number;
  xp: number;
  coins: number;
  streak: number;
  bond_level: number;
  completed_quests: number;
  total_quests: number;
  created_at: string;
  updated_at: string;
}

export interface UserPreferencesRecord {
  user_id: string;
  language: string;
  theme: 'dark' | 'light' | 'system';
  notifications_enabled: boolean;
  sound_enabled: boolean;
  haptics_enabled: boolean;
  created_at: string;
  updated_at: string;
}

export interface InitializationOptions {
  userId?: string;
  startTime?: number;
}

export interface InitializationResult {
  success: boolean;
  error?: string;
  primaryGuideId: SpiritGuideId;
  secondaryGuideId: SpiritGuideId;
  timeTakenMs: number;
}

export interface AnalyticsEvent {
  eventName: string;
  properties?: Record<string, unknown>;
  timestamp: string;
}
