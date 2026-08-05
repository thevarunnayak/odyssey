import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { useAppFonts } from '@/core/theme/font-loader';
import { t } from '@/shared/i18n';

import { styles } from './home.styles';

interface XPProgressCardProps {
  currentXP: number;
  targetXP: number;
  currentLevel: number;
}

export function XPProgressCard({
  currentXP,
  targetXP,
  currentLevel,
}: XPProgressCardProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  const progress = Math.min(1, Math.max(0, currentXP / targetXP));
  const animatedWidth = useSharedValue(0);

  useEffect(() => {
    animatedWidth.value = withTiming(progress * 100, { duration: 800 });
  }, [progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${animatedWidth.value}%`,
  }));

  return (
    <View style={styles.xpCard}>
      <View style={styles.xpHeader}>
        <Text style={[styles.xpTitle, fontsLoaded && styles.fontJakartaBold]}>
          {t('home.xpCard.title')}
        </Text>
        <Text style={[styles.xpAmountText, fontsLoaded && styles.fontJakartaBold]}>
          {t('home.xpCard.nextLevel', {
            current: currentXP,
            target: targetXP,
            nextLevel: currentLevel + 1,
          })}
        </Text>
      </View>

      {/* Animated XP Progress Bar */}
      <View style={styles.progressBarTrack}>
        <Animated.View style={[styles.progressBarFill, animatedStyle]} />
      </View>
    </View>
  );
}
