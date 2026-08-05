import { en } from './en';
import type { TranslationKeyPath } from './types';

type Params = Record<string, string | number>;

/**
 * Type-safe translation function reading from the active dictionary.
 * Supports string parameter interpolation e.g. t('auth.sentTo', { email: 'user@test.com' })
 */
export function t(key: TranslationKeyPath | string, params?: Params): string {
  const keys = key.split('.');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let result: any = en;

  for (const k of keys) {
    if (result && typeof result === 'object' && k in result) {
      result = result[k];
    } else {
      return key; // Fallback to key path if missing
    }
  }

  if (typeof result !== 'string') {
    return key;
  }

  if (params) {
    return Object.entries(params).reduce(
      (acc, [paramKey, paramValue]) =>
        acc.replace(new RegExp(`{{\\s*${paramKey}\\s*}}`, 'g'), String(paramValue)),
      result,
    );
  }

  return result;
}

export function useTranslation() {
  return { t };
}

export * from './en';
export * from './types';
