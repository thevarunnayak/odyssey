import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { styles } from './home.styles';

export function AdventureHubSkeleton(): React.ReactElement {
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(withTiming(0.8, { duration: 600 }), withTiming(0.4, { duration: 600 })),
      -1,
      true,
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <View style={styles.scrollContent}>
      {/* Skeleton Hero Header */}
      <Animated.View style={[styles.skeletonHeroCard, animatedStyle]} />

      {/* Skeleton Featured Summary Card */}
      <Animated.View style={[styles.skeletonSummaryCard, animatedStyle]} />

      {/* Skeleton XP Progress Card */}
      <Animated.View style={[styles.skeletonXpCard, animatedStyle]} />

      {/* Skeleton Quest Items */}
      <View style={{ gap: 12 }}>
        <Animated.View style={[styles.skeletonQuestItem, animatedStyle]} />
        <Animated.View style={[styles.skeletonQuestItem, animatedStyle]} />
        <Animated.View style={[styles.skeletonQuestItem, animatedStyle]} />
      </View>
    </View>
  );
}
