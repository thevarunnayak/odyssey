import React, { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import {
  QuestCompletionResult,
  QuestCompletionService,
} from '@/domains/quests/services/quest-completion.service';
import type { QuestTemplate } from '@/domains/quests/types/quest.types';
import Animated, {
  runOnJS,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { useAppFonts } from '@/core/theme/font-loader';
import { CompassIcon } from '@/shared/icons/compass-icon';
import { WolfBadge } from '@/shared/icons/spirit-badges/wolf-badge';

import { styles } from './home.styles';

interface QuestCompletionSheetProps {
  quest: (QuestTemplate & { isCompleted?: boolean; isStarted?: boolean }) | null;
  onClose: () => void;
  onComplete: (
    questId: string,
    reflection: 'tough' | 'good' | 'amazing',
  ) => Promise<QuestCompletionResult>;
}

type FlowStep = 'confirm' | 'reflection' | 'celebration' | 'levelup';

// Spirit Guide encouragement quotes database
const GUIDE_QUOTES: Record<string, string[]> = {
  wolf: [
    'Strength is built through consistency.',
    'The pack moves together, one day at a time.',
    'A resilient heart knows no boundaries.',
    'Every path traveled hardens your resolve.',
  ],
  owl: [
    'Knowledge grows one step at a time.',
    'Patience reveals the wisdom of the journey.',
    'To understand the wild, we must walk it.',
    'Every challenge is a lesson in disguise.',
  ],
  fox: [
    'A clever explorer always learns.',
    'Curiosity is the compass of the wise.',
    'Adaptability turns obstacles into paths.',
    'Finding new ways is the mark of a true guide.',
  ],
  bear: [
    'Even small victories deserve recognition.',
    'Great power is nurtured in quiet discipline.',
    'Rest when needed, but never lose your direction.',
    'Your inner strength grows with every sunrise.',
  ],
};

const RADIUS = 40;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function QuestCompletionSheet({
  quest,
  onClose,
  onComplete,
}: QuestCompletionSheetProps): React.ReactElement | null {
  // Call ALL hooks at the very top, unconditionally!
  const [fontsLoaded] = useAppFonts();
  const [step, setStep] = useState<FlowStep>('confirm');
  const [selectedReflection, setSelectedReflection] = useState<'tough' | 'good' | 'amazing' | null>(
    null,
  );
  const [guideQuote, setGuideQuote] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [completionResult, setCompletionResult] = useState<QuestCompletionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Animated values
  const holdProgress = useSharedValue(0);
  const buttonScale = useSharedValue(1);
  const sheetTranslateY = useSharedValue(300);

  // Reanimated style for sheet slide-up
  const animatedSheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: sheetTranslateY.value }],
  }));

  // Reanimated style for hold button scale
  const animatedButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const animatedProgressProps = useAnimatedProps(() => ({
    strokeDashoffset: CIRCUMFERENCE * (1 - holdProgress.value),
  }));

  useEffect(() => {
    if (quest) {
      setStep('confirm');
      setSelectedReflection(null);
      setCompletionResult(null);
      setError(null);
      sheetTranslateY.value = withSpring(0, { damping: 20 });

      // Choose a random quote for active spirit guide
      const quotes = GUIDE_QUOTES.wolf || [];
      const randomQuote =
        quotes[Math.floor(Math.random() * quotes.length)] || 'Keep moving forward.';
      setGuideQuote(randomQuote);
    }
  }, [quest, sheetTranslateY]);

  // Check if we render contents or early return null AFTER all hooks have executed
  if (!quest) return null;

  const handleHoldStart = () => {
    if (loading) return;

    // 1. Trigger light haptic feedback
    QuestCompletionService.triggerLightHaptic();

    // 2. Animate button scale and progress bar
    buttonScale.value = withSpring(1.15, { damping: 12 });
    holdProgress.value = withTiming(1, { duration: 1000 }, (isFinished) => {
      if (isFinished) {
        runOnJS(triggerSuccess)();
      }
    });
  };

  const handleHoldEnd = () => {
    if (holdProgress.value < 1) {
      // User released early, reset animations
      buttonScale.value = withSpring(1, { damping: 12 });
      holdProgress.value = withTiming(0, { duration: 250 });
    }
  };

  const triggerSuccess = () => {
    // Hold complete - trigger medium haptic
    QuestCompletionService.triggerLightHaptic();
    setStep('reflection');
  };

  const handleReflectionSelect = async (option: 'tough' | 'good' | 'amazing') => {
    setSelectedReflection(option);
    QuestCompletionService.triggerSelectionHaptic();
    setError(null);
    setLoading(true);

    try {
      // Execute the quest completion via hook
      const result = await onComplete(quest.id, option);
      setCompletionResult(result);

      // Determine if we show level-up celebration or standard guide congrats
      if (result.levelUp) {
        setStep('levelup');
      } else {
        setStep('celebration');
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Method complete_quest not found. Have you applied migrations?',
      );
    } finally {
      setLoading(false);
    }
  };

  const finishFlow = () => {
    sheetTranslateY.value = withTiming(400, { duration: 250 }, () => {
      runOnJS(onClose)();
    });
  };

  return (
    <Modal visible={!!quest} transparent animationType="fade">
      <View style={styles.completionOverlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />

        <Animated.View style={[styles.completionSheet, animatedSheetStyle]}>
          <View style={styles.sheetHandle} />

          {/* Inline Error display & Retry CTA */}
          {error && (
            <View
              style={{
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                borderWidth: 1.5,
                borderColor: '#EF4444',
                borderRadius: 16,
                padding: 16,
                marginBottom: 20,
              }}
            >
              <Text
                style={[
                  { color: '#EF4444', fontSize: 13, textAlign: 'center', lineHeight: 18 },
                  fontsLoaded && styles.fontJakartaBold,
                ]}
              >
                ⚠️ {error}
              </Text>
              <Pressable
                onPress={() => selectedReflection && handleReflectionSelect(selectedReflection)}
                style={{
                  backgroundColor: '#EF4444',
                  borderRadius: 12,
                  paddingVertical: 10,
                  marginTop: 12,
                  alignItems: 'center',
                }}
              >
                <Text
                  style={[
                    { color: '#0F1216', fontSize: 13, fontWeight: '800' },
                    fontsLoaded && styles.fontJakartaBold,
                  ]}
                >
                  Retry Syncing Quest
                </Text>
              </Pressable>
            </View>
          )}

          {step === 'confirm' && (
            <View>
              <Text style={[styles.completionTitle, fontsLoaded && styles.fontJakartaBold]}>
                Return to Camp
              </Text>
              <Text style={[styles.completionSubtitle, fontsLoaded && styles.fontJakarta]}>
                Hold the medallion to complete "{quest.title}" and claim your rewards.
              </Text>

              {/* Rewards Summary Row */}
              <View style={styles.rewardsRow}>
                <View style={styles.rewardPillBadge}>
                  <Text style={[styles.xpRewardText, fontsLoaded && styles.fontJakartaBold]}>
                    +{quest.xpReward} XP
                  </Text>
                </View>
                <View style={styles.rewardPillBadge}>
                  <Text style={[styles.coinRewardText, fontsLoaded && styles.fontJakartaBold]}>
                    +{quest.coinReward} Coins
                  </Text>
                </View>
              </View>

              {/* Interactive Hold Button */}
              <View style={styles.holdWrapper}>
                <Svg width={100} height={100} style={styles.holdProgressSvg}>
                  <Circle cx={50} cy={50} r={RADIUS} stroke="#252B32" strokeWidth={4} fill="none" />
                  <AnimatedCircle
                    cx={50}
                    cy={50}
                    r={RADIUS}
                    stroke="#10B981"
                    strokeWidth={4}
                    fill="none"
                    strokeDasharray={CIRCUMFERENCE}
                    animatedProps={animatedProgressProps}
                    strokeLinecap="round"
                  />
                </Svg>

                <Animated.View style={[animatedButtonStyle]}>
                  <Pressable
                    onPressIn={handleHoldStart}
                    onPressOut={handleHoldEnd}
                    style={styles.holdInnerButton}
                  >
                    <CompassIcon size={38} color="#F8FAFC" accentColor="#10B981" />
                  </Pressable>
                </Animated.View>
              </View>

              <Text style={[styles.holdText, fontsLoaded && styles.fontJakarta]}>
                Hold to Complete
              </Text>
            </View>
          )}

          {step === 'reflection' && !loading && (
            <View>
              <Text style={[styles.completionTitle, fontsLoaded && styles.fontJakartaBold]}>
                How did today's adventure feel?
              </Text>
              <Text style={[styles.completionSubtitle, fontsLoaded && styles.fontJakarta]}>
                Your reflection helps optimize future recommended quests.
              </Text>

              <View style={styles.reflectionRow}>
                <Pressable
                  onPress={() => handleReflectionSelect('tough')}
                  style={[
                    styles.reflectionChip,
                    selectedReflection === 'tough' && styles.reflectionChipSelected,
                  ]}
                >
                  <Text style={styles.reflectionEmoji}>😞</Text>
                  <Text style={[styles.reflectionText, fontsLoaded && styles.fontJakartaBold]}>
                    Tough
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => handleReflectionSelect('good')}
                  style={[
                    styles.reflectionChip,
                    selectedReflection === 'good' && styles.reflectionChipSelected,
                  ]}
                >
                  <Text style={styles.reflectionEmoji}>🙂</Text>
                  <Text style={[styles.reflectionText, fontsLoaded && styles.fontJakartaBold]}>
                    Good
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => handleReflectionSelect('amazing')}
                  style={[
                    styles.reflectionChip,
                    selectedReflection === 'amazing' && styles.reflectionChipSelected,
                  ]}
                >
                  <Text style={styles.reflectionEmoji}>🔥</Text>
                  <Text style={[styles.reflectionText, fontsLoaded && styles.fontJakartaBold]}>
                    Amazing
                  </Text>
                </Pressable>
              </View>
            </View>
          )}

          {loading && (
            <View style={{ alignItems: 'center', paddingVertical: 40 }}>
              <Text style={[styles.completionTitle, fontsLoaded && styles.fontJakartaBold]}>
                Syncing with Camp...
              </Text>
            </View>
          )}

          {step === 'celebration' && !loading && !error && (
            <View style={{ alignItems: 'center' }}>
              <Text style={[styles.completionTitle, fontsLoaded && styles.fontJakartaBold]}>
                Adventure Completed!
              </Text>
              <Text style={[styles.completionSubtitle, fontsLoaded && styles.fontJakarta]}>
                You earned +{quest.xpReward} XP and +{quest.coinReward} Coins.
              </Text>

              {/* Spirit Guide Message bubble */}
              <View style={styles.guideContainer}>
                <View style={styles.spiritAvatarWrapper}>
                  <WolfBadge size={44} />
                </View>
                <Text
                  style={[
                    styles.holdText,
                    fontsLoaded && styles.fontJakartaBold,
                    { marginVertical: 8, color: '#F8FAFC' },
                  ]}
                >
                  Wolf Guide
                </Text>
                <View style={styles.guideSpeechBubble}>
                  <Text style={[styles.guideQuote, fontsLoaded && styles.fontJakarta]}>
                    "{guideQuote}"
                  </Text>
                </View>
              </View>

              <Pressable onPress={finishFlow} style={[styles.generateButton, { width: '100%' }]}>
                <Text style={[styles.generateButtonText, fontsLoaded && styles.fontJakartaBold]}>
                  Return to Dashboard
                </Text>
              </Pressable>
            </View>
          )}

          {step === 'levelup' && !loading && !error && (
            <View style={styles.levelUpOverlay}>
              <Text style={[styles.levelUpTitle, fontsLoaded && styles.fontJakartaBold]}>
                LEVEL UP!
              </Text>
              <Text style={[styles.levelUpText, fontsLoaded && styles.fontJakarta]}>
                You have reached Level {completionResult?.newLevel}!{'\n'}
                Your connection with your Spirit Guide grows stronger.
              </Text>

              {/* Spirit Guide badge icon */}
              <View
                style={[
                  styles.spiritAvatarWrapper,
                  { width: 80, height: 80, borderRadius: 40, borderColor: '#F59E0B' },
                ]}
              >
                <WolfBadge size={54} />
              </View>

              <Pressable
                onPress={finishFlow}
                style={[
                  styles.generateButton,
                  { backgroundColor: '#F59E0B', width: '100%', marginTop: 32 },
                ]}
              >
                <Text
                  style={[
                    styles.generateButtonText,
                    fontsLoaded && styles.fontJakartaBold,
                    { color: '#0F1216' },
                  ]}
                >
                  Continue Journey
                </Text>
              </Pressable>
            </View>
          )}
        </Animated.View>
      </View>
    </Modal>
  );
}

// Wrap Circle for Reanimated compatibility
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
