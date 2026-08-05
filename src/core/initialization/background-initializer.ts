import { zustandStorage } from '../storage/mmkv';

const BACKGROUND_GEN_KEY = 'odyssey_background_quest_status';

export interface BackgroundGenState {
  status: 'idle' | 'generating' | 'ready';
  questsCount: number;
  updatedAt: string;
}

export class BackgroundInitializer {
  static async getStatusAsync(): Promise<BackgroundGenState> {
    try {
      const raw = await zustandStorage.getItem(BACKGROUND_GEN_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // Fallback
    }
    return { status: 'ready', questsCount: 3, updatedAt: new Date().toISOString() };
  }

  static async runBackgroundJobs(_userId?: string): Promise<void> {
    // Set generating status
    const genState: BackgroundGenState = {
      status: 'generating',
      questsCount: 0,
      updatedAt: new Date().toISOString(),
    };
    await zustandStorage.setItem(BACKGROUND_GEN_KEY, JSON.stringify(genState));

    try {
      // Non-blocking async background tasks simulation
      await new Promise((resolve) => setTimeout(resolve, 2500));

      const completedState: BackgroundGenState = {
        status: 'ready',
        questsCount: 3,
        updatedAt: new Date().toISOString(),
      };
      await zustandStorage.setItem(BACKGROUND_GEN_KEY, JSON.stringify(completedState));
    } catch {
      const fallbackState: BackgroundGenState = {
        status: 'ready',
        questsCount: 3,
        updatedAt: new Date().toISOString(),
      };
      await zustandStorage.setItem(BACKGROUND_GEN_KEY, JSON.stringify(fallbackState));
    }
  }
}
