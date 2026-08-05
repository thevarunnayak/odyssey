import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppFonts } from '@/core/theme/font-loader';
import { t } from '@/shared/i18n';

interface OTPTimerProps {
  initialSeconds?: number;
  onResend: () => void;
  loading?: boolean;
}

export function OTPTimer({
  initialSeconds = 60,
  onResend,
  loading = false,
}: OTPTimerProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [secondsLeft]);

  const handleResendClick = () => {
    if (secondsLeft <= 0 && !loading) {
      setSecondsLeft(initialSeconds);
      onResend();
    }
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins}:${remainder < 10 ? '0' : ''}${remainder}`;
  };

  const canResend = secondsLeft <= 0;

  return (
    <View style={styles.container}>
      <Text style={[styles.timerText, fontsLoaded && styles.fontJakarta]}>
        {canResend
          ? `${t('auth.didntReceiveCode')} `
          : `${t('auth.resendCodeIn', { time: formatTime(secondsLeft) })} `}
      </Text>

      {canResend ? (
        <Pressable onPress={handleResendClick} disabled={loading} hitSlop={8}>
          <Text style={[styles.resendLink, fontsLoaded && styles.fontJakartaBold]}>
            {loading ? t('auth.sending') : t('auth.resendCode')}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
  },
  timerText: {
    color: '#94A3B8',
    fontSize: 13,
  },
  resendLink: {
    color: '#10B981',
    fontSize: 13,
    fontWeight: '700',
  },
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
});
