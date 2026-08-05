import React, { useState } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, FadeOut, SlideInUp } from 'react-native-reanimated';

import { useAppFonts } from '@/core/theme/font-loader';
import { SelectionHeroCard } from '@/shared/components/selection-hero-card';
import { t } from '@/shared/i18n';
import { Button } from '@/shared/ui/button';

import { OnboardingProgress } from '../components/onboarding-progress';
import { getAdventureOptions } from '../constants/adventure-options';
import { useOnboardingStore } from '../store/use-onboarding-store';

const BG_LINEART = require('../../../../assets/images/branding/odyssey-bg-lineart.png');

export function ChooseAdventureScreen(): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const router = useRouter();
  const selectedAdventures = useOnboardingStore((state) => state.selectedAdventures);
  const toggleAdventure = useOnboardingStore((state) => state.toggleAdventure);

  const [toastVisible, setToastVisible] = useState(false);

  const handleCardPress = (id: string) => {
    const { limitExceeded } = toggleAdventure(id);
    if (limitExceeded) {
      setToastVisible(true);
      setTimeout(() => setToastVisible(false), 3000);
    } else {
      if (toastVisible) setToastVisible(false);
    }
  };

  const selectedCount = selectedAdventures.length;
  const options = getAdventureOptions();

  return (
    <View style={styles.container}>
      <Image source={BG_LINEART} style={styles.backgroundImage} resizeMode="cover" />
      <View style={styles.darkOverlay} />

      <SafeAreaView style={styles.safeArea}>
        {toastVisible ? (
          <Animated.View
            entering={SlideInUp.duration(300)}
            exiting={FadeOut.duration(200)}
            style={styles.toastBanner}
          >
            <Text style={[styles.toastText, fontsLoaded && styles.fontJakartaBold]}>
              {t('onboarding.step1.toastMax')}
            </Text>
          </Animated.View>
        ) : null}

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <OnboardingProgress currentStep={1} totalSteps={7} />

          <Animated.View entering={FadeIn.duration(600)}>
            <Text style={[styles.title, fontsLoaded && styles.fontJakartaBold]}>
              {t('onboarding.step1.title')}
            </Text>
            <Text style={[styles.subtitle, fontsLoaded && styles.fontJakarta]}>
              {t('onboarding.step1.subtitle')}
            </Text>
          </Animated.View>

          <View style={styles.gridContainer}>
            {options.map((option) => {
              const isSelected = selectedAdventures.includes(option.id);
              return (
                <View key={option.id} style={styles.gridItem}>
                  <SelectionHeroCard
                    title={option.title}
                    description={option.description}
                    image={option.image}
                    selected={isSelected}
                    onPress={() => handleCardPress(option.id)}
                    variant="medium"
                  />
                </View>
              );
            })}
          </View>
        </ScrollView>

        <View style={styles.stickyBottomBar}>
          <View style={styles.counterRow}>
            <Text style={[styles.counterText, fontsLoaded && styles.fontJakarta]}>
              {t('common.selectedCountOfMax', { count: selectedCount, max: 3 })}
            </Text>
          </View>

          <Button
            label={t('common.continue')}
            variant="primary"
            disabled={selectedCount === 0}
            onPress={() => router.push('/(onboarding)/step2')}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0D0E',
  },
  backgroundImage: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
    opacity: 0.15,
  },
  darkOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#0B0D0E',
    opacity: 0.2,
  },
  safeArea: {
    flex: 1,
    position: 'relative',
  },
  toastBanner: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    backgroundColor: '#2A1F12',
    borderWidth: 1,
    borderColor: '#F59E0B',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    zIndex: 100,
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  toastText: {
    color: '#F8FAFC',
    fontSize: 13,
    textAlign: 'center',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 110,
  },
  title: {
    color: '#F8FAFC',
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: -0.5,
    marginBottom: 8,
    lineHeight: 34,
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 24,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  gridItem: {
    width: '50%',
    padding: 6,
  },
  stickyBottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(11, 13, 14, 0.95)',
    borderTopWidth: 1,
    borderColor: '#1E242B',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 24,
    zIndex: 50,
  },
  counterRow: {
    alignItems: 'center',
    marginBottom: 10,
  },
  counterText: {
    color: '#10B981',
    fontSize: 13,
    fontWeight: '700',
  },
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
});
