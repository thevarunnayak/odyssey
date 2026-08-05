import {
  EnergyLevel,
  QuestCategory,
  QuestDifficulty,
  Season,
  TimeOfDay,
} from '../types/quest.enums';
import type { QuestTemplate } from '../types/quest.types';
import {
  QuestRecommendationService,
  type UserRecommendationProfile,
} from './quest-recommendation.service';

export function runRecommendationEngineVerification(): { success: boolean; log: string[] } {
  const logs: string[] = [];

  const mockProfile: UserRecommendationProfile = {
    userId: 'user-123',
    goals: ['health', 'fitness'],
    lifeStage: 'working_professional',
    motivation: 'health_happiness',
    dailyMinutes: 30,
    journeyStyle: 'Balanced',
    obstacles: ['too_busy'],
    spiritGuide: 'wolf',
  };

  const q1: QuestTemplate = {
    id: 'q1',
    slug: 'walk-20',
    title: 'Walk 20 Mins',
    description: 'Outdoor walk',
    category: QuestCategory.HEALTH,
    difficulty: QuestDifficulty.EASY,
    estimatedMinutes: 20,
    energyLevel: EnergyLevel.LOW,
    xpReward: 50,
    coinReward: 10,
    repeatable: true,
    isActive: true,
    minimumLevel: 1,
    timeOfDay: TimeOfDay.ANY,
    season: Season.ANY,
    metadata: {
      goal_tags: ['health', 'fitness'],
      life_stage_tags: ['working_professional'],
      journey_style_tags: ['Balanced'],
      motivation_tags: ['health_happiness'],
      obstacle_tags: ['too_busy'],
      spirit_guide_tags: ['wolf'],
    },
    createdAt: '2026-01-01',
    updatedAt: '2026-01-01',
  };

  const q2: QuestTemplate = {
    id: 'q2',
    slug: 'meditate-10',
    title: 'Meditate 10 Mins',
    description: 'Mindfulness session',
    category: QuestCategory.MINDFULNESS,
    difficulty: QuestDifficulty.BEGINNER,
    estimatedMinutes: 10,
    energyLevel: EnergyLevel.LOW,
    xpReward: 40,
    coinReward: 8,
    repeatable: true,
    isActive: true,
    minimumLevel: 1,
    timeOfDay: TimeOfDay.ANY,
    season: Season.ANY,
    metadata: {
      goal_tags: ['health'],
      journey_style_tags: ['Balanced'],
    },
    createdAt: '2026-01-01',
    updatedAt: '2026-01-01',
  };

  const q3: QuestTemplate = {
    id: 'q3',
    slug: 'epic-run-60',
    title: 'Run 10K',
    description: 'Long distance run',
    category: QuestCategory.HEALTH,
    difficulty: QuestDifficulty.EPIC,
    estimatedMinutes: 60,
    energyLevel: EnergyLevel.HIGH,
    xpReward: 500,
    coinReward: 100,
    repeatable: false,
    isActive: true,
    minimumLevel: 1,
    timeOfDay: TimeOfDay.ANY,
    season: Season.ANY,
    metadata: {
      goal_tags: ['fitness'],
    },
    createdAt: '2026-01-01',
    updatedAt: '2026-01-01',
  };

  const q4: QuestTemplate = {
    id: 'q4',
    slug: 'inactive-quest',
    title: 'Inactive Quest',
    description: 'Old template',
    category: QuestCategory.CREATIVITY,
    difficulty: QuestDifficulty.EASY,
    estimatedMinutes: 10,
    energyLevel: EnergyLevel.LOW,
    xpReward: 10,
    coinReward: 2,
    repeatable: false,
    isActive: false,
    minimumLevel: 1,
    timeOfDay: TimeOfDay.ANY,
    season: Season.ANY,
    metadata: {},
    createdAt: '2026-01-01',
    updatedAt: '2026-01-01',
  };

  // Test 1: Scoring Calculation
  const score1 = QuestRecommendationService.calculateQuestScore(mockProfile, q1);
  logs.push(`q1 score: ${score1} (Expected 130)`);
  if (score1 !== 130) return { success: false, log: logs };

  // Test 2: Filtering
  const eligible = QuestRecommendationService.filterEligibleQuests(mockProfile, [q1, q2, q3, q4]);
  logs.push(`Eligible quests count: ${eligible.length} (Expected 2)`);
  if (eligible.length !== 2) return { success: false, log: logs };

  // Test 3: Diverse Batch & Time Budget
  const scoredBatch = [
    { quest: q1, score: 130 },
    { quest: q2, score: 90 },
  ];
  const batch = QuestRecommendationService.selectDiverseQuestBatch(scoredBatch, 30, 4);
  const totalMins = batch.reduce((sum, q) => sum + q.estimatedMinutes, 0);
  logs.push(`Batch count: ${batch.length}, Total Minutes: ${totalMins}`);
  if (batch.length !== 2 || totalMins > 30) return { success: false, log: logs };

  return { success: true, log: logs };
}
