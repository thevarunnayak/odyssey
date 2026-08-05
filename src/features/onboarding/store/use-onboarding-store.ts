import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { zustandStorage } from '@/core/storage/mmkv';
import type { JourneyStyleType } from '@/shared/components/journey-style-selector';
import type { SpiritGuideId } from '@/engine/personalization/spirit-guide.types';

export interface MotivationData {
  type: string | null;
  customReason: string | null;
}

interface OnboardingStoreState {
  currentStep: number;
  selectedAdventures: string[];
  lifeStage: string | null;
  motivation: MotivationData;
  dailyAvailableMinutes: number | null;
  journeyStyle: JourneyStyleType | null;
  obstacles: string[];
  customObstacle: string | null;
  primaryGuideId: SpiritGuideId | null;
  secondaryGuideId: SpiritGuideId | null;

  // Actions
  toggleAdventure: (id: string) => { added: boolean; limitExceeded: boolean };
  setAdventures: (ids: string[]) => void;
  setLifeStage: (stage: string | null) => void;
  setMotivation: (data: MotivationData) => void;
  setDailyAvailableMinutes: (minutes: number | null) => void;
  setJourneyStyle: (style: JourneyStyleType | null) => void;
  setObstacles: (obstacles: string[]) => void;
  setCustomObstacle: (custom: string | null) => void;
  setGuides: (primary: SpiritGuideId, secondary: SpiritGuideId) => void;
  setCurrentStep: (step: number) => void;
  resetOnboarding: () => void;
}

export const useOnboardingStore = create<OnboardingStoreState>()(
  persist(
    (set, get) => ({
      currentStep: 1,
      selectedAdventures: [],
      lifeStage: null,
      motivation: { type: null, customReason: null },
      dailyAvailableMinutes: null,
      journeyStyle: null,
      obstacles: [],
      customObstacle: null,
      primaryGuideId: null,
      secondaryGuideId: null,

      toggleAdventure: (id: string) => {
        const current = get().selectedAdventures;
        const exists = current.includes(id);

        if (exists) {
          set({ selectedAdventures: current.filter((item) => item !== id) });
          return { added: false, limitExceeded: false };
        } else {
          if (current.length >= 3) {
            return { added: false, limitExceeded: true };
          }
          set({ selectedAdventures: [...current, id] });
          return { added: true, limitExceeded: false };
        }
      },

      setAdventures: (ids: string[]) => set({ selectedAdventures: ids.slice(0, 3) }),
      setLifeStage: (stage: string | null) => set({ lifeStage: stage }),
      setMotivation: (data: MotivationData) => set({ motivation: data }),
      setDailyAvailableMinutes: (minutes: number | null) => set({ dailyAvailableMinutes: minutes }),
      setJourneyStyle: (style: JourneyStyleType | null) => set({ journeyStyle: style }),
      setObstacles: (obstacles: string[]) => set({ obstacles: obstacles.slice(0, 5) }),
      setCustomObstacle: (custom: string | null) => set({ customObstacle: custom }),
      setGuides: (primary: SpiritGuideId, secondary: SpiritGuideId) =>
        set({ primaryGuideId: primary, secondaryGuideId: secondary }),
      setCurrentStep: (step: number) => set({ currentStep: step }),
      resetOnboarding: () =>
        set({
          currentStep: 1,
          selectedAdventures: [],
          lifeStage: null,
          motivation: { type: null, customReason: null },
          dailyAvailableMinutes: null,
          journeyStyle: null,
          obstacles: [],
          customObstacle: null,
          primaryGuideId: null,
          secondaryGuideId: null,
        }),
    }),
    {
      name: 'odyssey-onboarding-store',
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);
