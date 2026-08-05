import React, { useEffect, useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  Easing,
  FadeIn,
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
  ZoomIn,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { initializeUser } from '@/core/initialization';
import { useAppFonts } from '@/core/theme/font-loader';
import { JourneySummaryCard } from '@/shared/components/journey-summary-card';
import { SpiritGuideBadge, SpiritGuideCard } from '@/shared/components/spirit-guide';
import { t } from '@/shared/i18n';
import { CompassIcon } from '@/shared/icons/compass-icon';
import { SparklesIcon } from '@/shared/icons/sparkles-icon';
import { Button } from '@/shared/ui/button';
import { calculateSpiritGuides } from '@/engine/personalization/spirit-guide-calculator';
import { SPIRIT_GUIDES } from '@/engine/personalization/spirit-guide-data';

import { OnboardingProgress } from '../components/onboarding-progress';
import { getAdventureOptions } from '../constants/adventure-options';
import { getChapterOptions } from '../constants/chapter-options';
import { getMotivationOptions } from '../constants/motivation-options';
import { getObstacleOptions } from '../constants/obstacle-options';
import { getStyleOptions } from '../constants/style-options';
import { formatTimeValue } from '../constants/time-options';
import { useOnboardingStore } from '../store/use-onboarding-store';
import { buildPersonalizedMessage } from '../utils/personalized-message-builder';

const BG_LINEART = require('../../../../assets/images/branding/odyssey-bg-lineart.png');

export function JourneySummaryScreen(): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const router = useRouter();

  const state = useOnboardingStore();

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<'compass' | 'badge' | 'ready'>('compass');
  const [loadingMsgIdx, setLoadingMsgIdx] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const compassRotation = useSharedValue(0);
  const badgeScale = useSharedValue(0.5);

  // Calculate Weighted Spirit Guides
  const computedGuides = calculateSpiritGuides({
    selectedAdventures: state.selectedAdventures,
    lifeStage: state.lifeStage,
    motivationType: state.motivation.type,
    dailyAvailableMinutes: state.dailyAvailableMinutes,
    journeyStyle: state.journeyStyle,
    obstacles: state.obstacles,
  });

  const primaryGuide =
    SPIRIT_GUIDES[
      (state.primaryGuideId as keyof typeof SPIRIT_GUIDES) ?? computedGuides.primaryGuide.id
    ] ?? computedGuides.primaryGuide;

  const secondaryGuide =
    SPIRIT_GUIDES[
      (state.secondaryGuideId as keyof typeof SPIRIT_GUIDES) ?? computedGuides.secondaryGuide.id
    ] ?? computedGuides.secondaryGuide;

  // Save guides to store on initial mount
  useEffect(() => {
    state.setGuides(primaryGuide.id, secondaryGuide.id);
  }, []);

  const loadingMessages = [
    t('onboarding.step7.loadingMessages.0'),
    t('onboarding.step7.loadingMessages.1'),
    t('onboarding.step7.loadingMessages.2'),
    t('onboarding.step7.loadingMessages.3'),
    t('onboarding.step7.loadingMessages.4'),
    t('onboarding.step7.loadingMessages.5'),
  ];

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isLoading) {
      compassRotation.value = withRepeat(
        withTiming(360, { duration: 2000, easing: Easing.linear }),
        -1,
        false,
      );
      interval = setInterval(() => {
        setLoadingMsgIdx((prev) => (prev + 1) % loadingMessages.length);
      }, 1500);
    } else {
      compassRotation.value = 0;
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const compassAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${compassRotation.value}deg` }],
  }));

  // Resolve summary titles
  const allAdventures = getAdventureOptions();
  const adventureTitles = state.selectedAdventures
    .map((id) => allAdventures.find((a) => a.id === id)?.title)
    .filter(Boolean) as string[];

  const chapterOption = getChapterOptions().find((c) => c.id === state.lifeStage);
  const chapterTitle = chapterOption?.title ?? t('onboarding.step7.cards.noneSelected');

  const motivationOption = getMotivationOptions().find((m) => m.id === state.motivation.type);
  const whyTitle = state.motivation.customReason
    ? state.motivation.customReason
    : (motivationOption?.title ?? t('onboarding.step7.cards.noneSelected'));

  const timeTitle = state.dailyAvailableMinutes
    ? formatTimeValue(state.dailyAvailableMinutes)
    : t('onboarding.step7.cards.noneSelected');

  const styleOption = getStyleOptions().find((s) => s.id === state.journeyStyle);
  const styleTitle = styleOption?.title ?? t('onboarding.step7.cards.noneSelected');

  const allObstacles = getObstacleOptions();
  const obstacleTitles = state.obstacles
    .map((id) =>
      id === 'something_else' && state.customObstacle
        ? state.customObstacle
        : allObstacles.find((o) => o.id === id)?.label,
    )
    .filter(Boolean) as string[];

  const personalizedMsg = buildPersonalizedMessage({
    primaryGuide,
    secondaryGuide,
    dailyAvailableMinutes: state.dailyAvailableMinutes,
    journeyStyle: state.journeyStyle,
  });

  const handleBeginJourney = async () => {
    setIsLoading(true);
    setLoadingStep('compass');
    setErrorMessage(null);

    const startTime = Date.now();

    try {
      // Step 1: Compass animation phase
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setLoadingStep('badge');
      badgeScale.value = withSpring(1, { damping: 12, stiffness: 200 });

      // Step 2: Invoke centralized User Initialization Module
      const res = await initializeUser({ startTime });

      if (!res.success) {
        throw new Error(res.error ?? 'Initialization failed');
      }

      await new Promise((resolve) => setTimeout(resolve, 1200));
      setLoadingStep('ready');
      await new Promise((resolve) => setTimeout(resolve, 800));

      setIsLoading(false);
      router.replace('/(tabs)');
    } catch {
      setIsLoading(false);
      setErrorMessage(t('onboarding.step7.retryMessage'));
    }
  };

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
          {/* Header Row with Back Button & Progress */}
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
              <OnboardingProgress currentStep={7} totalSteps={7} />
            </View>
          </View>

          {/* Title & Subtitle */}
          <Animated.View entering={FadeIn.duration(600)}>
            <Text style={[styles.title, fontsLoaded && styles.fontJakartaBold]}>
              ✨ {t('onboarding.step7.title')}
            </Text>
            <Text style={[styles.subtitle, fontsLoaded && styles.fontJakarta]}>
              {t('onboarding.step7.subtitle')}
            </Text>
          </Animated.View>

          {/* TOP CARD 1: Spirit Guide Showcase */}
          <Animated.View entering={FadeInDown.delay(100).duration(500)}>
            <SpiritGuideCard guide={primaryGuide} />
          </Animated.View>

          {/* TOP CARD 2: Dynamic Personalized Journey Message Card */}
          <Animated.View
            entering={FadeInDown.delay(250).duration(500)}
            style={styles.personalizedCard}
          >
            <SparklesIcon size={22} color="#10B981" />
            <Text style={[styles.personalizedText, fontsLoaded && styles.fontJakartaBold]}>
              "{personalizedMsg}"
            </Text>
          </Animated.View>

          {/* SUMMARY CARDS STACK */}
          <View style={styles.cardsStack}>
            {/* 1. Adventures Card */}
            <Animated.View entering={FadeInDown.delay(350).duration(450)}>
              <JourneySummaryCard
                title={t('onboarding.step7.cards.adventures')}
                items={
                  adventureTitles.length > 0
                    ? adventureTitles
                    : [t('onboarding.step7.cards.noneSelected')]
                }
              />
            </Animated.View>

            {/* 2. Chapter Card */}
            <Animated.View entering={FadeInDown.delay(450).duration(450)}>
              <JourneySummaryCard
                title={t('onboarding.step7.cards.chapter')}
                valueText={chapterTitle}
              />
            </Animated.View>

            {/* 3. Your Why Card */}
            <Animated.View entering={FadeInDown.delay(550).duration(450)}>
              <JourneySummaryCard title={t('onboarding.step7.cards.why')} valueText={whyTitle} />
            </Animated.View>

            {/* 4. Daily Commitment Card */}
            <Animated.View entering={FadeInDown.delay(650).duration(450)}>
              <JourneySummaryCard title={t('onboarding.step7.cards.time')} valueText={timeTitle} />
            </Animated.View>

            {/* 5. Journey Style Card */}
            <Animated.View entering={FadeInDown.delay(750).duration(450)}>
              <JourneySummaryCard
                title={t('onboarding.step7.cards.style')}
                valueText={styleTitle}
              />
            </Animated.View>

            {/* 6. Obstacles Card */}
            <Animated.View entering={FadeInDown.delay(850).duration(450)}>
              <JourneySummaryCard
                title={t('onboarding.step7.cards.obstacles')}
                items={
                  obstacleTitles.length > 0
                    ? obstacleTitles
                    : [t('onboarding.step7.cards.noneSelected')]
                }
              />
            </Animated.View>

            {/* Error / Retry message banner */}
            {errorMessage ? (
              <View style={styles.errorCard}>
                <Text style={[styles.errorText, fontsLoaded && styles.fontJakarta]}>
                  {errorMessage}
                </Text>
              </View>
            ) : null}
          </View>
        </ScrollView>

        {/* Sticky Bottom Action Bar */}
        <View style={styles.stickyBottomBar}>
          <Button
            label={
              errorMessage ? t('onboarding.step7.retryButton') : t('onboarding.step7.beginButton')
            }
            variant="primary"
            onPress={handleBeginJourney}
          />
        </View>
      </SafeAreaView>

      {/* Full-Screen Spirit Guide Badge Reveal Loading Modal */}
      <Modal visible={isLoading} transparent animationType="fade">
        <View style={styles.loadingModalOverlay}>
          <Image source={BG_LINEART} style={styles.backgroundImage} resizeMode="cover" />
          <View style={styles.loadingDarkLayer} />

          <View style={styles.loadingContentContainer}>
            {loadingStep === 'compass' ? (
              <Animated.View style={[styles.compassWrapper, compassAnimatedStyle]}>
                <CompassIcon size={64} color="#10B981" />
              </Animated.View>
            ) : (
              <Animated.View entering={ZoomIn.duration(400)} style={styles.badgeRevealWrapper}>
                <SpiritGuideBadge guideId={primaryGuide.id} size={110} />
                <Text
                  style={[
                    styles.revealGuideName,
                    fontsLoaded && styles.fontJakartaBold,
                    { color: primaryGuide.accentColor },
                  ]}
                >
                  {primaryGuide.name}
                </Text>
                <Text style={[styles.revealGuideTitle, fontsLoaded && styles.fontJakartaBold]}>
                  "{primaryGuide.title}"
                </Text>
              </Animated.View>
            )}

            <Animated.Text
              key={loadingMsgIdx}
              entering={FadeIn.duration(300)}
              style={[styles.loadingMessageText, fontsLoaded && styles.fontJakartaBold]}
            >
              {loadingMessages[loadingMsgIdx]}
            </Animated.Text>
          </View>
        </View>
      </Modal>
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
  cardsStack: {
    gap: 12,
    marginTop: 12,
  },
  personalizedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.08)',
    borderWidth: 1.5,
    borderColor: 'rgba(16, 185, 129, 0.35)',
    borderRadius: 24,
    padding: 18,
    marginTop: 14,
    gap: 12,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  personalizedText: {
    color: '#10B981',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    lineHeight: 22,
    fontStyle: 'italic',
  },
  errorCard: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: '#EF4444',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 13,
    fontWeight: '600',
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

  /* Full Screen Loading Modal */
  loadingModalOverlay: {
    flex: 1,
    backgroundColor: '#0B0D0E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingDarkLayer: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#0B0D0E',
    opacity: 0.85,
  },
  loadingContentContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    zIndex: 10,
  },
  compassWrapper: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    borderWidth: 1.5,
    borderColor: 'rgba(16, 185, 129, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 8,
  },
  badgeRevealWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  revealGuideName: {
    fontSize: 28,
    fontWeight: '800',
    marginTop: 12,
    letterSpacing: -0.5,
  },
  revealGuideTitle: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '600',
    marginTop: 2,
  },
  loadingMessageText: {
    color: '#94A3B8',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: -0.2,
    lineHeight: 24,
  },
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
});
