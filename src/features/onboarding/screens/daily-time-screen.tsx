import React, { useState } from 'react';
import { Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeIn } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { useAppFonts } from '@/core/theme/font-loader';
import { JourneySlider } from '@/shared/components/journey-slider';
import { t } from '@/shared/i18n';
import { ClockIcon } from '@/shared/icons/clock-icon';
import { Button } from '@/shared/ui/button';

import { OnboardingProgress } from '../components/onboarding-progress';
import { formatTimeValue, getTimeFeedback, TIME_VALUES } from '../constants/time-options';
import { useOnboardingStore } from '../store/use-onboarding-store';

const BG_LINEART = require('../../../../assets/images/branding/odyssey-bg-lineart.png');

export function DailyTimeScreen(): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const router = useRouter();

  const dailyAvailableMinutes = useOnboardingStore((state) => state.dailyAvailableMinutes);
  const setDailyAvailableMinutes = useOnboardingStore((state) => state.setDailyAvailableMinutes);

  const [selectedMinutes, setSelectedMinutes] = useState<number | null>(
    dailyAvailableMinutes ?? 20,
  );

  const handleSliderChange = (minutes: number) => {
    setSelectedMinutes(minutes);
    setDailyAvailableMinutes(minutes);
  };

  const handleContinue = () => {
    if (selectedMinutes !== null) {
      setDailyAvailableMinutes(selectedMinutes);
      router.push('/(onboarding)/step5');
    }
  };

  const feedbackText = getTimeFeedback(selectedMinutes);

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
          {/* Top Header Row with Back Arrow Button & Progress Indicator */}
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
              <OnboardingProgress currentStep={4} totalSteps={8} />
            </View>
          </View>

          {/* Screen Title & Subtitle */}
          <Animated.View entering={FadeIn.duration(600)}>
            <Text style={[styles.title, fontsLoaded && styles.fontJakartaBold]}>
              {t('onboarding.step4.title')}
            </Text>
            <Text style={[styles.subtitle, fontsLoaded && styles.fontJakarta]}>
              {t('onboarding.step4.subtitle')}
            </Text>
          </Animated.View>

          {/* Custom Odyssey JourneySlider Container */}
          <View style={styles.sliderCardWrapper}>
            <JourneySlider
              values={TIME_VALUES}
              value={selectedMinutes}
              onValueChange={handleSliderChange}
              formatValue={formatTimeValue}
              leftLabel={t('onboarding.step4.labels.min5')}
              rightLabel={t('onboarding.step4.labels.min90')}
            />
          </View>

          {/* Live Contextual Feedback Banner */}
          {feedbackText ? (
            <Animated.View
              key={selectedMinutes}
              entering={FadeIn.duration(400)}
              style={styles.feedbackBanner}
            >
              <ClockIcon size={20} color="#10B981" />
              <Text style={[styles.feedbackText, fontsLoaded && styles.fontJakartaBold]}>
                "{feedbackText}"
              </Text>
            </Animated.View>
          ) : null}
        </ScrollView>

        {/* Sticky Bottom Action Bar (Mandatory step - No Skip button) */}
        <View style={styles.stickyBottomBar}>
          <Button
            label={t('common.continue')}
            variant="primary"
            disabled={selectedMinutes === null}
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
    marginBottom: 24,
  },
  sliderCardWrapper: {
    backgroundColor: '#121518',
    borderWidth: 1,
    borderColor: '#252B32',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 20,
    marginBottom: 20,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  feedbackBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.25)',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 10,
  },
  feedbackIcon: {
    fontSize: 18,
  },
  feedbackText: {
    color: '#10B981',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    lineHeight: 20,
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
