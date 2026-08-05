import {
  EnergyLevel,
  QuestCategory,
  QuestDifficulty,
  Season,
  TimeOfDay,
} from '../types/quest.enums';
import type { QuestMetadata, QuestTemplate } from '../types/quest.types';

export interface RawQuestTemplateRow {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  subcategory: string | null;
  difficulty: string;
  estimated_minutes: number;
  energy_level: string;
  xp_reward: number;
  coin_reward: number;
  repeatable: boolean;
  is_active: boolean;
  minimum_level: number;
  maximum_level: number | null;
  time_of_day: string;
  season: string;
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export function mapRowToQuestTemplate(row: RawQuestTemplateRow): QuestTemplate {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    category: (row.category as QuestCategory) ?? QuestCategory.HEALTH,
    subcategory: row.subcategory ?? undefined,
    difficulty: (row.difficulty as QuestDifficulty) ?? QuestDifficulty.EASY,
    estimatedMinutes: row.estimated_minutes ?? 15,
    energyLevel: (row.energy_level as EnergyLevel) ?? EnergyLevel.MEDIUM,
    xpReward: row.xp_reward ?? 50,
    coinReward: row.coin_reward ?? 10,
    repeatable: row.repeatable ?? true,
    isActive: row.is_active ?? true,
    minimumLevel: row.minimum_level ?? 1,
    maximumLevel: row.maximum_level ?? undefined,
    timeOfDay: (row.time_of_day as TimeOfDay) ?? TimeOfDay.ANY,
    season: (row.season as Season) ?? Season.ANY,
    metadata: (row.metadata as QuestMetadata) ?? {},
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
