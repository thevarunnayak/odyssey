import { useCallback, useEffect, useState } from 'react';

import { dataRefreshEmitter } from '@/shared/utils/data-refresh-event';
import { supabase } from '@/infrastructure/supabase/client';
import { useAuthStore } from '@/features/auth/store/use-auth-store';

export interface RecentMilestone {
  id: string;
  title: string;
  type: 'quest' | 'achievement';
  date: string;
}

export interface CollectionProgress {
  label: string;
  current: number;
  total: number;
  percentage: number;
}

export interface ProfileData {
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  identity: {
    name: string;
    email: string;
    spiritGuide: string;
    avatarUrl: string | null;
    joinDate: string;
    title: string;
  };
  progression: {
    level: number;
    currentXP: number;
    targetXP: number;
    xpPercentage: number;
    currentChapter: string;
    nextChapter: string;
  };
  stats: {
    totalXP: number;
    coins: number;
    questsCompleted: number;
    achievementsUnlocked: number;
    currentStreak: number;
    longestStreak: number;
    activeDays: number;
    hoursInvested: number;
    bondLevel: number;
  };
  strengths: string[];
  milestones: RecentMilestone[];
  collections: CollectionProgress[];
  favoriteCategory: string;
}

function getPlayerTitle(level: number): string {
  if (level >= 15) return 'Master Adventurer';
  if (level >= 10) return 'Knowledge Seeker';
  if (level >= 8) return 'Mountain Conqueror';
  if (level >= 5) return 'Forest Explorer';
  if (level >= 3) return 'Trail Walker';
  return 'The Beginner';
}

function getChapterName(level: number): string {
  if (level >= 10) return 'Chapter V: The Heights';
  if (level >= 8) return 'Chapter IV: The Summit';
  if (level >= 5) return 'Chapter III: The Ascent';
  if (level >= 3) return 'Chapter II: The Valley';
  return 'Chapter I: The Awakening';
}

function getNextChapterName(level: number): string {
  if (level >= 10) return 'Chapter V: The Heights'; // Max chapter
  if (level >= 8) return 'Chapter V: The Heights';
  if (level >= 5) return 'Chapter IV: The Summit';
  if (level >= 3) return 'Chapter III: The Ascent';
  return 'Chapter II: The Valley';
}

