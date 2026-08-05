import { useCallback, useEffect, useState } from 'react';

import { dataRefreshEmitter } from '@/shared/utils/data-refresh-event';
import { supabase } from '@/infrastructure/supabase/client';
import { useAuthStore } from '@/features/auth/store/use-auth-store';

export type RarityType = 'Common' | 'Rare' | 'Epic' | 'Legendary' | 'Mythic';
export type CategoryType =
  'Explorer' | 'Adventure' | 'Milestones' | 'Streaks' | 'Mindfulness' | 'Secret';

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  category: CategoryType;
  rarity: RarityType;
  badgeName: 'owl' | 'wolf' | 'bear' | 'fox' | 'lion' | 'eagle' | 'dolphin' | 'turtle' | 'octopus';
  xpReward: number;
  coinReward: number;
  perk?: string;
  conditionDescription: string;
  // Progress calculations
  targetCount: number;
  getCurrentCount: (stats: UserStatsForProgress) => number;
}

export interface UserStatsForProgress {
  questsCompleted: number;
  totalXP: number;
  currentStreak: number;
  level: number;
  hasAmazingReflection: boolean;
  categoriesCompleted: number;
}

export interface AchievementItem {
  definition: AchievementDefinition;
  status: 'unlocked' | 'in_progress' | 'locked' | 'secret';
  currentProgress: number;
  percentage: number;
  unlockedAt: string | null;
}

export interface CollectionSummary {
  category: CategoryType;
  unlockedCount: number;
  totalCount: number;
  percentage: number;
}

export interface AchievementVaultState {
  loading: boolean;
  error: string | null;
  achievements: AchievementItem[];
  collections: CollectionSummary[];
  overallProgress: {
    unlockedCount: number;
    totalCount: number;
    percentage: number;
    achievementScore: number;
    remainingToNextReward: number;
  };
  featuredAchievement: AchievementItem | null;
  refetch: () => Promise<void>;
}

