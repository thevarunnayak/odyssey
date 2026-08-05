import type {
  JourneyStyleOption,
  JourneyStyleType,
} from '@/shared/components/journey-style-selector';
import { t } from '@/shared/i18n';

export interface StylePreviewData {
  id: JourneyStyleType;
  microcopy: string;
  quests: string[];
}

export const getStyleOptions = (): JourneyStyleOption[] => [
  {
    id: 'explorer',
    title: t('onboarding.step5.options.explorer.title'),
    description: t('onboarding.step5.options.explorer.description'),
  },
  {
    id: 'balanced',
    title: t('onboarding.step5.options.balanced.title'),
    description: t('onboarding.step5.options.balanced.description'),
  },
  {
    id: 'challenger',
    title: t('onboarding.step5.options.challenger.title'),
    description: t('onboarding.step5.options.challenger.description'),
  },
];

export const getStylePreview = (style: JourneyStyleType): StylePreviewData => {
  switch (style) {
    case 'explorer':
      return {
        id: 'explorer',
        microcopy: t('onboarding.step5.options.explorer.microcopy'),
        quests: [t('onboarding.step5.options.explorer.quests.0')],
      };
    case 'balanced':
      return {
        id: 'balanced',
        microcopy: t('onboarding.step5.options.balanced.microcopy'),
        quests: [
          t('onboarding.step5.options.balanced.quests.0'),
          t('onboarding.step5.options.balanced.quests.1'),
        ],
      };
    case 'challenger':
      return {
        id: 'challenger',
        microcopy: t('onboarding.step5.options.challenger.microcopy'),
        quests: [
          t('onboarding.step5.options.challenger.quests.0'),
          t('onboarding.step5.options.challenger.quests.1'),
          t('onboarding.step5.options.challenger.quests.2'),
        ],
      };
    default:
      return {
        id: 'explorer',
        microcopy: t('onboarding.step5.options.explorer.microcopy'),
        quests: [t('onboarding.step5.options.explorer.quests.0')],
      };
  }
};
