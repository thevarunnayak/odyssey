import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { useAppFonts } from '@/core/theme/font-loader';
import { t } from '@/shared/i18n';
import { CompassIcon } from '@/shared/icons/compass-icon';
import { Button } from '@/shared/ui/button';

import { AuthLayout } from '../components/auth-layout';

export function WelcomeScreen(): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const router = useRouter();

  return (
    <AuthLayout>
      <View style={styles.centerHeroContainer}>
        {/* Custom Modern Explorer Compass Logo Icon */}
        <View style={styles.logoWrapper}>
          <CompassIcon size={56} color="#10B981" />
        </View>

        {/* Cinzel Typography ONLY for Brand Title */}
        <Text style={[styles.brandTitle, fontsLoaded && styles.fontCinzel]}>
          {t('auth.welcomeTitle')}
        </Text>

        <Text style={[styles.tagline, fontsLoaded && styles.fontJakartaBold]}>
          {t('auth.welcomeTagline')}
        </Text>

        <Text style={[styles.description, fontsLoaded && styles.fontJakarta]}>
          {t('auth.welcomeDescription')}
        </Text>
      </View>

      <View style={styles.actionContainer}>
        <Button
          label={t('auth.getStarted')}
          variant="primary"
          onPress={() => router.push('/(auth)/sign-up')}
          style={styles.primaryButton}
        />

        <Button
          label={t('auth.alreadyHaveAccount')}
          variant="secondary"
          onPress={() => router.push('/(auth)/sign-in')}
        />
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  centerHeroContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 40,
    paddingHorizontal: 16,
  },
  logoWrapper: {
    width: 88,
    height: 88,
    borderRadius: 24,
    backgroundColor: '#121518',
    borderWidth: 1.5,
    borderColor: '#252B32',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 4,
  },
  brandTitle: {
    color: '#F8FAFC',
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: 6,
    textAlign: 'center',
    marginBottom: 8,
  },
  tagline: {
    color: '#14B8A6',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    color: '#94A3B8',
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    maxWidth: 320,
  },
  actionContainer: {
    width: '100%',
    marginTop: 'auto',
    marginBottom: 20,
  },
  primaryButton: {
    marginBottom: 12,
  },
  fontCinzel: {
    fontFamily: 'Cinzel_Bold',
  },
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
});
