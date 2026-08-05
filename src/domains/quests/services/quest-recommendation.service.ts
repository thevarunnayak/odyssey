import { zustandStorage } from '@/core/storage/mmkv';
import { supabase } from '@/infrastructure/supabase/client';

import { QuestDifficulty } from '../types/quest.enums';
import type { QuestTemplate } from '../types/quest.types';
import { QuestLibraryService } from './quest-library.service';

export interface UserRecommendationProfile {
  userId: string;
  goals: string[];
  lifeStage?: string;
  motivation?: string;
  dailyMinutes: number;
  journeyStyle?: string;
  obstacles: string[];
  spiritGuide?: string;
}

export interface ScoredQuest {
  quest: QuestTemplate;
  score: number;
}

export interface RecommendationResult {
  quests: QuestTemplate[];
  totalEstimatedMinutes: number;
  totalXP: number;
}

export class QuestRecommendationService {
  /**
   * Primary Entry Point: Generates personalized daily quests for a given user.
   */
  static async getRecommendedQuests(
    userId: string,
    targetCount: number = 4,
  ): Promise<RecommendationResult> {
    // 1. Fetch User Journey Profile
    const profile = await QuestRecommendationService.fetchUserProfile(userId);

    // 2. Fetch All Active Templates
    const allTemplates = await QuestLibraryService.getAllTemplates();

    // 3. Filter Eligible Templates
    const eligibleTemplates = QuestRecommendationService.filterEligibleQuests(
      profile,
      allTemplates,
    );

    // 4. Calculate Scores for every eligible template
    const scoredQuests: ScoredQuest[] = eligibleTemplates.map((quest) => ({
      quest,
      score: QuestRecommendationService.calculateQuestScore(profile, quest),
    }));

    // 5. Sort by Score descending
    const sortedScored = QuestRecommendationService.sortByScore(scoredQuests);

    // 6. Select diverse quest batch within time limit
    let selectedQuests = QuestRecommendationService.selectDiverseQuestBatch(
      sortedScored,
      profile.dailyMinutes,
      targetCount,
    );

    // 7. Fallback Bonus: If fewer than 3 quests selected, fill remaining slots with beginner-friendly quests
    if (selectedQuests.length < 3) {
      selectedQuests = QuestRecommendationService.fillWithBeginnerFallbacks(
        selectedQuests,
        allTemplates,
        profile.dailyMinutes,
        targetCount,
      );
    }

    // 8. Calculate Totals
    const totalEstimatedMinutes = selectedQuests.reduce((sum, q) => sum + q.estimatedMinutes, 0);
    const totalXP = selectedQuests.reduce((sum, q) => sum + q.xpReward, 0);

    return {
      quests: selectedQuests,
      totalEstimatedMinutes,
      totalXP,
    };
  }

  /**
   * Deterministic Scoring Algorithm.
   * Calculates point score for a single quest template against the user profile.
   */
  static calculateQuestScore(userProfile: UserRecommendationProfile, quest: QuestTemplate): number {
    let score = 0;
    const meta = quest.metadata;

    // 1. Goal Matches (+40 pts)
    const questGoalTags = meta.goal_tags ?? [];
    if (userProfile.goals.length > 0 && questGoalTags.length > 0) {
      const hasGoalMatch = userProfile.goals.some((g) => questGoalTags.includes(g));
      if (hasGoalMatch) score += 40;
    }

    // 2. Life Stage Matches (+20 pts)
    const questLifeStageTags = meta.life_stage_tags ?? [];
    if (userProfile.lifeStage && questLifeStageTags.includes(userProfile.lifeStage)) {
      score += 20;
    }

    // 3. Journey Style Matches (+15 pts)
    const questStyleTags = meta.journey_style_tags ?? [];
    if (userProfile.journeyStyle && questStyleTags.includes(userProfile.journeyStyle)) {
      score += 15;
    }

    // 4. Motivation Matches (+10 pts)
    const questMotivationTags = meta.motivation_tags ?? [];
    if (userProfile.motivation && questMotivationTags.includes(userProfile.motivation)) {
      score += 10;
    }

    // 5. Obstacle Matches (+10 pts)
    const questObstacleTags = meta.obstacle_tags ?? [];
    if (userProfile.obstacles.length > 0 && questObstacleTags.length > 0) {
      const hasObstacleMatch = userProfile.obstacles.some((o) => questObstacleTags.includes(o));
      if (hasObstacleMatch) score += 10;
    }

    // 6. Spirit Guide Matches (+5 pts)
    const questSpiritTags = meta.spirit_guide_tags ?? [];
    if (userProfile.spiritGuide && questSpiritTags.includes(userProfile.spiritGuide)) {
      score += 5;
    }

    // 7. Estimated Time Fits Daily Time (+20 pts)
    if (quest.estimatedMinutes <= userProfile.dailyMinutes) {
      score += 20;
    }

    // 8. Difficulty Appropriate (+10 pts)
    const isDifficultyAppropriate = QuestRecommendationService.isDifficultyMatching(
      userProfile.journeyStyle,
      quest.difficulty,
    );
    if (isDifficultyAppropriate) {
      score += 10;
    }

    return score;
  }

