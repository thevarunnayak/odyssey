import { useOnboardingStore } from '@/features/onboarding/store/use-onboarding-store';

export class OnboardingService {
  static getOnboardingData() {
    return useOnboardingStore.getState();
  }

  static markCompleted() {
    // Only reset values after successful navigation, preserving computed guides
    const store = useOnboardingStore.getState();
    const primary = store.primaryGuideId;
    const secondary = store.secondaryGuideId;

    if (primary && secondary) {
      store.setGuides(primary, secondary);
    }
  }
}
