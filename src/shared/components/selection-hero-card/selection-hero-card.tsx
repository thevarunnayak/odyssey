import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { useAppFonts } from '@/core/theme/font-loader';

import { styles } from './selection-hero-card.styles';
import type { SelectionHeroCardProps } from './selection-hero-card.types';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const AnimatedImage = Animated.createAnimatedComponent(Image);

export function SelectionHeroCard({
  title,
  description,
  image,
  selected = false,
  disabled = false,
  onPress,
  variant = 'medium',
  badge,
  footer,
  style,
  accessibilityLabel,
}: SelectionHeroCardProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const pressScale = useSharedValue(1);

  const handlePressIn = () => {
    if (!disabled) {
      pressScale.value = withSpring(0.97, { damping: 15, stiffness: 300 });
    }
  };

  const handlePressOut = () => {
    if (!disabled) {
      pressScale.value = withSpring(1, { damping: 15, stiffness: 300 });
    }
  };

  // Reanimated Animated Styles
  const containerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pressScale.value }],
  }));

  const imageZoomStyle = useAnimatedStyle(() => ({
    transform: [{ scale: withTiming(selected ? 1.06 : 1, { duration: 250 }) }],
  }));

  const isLarge = variant === 'large';
  const isSmall = variant === 'small';

  const imageSource = typeof image === 'string' ? { uri: image } : image;

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={
        accessibilityLabel ?? `${title}, ${selected ? 'selected' : 'not selected'}`
      }
      accessibilityState={{ selected, disabled }}
      style={[
        styles.container,
        isLarge && styles.variantLarge,
        isSmall && styles.variantSmall,
        !isLarge && !isSmall && styles.variantMedium,
        selected && styles.containerSelected,
        disabled && styles.containerDisabled,
        containerAnimatedStyle,
        style,
      ]}
    >
      {/* Hero Image Container */}
      <View style={styles.imageContainer}>
        <AnimatedImage
          source={imageSource}
          style={[styles.heroImage, imageZoomStyle]}
          resizeMode="cover"
        />
        <View style={[styles.gradientOverlay, selected && styles.gradientOverlaySelected]} />
      </View>

      {/* Top Badge Slot */}
      {badge ? (
        <View style={styles.badgeContainer}>
          <Text style={[styles.badgeText, fontsLoaded && styles.fontJakartaBold]}>{badge}</Text>
        </View>
      ) : null}

      {/* Selection Indicator (Circular Checkmark Top Right) */}
      <View style={styles.indicatorWrapper}>
        {selected ? (
          <View style={styles.indicatorSelected}>
            <Svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <Path
                d="M20 6 9 17l-5-5"
                stroke="#0B0D0E"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </View>
        ) : (
          <View style={styles.indicatorUnselected} />
        )}
      </View>

      {/* Bottom Content Overlay */}
      <View style={styles.contentContainer}>
        <Text
          style={[
            styles.titleText,
            isLarge && styles.titleLarge,
            isSmall && styles.titleSmall,
            fontsLoaded && styles.fontJakartaBold,
          ]}
          numberOfLines={1}
        >
          {title}
        </Text>

        {description ? (
          <Text
            style={[styles.descriptionText, fontsLoaded && styles.fontJakarta]}
            numberOfLines={2}
          >
            {description}
          </Text>
        ) : null}

        {footer}
      </View>
    </AnimatedPressable>
  );
}
