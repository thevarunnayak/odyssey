import type {
  EnergyLevel,
  JourneyStyle,
  QuestCategory,
  QuestDifficulty,
  Season,
  TimeOfDay,
} from './quest.enums';

export interface QuestMetadata {
  goal_tags?: string[];
  life_stage_tags?: string[];
  journey_style_tags?: string[];
  motivation_tags?: string[];
  obstacle_tags?: string[];
  spirit_guide_tags?: string[];
  habit_tags?: string[];
  equipment_tags?: string[];
  weather_tags?: string[];
  [key: string]: unknown;
}

export interface QuestRequirement {
  minimumLevel: number;
  maximumLevel?: number;
  prerequisiteQuestSlugs?: string[];
  requiredEquipment?: string[];
  requiredTimeOfDay?: TimeOfDay;
}

export interface QuestReward {
  xp: number;
  coins: number;
  badgeId?: string;
  itemIds?: string[];
}

export interface QuestTemplate {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: QuestCategory;
  subcategory?: string;
  difficulty: QuestDifficulty;
  estimatedMinutes: number;
  energyLevel: EnergyLevel;
  xpReward: number;
  coinReward: number;
  repeatable: boolean;
  isActive: boolean;
  minimumLevel: number;
  maximumLevel?: number;
  timeOfDay: TimeOfDay;
  season: Season;
  metadata: QuestMetadata;
  createdAt: string;
  updatedAt: string;
}

export interface QuestFilterOptions {
  categories?: QuestCategory[];
  difficulties?: QuestDifficulty[];
  energyLevels?: EnergyLevel[];
  timeOfDay?: TimeOfDay;
  season?: Season;
  userLevel?: number;
  maxMinutes?: number;
  goalTags?: string[];
  lifeStageTags?: string[];
  journeyStyleTags?: JourneyStyle[];
  motivationTags?: string[];
  obstacleTags?: string[];
  spiritGuideTags?: string[];
}