  /**
   * Filter eligible quests (Must be active, non-exceeding user max single quest limit).
   */
  static filterEligibleQuests(
    userProfile: UserRecommendationProfile,
    quests: QuestTemplate[],
  ): QuestTemplate[] {
    return quests.filter((quest) => {
      // Discard inactive quests immediately
      if (!quest.isActive) return false;

      // Single quest cannot exceed the total daily minutes budget
      if (quest.estimatedMinutes > userProfile.dailyMinutes) return false;

      return true;
    });
  }

  /**
   * Sort scored quests descending by score.
   */
  static sortByScore(scoredQuests: ScoredQuest[]): ScoredQuest[] {
    return [...scoredQuests].sort((a, b) => b.score - a.score);
  }

  /**
   * Selects a diverse batch of quests (max 1 per category) respecting cumulative daily time limit.
   */
  static selectDiverseQuestBatch(
    sortedScored: ScoredQuest[],
    dailyMinutes: number,
    targetCount: number,
  ): QuestTemplate[] {
    const selected: QuestTemplate[] = [];
    const usedCategories = new Set<string>();
    let currentMinutes = 0;

    for (const item of sortedScored) {
      const quest = item.quest;

      // Category Variety Check
      if (usedCategories.has(quest.category)) continue;

      // Time Budget Check
      if (currentMinutes + quest.estimatedMinutes > dailyMinutes) continue;

      // Add to batch
      selected.push(quest);
      usedCategories.add(quest.category);
      currentMinutes += quest.estimatedMinutes;

      if (selected.length >= targetCount) break;
    }

    return selected;
  }

  /**
   * Fallback Helper: Fills remaining slots with beginner-friendly templates if needed.
   */
  static fillWithBeginnerFallbacks(
    currentSelected: QuestTemplate[],
    allTemplates: QuestTemplate[],
    dailyMinutes: number,
    targetCount: number,
  ): QuestTemplate[] {
    const selected = [...currentSelected];
    const selectedIds = new Set(selected.map((q) => q.id));
    let currentMinutes = selected.reduce((s, q) => s + q.estimatedMinutes, 0);

    const fallbacks = allTemplates.filter(
      (q) =>
        q.isActive &&
        !selectedIds.has(q.id) &&
        (q.difficulty === QuestDifficulty.BEGINNER || q.difficulty === QuestDifficulty.EASY),
    );

    for (const quest of fallbacks) {
      if (selected.length >= targetCount) break;

      if (currentMinutes + quest.estimatedMinutes <= dailyMinutes) {
        selected.push(quest);
        selectedIds.add(quest.id);
        currentMinutes += quest.estimatedMinutes;
      }
    }

    return selected;
  }

  /**
   * Helper verifying if quest difficulty matches user's journey style.
   */
  private static isDifficultyMatching(
    journeyStyle: string | undefined,
    difficulty: QuestDifficulty,
  ): boolean {
    if (!journeyStyle) return true;

    switch (journeyStyle.toLowerCase()) {
      case 'explorer':
        return difficulty === QuestDifficulty.BEGINNER || difficulty === QuestDifficulty.EASY;
      case 'balanced':
        return difficulty === QuestDifficulty.EASY || difficulty === QuestDifficulty.MEDIUM;
      case 'challenger':
        return (
          difficulty === QuestDifficulty.MEDIUM ||
          difficulty === QuestDifficulty.HARD ||
          difficulty === QuestDifficulty.EPIC
        );
      default:
        return true;
    }
  }

  /**
   * Fetch User Journey Profile from Supabase with MMKV fallback.
   */
  private static async fetchUserProfile(userId: string): Promise<UserRecommendationProfile> {
    try {
      const { data, error } = await supabase
        .from('user_journey_profile')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      if (!error && data) {
        return {
          userId,
          goals: Array.isArray(data.goals) ? data.goals : [],
          lifeStage: data.life_stage ?? undefined,
          motivation: data.motivation ?? undefined,
          dailyMinutes: data.daily_minutes ?? 30,
          journeyStyle: data.journey_style ?? undefined,
          obstacles: Array.isArray(data.obstacles) ? data.obstacles : [],
          spiritGuide: data.spirit_guide ?? undefined,
        };
      }
    } catch {
      // Fallback to local MMKV storage
    }

    // Try reading MMKV profile
    try {
      const cached = await zustandStorage.getItem('odyssey_user_profile');
      const raw = typeof cached === 'string' ? cached : await cached;
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          userId,
          goals: parsed.adventures ?? parsed.goals ?? ['health_fitness'],
          lifeStage: parsed.chapter ?? parsed.lifeStage,
          motivation: parsed.why ?? parsed.motivation,
          dailyMinutes: parsed.dailyMinutes ?? 30,
          journeyStyle: parsed.journeyStyle ?? 'Balanced',
          obstacles: parsed.obstacles ?? [],
          spiritGuide: parsed.spiritGuide ?? 'wolf',
        };
      }
    } catch {
      // ignore
    }

    // Default Fallback Profile
    return {
      userId,
      goals: ['health_fitness', 'mindfulness'],
      dailyMinutes: 30,
      journeyStyle: 'Balanced',
      obstacles: [],
    };
  }
}
