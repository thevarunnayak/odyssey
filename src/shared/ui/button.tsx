import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { useAppFonts } from '@/core/theme/font-loader';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  labelStyle?: TextStyle;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function Button({
  label,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  fullWidth = true,
  style,
  labelStyle,
}: ButtonProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    if (!disabled && !loading) {
      scale.value = withTiming(0.97, { duration: 120 });
    }
  };

  const handlePressOut = () => {
    if (!disabled && !loading) {
      scale.value = withTiming(1, { duration: 120 });
    }
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const isPrimary = variant === 'primary';
  const isSecondary = variant === 'secondary';
  const isOutline = variant === 'outline';
  const isGhost = variant === 'ghost';

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      style={[
        styles.baseButton,
        fullWidth && styles.fullWidth,
        isPrimary && styles.primaryButton,
        isSecondary && styles.secondaryButton,
        isOutline && styles.outlineButton,
        isGhost && styles.ghostButton,
        disabled && styles.disabledButton,
        animatedStyle,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? '#0B0D0E' : '#10B981'} size="small" />
      ) : (
        <Text
          style={[
            styles.baseLabel,
            fontsLoaded && styles.fontJakarta,
            isPrimary && styles.primaryLabel,
            isSecondary && styles.secondaryLabel,
            isOutline && styles.outlineLabel,
            isGhost && styles.ghostLabel,
            disabled && styles.disabledLabel,
            labelStyle,
          ]}
        >
          {label}
        </Text>
      )}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  baseButton: {
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    flexDirection: 'row',
  },
  fullWidth: {
    width: '100%',
  },
  primaryButton: {
    backgroundColor: '#10B981',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 4,
  },
  secondaryButton: {
    backgroundColor: '#1A1E23',
    borderWidth: 1,
    borderColor: '#252B32',
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#252B32',
  },
  ghostButton: {
    backgroundColor: 'transparent',
  },
  disabledButton: {
    backgroundColor: '#1E242B',
    borderColor: 'transparent',
    shadowOpacity: 0,
    elevation: 0,
  },
  baseLabel: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.2,
    textAlign: 'center',
  },
  fontJakarta: {
    fontFamily: 'PlusJakartaSans_SemiBold',
  },
  primaryLabel: {
    color: '#0B0D0E',
    fontWeight: '700',
  },
  secondaryLabel: {
    color: '#F8FAFC',
  },
  outlineLabel: {
    color: '#F8FAFC',
  },
  ghostLabel: {
    color: '#14B8A6',
  },
  disabledLabel: {
    color: '#4A5565',
  },
});
