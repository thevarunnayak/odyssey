import { zustandStorage } from '../storage/mmkv';
import type { AnalyticsEvent } from './types';

const ANALYTICS_EVENTS_KEY = 'odyssey_internal_analytics_events';

export class AnalyticsService {
  private static events: AnalyticsEvent[] = [];

  static async trackEvent(eventName: string, properties?: Record<string, unknown>): Promise<void> {
    const event: AnalyticsEvent = {
      eventName,
      properties,
      timestamp: new Date().toISOString(),
    };

    AnalyticsService.events.push(event);

    try {
      const existingStr = await zustandStorage.getItem(ANALYTICS_EVENTS_KEY);
      const existing: AnalyticsEvent[] = existingStr ? JSON.parse(existingStr) : [];
      existing.push(event);
      await zustandStorage.setItem(ANALYTICS_EVENTS_KEY, JSON.stringify(existing.slice(-100)));
    } catch {
      // Storage fallback silent handling
    }

    if (__DEV__) {
      console.warn(`[ANALYTICS] Tracked Event: ${eventName}`, properties);
    }
  }

  static trackOnboardingCompleted(durationMs: number): void {
    AnalyticsService.trackEvent('Onboarding Completed', { durationMs });
  }

  static trackSpiritGuideAssigned(primary: string, secondary: string): void {
    AnalyticsService.trackEvent('Spirit Guide Assigned', { primary, secondary });
  }

  static trackInitializationSuccess(timeTakenMs: number): void {
    AnalyticsService.trackEvent('Initialization Success', { timeTakenMs });
  }

  static trackInitializationFailed(error: string): void {
    AnalyticsService.trackEvent('Initialization Failed', { error });
  }

  static getEvents(): AnalyticsEvent[] {
    return AnalyticsService.events;
  }
}