export function useProfileData(): ProfileData {
  const profile = useAuthStore((state) => state.profile);
  const userId = profile?.id ?? '';

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [data, setData] = useState<Omit<ProfileData, 'loading' | 'error' | 'refetch'>>({
    identity: {
      name: profile?.full_name ?? 'Explorer',
      email: '',
      spiritGuide: profile?.spirit_guide ?? 'wolf',
      avatarUrl: null,
      joinDate: profile?.created_at ?? new Date().toISOString(),
      title: 'The Beginner',
    },
    progression: {
      level: 1,
      currentXP: 0,
      targetXP: 250,
      xpPercentage: 0,
      currentChapter: 'Chapter I: The Awakening',
      nextChapter: 'Chapter II: The Valley',
    },
    stats: {
      totalXP: 0,
      coins: 0,
      questsCompleted: 0,
      achievementsUnlocked: 0,
      currentStreak: 0,
      longestStreak: 3,
      activeDays: 1,
      hoursInvested: 0,
      bondLevel: 1,
    },
    strengths: [],
    milestones: [],
    collections: [],
    favoriteCategory: 'Exploration',
  });

  const loadData = useCallback(async () => {
    if (!userId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // 1. Fetch User Email
      const { data: authData } = await supabase.auth.getUser();
      const email = authData.user?.email ?? '';

      // 2. Fetch User Progress
      let level = 1;
      let xp = 0;
      let coins = 0;
      let streakCount = 0;
      let completedQuests = 0;
      let bondLevel = 1;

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
        completedQuests = progressData.completed_quests ?? 0;
        bondLevel = progressData.bond_level ?? 1;
      }

      // 3. Fetch Achievements Count
      const { data: achievementsData } = await supabase
        .from('user_achievements')
        .select('id, title, unlocked_at')
        .eq('user_id', userId);

      const achievementsCount = achievementsData?.length ?? 0;

      // 4. Fetch Completed Quests for Milestones and Favorite Category
      const { data: questsData } = await supabase
        .from('user_quests')
        .select('*, quest_templates(title, category)')
        .eq('user_id', userId)
        .eq('status', 'completed')
        .order('completed_at', { ascending: false })
        .limit(100); // Fetch enough to determine favorite category, up to 100

      // Derived category
      let favoriteCategory = 'Exploration';
      if (questsData && questsData.length > 0) {
        const categoryCounts: Record<string, number> = {};
        questsData.forEach((q) => {
          const category = q.quest_templates?.[0]?.category;
          if (category) {
            categoryCounts[category] = (categoryCounts[category] || 0) + 1;
          }
        });

        let maxCount = 0;
        Object.entries(categoryCounts).forEach(([cat, count]) => {
          if (count > maxCount) {
            maxCount = count;
            favoriteCategory = cat;
          }
        });
      }

      // Recent milestones (quests + achievements)
      const milestones: RecentMilestone[] = [];

      if (questsData) {
        questsData.slice(0, 5).forEach((q) => {
          milestones.push({
            id: q.id,
            title: q.quest_templates?.[0]?.title ?? 'Completed Quest',
            type: 'quest',
            date: q.completed_at ?? new Date().toISOString(),
          });
        });
      }

      if (achievementsData) {
        achievementsData.slice(0, 5).forEach((a) => {
          milestones.push({
            id: a.id,
            title: a.title ?? 'Achievement Unlocked',
            type: 'achievement',
            date: a.unlocked_at ?? new Date().toISOString(),
          });
        });
      }

      milestones.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      const recentMilestones = milestones.slice(0, 5);

      // Computed Fields
      const targetXP = level * 250;
      const xpPercentage = Math.round((xp / targetXP) * 100);
      const totalXP = (level - 1) * 250 + xp;
      const longestStreak = Math.max(streakCount, 3);
      const hoursInvested = Math.round(completedQuests * 0.5);
      const activeDays = Math.max(completedQuests, 1);
      const title = getPlayerTitle(level);

      const strengths: string[] = [];
      if (streakCount >= 7)
        strengths.push(`You thrive on consistency \u2014 ${streakCount} days and counting.`);
      if (completedQuests >= 10)
        strengths.push(`You've completed ${completedQuests} quests. Unstoppable.`);
      if (favoriteCategory) strengths.push(`${favoriteCategory} is your strongest category.`);
      if (level >= 5) strengths.push(`You've reached Level ${level}. True dedication.`);
      strengths.push('Every small step builds your legend.');

      const collections: CollectionProgress[] = [
        {
          label: 'Achievements',
          current: achievementsCount,
          total: 10,
          percentage: Math.min(Math.round((achievementsCount / 10) * 100), 100),
        },
        {
          label: 'Quests',
          current: completedQuests,
          total: 100,
          percentage: Math.min(Math.round((completedQuests / 100) * 100), 100),
        },
        {
          label: 'Chapters',
          current: Math.min(level, 5),
          total: 5,
          percentage: Math.min(Math.round((Math.min(level, 5) / 5) * 100), 100),
        },
        {
          label: 'Spirit Guide Bond',
          current: bondLevel,
          total: 10,
          percentage: Math.min(Math.round((bondLevel / 10) * 100), 100),
        },
      ];

      setData({
        identity: {
          name: profile?.full_name ?? 'Explorer',
          email,
          spiritGuide: profile?.spirit_guide ?? 'wolf',
          avatarUrl: null,
          joinDate: profile?.created_at ?? new Date().toISOString(),
          title,
        },
        progression: {
          level,
          currentXP: xp,
          targetXP,
          xpPercentage,
          currentChapter: getChapterName(level),
          nextChapter: getNextChapterName(level),
        },
        stats: {
          totalXP,
          coins,
          questsCompleted: completedQuests,
          achievementsUnlocked: achievementsCount,
          currentStreak: streakCount,
          longestStreak,
          activeDays,
          hoursInvested,
          bondLevel,
        },
        strengths: strengths.slice(0, 5), // Provide 3-5 as per requirement
        milestones: recentMilestones,
        collections,
        favoriteCategory,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load profile data');
    } finally {
      setLoading(false);
    }
  }, [userId, profile]);

  useEffect(() => {
    loadData();
    return dataRefreshEmitter.subscribe(() => {
      loadData();
    });
  }, [loadData]);

  return {
    loading,
    error,
    refetch: loadData,
    ...data,
  };
}
