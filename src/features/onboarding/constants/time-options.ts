import { t } from '@/shared/i18n';

export const TIME_VALUES = [5, 10, 15, 20, 30, 45, 60, 90];

export const formatTimeValue = (val: number): string => {
  switch (val) {
    case 5:
      return t('onboarding.step4.labels.min5');
    case 10:
      return t('onboarding.step4.labels.min10');
    case 15:
      return t('onboarding.step4.labels.min15');
    case 20:
      return t('onboarding.step4.labels.min20');
    case 30:
      return t('onboarding.step4.labels.min30');
    case 45:
      return t('onboarding.step4.labels.min45');
    case 60:
      return t('onboarding.step4.labels.min60');
    case 90:
      return t('onboarding.step4.labels.min90');
    default:
      return `${val} min`;
  }
};

export const getTimeFeedback = (val: number | null): string | null => {
  if (val === null) return null;
  switch (val) {
    case 5:
      return t('onboarding.step4.feedback.min5');
    case 10:
      return t('onboarding.step4.feedback.min10');
    case 15:
      return t('onboarding.step4.feedback.min15');
    case 20:
      return t('onboarding.step4.feedback.min20');
    case 30:
      return t('onboarding.step4.feedback.min30');
    case 45:
      return t('onboarding.step4.feedback.min45');
    case 60:
      return t('onboarding.step4.feedback.min60');
    case 90:
      return t('onboarding.step4.feedback.min90');
    default:
      return null;
  }
};
