import { useCallback, useEffect, useState } from 'react';
import {
  QuestCompletionResult,
  QuestCompletionService,
} from '@/domains/quests/services/quest-completion.service';
import { QuestRecommendationService } from '@/domains/quests/services/quest-recommendation.service';
import type { QuestTemplate } from '@/domains/quests/types/quest.types';

import { zustandStorage } from '@/core/storage/mmkv';
import { dataRefreshEmitter } from '@/shared/utils/data-refresh-event';
import { supabase } from '@/infrastructure/supabase/client';
import { useAuthStore } from '@/features/auth/store/use-auth-store';

export interface UserAdventureProfile {
  name: string;
  level: number;
  currentXP: number;
  targetXP: number;
  spiritGuide: string;
  bondLevel: number;
  coins: number;
}

export interface DailyAdventureSummary {
  totalQuests: number;
  completedQuests: number;
  remainingQuests: number;
  remainingMinutes: number;
  totalXP: number;
  progressPercent: number;
}

export interface XPProgressData {
  currentXP: number;
  targetXP: number;
  currentLevel: number;
}

export interface StreakData {
  streakDays: number;
  multiplierText?: string;
}

export interface AchievementData {
  latestTitle: string;
  unlockedBadge: string;
}

export interface AdventureHubState {
  loading: boolean;
  error: string | null;
  user: UserAdventureProfile;
  dailyAdventure: DailyAdventureSummary;
  recommendedQuests: (QuestTemplate & { isCompleted?: boolean; isStarted?: boolean })[];
  xpProgress: XPProgressData;
  streak: StreakData;
  weeklyCompletions: boolean[]; // Monday through Sunday
  achievements: AchievementData | null;
  activeCompletionQuest: (QuestTemplate & { isCompleted?: boolean; isStarted?: boolean }) | null;
  setActiveCompletionQuest: (
    quest: (QuestTemplate & { isCompleted?: boolean; isStarted?: boolean }) | null,
  ) => void;
  startQuest: (questId: string) => Promise<void>;
  completeQuest: (
    questId: string,
    reflection: 'tough' | 'good' | 'amazing',
  ) => Promise<QuestCompletionResult>;
  refetch: () => Promise<void>;
  generateAdventure: () => Promise<void>;
}

