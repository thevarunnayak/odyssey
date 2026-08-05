import type { SpiritGuide } from '@/engine/personalization/spirit-guide.types';

import { formatTimeValue } from '../constants/time-options';

interface BuildMessageParams {
  primaryGuide: SpiritGuide;
  secondaryGuide: SpiritGuide;
  dailyAvailableMinutes?: number | null;
  journeyStyle?: string | null;
}

export function buildPersonalizedMessage({
  primaryGuide,
  secondaryGuide,
  dailyAvailableMinutes,
  journeyStyle,
}: BuildMessageParams): string {
  const timeFormatted = dailyAvailableMinutes ? formatTimeValue(dailyAvailableMinutes) : '20 min';

  const styleText =
    journeyStyle === 'explorer'
      ? 'steady, sustainable wins'
      : journeyStyle === 'challenger'
        ? 'bold, high-impact challenges'
        : 'balanced daily momentum';

  return `Your Spirit Guide is the ${primaryGuide.name}. ${primaryGuide.description} Your secondary trait, represented by the ${secondaryGuide.name}, balances your ambition with ${secondaryGuide.title.toLowerCase()}. We'll build a journey around ${styleText} that fits seamlessly into your ${timeFormatted} schedule.`;
}
