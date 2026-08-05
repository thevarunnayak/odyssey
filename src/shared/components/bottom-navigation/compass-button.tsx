import React, { useEffect } from 'react';
import { Pressable, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { CompassIcon } from '@/shared/icons/compass-icon';

import { styles } from './bottom-navigation.styles';
import { useNavigationContext } from './navigation-context';

export function CompassButton(): React.ReactElement {
  const { isCompassOpen, toggleCompass } = useNavigationContext();

  const rotation = useSharedValue(0);
  const scale = useSharedValue(1);

  useEffect(() => {
    rotation.value = withTiming(isCompassOpen ? 45 : 0, { duration: 250 });
    scale.value = withSpring(isCompassOpen ? 1.08 : 1, { damping: 14, stiffness: 200 });
  }, [isCompassOpen]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { rotate: `${rotation.value}deg` }],
  }));

  return (
    <View style={styles.compassWrapper}>
      <Pressable
        onPress={toggleCompass}
        accessibilityRole="button"
        accessibilityLabel="Compass Actions Menu"
        accessibilityState={{ expanded: isCompassOpen }}
      >
        <Animated.View style={[styles.compassOuterRing, animatedStyle]}>
          <View style={styles.compassInnerGlow}>
            <CompassIcon size={34} color="#F8FAFC" accentColor="#10B981" />
          </View>
        </Animated.View>
      </Pressable>
    </View>
  );
}
