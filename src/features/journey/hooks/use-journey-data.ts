import { useCallback, useEffect, useState } from 'react';

import { dataRefreshEmitter } from '@/shared/utils/data-refresh-event';
import { supabase } from '@/infrastructure/supabase/client';
import { useAuthStore } from '@/features/auth/store/use-auth-store';

export interface MilestoneNodeData {
  id: number;
  title: string;
  subtitle: string;
  status: 'completed' | 'current' | 'locked';
  requiredLevel: number;
}

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'quest' | 'level' | 'achievement' | 'streak';
}

export interface JourneyStats {
  totalXP: number;
  questsCompleted: number;
  coinsEarned: number;
  currentStreak: number;
  longestStreak: number;
  hoursInvested: number;
}

export interface JourneyDataState {
  loading: boolean;
  error: string | null;
  level: number;
  currentXP: number;
  targetXP: number;
  coins: number;
  currentChapter: {
    title: string;
    description: string;
    completionPercentage: number;
    objectives: string[];
    nextMilestone: string;
  };
  upcomingChapter: {
    title: string;
    xpRemaining: number;
    questsEstimated: number;
  };
  milestones: MilestoneNodeData[];
  timeline: TimelineEvent[];
  stats: JourneyStats;
  refetch: () => Promise<void>;
}