// 1. Definition list of all achievements inside the Vault
const ACHIEVEMENT_DEFINITIONS: AchievementDefinition[] = [
  {
    id: 'first-quest',
    title: 'First Quest',
    description: 'Began the adventure camp by completing your first daily challenge.',
    category: 'Explorer',
    rarity: 'Common',
    badgeName: 'owl',
    xpReward: 100,
    coinReward: 50,
    conditionDescription: 'Complete 1 daily quest challenge',
    targetCount: 1,
    getCurrentCount: (stats) => stats.questsCompleted,
  },
  {
    id: '10-quests',
    title: '10 Quests Completed',
    description: 'Demonstrated initial discipline in daily routine challenges.',
    category: 'Adventure',
    rarity: 'Rare',
    badgeName: 'wolf',
    xpReward: 250,
    coinReward: 100,
    conditionDescription: 'Complete 10 daily quest challenges',
    targetCount: 10,
    getCurrentCount: (stats) => stats.questsCompleted,
  },
  {
    id: '50-quests',
    title: '50 Quests Completed',
    description: 'A true veteran of camp discipline. Your habits are firmly set.',
    category: 'Adventure',
    rarity: 'Epic',
    badgeName: 'bear',
    xpReward: 500,
    coinReward: 250,
    conditionDescription: 'Complete 50 daily quest challenges',
    targetCount: 50,
    getCurrentCount: (stats) => stats.questsCompleted,
  },
  {
    id: '100-xp',
    title: '100 XP Earned',
    description: 'Gathered enough wisdom and level progress to stand out.',
    category: 'Milestones',
    rarity: 'Common',
    badgeName: 'fox',
    xpReward: 100,
    coinReward: 50,
    conditionDescription: 'Earn 100 total experience points',
    targetCount: 100,
    getCurrentCount: (stats) => stats.totalXP,
  },
  {
    id: '500-xp',
    title: '500 XP Earned',
    description: 'Earned 500 XP through completed tasks and reflections.',
    category: 'Milestones',
    rarity: 'Epic',
    badgeName: 'lion',
    xpReward: 500,
    coinReward: 250,
    conditionDescription: 'Earn 500 total experience points',
    targetCount: 500,
    getCurrentCount: (stats) => stats.totalXP,
  },
  {
    id: '7-day-streak',
    title: '7 Day Streak',
    description: 'Complete daily tasks for 7 consecutive days without failing.',
    category: 'Streaks',
    rarity: 'Legendary',
    badgeName: 'eagle',
    xpReward: 1000,
    coinReward: 500,
    perk: '+10% XP bonus on all quests',
    conditionDescription: 'Maintain a 7-day completion streak',
    targetCount: 7,
    getCurrentCount: (stats) => stats.currentStreak,
  },
  {
    id: 'clarity-master',
    title: 'Clarity Master',
    description: 'Reach Level 5 to unlock a deeper level of focus and clear thoughts.',
    category: 'Mindfulness',
    rarity: 'Legendary',
    badgeName: 'dolphin',
    xpReward: 1000,
    coinReward: 500,
    conditionDescription: 'Reach Level 5 in Odyssey',
    targetCount: 5,
    getCurrentCount: (stats) => stats.level,
  },
  {
    id: 'camp-sentinel',
    title: 'Camp Sentinel',
    description: 'Conquered the highest peaks of Forest Camp by reaching Level 10.',
    category: 'Explorer',
    rarity: 'Mythic',
    badgeName: 'turtle',
    xpReward: 2000,
    coinReward: 1000,
    perk: 'Unlocks exclusive Forest camp card theme',
    conditionDescription: 'Reach Level 10 in Odyssey',
    targetCount: 10,
    getCurrentCount: (stats) => stats.level,
  },
  {
    id: 'deep-ocean-clarity',
    title: 'Deep Ocean Clarity',
    description: 'Discovered a profound connection during daily reflection.',
    category: 'Mindfulness',
    rarity: 'Mythic',
    badgeName: 'octopus',
    xpReward: 2000,
    coinReward: 1000,
    conditionDescription: 'Submit an Amazing reflection to complete a challenge',
    targetCount: 1,
    getCurrentCount: (stats) => (stats.hasAmazingReflection ? 1 : 0),
  },
  {
    id: 'ancient-scroll',
    title: 'The Ancient Scroll',
    description: 'A secret artifact awarded to those who truly conquer the spirit guide path.',
    category: 'Secret',
    rarity: 'Mythic',
    badgeName: 'owl',
    xpReward: 5000,
    coinReward: 2500,
    conditionDescription: 'Reach level 12 or unlock 8 other achievements',
    targetCount: 12,
    getCurrentCount: (stats) => stats.level,
  },
];

