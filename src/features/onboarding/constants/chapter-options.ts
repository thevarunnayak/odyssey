import { t } from '@/shared/i18n';

import type { AdventureOption } from '../types/onboarding.types';

export const getChapterOptions = (): AdventureOption[] => [
  {
    id: 'student',
    title: t('onboarding.step2.options.student.title'),
    description: t('onboarding.step2.options.student.description'),
    image:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'working_professional',
    title: t('onboarding.step2.options.working_professional.title'),
    description: t('onboarding.step2.options.working_professional.description'),
    image:
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'entrepreneur',
    title: t('onboarding.step2.options.entrepreneur.title'),
    description: t('onboarding.step2.options.entrepreneur.description'),
    image:
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'freelancer_creator',
    title: t('onboarding.step2.options.freelancer_creator.title'),
    description: t('onboarding.step2.options.freelancer_creator.description'),
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'parent_caregiver',
    title: t('onboarding.step2.options.parent_caregiver.title'),
    description: t('onboarding.step2.options.parent_caregiver.description'),
    image:
      'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'exam_prep',
    title: t('onboarding.step2.options.exam_prep.title'),
    description: t('onboarding.step2.options.exam_prep.description'),
    image:
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'taking_break',
    title: t('onboarding.step2.options.taking_break.title'),
    description: t('onboarding.step2.options.taking_break.description'),
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'something_else',
    title: t('onboarding.step2.options.something_else.title'),
    description: t('onboarding.step2.options.something_else.description'),
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
  },
];
