import { QuestCategory } from '../types/quest.enums';

export interface CategoryDefinition {
  id: QuestCategory;
  name: string;
  description: string;
  color: string;
  iconName: string;
}

export const QUEST_CATEGORIES: Record<QuestCategory, CategoryDefinition> = {
  [QuestCategory.HEALTH]: {
    id: QuestCategory.HEALTH,
    name: 'Health & Fitness',
    description: 'Physical well-being, exercise, nutrition, and daily movement.',
    color: '#10B981',
    iconName: 'heart-pulse',
  },
  [QuestCategory.LEARNING]: {
    id: QuestCategory.LEARNING,
    name: 'Learning & Knowledge',
    description: 'Skill development, reading, courses, and intellectual growth.',
    color: '#3B82F6',
    iconName: 'book-open',
  },
  [QuestCategory.CAREER]: {
    id: QuestCategory.CAREER,
    name: 'Career & Ambition',
    description: 'Professional milestones, networking, focus work, and productivity.',
    color: '#8B5CF6',
    iconName: 'briefcase',
  },
  [QuestCategory.FINANCE]: {
    id: QuestCategory.FINANCE,
    name: 'Personal Finance',
    description: 'Budgeting, saving, investing, and financial discipline.',
    color: '#F59E0B',
    iconName: 'wallet',
  },
  [QuestCategory.MINDFULNESS]: {
    id: QuestCategory.MINDFULNESS,
    name: 'Mindfulness & Mental Health',
    description: 'Meditation, journaling, sleep health, and emotional balance.',
    color: '#14B8A6',
    iconName: 'sparkles',
  },
  [QuestCategory.CREATIVITY]: {
    id: QuestCategory.CREATIVITY,
    name: 'Creativity & Hobbies',
    description: 'Art, writing, music, crafting, and creative expression.',
    color: '#EC4899',
    iconName: 'palette',
  },
  [QuestCategory.RELATIONSHIPS]: {
    id: QuestCategory.RELATIONSHIPS,
    name: 'Relationships & Social',
    description: 'Family, friendships, community, and meaningful social bonds.',
    color: '#F43F5E',
    iconName: 'users',
  },
  [QuestCategory.LIFESTYLE]: {
    id: QuestCategory.LIFESTYLE,
    name: 'Lifestyle & Habits',
    description: 'Daily routines, home organization, and environmental wellness.',
    color: '#0EA5E9',
    iconName: 'sun',
  },
  [QuestCategory.ADVENTURE]: {
    id: QuestCategory.ADVENTURE,
    name: 'Adventure & Exploration',
    description: 'Outdoor activities, travel, new experiences, and bold challenges.',
    color: '#EAB308',
    iconName: 'compass',
  },
  [QuestCategory.CUSTOM]: {
    id: QuestCategory.CUSTOM,
    name: 'Custom Quest',
    description: 'Personalized user-created activity tailored to your own path.',
    color: '#64748B',
    iconName: 'plus-circle',
  },
};
