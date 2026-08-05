import type { MockQuestCategory } from './quest-types';

export interface CategoryInfo {
  id: MockQuestCategory;
  name: string;
  accentColor: string;
  icon: string;
}

export const MOCK_QUEST_CATEGORIES: Record<MockQuestCategory, CategoryInfo> = {
  Health: {
    id: 'Health',
    name: 'Health & Wellness',
    accentColor: '#10B981', // Emerald
    icon: 'heart-pulse',
  },
  Learning: {
    id: 'Learning',
    name: 'Learning & Growth',
    accentColor: '#3B82F6', // Blue
    icon: 'book-open',
  },
  Career: {
    id: 'Career',
    name: 'Career & Ambition',
    accentColor: '#8B5CF6', // Purple
    icon: 'briefcase',
  },
  Mindfulness: {
    id: 'Mindfulness',
    name: 'Mindfulness & Peace',
    accentColor: '#14B8A6', // Teal
    icon: 'sparkles',
  },
  Fitness: {
    id: 'Fitness',
    name: 'Physical Fitness',
    accentColor: '#EF4444', // Red
    icon: 'flame',
  },
  Finance: {
    id: 'Finance',
    name: 'Personal Finance',
    accentColor: '#F59E0B', // Amber
    icon: 'wallet',
  },
  Creativity: {
    id: 'Creativity',
    name: 'Creativity & Arts',
    accentColor: '#EC4899', // Pink
    icon: 'palette',
  },
  Lifestyle: {
    id: 'Lifestyle',
    name: 'Daily Lifestyle',
    accentColor: '#0EA5E9', // Sky
    icon: 'sun',
  },
  Adventure: {
    id: 'Adventure',
    name: 'Bold Adventure',
    accentColor: '#EAB308', // Yellow/Gold
    icon: 'compass',
  },
};
