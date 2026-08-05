import React, { useCallback } from 'react';
import { Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppFonts } from '@/core/theme/font-loader';
import { AnimatedContourBackground } from '@/shared/components/animated-background';
import { t } from '@/shared/i18n';
import {
  AchievementCard,
  AdventureEmptyState,
  AdventureHubSkeleton,
  AdventureSummaryCard,
  HeroHeader,
  QuestCard,
  QuestCompletionSheet,
  SectionHeader,
  StreakCard,
  styles,
  WeeklyProgressCard,
  XPProgressCard,
} from '@/features/home/components';
import { useAdventureHub } from '@/features/home/hooks/use-adventure-hub';

export default function TabsIndexRoute(): React.ReactElement {
  const insets = useSafeAreaInsets();
  const [fontsLoaded] = useAppFonts();

  const {
    loading,
    error,
    user,
    dailyAdventure,
    recommendedQuests,
    xpProgress,
    streak,
    weeklyCompletions,
    achievements,
    activeCompletionQuest,
    setActiveCompletionQuest,
    startQuest,
    completeQuest,
    refetch,
    generateAdventure,
  } = useAdventureHub();

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch]),
  );

  return (
    <AnimatedContourBackground opacity={0.07} accentColor="#10B981">
      <View
        style={[
          styles.screenContainer,
          { paddingTop: Math.max(insets.top, 16), backgroundColor: 'transparent' },
        ]}
      >
        {loading ? (
          <AdventureHubSkeleton />
        ) : error ? (
          <View style={[styles.scrollContent, { justifyContent: 'center' }]}>
            <View style={styles.errorCard}>
              <Text style={[styles.errorText, fontsLoaded && styles.fontJakartaBold]}>
                ⚠️ {error}
              </Text>
              <Pressable onPress={() => refetch()} style={styles.generateButton}>
                <Text style={[styles.generateButtonText, fontsLoaded && styles.fontJakartaBold]}>
                  Retry Loading
                </Text>
              </Pressable>
            </View>
          </View>
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            refreshControl={
              <RefreshControl refreshing={loading} onRefresh={refetch} tintColor="#10B981" />
            }
          >
            {/* SECTION 1: Live Hero Header */}
            <Animated.View entering={FadeInDown.delay(100).duration(500)}>
              <HeroHeader
                userName={user.name}
                level={user.level}
                spiritGuide={user.spiritGuide}
                bondLevel={user.bondLevel}
              />
            </Animated.View>

            {/* SECTION 2: Live Today's Adventure Featured Card */}
            <Animated.View entering={FadeInDown.delay(200).duration(500)}>
              <AdventureSummaryCard
                completedCount={dailyAdventure.completedQuests}
                totalCount={dailyAdventure.totalQuests}
                remainingMinutes={dailyAdventure.remainingMinutes}
                onContinuePress={() => {}}
              />
            </Animated.View>

            {/* SECTION 3: Live Daily Progress (XP & Level) */}
            <Animated.View entering={FadeInDown.delay(300).duration(500)}>
              <XPProgressCard
                currentXP={xpProgress.currentXP}
                targetXP={xpProgress.targetXP}
                currentLevel={xpProgress.currentLevel}
              />
            </Animated.View>

            {/* SECTION 4: Live Today's Quests List or Empty State */}
            <Animated.View entering={FadeInDown.delay(400).duration(500)}>
              <SectionHeader
                title={t('home.questsSection.title')}
                subtitle={t('home.questsSection.subtitle')}
              />

              {recommendedQuests.length === 0 ? (
                <AdventureEmptyState onGeneratePress={generateAdventure} />
              ) : (
                <View style={{ gap: 12, marginTop: 8 }}>
                  {recommendedQuests.map((quest) => (
                    <QuestCard
                      key={quest.id}
                      quest={quest}
                      onStartChallenge={startQuest}
                      onToggleComplete={() => setActiveCompletionQuest(quest)}
                    />
                  ))}
                </View>
              )}
            </Animated.View>

            {/* SECTION 5: Live Daily Streak */}
            <Animated.View entering={FadeInDown.delay(500).duration(500)}>
              <StreakCard streakDays={streak.streakDays} multiplierText={streak.multiplierText} />
            </Animated.View>

            {/* SECTION 6: Live Weekly Progress */}
            <Animated.View entering={FadeInDown.delay(600).duration(500)}>
              <WeeklyProgressCard completedDays={weeklyCompletions} />
            </Animated.View>

            {/* SECTION 7: Live Recent Achievement (Conditional - Hidden if null) */}
            {achievements ? (
              <Animated.View entering={FadeInDown.delay(700).duration(500)}>
                <AchievementCard
                  latestTitle={achievements.latestTitle}
                  unlockedBadge={achievements.unlockedBadge}
                />
              </Animated.View>
            ) : null}
          </ScrollView>
        )}
      </View>

      {/* Quest Completion Experience Bottom Sheet overlay */}
      <QuestCompletionSheet
        quest={activeCompletionQuest}
        onClose={() => setActiveCompletionQuest(null)}
        onComplete={completeQuest}
      />
    </AnimatedContourBackground>
  );
}
