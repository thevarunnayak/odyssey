import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  ZoomIn,
  ZoomOut,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { useAppFonts } from '@/core/theme/font-loader';

import { styles } from './choice-chip.styles';
import type { ChoiceChipProps } from './choice-chip.types';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ChoiceChip({
  label,
  selected = false,
  onPress,
  disabled = false,
  showCheckmark = false,
  iconNode,
  style,
  accessibilityLabel,
}: ChoiceChipProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    if (!disabled) {
      scale.value = withSpring(0.96, { damping: 15, stiffness: 300 });
    }
  };

  const handlePressOut = () => {
    if (!disabled) {
      scale.value = withSpring(1, { damping: 15, stiffness: 300 });
    }
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected, disabled }}
      accessibilityLabel={
        accessibilityLabel ?? `${label}, ${selected ? 'selected' : 'not selected'}`
      }
      style={[
        styles.chipContainer,
        selected && styles.chipContainerActive,
        disabled && styles.chipContainerDisabled,
        animatedStyle,
        style,
      ]}
    >
      {iconNode ? <View style={styles.iconBadge}>{iconNode}</View> : null}

      <Text
        style={[
          styles.label,
          selected && styles.labelActive,
          fontsLoaded && (selected ? styles.fontJakartaBold : styles.fontJakarta),
        ]}
      >
        {label}
      </Text>

      {selected && showCheckmark ? (
        <Animated.View
          entering={ZoomIn.duration(200)}
          exiting={ZoomOut.duration(150)}
          style={styles.checkmarkWrapper}
        >
          <Svg width="10" height="10" viewBox="0 0 24 24" fill="none">
            <Path
              d="M20 6 9 17l-5-5"
              stroke="#0B0D0E"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </Animated.View>
      ) : null}
    </AnimatedPressable>
  );
}
