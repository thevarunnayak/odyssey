import type { ChipOption } from '@/shared/components/choice-chip';
import { t } from '@/shared/i18n';
import { BrainIcon } from '@/shared/icons/brain-icon';
import { BusyIcon } from '@/shared/icons/busy-icon';
import { CalendarIcon } from '@/shared/icons/calendar-icon';
import { ChatIcon } from '@/shared/icons/chat-icon';
import { EnergyIcon } from '@/shared/icons/energy-icon';
import { FireIcon } from '@/shared/icons/fire-icon';
import { MoonIcon } from '@/shared/icons/moon-icon';
import { PhoneIcon } from '@/shared/icons/phone-icon';
import { SadIcon } from '@/shared/icons/sad-icon';
import { StressIcon } from '@/shared/icons/stress-icon';
import { TargetIcon } from '@/shared/icons/target-icon';
import { TimerIcon } from '@/shared/icons/timer-icon';

export const getObstacleOptions = (): ChipOption[] => [
  {
    id: 'too_busy',
    label: t('onboarding.step6.options.too_busy.title'),
    iconNode: <BusyIcon size={18} color="#10B981" />,
  },
  {
    id: 'low_energy',
    label: t('onboarding.step6.options.low_energy.title'),
    iconNode: <EnergyIcon size={18} color="#10B981" />,
  },
  {
    id: 'easily_distracted',
    label: t('onboarding.step6.options.easily_distracted.title'),
    iconNode: <PhoneIcon size={18} color="#10B981" />,
  },
  {
    id: 'procrastination',
    label: t('onboarding.step6.options.procrastination.title'),
    iconNode: <TimerIcon size={18} color="#10B981" />,
  },
  {
    id: 'forgetfulness',
    label: t('onboarding.step6.options.forgetfulness.title'),
    iconNode: <BrainIcon size={18} color="#10B981" />,
  },
  {
    id: 'stress',
    label: t('onboarding.step6.options.stress.title'),
    iconNode: <StressIcon size={18} color="#10B981" />,
  },
  {
    id: 'burnout',
    label: t('onboarding.step6.options.burnout.title'),
    iconNode: <FireIcon size={18} color="#10B981" />,
  },
  {
    id: 'perfectionism',
    label: t('onboarding.step6.options.perfectionism.title'),
    iconNode: <TargetIcon size={18} color="#10B981" />,
  },
  {
    id: 'low_motivation',
    label: t('onboarding.step6.options.low_motivation.title'),
    iconNode: <SadIcon size={18} color="#10B981" />,
  },
  {
    id: 'poor_sleep',
    label: t('onboarding.step6.options.poor_sleep.title'),
    iconNode: <MoonIcon size={18} color="#10B981" />,
  },
  {
    id: 'inconsistent_schedule',
    label: t('onboarding.step6.options.inconsistent_schedule.title'),
    iconNode: <CalendarIcon size={18} color="#10B981" />,
  },
  {
    id: 'something_else',
    label: t('onboarding.step6.options.something_else.title'),
    iconNode: <ChatIcon size={18} color="#10B981" />,
  },
];

export const getObstacleFeedback = (selectedObstacles: string[]): string | null => {
  if (selectedObstacles.length === 0) return null;

  if (selectedObstacles.length === 1) {
    const single = selectedObstacles[0];
    if (single === 'too_busy') return t('onboarding.step6.feedback.too_busy');
    if (single === 'forgetfulness') return t('onboarding.step6.feedback.forgetfulness');
    if (single === 'low_energy') return t('onboarding.step6.feedback.low_energy');
    if (single === 'stress') return t('onboarding.step6.feedback.stress');
  }

  return t('onboarding.step6.feedback.combined');
};
