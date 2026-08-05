import { useAuthStore } from '@/features/auth/store/use-auth-store';

import { AnalyticsService } from './analytics-service';
import { BackgroundInitializer } from './background-initializer';
import { OnboardingService } from './onboarding-service';
import { PreferencesService } from './preferences-service';
import { ProfileService } from './profile-service';
import { ProgressService } from './progress-service';
import { computeUserSpiritGuides } from './spirit-guide-calculator';
import type { InitializationOptions, InitializationResult } from './types';

export async function initializeUser(
  options: InitializationOptions = {},
): Promise<InitializationResult> {
  const startTime = options.startTime ?? Date.now();
  const userId = options.userId ?? useAuthStore.getState().user?.id ?? 'guest_local_user';
  const fullName = useAuthStore.getState().user?.user_metadata?.full_name ?? 'Explorer';

  try {
    // 1. Calculate Spirit Guide
    const { primaryGuide, secondaryGuide } = computeUserSpiritGuides();
    AnalyticsService.trackSpiritGuideAssigned(primaryGuide.id, secondaryGuide.id);

    // 2. Retrieve Onboarding Data
    const onboardingData = OnboardingService.getOnboardingData();

    // 3. Persist Normalized Profiles
    await ProfileService.persistProfile(userId, fullName, primaryGuide.id, secondaryGuide.id);

    await ProfileService.persistJourneyProfile(userId, {
      goals: onboardingData.selectedAdventures,
      lifeStage: onboardingData.lifeStage,
      motivation: onboardingData.motivation.type,
      customMotivation: onboardingData.motivation.customReason,
      dailyMinutes: onboardingData.dailyAvailableMinutes,
      journeyStyle: onboardingData.journeyStyle,
      obstacles: onboardingData.obstacles,
      customObstacle: onboardingData.customObstacle,
    });

    // 4. Initialize Player Progress
    await ProgressService.initializeProgress(userId);

    // 5. Initialize Preferences
    await PreferencesService.initializePreferences(userId);

    // 6. Complete Onboarding
    OnboardingService.markCompleted();

    const timeTakenMs = Date.now() - startTime;
    AnalyticsService.trackOnboardingCompleted(timeTakenMs);
    AnalyticsService.trackInitializationSuccess(timeTakenMs);

    // 7. Fire Background Work (Non-blocking async)
    BackgroundInitializer.runBackgroundJobs(userId).catch(() => {});

    return {
      success: true,
      primaryGuideId: primaryGuide.id,
      secondaryGuideId: secondaryGuide.id,
      timeTakenMs,
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'User initialization failed';
    AnalyticsService.trackInitializationFailed(errorMsg);

    return {
      success: false,
      error: errorMsg,
      primaryGuideId: 'wolf',
      secondaryGuideId: 'owl',
      timeTakenMs: Date.now() - startTime,
    };
  }
}
