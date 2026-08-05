import { t } from '@/shared/i18n';

export function mapAuthError(error: unknown): string {
  if (!error) {
    return t('errors.unexpected');
  }

  if (typeof error === 'string') {
    return error;
  }

  if (error instanceof Error) {
    const msg = error.message.toLowerCase();

    if (msg.includes('network request failed') || msg.includes('fetch failed')) {
      return t('errors.failedToFetch');
    }

    if (msg.includes('invalid login credentials') || msg.includes('invalid_credentials')) {
      return t('errors.invalidCredentials');
    }

    if (msg.includes('user already registered') || msg.includes('already_exists')) {
      return t('errors.userAlreadyExists');
    }

    if (msg.includes('password should be at least') || msg.includes('weak_password')) {
      return t('errors.weakPassword');
    }

    if (msg.includes('email not confirmed')) {
      return t('errors.emailNotConfirmed');
    }

    if (msg.includes('token has expired') || msg.includes('invalid otp')) {
      return t('errors.invalidOtp');
    }

    if (msg.includes('too many requests')) {
      return t('errors.tooManyAttempts');
    }

    return error.message;
  }

  return t('errors.unexpected');
}
