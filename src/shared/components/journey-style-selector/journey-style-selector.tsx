import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { useAppFonts } from '@/core/theme/font-loader';
import { BalanceIcon } from '@/shared/icons/balance-icon';
import { SproutIcon } from '@/shared/icons/sprout-icon';
import { SwordsIcon } from '@/shared/icons/swords-icon';

import { styles } from './journey-style-selector.styles';
import type {
  JourneyStyleOption,
  JourneyStyleSelectorProps,
  JourneyStyleType,
} from './journey-style-selector.types';

const defaultOptions: JourneyStyleOption[] = [
  {
    id: 'explorer',
    title: 'Explorer',
    description: 'Small daily wins. Steady and sustainable progress.',
    iconNode: <SproutIcon size={22} color="#10B981" />,
  },
  {
    id: 'balanced',
    title: 'Balanced',
    description: 'A healthy mix of challenge and consistency.',
    iconNode: <BalanceIcon size={22} color="#10B981" />,
  },
  {
    id: 'challenger',
    title: 'Challenger',
    description: 'Push me beyond my comfort zone. I enjoy ambitious goals.',
    iconNode: <SwordsIcon size={22} color="#10B981" />,
  },
];

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function StyleTab({
  option,
  isSelected,
  onPress,
  disabled,
}: {
  option: JourneyStyleOption;
  isSelected: boolean;
  onPress: () => void;
  disabled: boolean;
}): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const pressScale = useSharedValue(1);

  const handlePressIn = () => {
    if (!disabled) {
      pressScale.value = withSpring(0.95, { damping: 15, stiffness: 300 });
    }
  };

  const handlePressOut = () => {
    if (!disabled) {
      pressScale.value = withSpring(1, { damping: 15, stiffness: 300 });
    }
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: isSelected ? withSpring(1.03) : pressScale.value }],
  }));

  const iconColor = isSelected ? '#10B981' : '#64748B';

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      accessibilityRole="radio"
      accessibilityState={{ selected: isSelected, disabled }}
      accessibilityLabel={`${option.title}, ${isSelected ? 'selected' : 'not selected'}`}
      style={[styles.tabItem, isSelected && styles.tabItemActive, animatedStyle]}
    >
      <View style={styles.iconContainer}>
        {option.id === 'explorer' ? (
          <SproutIcon size={22} color={iconColor} />
        ) : option.id === 'balanced' ? (
          <BalanceIcon size={22} color={iconColor} />
        ) : option.id === 'challenger' ? (
          <SwordsIcon size={22} color={iconColor} />
        ) : (
          option.iconNode
        )}
      </View>
      <Text
        style={[
          styles.tabTitle,
          isSelected && styles.tabTitleActive,
          fontsLoaded && (isSelected ? styles.fontJakartaBold : styles.fontJakarta),
        ]}
      >
        {option.title}
      </Text>
    </AnimatedPressable>
  );
}

export function JourneyStyleSelector({
  options = defaultOptions,
  value = null,
  onSelect,
  disabled = false,
  style,
}: JourneyStyleSelectorProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const activeOption = options.find((opt) => opt.id === value) ?? options[0];

  return (
    <View style={[styles.container, disabled && styles.containerDisabled, style]}>
      <View style={styles.segmentedTrack} accessibilityRole="radiogroup">
        {options.map((option) => (
          <StyleTab
            key={option.id}
            option={option}
            isSelected={value === option.id}
            onPress={() => onSelect(option.id as JourneyStyleType)}
            disabled={disabled}
          />
        ))}
      </View>

      {value ? (
        <View style={styles.descriptionCard}>
          <Text style={[styles.descriptionText, fontsLoaded && styles.fontJakarta]}>
            {activeOption?.description}
          </Text>
        </View>
      ) : null}
    </View>
  );
}
