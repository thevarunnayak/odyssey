import React from 'react';
import { Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeIn } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { useAppFonts } from '@/core/theme/font-loader';
import { SelectionHeroCard } from '@/shared/components/selection-hero-card';
import { t } from '@/shared/i18n';
import { SparklesIcon } from '@/shared/icons/sparkles-icon';
import { Button } from '@/shared/ui/button';

import { OnboardingProgress } from '../components/onboarding-progress';
import { getChapterOptions } from '../constants/chapter-options';
import { useOnboardingStore } from '../store/use-onboarding-store';

const BG_LINEART = require('../../../../assets/images/branding/odyssey-bg-lineart.png');

export function CurrentChapterScreen(): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const router = useRouter();
  const lifeStage = useOnboardingStore((state) => state.lifeStage);
  const setLifeStage = useOnboardingStore((state) => state.setLifeStage);

  const handleCardPress = (id: string) => {
    if (lifeStage === id) {
      setLifeStage(null);
    } else {
      setLifeStage(id);
    }
  };

  const handleSkip = () => {
    setLifeStage(null);
    router.push('/(onboarding)/step3');
  };

  const handleContinue = () => {
    router.push('/(onboarding)/step3');
  };

  const options = getChapterOptions();

  return (
    <View style={styles.container}>
      {/* Background Line-Art Atmosphere */}
      <Image source={BG_LINEART} style={styles.backgroundImage} resizeMode="cover" />
      <View style={styles.darkOverlay} />

      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Row with Back Button, Progress & Skip Link */}
          <View style={styles.topHeaderRow}>
            <Pressable
              onPress={() => router.back()}
              hitSlop={10}
              style={styles.backButton}
              accessibilityRole="button"
              accessibilityLabel={t('common.back')}
            >
              <Svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <Path
                  d="M19 12H5M12 19l-7-7 7-7"
                  stroke="#F8FAFC"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            </Pressable>

            <View style={styles.progressWrapper}>
              <OnboardingProgress currentStep={2} totalSteps={7} />
            </View>

            <Pressable onPress={handleSkip} hitSlop={8} style={styles.skipTopButton}>
              <Text style={[styles.skipTopText, fontsLoaded && styles.fontJakartaBold]}>
                {t('common.skip')}
              </Text>
            </Pressable>
          </View>

          {/* Screen Title & Subtitle */}
          <Animated.View entering={FadeIn.duration(600)}>
            <Text style={[styles.title, fontsLoaded && styles.fontJakartaBold]}>
              {t('onboarding.step2.title')}
            </Text>
            <Text style={[styles.subtitle, fontsLoaded && styles.fontJakarta]}>
              {t('onboarding.step2.subtitle')}
            </Text>
          </Animated.View>

          {/* Full Width Stack of Life Chapter Cards */}
          <View style={styles.gridContainer}>
            {options.map((option) => {
              const isSelected = lifeStage === option.id;
              return (
                <View key={option.id} style={styles.gridItem}>
                  <SelectionHeroCard
                    title={option.title}
                    description={option.description}
                    image={option.image}
                    selected={isSelected}
                    onPress={() => handleCardPress(option.id)}
                    variant="small"
                  />
                </View>
              );
            })}
          </View>

          {/* Optional Microcopy Message when an option is selected */}
          {lifeStage ? (
            <Animated.View entering={FadeIn.duration(400)} style={styles.microcopyContainer}>
              <SparklesIcon size={16} color="#14B8A6" />
              <Text style={[styles.microcopyText, fontsLoaded && styles.fontJakarta]}>
                {t('onboarding.step2.microcopy')}
              </Text>
            </Animated.View>
          ) : null}
        </ScrollView>

        {/* Sticky Bottom Action Bar */}
        <View style={styles.stickyBottomBar}>
          <View style={styles.buttonRow}>
            <Button
              label={t('common.skip')}
              variant="secondary"
              onPress={handleSkip}
              style={styles.skipBottomButton}
            />
            <Button
              label={t('common.continue')}
              variant="primary"
              disabled={false}
              onPress={handleContinue}
              style={styles.continueBottomButton}
            />
          </View>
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
  topHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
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
  },
  progressWrapper: {
    flex: 1,
  },
  skipTopButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  skipTopText: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '600',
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
    flexDirection: 'column',
    gap: 10,
  },
  gridItem: {
    width: '100%',
  },
  microcopyContainer: {
    marginTop: 20,
    padding: 14,
    backgroundColor: 'rgba(20, 184, 166, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(20, 184, 166, 0.25)',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  microcopyText: {
    color: '#14B8A6',
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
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
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  skipBottomButton: {
    flex: 1,
  },
  continueBottomButton: {
    flex: 2,
  },
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
});