export function useAchievementVault(): AchievementVaultState {
  const profile = useAuthStore((state) => state.profile);
  const userId = profile?.id ?? 'guest-user';

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [unlockedMap, setUnlockedMap] = useState<Record<string, string>>({}); // Title -> UnlockedAt timestamp
  const [stats, setStats] = useState<UserStatsForProgress>({
    questsCompleted: 0,
    totalXP: 0,
    currentStreak: 0,
    level: 1,
    hasAmazingReflection: false,
    categoriesCompleted: 1,
  });

  const loadVaultData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // 1. Fetch user progress for calculations
      let questsCompleted = 0;
      let level = 1;
      let xp = 0;
      let streak = 0;

      try {
        const { data: progress } = await supabase
          .from('user_progress')
          .select('*')
          .eq('user_id', userId)
          .maybeSingle();

        if (progress) {
          questsCompleted = progress.completed_quests ?? 0;
          level = progress.level ?? 1;
          xp = progress.xp ?? 0;
          streak = progress.streak_count ?? 0;
        }
      } catch {
        // Fallback
      }

      // 2. Fetch completed reflections to check for "Amazing" reflection
      let hasAmazingReflection = false;
      try {
        const { data: userQuests } = await supabase
          .from('user_quests')
          .select('reflection')
          .eq('user_id', userId)
          .eq('status', 'completed')
          .eq('reflection', 'amazing')
          .limit(1);

        if (userQuests && userQuests.length > 0) {
          hasAmazingReflection = true;
        }
      } catch {
        // Fallback
      }

      // 3. Fetch unlocked achievements list
      const unlocks: Record<string, string> = {};
      try {
        const { data: userAchievements } = await supabase
          .from('user_achievements')
          .select('title, unlocked_at')
          .eq('user_id', userId);

        if (userAchievements) {
          userAchievements.forEach((ach) => {
            unlocks[ach.title] = ach.unlocked_at;
          });
        }
      } catch {
        // Fallback
      }

      setUnlockedMap(unlocks);
      setStats({
        questsCompleted,
        totalXP: (level - 1) * 250 + xp,
        currentStreak: streak,
        level,
        hasAmazingReflection,
        categoriesCompleted: questsCompleted > 15 ? 4 : questsCompleted > 5 ? 2 : 1,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load achievements');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadVaultData();
    return dataRefreshEmitter.subscribe(() => {
      loadVaultData();
    });
  }, [loadVaultData]);

  // Derived achievement items array mapping definition progress
  const achievements: AchievementItem[] = ACHIEVEMENT_DEFINITIONS.map((def) => {
    const unlockedAt = unlockedMap[def.title] || null;
    const isUnlocked = unlockedAt !== null;

    const currentCount = def.getCurrentCount(stats);
    const percentage = isUnlocked
      ? 100
      : Math.min(Math.round((currentCount / def.targetCount) * 100), 99);

    // Determine visual status state
    let status: 'unlocked' | 'in_progress' | 'locked' | 'secret' = 'locked';
    if (isUnlocked) {
      status = 'unlocked';
    } else if (def.category === 'Secret') {
      status = 'secret';
    } else if (percentage > 0) {
      status = 'in_progress';
    }

    return {
      definition: def,
      status,
      currentProgress: isUnlocked ? def.targetCount : currentCount,
      percentage,
      unlockedAt: unlockedAt
        ? new Date(unlockedAt).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })
        : null,
    };
  });

  // Calculate overall metrics
  const unlockedCount = achievements.filter((a) => a.status === 'unlocked').length;
  const totalCount = achievements.length;
  const overallPercentage = totalCount > 0 ? Math.round((unlockedCount / totalCount) * 100) : 0;

  // Calculate score (Common=100, Rare=250, Epic=500, Legendary=1000, Mythic=2000)
  const scoreMap: Record<RarityType, number> = {
    Common: 100,
    Rare: 250,
    Epic: 500,
    Legendary: 1000,
    Mythic: 2000,
  };
  const achievementScore = achievements
    .filter((a) => a.status === 'unlocked')
    .reduce((sum, item) => sum + scoreMap[item.definition.rarity], 0);

  // Group summary collections
  const categoriesList: CategoryType[] = [
    'Explorer',
    'Adventure',
    'Milestones',
    'Streaks',
    'Mindfulness',
    'Secret',
  ];
  const collections: CollectionSummary[] = categoriesList.map((cat) => {
    const catItems = achievements.filter((a) => a.definition.category === cat);
    const catUnlocked = catItems.filter((a) => a.status === 'unlocked').length;
    const catTotal = catItems.length;
    return {
      category: cat,
      unlockedCount: catUnlocked,
      totalCount: catTotal,
      percentage: catTotal > 0 ? Math.round((catUnlocked / catTotal) * 100) : 0,
    };
  });

  // Rarest unlocked achievement (Mythic > Legendary > Epic > Rare > Common)
  const rarityPriority: Record<RarityType, number> = {
    Mythic: 5,
    Legendary: 4,
    Epic: 3,
    Rare: 2,
    Common: 1,
  };
  const unlockedItems = achievements.filter((a) => a.status === 'unlocked');
  let featuredAchievement: AchievementItem | null = null;
  if (unlockedItems.length > 0 && unlockedItems[0]) {
    featuredAchievement = unlockedItems.reduce(
      (rarest: AchievementItem, current: AchievementItem) => {
        const rarestWeight = rarityPriority[rarest.definition.rarity];
        const currentWeight = rarityPriority[current.definition.rarity];
        return currentWeight > rarestWeight ? current : rarest;
      },
      unlockedItems[0],
    );
  }

  return {
    loading,
    error,
    achievements,
    collections,
    overallProgress: {
      unlockedCount,
      totalCount,
      percentage: overallPercentage,
      achievementScore,
      remainingToNextReward: Math.max(1, 3 - (unlockedCount % 3)), // visual mock milestone target
    },
    featuredAchievement,
    refetch: loadVaultData,
  };
}
