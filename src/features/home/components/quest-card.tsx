import React, { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import type { QuestTemplate } from '@/domains/quests/types/quest.types';
import type { MockQuestCategory } from '@/mocks/quests';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { useAppFonts } from '@/core/theme/font-loader';
import { ClockIcon } from '@/shared/icons/clock-icon';

import { styles } from './home.styles';
import { QuestCategoryIcon } from './quest-category-icon';

interface QuestCardProps {
  quest: QuestTemplate & { isCompleted?: boolean; isStarted?: boolean };
  onStartChallenge?: (id: string) => void;
  onToggleComplete?: (id: string) => void;
}

export function QuestCard({
  quest,
  onStartChallenge,
  onToggleComplete,
}: QuestCardProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  const isDone = Boolean(quest.isCompleted);
  const isStarted = Boolean(quest.isStarted);

  const scale = useSharedValue(1);

  useEffect(() => {
    scale.value = withSpring(isDone ? 0.98 : 1, { damping: 14, stiffness: 220 });
  }, [isDone]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: isDone ? 0.65 : 1,
  }));

  const handlePress = () => {
    if (isDone) return;
    if (isStarted && onToggleComplete) {
      onToggleComplete(quest.id);
    } else if (!isStarted && onStartChallenge) {
      onStartChallenge(quest.id);
    }
  };

  const categoryName = (quest.category as unknown as MockQuestCategory) ?? 'Health';

  return (
    <Animated.View style={[animatedStyle]}>
      <View
        style={[
          styles.questCard,
          isStarted && !isDone && styles.questCardActive, // Glowing emerald border if active
          isDone && styles.questCardCompleted,
          { flexDirection: 'column', alignItems: 'stretch' },
        ]}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          {/* Category Icon Box */}
          <View style={styles.questIconBox}>
            <QuestCategoryIcon
              category={categoryName}
              size={22}
              color={isDone ? '#64748B' : '#10B981'}
            />
          </View>

          {/* Content Details */}
          <View style={styles.questContent}>
            <View style={styles.questHeaderRow}>
              <Text
                numberOfLines={1}
                style={[
                  styles.questTitle,
                  isDone && styles.questTitleCompleted,
                  fontsLoaded && styles.fontJakartaBold,
                ]}
              >
                {quest.title}
              </Text>

              <View style={styles.difficultyBadge}>
                <Text style={[styles.difficultyText, fontsLoaded && styles.fontJakartaBold]}>
                  {quest.difficulty}
                </Text>
              </View>
            </View>

            <Text
              numberOfLines={2}
              style={[styles.questDescription, fontsLoaded && styles.fontJakarta]}
            >
              {quest.description}
            </Text>

            <View style={styles.questFooterRow}>
              <ClockIcon size={12} color="#64748B" />
              <Text style={[styles.questMetaText, fontsLoaded && styles.fontJakarta]}>
                {quest.estimatedMinutes}m
              </Text>

              <View style={styles.rewardsPill}>
                <Text style={[styles.xpRewardText, fontsLoaded && styles.fontJakartaBold]}>
                  +{quest.xpReward} XP
                </Text>
                <Text style={[styles.coinRewardText, fontsLoaded && styles.fontJakartaBold]}>
                  +{quest.coinReward} Coins
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Footer Actions (Three-State: Available, In-Progress, Completed) */}
        {isDone ? (
          <View style={styles.questCompletedBadge}>
            <Text style={[styles.questCompletedBadgeText, fontsLoaded && styles.fontJakartaBold]}>
              ✓ Completed
            </Text>
          </View>
        ) : isStarted ? (
          <Pressable
            onPress={handlePress}
            style={styles.campCTAButton}
            accessibilityRole="button"
            accessibilityLabel={`Complete challenge for ${quest.title}`}
          >
            <Text style={[styles.campCTAText, fontsLoaded && styles.fontJakartaBold]}>
              🏕️ Complete Challenge
            </Text>
          </Pressable>
        ) : (
          <Pressable
            onPress={handlePress}
            style={[
              styles.campCTAButton,
              { borderColor: '#E2E8F0', backgroundColor: 'rgba(255, 255, 255, 0.05)' },
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Start challenge for ${quest.title}`}
          >
            <Text
              style={[
                styles.campCTAText,
                { color: '#E2E8F0' },
                fontsLoaded && styles.fontJakartaBold,
              ]}
            >
              ⚔️ Start Challenge
            </Text>
          </Pressable>
        )}
      </View>
    </Animated.View>
  );
}
