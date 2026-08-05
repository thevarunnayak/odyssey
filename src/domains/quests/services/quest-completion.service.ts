import * as Haptics from 'expo-haptics';

import { zustandStorage } from '@/core/storage/mmkv';
import { dataRefreshEmitter } from '@/shared/utils/data-refresh-event';
import { supabase } from '@/infrastructure/supabase/client';

export interface QuestCompletionResult {
  xpEarned: number;
  coinsEarned: number;
  oldXP: number;
  newXP: number;
  oldLevel: number;
  newLevel: number;
  oldCoins: number;
  newCoins: number;
  levelUp: boolean;
  completedToday?: number;
  remainingToday?: number;
  completionPercentage?: number;
  currentStreak?: number;
  achievementsUnlocked?: string[];
}

export class QuestCompletionService {
  /**
   * Call the database RPC complete_quest atomically to mark a quest complete,
   * calculate XP/level progressions, update streaks, unlock achievements, and trigger haptic responses.
   */
  static async completeQuest(
    userId: string,
    questId: string,
    xpReward: number,
    coinReward: number,
    reflection: 'tough' | 'good' | 'amazing',
  ): Promise<QuestCompletionResult> {
    // 1. Trigger Success Haptic
    try {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch {
      // Ignore haptic errors on web/simulators
    }

    // 2. Execute Supabase RPC call for atomic completion calculations
    const { data, error } = await supabase.rpc('complete_quest', {
      p_user_id: userId,
      p_quest_id: questId,
      p_reflection: reflection,
    });

    if (error) {
      throw new Error(error.message || 'Failed to complete quest');
    }

    // Parse returned JSON structure from RPC
    const result = typeof data === 'string' ? JSON.parse(data) : data;

    // 3. Keep MMKV cache in sync for offline resilience
    try {
      const completedKey = `completed_quests_${userId}`;
      const cached = await zustandStorage.getItem(completedKey);
      const raw = typeof cached === 'string' ? cached : await cached;
      const completedIds: string[] = raw ? JSON.parse(raw) : [];
      if (!completedIds.includes(questId)) {
        completedIds.push(questId);
        await zustandStorage.setItem(completedKey, JSON.stringify(completedIds));
      }
    } catch {
      // ignore
    }

    // 4. Notify all domain listeners & mounted tab hooks to refresh
    dataRefreshEmitter.emit();

    return {
      xpEarned: result.xpEarned ?? xpReward,
      coinsEarned: result.coinsEarned ?? coinReward,
      oldXP: (result.currentXP ?? 0) - (result.xpEarned ?? xpReward),
      newXP: result.currentXP ?? 0,
      oldLevel: result.previousLevel ?? 1,
      newLevel: result.currentLevel ?? 1,
      oldCoins: (result.newCoins ?? 0) - (result.coinsEarned ?? coinReward),
      newCoins: result.newCoins ?? 0,
      levelUp: Boolean(result.levelUp),
      completedToday: result.completedToday,
      remainingToday: result.remainingToday,
      completionPercentage: result.completionPercentage,
      currentStreak: result.currentStreak,
      achievementsUnlocked: result.achievementsUnlocked || [],
    };
  }

  /**
   * Helper to trigger light haptic during interactive actions
   */
  static async triggerLightHaptic(): Promise<void> {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {
      // ignore
    }
  }

  /**
   * Helper to trigger selection haptic
   */
  static async triggerSelectionHaptic(): Promise<void> {
    try {
      await Haptics.selectionAsync();
    } catch {
      // ignore
    }
  }
}
