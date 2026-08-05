import React, { useRef, useState } from 'react';
import { GestureResponderEvent, LayoutChangeEvent, PanResponder, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { useAppFonts } from '@/core/theme/font-loader';

import { styles } from './journey-slider.styles';
import type { JourneySliderProps } from './journey-slider.types';

export function JourneySlider({
  values = [5, 10, 15, 20, 30, 45, 60, 90],
  value = null,
  onValueChange,
  formatValue = (val) => `${val}`,
  leftLabel,
  rightLabel,
  disabled = false,
  style,
  accessibilityLabel,
}: JourneySliderProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const [trackWidth, setTrackWidth] = useState<number>(300);

  const firstVal = values[0] ?? 0;
  const lastVal = values[values.length - 1] ?? 100;

  const activeIndex =
    value !== null ? Math.max(0, values.indexOf(value)) : Math.floor(values.length / 2);
  const selectedVal = value !== null ? value : (values[activeIndex] ?? firstVal);

  const targetRatio = values.length > 1 ? activeIndex / (values.length - 1) : 0;

  const animatedRatio = useSharedValue(targetRatio);
  animatedRatio.value = withTiming(targetRatio, {
    duration: 120,
    easing: Easing.out(Easing.quad),
  });

  const handleTrackLayout = (e: LayoutChangeEvent) => {
    const { width } = e.nativeEvent.layout;
    if (width > 0) setTrackWidth(width);
  };

  const getClosestValueFromX = (x: number): { index: number; val: number; ratio: number } => {
    if (trackWidth <= 0 || values.length <= 1) {
      return { index: 0, val: values[0] ?? 0, ratio: 0 };
    }
    const clampedX = Math.max(0, Math.min(x, trackWidth));
    const rawRatio = clampedX / trackWidth;
    const closestIdx = Math.round(rawRatio * (values.length - 1));
    const clampedIdx = Math.max(0, Math.min(closestIdx, values.length - 1));
    const snapRatio = clampedIdx / (values.length - 1);
    return { index: clampedIdx, val: values[clampedIdx] ?? firstVal, ratio: snapRatio };
  };

  const handleTouch = (evt: GestureResponderEvent) => {
    if (disabled || trackWidth <= 0) return;
    const x = evt.nativeEvent.locationX;
    const { val, ratio } = getClosestValueFromX(x);

    // Smooth non-elastic animation to snapped point
    animatedRatio.value = withTiming(ratio, {
      duration: 120,
      easing: Easing.out(Easing.quad),
    });

    if (val !== value) {
      onValueChange(val);
    }
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !disabled,
      onMoveShouldSetPanResponder: () => !disabled,
      onPanResponderGrant: (evt) => handleTouch(evt),
      onPanResponderMove: (evt) => handleTouch(evt),
      onPanResponderRelease: (evt) => handleTouch(evt),
    }),
  ).current;

  // Active Fill extends exactly to thumb center (16px padding + ratio * (trackWidth - 32px))
  const fillAnimatedStyle = useAnimatedStyle(() => {
    const usableWidth = Math.max(0, trackWidth - 32);
    const pixelWidth = 16 + animatedRatio.value * usableWidth;
    return {
      width: pixelWidth,
    };
  });

  // Thumb left position range is 0 to (trackWidth - 32px)
  const thumbAnimatedStyle = useAnimatedStyle(() => {
    const usableWidth = Math.max(0, trackWidth - 32);
    return {
      left: animatedRatio.value * usableWidth,
    };
  });

  return (
    <View style={[styles.container, disabled && styles.containerDisabled, style]}>
      {/* Big Premium Hero Value Display Badge */}
      <View style={styles.heroValueCard}>
        <Text style={[styles.heroValueText, fontsLoaded && styles.fontJakartaBold]}>
          {formatValue(selectedVal)}
        </Text>
      </View>

      {/* Track & Thumb Draggable Container */}
      <View
        {...panResponder.panHandlers}
        style={styles.trackContainer}
        onLayout={handleTrackLayout}
        accessibilityRole="adjustable"
        accessibilityLabel={accessibilityLabel ?? 'Time Commitment Slider'}
        accessibilityValue={{
          min: firstVal,
          max: lastVal,
          now: selectedVal,
        }}
      >
        {/* Track Background & Active Emerald Fill */}
        <View style={styles.trackBackground}>
          <Animated.View style={[styles.trackActiveFill, fillAnimatedStyle]} />
        </View>

        {/* Step Dots along Track */}
        <View style={styles.stepDotsRow}>
          {values.map((val, idx) => {
            const isFilled = idx <= activeIndex;
            return <View key={val} style={[styles.stepDot, isFilled && styles.stepDotActive]} />;
          })}
        </View>

        {/* Draggable Thumb Handle */}
        <Animated.View style={[styles.thumbWrapper, thumbAnimatedStyle]}>
          <View style={styles.thumbInnerCore} />
        </Animated.View>
      </View>

      {/* Bottom Track Edge Labels */}
      <View style={styles.labelsRow}>
        <Text style={[styles.labelText, fontsLoaded && styles.fontJakarta]}>
          {leftLabel ?? formatValue(firstVal)}
        </Text>
        <Text style={[styles.labelText, fontsLoaded && styles.fontJakarta]}>
          {rightLabel ?? formatValue(lastVal)}
        </Text>
      </View>
    </View>
  );
}
