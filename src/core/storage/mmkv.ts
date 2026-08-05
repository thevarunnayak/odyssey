import { createMMKV, type MMKV } from 'react-native-mmkv';
import type { StateStorage } from 'zustand/middleware';

/**
 * Global MMKV storage instance for Odyssey app.
 * High-performance, synchronous key-value storage.
 */
export const storage: MMKV = createMMKV({
  id: 'odyssey-storage',
});

/**
 * Typed storage adapter for Zustand persistence using MMKV.
 */
export const zustandStorage: StateStorage = {
  setItem: (name: string, value: string) => {
    storage.set(name, value);
  },
  getItem: (name: string) => {
    const value = storage.getString(name);
    return value ?? null;
  },
  removeItem: (name: string) => {
    storage.remove(name);
  },
};
