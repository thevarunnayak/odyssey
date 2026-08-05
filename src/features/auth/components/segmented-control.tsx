import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { useAppFonts } from '@/core/theme/font-loader';

interface SegmentedControlProps {
  options: string[];
  selectedIndex: number;
  onChange: (index: number) => void;
}

export function SegmentedControl({
  options,
  selectedIndex,
  onChange,
}: SegmentedControlProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const activeTabX = useSharedValue(selectedIndex);

  const handleSelect = (index: number) => {
    activeTabX.value = withTiming(index, { duration: 200 });
    onChange(index);
  };

  const indicatorStyle = useAnimatedStyle(() => ({
    left: `${(activeTabX.value / options.length) * 100}%`,
    width: `${100 / options.length}%`,
  }));

  return (
    <View style={styles.container}>
      {/* Active Tab Indicator Background */}
      <Animated.View style={[styles.activeIndicator, indicatorStyle]} />

      {/* Tab Buttons */}
      {options.map((option, index) => {
        const isSelected = selectedIndex === index;
        return (
          <Pressable
            key={option}
            onPress={() => handleSelect(index)}
            style={styles.tabButton}
            hitSlop={4}
          >
            <Text
              style={[
                styles.tabText,
                fontsLoaded && (isSelected ? styles.fontJakartaBold : styles.fontJakarta),
                isSelected && styles.activeTabText,
              ]}
            >
              {option}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 44,
    backgroundColor: '#121518',
    borderWidth: 1,
    borderColor: '#252B32',
    borderRadius: 12,
    padding: 3,
    marginBottom: 24,
    position: 'relative',
    width: '100%',
  },
  activeIndicator: {
    position: 'absolute',
    top: 3,
    bottom: 3,
    backgroundColor: '#1A1E23',
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#2D353E',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  tabText: {
    color: '#68778D',
    fontSize: 14,
    fontWeight: '500',
  },
  activeTabText: {
    color: '#F8FAFC',
    fontWeight: '700',
  },
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
});