export function useJourneyData(): JourneyDataState {
  const profile = useAuthStore((state) => state.profile);
  const userId = profile?.id ?? 'guest-user';

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [level, setLevel] = useState<number>(1);
  const [currentXP, setCurrentXP] = useState<number>(0);
  const [coins, setCoins] = useState<number>(0);

  const [timeline, setTimeline] = useState<TimelineEvent[]>([]);
  const [stats, setStats] = useState<JourneyStats>({
    totalXP: 0,
    questsCompleted: 0,
    coinsEarned: 0,
    currentStreak: 0,
    longestStreak: 0,
    hoursInvested: 0,
  });

  const loadJourneyData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // 1. Fetch user progress
      let currentLevel = 1;
      let xp = 0;
      let coinCount = 0;
      let streak = 0;
      let questsCompleted = 0;

      try {
        const { data: progress } = await supabase
          .from('user_progress')
          .select('*')
          .eq('user_id', userId)
          .maybeSingle();

        if (progress) {
          currentLevel = progress.level ?? 1;
          xp = progress.xp ?? 0;
          coinCount = progress.coins ?? 0;
          streak = progress.streak_count ?? 0;
          questsCompleted = progress.completed_quests ?? 0;
        }
      } catch {
        // Fallback
      }

      setLevel(currentLevel);
      setCurrentXP(xp);
      setCoins(coinCount);

      // 2. Fetch completed quests history for the timeline
      const events: TimelineEvent[] = [];

      try {
        const { data: completedQuests } = await supabase
          .from('user_quests')
          .select('id, quest_id, completed_at, quest_templates(title, xp_reward)')
          .eq('user_id', userId)
          .eq('status', 'completed')
          .order('completed_at', { ascending: false });

        if (completedQuests) {
          completedQuests.forEach(
            (q: {
              id: string;
              quest_id: string;
              completed_at: string | null;
              quest_templates: { title: string; xp_reward: number }[] | null;
            }) => {
              const template = Array.isArray(q.quest_templates) ? q.quest_templates[0] : null;
              events.push({
                id: q.id,
                title: template?.title ?? 'Quest Completed',
                description: `Earned +${template?.xp_reward ?? 50} XP`,
                date: q.completed_at
                  ? new Date(q.completed_at).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                    })
                  : 'Today',
                type: 'quest',
              });
            },
          );
        }
      } catch {
        // Fallback
      }

      // 3. Fetch achievements for the timeline
      try {
        const { data: achievements } = await supabase
          .from('user_achievements')
          .select('*')
          .eq('user_id', userId)
          .order('unlocked_at', { ascending: false });

        if (achievements) {
          achievements.forEach(
            (ach: { id: string; title: string; badge_name: string; unlocked_at: string }) => {
              events.push({
                id: ach.id,
                title: `Unlocked Achievement: ${ach.title}`,
                description: `Unlocked the ${ach.badge_name} guide medallion`,
                date: new Date(ach.unlocked_at).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                }),
                type: 'achievement',
              });
            },
          );
        }
      } catch {
        // Fallback
      }

      // Add a default event for joining Odyssey if empty
      if (events.length === 0) {
        events.push({
          id: 'welcome',
          title: 'Arrived at Forest Camp',
          description: 'Began the adventure on Odyssey',
          date: 'Day 1',
          type: 'level',
        });
      }

      // Sort events by date or default sequence
      setTimeline(events);

      // 4. Calculate Statistics
      const calculatedTotalXP = (currentLevel - 1) * 250 + xp;
      setStats({
        totalXP: calculatedTotalXP,
        questsCompleted: questsCompleted,
        coinsEarned: coinCount,
        currentStreak: streak,
        longestStreak: Math.max(streak, 3), // Visual fallback of at least 3
        hoursInvested: parseFloat((questsCompleted * 0.5).toFixed(1)),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load journey data');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadJourneyData();
    return dataRefreshEmitter.subscribe(() => {
      loadJourneyData();
    });
  }, [loadJourneyData]);

  // Derived Milestone Path Nodes (5 stages)
  const milestones: MilestoneNodeData[] = [
    {
      id: 1,
      title: 'Forest Camp Arrival',
      subtitle: 'Began your discovery journey (Level 1)',
      status: level > 1 ? 'completed' : level === 1 ? 'current' : 'locked',
      requiredLevel: 1,
    },
    {
      id: 2,
      title: 'Echo Valley Exploration',
      subtitle: 'Venture deeper into wilderness (Level 3)',
      status: level > 3 ? 'completed' : level === 3 ? 'current' : 'locked',
      requiredLevel: 3,
    },
    {
      id: 3,
      title: 'Mountain Pass Scaling',
      subtitle: 'Build resilience through challenge (Level 5)',
      status: level > 5 ? 'completed' : level === 5 ? 'current' : 'locked',
      requiredLevel: 5,
    },
    {
      id: 4,
      title: 'Golden Summit Discovery',
      subtitle: 'Attain true clarity and focus (Level 8)',
      status: level > 8 ? 'completed' : level === 8 ? 'current' : 'locked',
      requiredLevel: 8,
    },
    {
      id: 5,
      title: 'Whispering Heights Ascension',
      subtitle: 'Conquer the final heights (Level 10)',
      status: level > 10 ? 'completed' : level === 10 ? 'current' : 'locked',
      requiredLevel: 10,
    },
  ];

  // Derived Chapter info based on level
  const isChapter1 = level < 4;
  const isChapter2 = level >= 4 && level < 8;

  const currentChapter = {
    title: isChapter1
      ? 'Chapter 1: The Forest Camp'
      : isChapter2
        ? 'Chapter 2: The Rocky Ridges'
        : 'Chapter 3: The Golden Summit',
    description: isChapter1
      ? 'Your adventure starts here. Adapt to the wilderness and connect with your Spirit Guide.'
      : isChapter2
        ? 'Scale the steep ridges. Build daily consistency to conquer the harsh mountain wind.'
        : 'The final ascend. Focus your mind, rise above the clouds, and claim absolute clarity.',
    completionPercentage: isChapter1
      ? Math.min(Math.round((level / 3) * 100), 100)
      : isChapter2
        ? Math.min(Math.round(((level - 3) / 4) * 100), 100)
        : Math.min(Math.round(((level - 7) / 5) * 100), 100),
    objectives: isChapter1
      ? ['Reach Level 3', 'Complete 5 health quests', 'Interact with Wolf Guide']
      : isChapter2
        ? ['Reach Level 7', 'Acquire 100 coins', 'Earn 1000 total XP']
        : ['Reach Level 10', 'Unlock owl guide badge', 'Maintain 7-day completion streak'],
    nextMilestone: isChapter1
      ? 'Level 3: Echo Valley'
      : isChapter2
        ? 'Level 5: Mountain Pass Scaling'
        : 'Level 10: Whispering Heights Ascension',
  };

  const upcomingChapter = {
    title: isChapter1
      ? 'Chapter 2: The Rocky Ridges'
      : isChapter2
        ? 'Chapter 3: The Golden Summit'
        : 'Endless Horizons',
    xpRemaining: isChapter1
      ? Math.max(0, 3 * 250 - (level - 1) * 250 - currentXP)
      : isChapter2
        ? Math.max(0, 7 * 250 - (level - 1) * 250 - currentXP)
        : Math.max(0, 10 * 250 - (level - 1) * 250 - currentXP),
    questsEstimated: isChapter1
      ? Math.max(1, Math.round((3 * 250 - (level - 1) * 250 - currentXP) / 100))
      : isChapter2
        ? Math.max(1, Math.round((7 * 250 - (level - 1) * 250 - currentXP) / 100))
        : Math.max(1, Math.round((10 * 250 - (level - 1) * 250 - currentXP) / 120)),
  };

  return {
    loading,
    error,
    level,
    currentXP,
    targetXP: level * 250,
    coins,
    currentChapter,
    upcomingChapter,
    milestones,
    timeline,
    stats,
    refetch: loadJourneyData,
  };
}
