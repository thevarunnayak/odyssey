import { t } from '@/shared/i18n';

import type { AdventureOption } from '../types/onboarding.types';

export const getMotivationOptions = (): AdventureOption[] => [
  {
    id: 'best_version',
    title: t('onboarding.step3.options.best_version.title'),
    description: t('onboarding.step3.options.best_version.description'),
    image:
      'https://images.unsplash.com/photo-1519834785169-98be25ec3f84?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'build_discipline',
    title: t('onboarding.step3.options.build_discipline.title'),
    description: t('onboarding.step3.options.build_discipline.description'),
    image:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'health_happiness',
    title: t('onboarding.step3.options.health_happiness.title'),
    description: t('onboarding.step3.options.health_happiness.description'),
    image:
      'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'preparing_important',
    title: t('onboarding.step3.options.preparing_important.title'),
    description: t('onboarding.step3.options.preparing_important.description'),
    image:
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'achieve_dreams',
    title: t('onboarding.step3.options.achieve_dreams.title'),
    description: t('onboarding.step3.options.achieve_dreams.description'),
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'fresh_start',
    title: t('onboarding.step3.options.fresh_start.title'),
    description: t('onboarding.step3.options.fresh_start.description'),
    image:
      'https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'support_family',
    title: t('onboarding.step3.options.support_family.title'),
    description: t('onboarding.step3.options.support_family.description'),
    image:
      'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'something_else',
    title: t('onboarding.step3.options.something_else.title'),
    description: t('onboarding.step3.options.something_else.description'),
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
  },
];
