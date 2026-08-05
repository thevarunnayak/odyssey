import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { useAppFonts } from '@/core/theme/font-loader';

interface LoadingOverlayProps {
  message?: string;
}

export function LoadingOverlay({
  message = 'Connecting to Odyssey...',
}: LoadingOverlayProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <ActivityIndicator size="large" color="#10B981" style={styles.spinner} />
        <Text style={[styles.message, fontsLoaded && styles.fontJakarta]}>{message}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(11, 13, 14, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
  },
  card: {
    backgroundColor: '#15191E',
    borderWidth: 1,
    borderColor: '#252B32',
    borderRadius: 16,
    paddingHorizontal: 28,
    paddingVertical: 24,
    alignItems: 'center',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 6,
  },
  spinner: {
    marginBottom: 14,
  },
  message: {
    color: '#F8FAFC',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  fontJakarta: {
    fontFamily: 'PlusJakartaSans_Medium',
  },
});
