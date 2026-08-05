import { calculateSpiritGuides } from '@/engine/personalization/spirit-guide-calculator';
import type { CalculationResult } from '@/engine/personalization/spirit-guide.types';
import { useOnboardingStore } from '@/features/onboarding/store/use-onboarding-store';

export function computeUserSpiritGuides(): CalculationResult {
  const state = useOnboardingStore.getState();

  return calculateSpiritGuides({
    selectedAdventures: state.selectedAdventures,
    lifeStage: state.lifeStage,
    motivationType: state.motivation.type,
    dailyAvailableMinutes: state.dailyAvailableMinutes,
    journeyStyle: state.journeyStyle,
    obstacles: state.obstacles,
  });
}
