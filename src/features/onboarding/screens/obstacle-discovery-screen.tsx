import React, { useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  TextInput as RNTextInput,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type TextStyle,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { useAppFonts } from '@/core/theme/font-loader';
import { ChoiceChipGroup } from '@/shared/components/choice-chip';
import { t } from '@/shared/i18n';
import { SparklesIcon } from '@/shared/icons/sparkles-icon';
import { Button } from '@/shared/ui/button';

import { OnboardingProgress } from '../components/onboarding-progress';
import { getObstacleFeedback, getObstacleOptions } from '../constants/obstacle-options';
import { useOnboardingStore } from '../store/use-onboarding-store';

const BG_LINEART = require('../../../../assets/images/branding/odyssey-bg-lineart.png');

export function ObstacleDiscoveryScreen(): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const router = useRouter();

  const storeObstacles = useOnboardingStore((state) => state.obstacles);
  const storeCustomObstacle = useOnboardingStore((state) => state.customObstacle);
  const setObstacles = useOnboardingStore((state) => state.setObstacles);
  const setCustomObstacle = useOnboardingStore((state) => state.setCustomObstacle);

  const [selectedObstacles, setSelectedObstacles] = useState<string[]>(storeObstacles);
  const [customText, setCustomText] = useState<string>(storeCustomObstacle ?? '');
  const [showMaxToast, setShowMaxToast] = useState<boolean>(false);

  const handleGroupChange = (newValues: string[]) => {
    setSelectedObstacles(newValues);
    setObstacles(newValues);

    if (!newValues.includes('something_else')) {
      setCustomText('');
      setCustomObstacle(null);
    }
  };

  const handleMaxExceeded = () => {
    setShowMaxToast(true);
    setTimeout(() => setShowMaxToast(false), 3000);
  };

  const handleCustomTextChange = (text: string) => {
    setCustomText(text);
    setCustomObstacle(text);
  };

  const handleSkip = () => {
    setSelectedObstacles([]);
    setCustomText('');
    setObstacles([]);
    setCustomObstacle(null);
    router.push('/(onboarding)/step7');
  };

  const handleContinue = () => {
    setObstacles(selectedObstacles);
    setCustomObstacle(selectedObstacles.includes('something_else') ? customText : null);
    router.push('/(onboarding)/step7');
  };

  const options = getObstacleOptions();
  const feedbackMessage = getObstacleFeedback(selectedObstacles);
  const isSomethingElseSelected = selectedObstacles.includes('something_else');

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
              <OnboardingProgress currentStep={6} totalSteps={8} />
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
              {t('onboarding.step6.title')}
            </Text>
            <Text style={[styles.subtitle, fontsLoaded && styles.fontJakarta]}>
              {t('onboarding.step6.subtitle')}
            </Text>
          </Animated.View>

          {/* ChoiceChipGroup Component */}
          <ChoiceChipGroup
            options={options}
            selectedValues={selectedObstacles}
            onChange={handleGroupChange}
            mode="multi"
            maxSelection={5}
            onMaxLimitExceeded={handleMaxExceeded}
          />

          {/* Expandable Custom Text Input when 'Something Else' is selected */}
          {isSomethingElseSelected ? (
            <Animated.View entering={SlideInDown.duration(300)} style={styles.customInputContainer}>
              <RNTextInput
                style={[styles.customInput, fontsLoaded && styles.fontJakarta]}
                placeholder={t('onboarding.step6.customPlaceholder')}
                placeholderTextColor="#64748B"
                multiline
                numberOfLines={3}
                value={customText}
                onChangeText={handleCustomTextChange}
                textAlignVertical="top"
              />
            </Animated.View>
          ) : null}

          {/* Live Dynamic Helper Feedback Banner */}
          {feedbackMessage ? (
            <Animated.View
              key={selectedObstacles.join(',')}
              entering={FadeIn.duration(400)}
              style={styles.feedbackBanner}
            >
              <SparklesIcon size={18} color="#10B981" />
              <Text style={[styles.feedbackText, fontsLoaded && styles.fontJakartaBold]}>
                "{feedbackMessage}"
              </Text>
            </Animated.View>
          ) : null}
        </ScrollView>

        {/* Sticky Bottom Action Bar */}
        <View style={styles.stickyBottomBar}>
          {/* Max Toast Warning directly above bottom action buttons */}
          {showMaxToast ? (
            <Animated.View entering={FadeIn.duration(300)} style={styles.toastContainerBottom}>
              <Text style={[styles.toastText, fontsLoaded && styles.fontJakartaBold]}>
                {t('onboarding.step6.toastMax')}
              </Text>
            </Animated.View>
          ) : null}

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
    marginBottom: 20,
  },
  toastContainerBottom: {
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    borderWidth: 1,
    borderColor: '#F59E0B',
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    alignItems: 'center',
  },
  toastText: {
    color: '#F59E0B',
    fontSize: 13,
    fontWeight: '600',
  },
  customInputContainer: {
    marginTop: 14,
    backgroundColor: '#121518',
    borderWidth: 1,
    borderColor: '#10B981',
    borderRadius: 14,
    padding: 12,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  customInput: {
    color: '#F8FAFC',
    fontSize: 14,
    minHeight: 64,
    ...Platform.select({
      web: {
        outlineStyle: 'none',
      } as unknown as TextStyle,
    }),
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
    marginTop: 18,
    gap: 10,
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
    paddingTop: 12,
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