export function useAdventureHub(): AdventureHubState {
  const profile = useAuthStore((state) => state.profile);
  const userId = profile?.id ?? 'guest-user';

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [userState, setUserState] = useState<UserAdventureProfile>({
    name: profile?.full_name ?? 'Explorer',
    level: 1,
    currentXP: 0,
    targetXP: 250,
    spiritGuide: 'wolf',
    bondLevel: 1,
    coins: 0,
  });

  const [quests, setQuests] = useState<
    (QuestTemplate & { isCompleted?: boolean; isStarted?: boolean })[]
  >([]);
  const [streakState, setStreakState] = useState<StreakData>({
    streakDays: 0,
  });
  const [weeklyCompletions, setWeeklyCompletions] = useState<boolean[]>([
    false,
    false,
    false,
    false,
    false,
    false,
    false,
  ]);
  const [achievementState, setAchievementState] = useState<AchievementData | null>(null);
  const [activeCompletionQuest, setActiveCompletionQuest] = useState<
    (QuestTemplate & { isCompleted?: boolean; isStarted?: boolean }) | null
  >(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // 1. Fetch User Progress from Supabase / MMKV
      let level = 1;
      let xp = 0;
      let streakCount = 0;
      let bondLvl = 1;
      let coins = 0;

      try {
        const { data: progressData } = await supabase
          .from('user_progress')
          .select('*')
          .eq('user_id', userId)
          .maybeSingle();

        if (progressData) {
          level = progressData.level ?? 1;
          xp = progressData.xp ?? 0;
          coins = progressData.coins ?? 0;
          streakCount = progressData.streak_count ?? 0;
          bondLvl = progressData.bond_level ?? 1;
        }
      } catch {
        // Fallback
      }

      setUserState({
        name: profile?.full_name ?? 'Explorer',
        level,
        currentXP: xp,
        targetXP: level * 250,
        spiritGuide: 'wolf',
        bondLevel: bondLvl,
        coins,
      });

      setStreakState({
        streakDays: streakCount,
        multiplierText:
          streakCount >= 3 ? `${(1 + streakCount * 0.05).toFixed(2)}x XP Boost Active` : undefined,
      });

      // 2. Fetch User Achievements (Hide widget if none exist)
      try {
        const { data: achievementsData } = await supabase
          .from('user_achievements')
          .select('*')
          .eq('user_id', userId)
          .order('unlocked_at', { ascending: false })
          .limit(1);

        if (achievementsData && achievementsData.length > 0) {
          const ach = achievementsData[0];
          setAchievementState({
            latestTitle: ach.title ?? 'Achievement Unlocked',
            unlockedBadge: ach.badge_name ?? 'Badge Unlocked',
          });
        } else {
          setAchievementState(null);
        }
      } catch {
        setAchievementState(null);
      }

      // 3. Call Recommendation Engine for Quests
      const recommendationResult = await QuestRecommendationService.getRecommendedQuests(userId);

      // Check cached completed quest IDs for today
      let completedIds: string[] = [];
      try {
        const cachedComp = await zustandStorage.getItem(`completed_quests_${userId}`);
        const rawComp = typeof cachedComp === 'string' ? cachedComp : await cachedComp;
        if (rawComp) completedIds = JSON.parse(rawComp);
      } catch {
        // ignore
      }

      // Check cached started quest IDs for today
      let startedIds: string[] = [];
      try {
        const cachedStart = await zustandStorage.getItem(`started_quests_${userId}`);
        const rawStart = typeof cachedStart === 'string' ? cachedStart : await cachedStart;
        if (rawStart) startedIds = JSON.parse(rawStart);
      } catch {
        // ignore
      }

      const mappedQuests = recommendationResult.quests.map((q) => ({
        ...q,
        isCompleted: completedIds.includes(q.id),
        isStarted: startedIds.includes(q.id),
      }));

      setQuests(mappedQuests);

      // Update weekly completions indicator
      const todayDayIndex = (new Date().getDay() + 6) % 7; // Mon=0, Sun=6
      const isTodayCompleted = mappedQuests.length > 0 && mappedQuests.every((q) => q.isCompleted);

      setWeeklyCompletions((prev) => {
        const next = [...prev];
        next[todayDayIndex] = isTodayCompleted;
        return next;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load adventure hub');
    } finally {
      setLoading(false);
    }
  }, [userId, profile?.full_name]);

  useEffect(() => {
    loadData();
    return dataRefreshEmitter.subscribe(() => {
      loadData();
    });
  }, [loadData]);

  // Start a quest and update local state
  const startQuest = useCallback(
    async (questId: string) => {
      try {
        QuestCompletionService.triggerSelectionHaptic();
        const startedKey = `started_quests_${userId}`;
        const cached = await zustandStorage.getItem(startedKey);
        const raw = typeof cached === 'string' ? cached : await cached;
        const startedIds: string[] = raw ? JSON.parse(raw) : [];
        if (!startedIds.includes(questId)) {
          startedIds.push(questId);
          await zustandStorage.setItem(startedKey, JSON.stringify(startedIds));
        }

        // Optimistically update state
        setQuests((prevQuests) =>
          prevQuests.map((q) => {
            if (q.id === questId) {
              return { ...q, isStarted: true };
            }
            return q;
          }),
        );
      } catch {
        // ignore
      }
    },
    [userId],
  );

  // Handle quest completion flow and update state dynamically
  const completeQuest = useCallback(
    async (questId: string, reflection: 'tough' | 'good' | 'amazing') => {
      const quest = quests.find((q) => q.id === questId);
      if (!quest) {
        throw new Error('Quest not found');
      }

      const result = await QuestCompletionService.completeQuest(
        userId,
        questId,
        quest.xpReward,
        quest.coinReward,
        reflection,
      );

      // Optimistically update local quest status
      setQuests((prevQuests) =>
        prevQuests.map((q) => {
          if (q.id === questId) {
            return { ...q, isCompleted: true };
          }
          return q;
        }),
      );

      // Update user state values (XP, level, coins) to match the service return
      setUserState((prev) => ({
        ...prev,
        level: result.newLevel,
        currentXP: result.newXP,
        targetXP: result.newLevel * 250,
        coins: result.newCoins,
      }));

      // Update streak count
      if (result.currentStreak !== undefined) {
        setStreakState({
          streakDays: result.currentStreak,
          multiplierText:
            result.currentStreak >= 3
              ? `${(1 + result.currentStreak * 0.05).toFixed(2)}x XP Boost Active`
              : undefined,
        });
      }

      // Update weekly completions indicator
      const todayDayIndex = (new Date().getDay() + 6) % 7; // Mon=0, Sun=6
      if (result.completionPercentage === 100) {
        setWeeklyCompletions((prev) => {
          const next = [...prev];
          next[todayDayIndex] = true;
          return next;
        });
      }

      // Update achievements
      if (result.achievementsUnlocked && result.achievementsUnlocked.length > 0) {
        setAchievementState({
          latestTitle: result.achievementsUnlocked[0] || 'Achievement Unlocked',
          unlockedBadge: 'fox', // Default badge icon for achievements
        });
      }

      return result;
    },
    [userId, quests],
  );

  // Generate Adventure Handler
  const generateAdventure = useCallback(async () => {
    await loadData();
  }, [loadData]);

  // Derived Summary Values
  const completedCount = quests.filter((q) => q.isCompleted).length;
  const remainingQuestsList = quests.filter((q) => !q.isCompleted);
  const remainingMinutes = remainingQuestsList.reduce((acc, q) => acc + q.estimatedMinutes, 0);
  const totalXP = quests.reduce((acc, q) => acc + q.xpReward, 0);
  const progressRatio = quests.length > 0 ? completedCount / quests.length : 0;

  const dailyAdventure: DailyAdventureSummary = {
    totalQuests: quests.length,
    completedQuests: completedCount,
    remainingQuests: remainingQuestsList.length,
    remainingMinutes,
    totalXP,
    progressPercent: Math.round(progressRatio * 100),
  };

  const xpProgress: XPProgressData = {
    currentXP: userState.currentXP,
    targetXP: userState.targetXP,
    currentLevel: userState.level,
  };

  return {
    loading,
    error,
    user: userState,
    dailyAdventure,
    recommendedQuests: quests,
    xpProgress,
    streak: streakState,
    weeklyCompletions,
    achievements: achievementState,
    activeCompletionQuest,
    setActiveCompletionQuest,
    startQuest,
    completeQuest,
    refetch: loadData,
    generateAdventure,
  };
}
