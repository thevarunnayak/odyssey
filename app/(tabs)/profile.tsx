import React, { useCallback } from 'react';
import { ActivityIndicator, RefreshControl, ScrollView, Text, View } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppFonts } from '@/core/theme/font-loader';
import { AnimatedContourBackground } from '@/shared/components/animated-background';
import { useAuthStore } from '@/features/auth/store/use-auth-store';
import {
  AccountSection,
  CollectionsGrid,
  JourneyProgressSection,
  PlayerCard,
  ProfileHero,
  QuickActionsGrid,
  RecentMilestonesCarousel,
  StatisticsGrid,
  StrengthsSection,
} from '@/features/profile/components/profile-components';
import { styles } from '@/features/profile/components/profile.styles';
import { useProfileData } from '@/features/profile/hooks/use-profile-data';

export default function ProfileTabRoute(): React.ReactElement {
  const insets = useSafeAreaInsets();
  const [fontsLoaded] = useAppFonts();
  const router = useRouter();
  const signOut = useAuthStore((state) => state.signOut);

  const {
    loading,
    error,
    refetch,
    identity,
    progression,
    stats,
    strengths,
    milestones,
    collections,
    favoriteCategory,
  } = useProfileData();

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch]),
  );

  const handleNavigate = (tab: string): void => {
    if (tab === 'index' || tab === 'journey' || tab === 'achievements') {
      router.navigate(`/(tabs)/${tab}` as const);
    }
  };

  const handleSignOut = async (): Promise<void> => {
    await signOut();
  };

  // ─── Loading State ────────────────────────────────────────
  if (loading) {
    return (
      <AnimatedContourBackground intensity={0.6} opacity={0.04} speed={0.5}>
        <View
          style={[
            styles.screenContainer,
            {
              justifyContent: 'center',
              alignItems: 'center',
              paddingTop: insets.top,
            },
          ]}
        >
          <ActivityIndicator size="large" color="#10B981" />
          <Text
            style={[
              {
                color: '#94A3B8',
                fontSize: 14,
                marginTop: 16,
                fontWeight: '600',
              },
              fontsLoaded && styles.fontJakarta,
            ]}
          >
            Loading your profile...
          </Text>
        </View>
      </AnimatedContourBackground>
    );
  }

  // ─── Error State ──────────────────────────────────────────
  if (error) {
    return (
      <AnimatedContourBackground intensity={0.6} opacity={0.04} speed={0.5}>
        <View
          style={[
            styles.screenContainer,
            {
              justifyContent: 'center',
              alignItems: 'center',
              paddingTop: insets.top,
              paddingHorizontal: 40,
            },
          ]}
        >
          <Text
            style={[
              {
                color: '#F8FAFC',
                fontSize: 18,
                fontWeight: '800',
                marginBottom: 8,
              },
              fontsLoaded && styles.fontJakartaBold,
            ]}
          >
            Something went wrong
          </Text>
          <Text
            style={[
              {
                color: '#94A3B8',
                fontSize: 13,
                textAlign: 'center',
                marginBottom: 20,
              },
              fontsLoaded && styles.fontJakarta,
            ]}
          >
            {error}
          </Text>
          <Text
            style={[
              {
                color: '#10B981',
                fontSize: 14,
                fontWeight: '700',
              },
              fontsLoaded && styles.fontJakartaBold,
            ]}
            onPress={refetch}
          >
            Tap to Retry
          </Text>
        </View>
      </AnimatedContourBackground>
    );
  }

  // ─── Main Screen ──────────────────────────────────────────
  return (
    <AnimatedContourBackground intensity={0.6} opacity={0.04} speed={0.5}>
      <View style={[styles.screenContainer, { paddingTop: insets.top }]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={refetch} tintColor="#10B981" />
          }
        >
          {/* Section 1: Hero */}
          <Animated.View entering={FadeInDown.delay(100).duration(600)}>
            <ProfileHero
              name={identity.name}
              title={identity.title}
              level={progression.level}
              spiritGuide={identity.spiritGuide}
              currentStreak={stats.currentStreak}
              xpPercentage={progression.xpPercentage}
              bondLevel={stats.bondLevel}
              currentChapter={progression.currentChapter}
            />
          </Animated.View>

          {/* Section 2: Player Card */}
          <Animated.View entering={FadeInDown.delay(200).duration(600)}>
            <PlayerCard
              level={progression.level}
              title={identity.title}
              currentChapter={progression.currentChapter}
              spiritGuide={identity.spiritGuide}
              favoriteCategory={favoriteCategory}
              xpPercentage={progression.xpPercentage}
            />
          </Animated.View>

          {/* Section 3: Journey Progress */}
          <Animated.View entering={FadeInDown.delay(300).duration(600)}>
            <JourneyProgressSection
              currentXP={progression.currentXP}
              targetXP={progression.targetXP}
              xpPercentage={progression.xpPercentage}
              currentChapter={progression.currentChapter}
              nextChapter={progression.nextChapter}
            />
          </Animated.View>

          {/* Section 4: Statistics Grid */}
          <Animated.View entering={FadeInDown.delay(400).duration(600)}>
            <StatisticsGrid
              totalXP={stats.totalXP}
              coins={stats.coins}
              questsCompleted={stats.questsCompleted}
              achievementsUnlocked={stats.achievementsUnlocked}
              currentStreak={stats.currentStreak}
              longestStreak={stats.longestStreak}
              activeDays={stats.activeDays}
              hoursInvested={stats.hoursInvested}
            />
          </Animated.View>

          {/* Section 5: Strengths */}
          <Animated.View entering={FadeInDown.delay(500).duration(600)}>
            <StrengthsSection strengths={strengths} />
          </Animated.View>

          {/* Section 6: Collections */}
          <Animated.View entering={FadeInDown.delay(600).duration(600)}>
            <CollectionsGrid collections={collections} />
          </Animated.View>

          {/* Section 7: Recent Milestones */}
          <Animated.View entering={FadeInDown.delay(700).duration(600)}>
            <RecentMilestonesCarousel milestones={milestones} />
          </Animated.View>

          {/* Section 8: Quick Actions */}
          <Animated.View entering={FadeInDown.delay(800).duration(600)}>
            <QuickActionsGrid onNavigate={handleNavigate} />
          </Animated.View>

          {/* Account */}
          <Animated.View entering={FadeInDown.delay(900).duration(600)}>
            <AccountSection
              email={identity.email}
              joinDate={identity.joinDate}
              onSignOut={handleSignOut}
            />
          </Animated.View>
        </ScrollView>
      </View>
    </AnimatedContourBackground>
  );
}
