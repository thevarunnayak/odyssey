import React, { useCallback } from 'react';
import { ActivityIndicator, Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppFonts } from '@/core/theme/font-loader';
import { AnimatedContourBackground } from '@/shared/components/animated-background';
import { t } from '@/shared/i18n';
import {
  CurrentChapterCard,
  JourneyHero,
  JourneyPath,
  JourneyStatsGrid,
  JourneyTimeline,
  styles,
  UpcomingAdventureCard,
  useJourneyData,
} from '@/features/journey';

export default function JourneyTabRoute(): React.ReactElement {
  const insets = useSafeAreaInsets();
  const [fontsLoaded] = useAppFonts();
  const {
    loading,
    error,
    level,
    currentXP,
    targetXP,
    currentChapter,
    upcomingChapter,
    milestones,
    timeline,
    stats,
    refetch,
  } = useJourneyData();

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
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#10B981" />
          </View>
        ) : error ? (
          <View style={[styles.scrollContent, { justifyContent: 'center', flex: 1 }]}>
            <View
              style={{
                backgroundColor: '#14181E',
                borderColor: '#EF4444',
                borderWidth: 1.5,
                borderRadius: 24,
                padding: 24,
                alignItems: 'center',
              }}
            >
              <Text
                style={[
                  {
                    color: '#EF4444',
                    fontSize: 14,
                    fontWeight: '700',
                    textAlign: 'center',
                    marginBottom: 16,
                  },
                  fontsLoaded && styles.fontJakartaBold,
                ]}
              >
                ⚠️ {error}
              </Text>
              <Pressable
                onPress={() => refetch()}
                style={{
                  backgroundColor: '#10B981',
                  borderRadius: 16,
                  paddingVertical: 14,
                  paddingHorizontal: 24,
                  width: '100%',
                  alignItems: 'center',
                }}
              >
                <Text
                  style={[
                    { color: '#0F1216', fontSize: 15, fontWeight: '800' },
                    fontsLoaded && styles.fontJakartaBold,
                  ]}
                >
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
            {/* Header titles */}
            <Animated.View entering={FadeIn.duration(400)} style={styles.sectionHeader}>
              <Text
                style={[
                  styles.sectionTitle,
                  { fontSize: 24, fontWeight: '900', letterSpacing: -0.6 },
                  fontsLoaded && styles.fontJakartaBold,
                ]}
              >
                {t('navigation.tabs.journey')}
              </Text>
              <Text style={[styles.sectionSubtitle, fontsLoaded && styles.fontJakarta]}>
                Your maps, statistics, and milestones log.
              </Text>
            </Animated.View>

            {/* Hero Progress Details */}
            <Animated.View entering={FadeInDown.delay(100).duration(500)}>
              <JourneyHero
                level={level}
                currentXP={currentXP}
                targetXP={targetXP}
                completionPercentage={currentChapter.completionPercentage}
                chapterTitle={currentChapter.title}
              />
            </Animated.View>

            {/* Vertical Path nodes */}
            <View style={{ marginVertical: 8 }}>
              <Animated.View
                entering={FadeIn.delay(200).duration(500)}
                style={styles.sectionHeader}
              >
                <Text style={[styles.sectionTitle, fontsLoaded && styles.fontJakartaBold]}>
                  Adventure Map
                </Text>
                <Text style={[styles.sectionSubtitle, fontsLoaded && styles.fontJakarta]}>
                  Scale the heights of Odyssey.
                </Text>
              </Animated.View>
              <JourneyPath milestones={milestones} />
            </View>

            {/* Current Active Chapter Goals */}
            <Animated.View entering={FadeInDown.delay(300).duration(500)}>
              <CurrentChapterCard
                title={currentChapter.title}
                description={currentChapter.description}
                completionPercentage={currentChapter.completionPercentage}
                objectives={currentChapter.objectives}
                nextMilestone={currentChapter.nextMilestone}
              />
            </Animated.View>

            {/* Upcoming challenge */}
            <Animated.View entering={FadeInDown.delay(400).duration(500)}>
              <UpcomingAdventureCard
                nextChapterTitle={upcomingChapter.title}
                xpRemaining={upcomingChapter.xpRemaining}
                questsEstimated={upcomingChapter.questsEstimated}
              />
            </Animated.View>

            {/* Stats grid */}
            <View>
              <Animated.View
                entering={FadeIn.delay(500).duration(500)}
                style={styles.sectionHeader}
              >
                <Text style={[styles.sectionTitle, fontsLoaded && styles.fontJakartaBold]}>
                  Journey Statistics
                </Text>
                <Text style={[styles.sectionSubtitle, fontsLoaded && styles.fontJakarta]}>
                  Overall progression metrics.
                </Text>
              </Animated.View>
              <JourneyStatsGrid stats={stats} />
            </View>

            {/* Historical events timeline */}
            <Animated.View entering={FadeInDown.delay(600).duration(500)}>
              <JourneyTimeline events={timeline} />
            </Animated.View>
          </ScrollView>
        )}
      </View>
    </AnimatedContourBackground>
  );
}
