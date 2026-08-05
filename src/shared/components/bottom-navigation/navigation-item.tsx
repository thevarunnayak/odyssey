import React, { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { useAppFonts } from '@/core/theme/font-loader';

import { styles } from './bottom-navigation.styles';

interface NavigationItemProps {
  label: string;
  icon: (props: { color: string; size: number }) => React.ReactNode;
  isFocused: boolean;
  onPress: () => void;
  accessibilityLabel: string;
}

export function NavigationItem({
  label,
  icon,
  isFocused,
  onPress,
  accessibilityLabel,
}: NavigationItemProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  const scale = useSharedValue(isFocused ? 1.08 : 1);

  useEffect(() => {
    scale.value = withSpring(isFocused ? 1.08 : 1, { damping: 15, stiffness: 220 });
  }, [isFocused]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const activeColor = '#10B981';
  const inactiveColor = '#64748B';

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: isFocused }}
      accessibilityLabel={accessibilityLabel}
      style={styles.tabItemPressable}
    >
      {isFocused ? <View style={styles.topActiveIndicator} /> : null}

      <Animated.View style={[styles.tabContentWrapper, animatedStyle]}>
        {icon({ color: isFocused ? activeColor : inactiveColor, size: 22 })}

        <Text
          numberOfLines={1}
          style={[
            isFocused ? styles.tabLabelActive : styles.tabLabelInactive,
            fontsLoaded && (isFocused ? styles.fontJakartaBold : styles.fontJakarta),
          ]}
        >
          {label}
        </Text>
      </Animated.View>
    </Pressable>
  );
}
