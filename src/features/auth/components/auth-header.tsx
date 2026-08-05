import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';

import { useAppFonts } from '@/core/theme/font-loader';

interface AuthHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
}

export function AuthHeader({
  title,
  subtitle,
  showBack = true,
}: AuthHeaderProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const router = useRouter();

  return (
    <View style={styles.container}>
      {showBack ? (
        <Pressable onPress={() => router.back()} style={styles.backButton} hitSlop={12}>
          <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <Path
              d="M19 12H5M12 19l-7-7 7-7"
              stroke="#F8FAFC"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </Pressable>
      ) : null}

      <Text style={[styles.title, fontsLoaded && styles.fontJakartaBold]}>{title}</Text>

      {subtitle ? (
        <Text style={[styles.subtitle, fontsLoaded && styles.fontJakarta]}>{subtitle}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 28,
    width: '100%',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#121518',
    borderWidth: 1,
    borderColor: '#252B32',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    color: '#F8FAFC',
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 22,
  },
  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
});
