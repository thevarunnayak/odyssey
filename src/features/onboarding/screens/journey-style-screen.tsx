import React, { useState } from 'react';
import { Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, SlideInRight } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { useAppFonts } from '@/core/theme/font-loader';
import {
  JourneyStyleSelector,
  type JourneyStyleType,
} from '@/shared/components/journey-style-selector';
import { t } from '@/shared/i18n';
import { SparklesIcon } from '@/shared/icons/sparkles-icon';
import { Button } from '@/shared/ui/button';

import { OnboardingProgress } from '../components/onboarding-progress';
import { getStyleOptions, getStylePreview } from '../constants/style-options';
import { useOnboardingStore } from '../store/use-onboarding-store';

const BG_LINEART = require('../../../../assets/images/branding/odyssey-bg-lineart.png');

export function JourneyStyleScreen(): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const router = useRouter();

  const journeyStyle = useOnboardingStore((state) => state.journeyStyle);
  const setJourneyStyle = useOnboardingStore((state) => state.setJourneyStyle);

  const [selectedStyle, setSelectedStyle] = useState<JourneyStyleType | null>(
    journeyStyle ?? 'balanced', // Default selection Balanced
  );

  const handleSelectStyle = (style: JourneyStyleType) => {
    setSelectedStyle(style);
    setJourneyStyle(style);
  };

  const handleContinue = () => {
    if (selectedStyle !== null) {
      setJourneyStyle(selectedStyle);
      router.push('/(onboarding)/step6');
    }
  };

  const options = getStyleOptions();
  const previewData = selectedStyle ? getStylePreview(selectedStyle) : null;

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
          {/* Top Header Row with Back Button & Progress Indicator */}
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
              <OnboardingProgress currentStep={5} totalSteps={8} />
            </View>
          </View>

          {/* Screen Title & Subtitle */}
          <Animated.View entering={FadeIn.duration(600)}>
            <Text style={[styles.title, fontsLoaded && styles.fontJakartaBold]}>
              {t('onboarding.step5.title')}
            </Text>
            <Text style={[styles.subtitle, fontsLoaded && styles.fontJakarta]}>
              {t('onboarding.step5.subtitle')}
            </Text>
          </Animated.View>

          {/* Journey Style Segmented Selector Component */}
          <JourneyStyleSelector
            options={options}
            value={selectedStyle}
            onSelect={handleSelectStyle}
          />

          {/* Live Quest Preview Card */}
          {previewData ? (
            <Animated.View
              key={previewData.id}
              entering={SlideInRight.duration(350)}
              style={styles.previewCard}
            >
              <Text style={[styles.previewHeader, fontsLoaded && styles.fontJakartaBold]}>
                {t('onboarding.step5.previewTitle')}
              </Text>

              <View style={styles.questsList}>
                {previewData.quests.map((quest, index) => (
                  <View key={index} style={styles.questRow}>
                    <View style={styles.checkIconWrapper}>
                      <Svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M20 6 9 17l-5-5"
                          stroke="#10B981"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Svg>
                    </View>
                    <Text style={[styles.questText, fontsLoaded && styles.fontJakarta]}>
                      {quest}
                    </Text>
                  </View>
                ))}
              </View>

              {/* Inspiring Microcopy */}
              <View style={styles.microcopyRow}>
                <SparklesIcon size={16} color="#14B8A6" />
                <Text style={[styles.microcopyText, fontsLoaded && styles.fontJakartaBold]}>
                  "{previewData.microcopy}"
                </Text>
              </View>
            </Animated.View>
          ) : null}
        </ScrollView>

        {/* Sticky Bottom Action Bar (Mandatory step - No Skip button) */}
        <View style={styles.stickyBottomBar}>
          <Button
            label={t('common.continue')}
            variant="primary"
            disabled={selectedStyle === null}
            onPress={handleContinue}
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
    marginBottom: 20,
  },
  previewCard: {
    backgroundColor: '#121518',
    borderWidth: 1,
    borderColor: '#252B32',
    borderRadius: 18,
    padding: 18,
    marginTop: 18,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  previewHeader: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  questsList: {
    gap: 10,
    marginBottom: 16,
  },
  questRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  checkIconWrapper: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  questText: {
    color: '#F8FAFC',
    fontSize: 14,
    fontWeight: '500',
  },
  microcopyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderColor: '#1E242B',
  },
  microcopyText: {
    color: '#14B8A6',
    fontSize: 13,
    fontWeight: '600',
    fontStyle: 'italic',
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
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
});
