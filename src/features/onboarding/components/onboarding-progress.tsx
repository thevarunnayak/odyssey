import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { useAppFonts } from '@/core/theme/font-loader';
import { t } from '@/shared/i18n';

interface OnboardingProgressProps {
  currentStep?: number;
  totalSteps?: number;
}

export function OnboardingProgress({
  currentStep = 1,
  totalSteps = 7,
}: OnboardingProgressProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const progressRatio = Math.min(Math.max(currentStep / totalSteps, 0), 1);

  const fillStyle = useAnimatedStyle(() => ({
    width: withTiming(`${progressRatio * 100}%`, { duration: 400 }),
  }));

  return (
    <View style={styles.container}>
      <View style={styles.textRow}>
        <Text style={[styles.stepLabel, fontsLoaded && styles.fontJakartaBold]}>
          {t('common.stepCount', { current: currentStep, total: totalSteps })}
        </Text>
      </View>

      <View style={styles.track}>
        <Animated.View style={[styles.fill, fillStyle]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 20,
  },
  textRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  stepLabel: {
    color: '#10B981',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  track: {
    height: 4,
    backgroundColor: '#1E242B',
    borderRadius: 2,
    overflow: 'hidden',
    width: '100%',
  },
  fill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 2,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 3,
  },
  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
});
