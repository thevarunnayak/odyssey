import { t } from '@/shared/i18n';

import type { AdventureOption } from '../types/onboarding.types';

export const getAdventureOptions = (): AdventureOption[] => [
  {
    id: 'health_fitness',
    title: t('onboarding.step1.options.health_fitness.title'),
    description: t('onboarding.step1.options.health_fitness.description'),
    image:
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'learning_knowledge',
    title: t('onboarding.step1.options.learning_knowledge.title'),
    description: t('onboarding.step1.options.learning_knowledge.description'),
    image:
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'career_growth',
    title: t('onboarding.step1.options.career_growth.title'),
    description: t('onboarding.step1.options.career_growth.description'),
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'personal_finance',
    title: t('onboarding.step1.options.personal_finance.title'),
    description: t('onboarding.step1.options.personal_finance.description'),
    image:
      'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'reading',
    title: t('onboarding.step1.options.reading.title'),
    description: t('onboarding.step1.options.reading.description'),
    image:
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'creativity',
    title: t('onboarding.step1.options.creativity.title'),
    description: t('onboarding.step1.options.creativity.description'),
    image:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'relationships',
    title: t('onboarding.step1.options.relationships.title'),
    description: t('onboarding.step1.options.relationships.description'),
    image:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'mindfulness',
    title: t('onboarding.step1.options.mindfulness.title'),
    description: t('onboarding.step1.options.mindfulness.description'),
    image:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'better_daily_life',
    title: t('onboarding.step1.options.better_daily_life.title'),
    description: t('onboarding.step1.options.better_daily_life.description'),
    image:
      'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'build_business',
    title: t('onboarding.step1.options.build_business.title'),
    description: t('onboarding.step1.options.build_business.description'),
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'travel_exploration',
    title: t('onboarding.step1.options.travel_exploration.title'),
    description: t('onboarding.step1.options.travel_exploration.description'),
    image:
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'something_else',
    title: t('onboarding.step1.options.something_else.title'),
    description: t('onboarding.step1.options.something_else.description'),
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
  },
];
