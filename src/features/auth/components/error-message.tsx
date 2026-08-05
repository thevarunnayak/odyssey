import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useAppFonts } from '@/core/theme/font-loader';

interface ErrorMessageProps {
  message: string | null;
  onDismiss?: () => void;
}

export function ErrorMessage({ message, onDismiss }: ErrorMessageProps): React.ReactElement | null {
  const [fontsLoaded] = useAppFonts();

  if (!message) return null;

  return (
    <View style={styles.container}>
      <View style={styles.iconWrapper}>
        <Svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <Path
            d="M12 9v4m0 4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            stroke="#EF4444"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      </View>

      <Text style={[styles.text, fontsLoaded && styles.fontJakarta]}>{message}</Text>

      {onDismiss ? (
        <Pressable onPress={onDismiss} style={styles.dismissButton} hitSlop={8}>
          <Svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <Path d="M18 6 6 18M6 6l12 12" stroke="#68778D" strokeWidth="2" strokeLinecap="round" />
          </Svg>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1517',
    borderWidth: 1,
    borderColor: '#4A1D24',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 20,
    width: '100%',
  },
  iconWrapper: {
    marginRight: 10,
  },
  text: {
    flex: 1,
    color: '#F8FAFC',
    fontSize: 13,
    lineHeight: 18,
  },
  dismissButton: {
    padding: 4,
    marginLeft: 8,
  },
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
});
