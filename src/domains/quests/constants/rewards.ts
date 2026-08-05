import { QuestDifficulty } from '../types/quest.enums';

export const DIFFICULTY_MULTIPLIERS: Record<QuestDifficulty, number> = {
  [QuestDifficulty.BEGINNER]: 1.0,
  [QuestDifficulty.EASY]: 1.25,
  [QuestDifficulty.MEDIUM]: 1.5,
  [QuestDifficulty.HARD]: 2.0,
  [QuestDifficulty.EPIC]: 3.0,
};

export const BASE_XP_REWARDS: Record<QuestDifficulty, number> = {
  [QuestDifficulty.BEGINNER]: 25,
  [QuestDifficulty.EASY]: 50,
  [QuestDifficulty.MEDIUM]: 100,
  [QuestDifficulty.HARD]: 200,
  [QuestDifficulty.EPIC]: 500,
};

export const BASE_COIN_REWARDS: Record<QuestDifficulty, number> = {
  [QuestDifficulty.BEGINNER]: 5,
  [QuestDifficulty.EASY]: 10,
  [QuestDifficulty.MEDIUM]: 25,
  [QuestDifficulty.HARD]: 50,
  [QuestDifficulty.EPIC]: 120,
};

export function calculateQuestReward(
  difficulty: QuestDifficulty,
  estimatedMinutes: number,
): { xp: number; coins: number } {
  const multiplier = DIFFICULTY_MULTIPLIERS[difficulty];
  const baseXP = BASE_XP_REWARDS[difficulty];
  const baseCoins = BASE_COIN_REWARDS[difficulty];

  // Duration scaling factor
  const durationFactor = Math.max(0.8, Math.min(2.5, estimatedMinutes / 15));

  const xp = Math.round(baseXP * multiplier * durationFactor);
  const coins = Math.round(baseCoins * multiplier * durationFactor);

  return { xp, coins };
}
