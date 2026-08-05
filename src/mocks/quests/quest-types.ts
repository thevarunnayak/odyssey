export type QuestStatus = 'locked' | 'available' | 'in_progress' | 'completed';

export type MockQuestCategory =
  | 'Health'
  | 'Learning'
  | 'Career'
  | 'Mindfulness'
  | 'Fitness'
  | 'Finance'
  | 'Creativity'
  | 'Lifestyle'
  | 'Adventure';

export type MockQuestDifficulty = 'Beginner' | 'Easy' | 'Medium' | 'Hard' | 'Epic';

export interface Quest {
  id: string;
  title: string;
  description: string;
  category: MockQuestCategory;
  difficulty: MockQuestDifficulty;
  estimatedMinutes: number;
  xpReward: number;
  coinReward: number;
  status: QuestStatus;
  progress: number; // 0 to 100
  icon: string;
  accentColor: string;
  isCompleted: boolean;
  isRepeatable: boolean;
}
