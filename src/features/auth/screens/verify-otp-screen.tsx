import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { useAppFonts } from '@/core/theme/font-loader';
import { t } from '@/shared/i18n';
import { Button } from '@/shared/ui/button';

import { AuthHeader } from '../components/auth-header';
import { AuthLayout } from '../components/auth-layout';
import { ErrorMessage } from '../components/error-message';
import { OTPInput } from '../components/otp-input';
import { OTPTimer } from '../components/otp-timer';
import { useAuthStore } from '../store/use-auth-store';
import { mapAuthError } from '../utils/auth-error-mapper';

export function VerifyOtpScreen(): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const router = useRouter();
  const params = useLocalSearchParams<{ email: string; purpose: 'signup' | 'login' }>();

  const email = params.email ?? '';
  const purpose = params.purpose ?? 'login';

  const [code, setCode] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [resending, setResending] = useState<boolean>(false);
  const [timerKey, setTimerKey] = useState<number>(0);

  const verifySignUpOtp = useAuthStore((state) => state.verifySignUpOtp);
  const verifyLoginOtp = useAuthStore((state) => state.verifyLoginOtp);
  const sendLoginOtp = useAuthStore((state) => state.sendLoginOtp);
  const loading = useAuthStore((state) => state.loading);

  const handleVerify = async () => {
    if (code.length < 6) {
      setErrorMsg(t('validation.otpDigits'));
      return;
    }

    try {
      setErrorMsg(null);
      if (purpose === 'signup') {
        await verifySignUpOtp(email, code);
      } else {
        await verifyLoginOtp(email, code);
      }
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    }
  };

  const handleResend = async () => {
    try {
      setResending(true);
      setErrorMsg(null);
      await sendLoginOtp(email);
      setTimerKey((prev) => prev + 1);
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthLayout>
      <AuthHeader title={t('auth.verifyOtpTitle')} subtitle={t('auth.verifyOtpSubtitle')} />

      <View style={styles.emailBadge}>
        <Text style={[styles.emailBadgeText, fontsLoaded && styles.fontJakartaBold]}>
          {t('auth.sentTo', { email })}
        </Text>
      </View>

      <ErrorMessage message={errorMsg} onDismiss={() => setErrorMsg(null)} />

      <OTPInput length={6} value={code} onChange={setCode} error={Boolean(errorMsg)} />

      <OTPTimer key={timerKey} initialSeconds={60} onResend={handleResend} loading={resending} />

      <Button
        label={t('auth.verifyButton')}
        variant="primary"
        loading={loading}
        disabled={code.length < 6}
        onPress={handleVerify}
        style={styles.verifyButton}
      />

      <View style={styles.footerRow}>
        <Pressable onPress={() => router.push('/(auth)/sign-in')} hitSlop={8}>
          <Text style={[styles.backLink, fontsLoaded && styles.fontJakartaBold]}>
            ← {t('auth.backToSignIn')}
          </Text>
        </Pressable>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  emailBadge: {
    alignSelf: 'center',
    backgroundColor: '#1E242B',
    borderRadius: 9999,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#252B32',
  },
  emailBadgeText: {
    color: '#14B8A6',
    fontSize: 13,
    fontWeight: '600',
  },
  verifyButton: {
    marginTop: 12,
    marginBottom: 24,
  },
  footerRow: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  backLink: {
    color: '#10B981',
    fontSize: 14,
    fontWeight: '700',
  },
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
});
