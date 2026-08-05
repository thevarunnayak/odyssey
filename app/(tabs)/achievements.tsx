import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppFonts } from '@/core/theme/font-loader';
import { AnimatedContourBackground } from '@/shared/components/animated-background';
import {
  AchievementBadgeCard,
  AchievementDetailSheet,
  AchievementHero,
  CollectionGrid,
  FeaturedAchievementCard,
  FilterBar,
  styles,
  useAchievementVault,
  type AchievementItem,
} from '@/features/achievements';

export default function AchievementsTabRoute(): React.ReactElement {
  const insets = useSafeAreaInsets();
  const [fontsLoaded] = useAppFonts();
  const {
    loading,
    error,
    achievements,
    collections,
    overallProgress,
    featuredAchievement,
    refetch,
  } = useAchievementVault();

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch]),
  );

  // Active filter state ('All', 'Unlocked', 'Locked', 'In Progress', Rarity types, Category types)
  const [activeFilter, setActiveFilter] = useState<string>('All');

  // Selected achievement for Bottom Details Sheet
  const [selectedAchievement, setSelectedAchievement] = useState<AchievementItem | null>(null);

  // Apply filters on achievements list
  const filteredAchievements = achievements.filter((item) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Unlocked') return item.status === 'unlocked';
    if (activeFilter === 'Locked') return item.status === 'locked';
    if (activeFilter === 'In Progress') return item.status === 'in_progress';

    // Check rarity filter match
    if (['Common', 'Rare', 'Epic', 'Legendary', 'Mythic'].includes(activeFilter)) {
      return item.definition.rarity === activeFilter;
    }

    // Check category filter match
    return item.definition.category === activeFilter;
  });

  return (
    <AnimatedContourBackground opacity={0.07} accentColor="#F59E0B">
      <View
        style={[
          styles.screenContainer,
          { paddingTop: Math.max(insets.top, 16), backgroundColor: 'transparent' },
        ]}
      >
        {loading ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#F59E0B" />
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
                  backgroundColor: '#F59E0B',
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
          <>
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.scrollContent}
              refreshControl={
                <RefreshControl refreshing={loading} onRefresh={refetch} tintColor="#10B981" />
              }
            >
              {/* Header Title block */}
              <Animated.View entering={FadeIn.duration(400)} style={styles.sectionHeader}>
                <Text
                  style={[
                    styles.sectionTitle,
                    { fontSize: 24, fontWeight: '900', letterSpacing: -0.6 },
                    fontsLoaded && styles.fontJakartaBold,
                  ]}
                >
                  Trophy Collection
                </Text>
                <Text style={[styles.sectionSubtitle, fontsLoaded && styles.fontJakarta]}>
                  Your unlocked awards, milestones, and guide medallions.
                </Text>
              </Animated.View>

              {/* Achievement Hero Summary */}
              <Animated.View entering={FadeInDown.delay(100).duration(500)}>
                <AchievementHero
                  unlockedCount={overallProgress.unlockedCount}
                  totalCount={overallProgress.totalCount}
                  percentage={overallProgress.percentage}
                  score={overallProgress.achievementScore}
                />
              </Animated.View>

              {/* Featured Rarest Achievement Card */}
              {featuredAchievement ? (
                <View>
                  <Animated.View
                    entering={FadeIn.delay(180).duration(450)}
                    style={styles.sectionHeader}
                  >
                    <Text style={[styles.sectionTitle, fontsLoaded && styles.fontJakartaBold]}>
                      Featured Showcase
                    </Text>
                    <Text style={[styles.sectionSubtitle, fontsLoaded && styles.fontJakarta]}>
                      Your highest tier unlocked milestone trophy.
                    </Text>
                  </Animated.View>
                  <Animated.View entering={FadeInDown.delay(200).duration(500)}>
                    <FeaturedAchievementCard
                      item={featuredAchievement}
                      onPress={() => setSelectedAchievement(featuredAchievement)}
                    />
                  </Animated.View>
                </View>
              ) : (
                /* Empty state showcase */
                <Animated.View
                  entering={FadeInDown.delay(200).duration(500)}
                  style={styles.heroCard}
                >
                  <View style={{ alignItems: 'center', paddingVertical: 14 }}>
                    <Text style={{ fontSize: 40, marginBottom: 12 }}>🔒</Text>
                    <Text
                      style={[
                        styles.featuredTitle,
                        { textAlign: 'center' },
                        fontsLoaded && styles.fontJakartaBold,
                      ]}
                    >
                      Your Vault is Locked
                    </Text>
                    <Text
                      style={[
                        styles.heroSubtitle,
                        { textAlign: 'center', marginTop: 4 },
                        fontsLoaded && styles.fontJakarta,
                      ]}
                    >
                      Complete your first daily challenge quest to unlock your first guide
                      medallion!
                    </Text>
                  </View>
                </Animated.View>
              )}

              {/* Collections Grid Categories */}
              <View>
                <Animated.View
                  entering={FadeIn.delay(300).duration(500)}
                  style={styles.sectionHeader}
                >
                  <Text style={[styles.sectionTitle, fontsLoaded && styles.fontJakartaBold]}>
                    Category Vaults
                  </Text>
                  <Text style={[styles.sectionSubtitle, fontsLoaded && styles.fontJakarta]}>
                    Tap to filter trophies by category.
                  </Text>
                </Animated.View>
                <CollectionGrid
                  collections={collections}
                  activeFilter={activeFilter}
                  onSelectFilter={setActiveFilter}
                />
              </View>

              {/* Filter Pills scroll bar */}
              <FilterBar activeFilter={activeFilter} onFilterChange={setActiveFilter} />

              {/* Gallery Grid */}
              <View>
                <Animated.View
                  entering={FadeIn.delay(400).duration(500)}
                  style={styles.sectionHeader}
                >
                  <Text style={[styles.sectionTitle, fontsLoaded && styles.fontJakartaBold]}>
                    Medal Showcase ({filteredAchievements.length})
                  </Text>
                  <Text style={[styles.sectionSubtitle, fontsLoaded && styles.fontJakarta]}>
                    Walking through your achievements vault.
                  </Text>
                </Animated.View>

                {filteredAchievements.length === 0 ? (
                  <View style={{ paddingVertical: 40, alignItems: 'center' }}>
                    <Text
                      style={[
                        styles.heroSubtitle,
                        { textAlign: 'center' },
                        fontsLoaded && styles.fontJakarta,
                      ]}
                    >
                      No trophies match the active filters.
                    </Text>
                  </View>
                ) : (
                  <View style={{ gap: 12 }}>
                    {filteredAchievements.map((item, index) => (
                      <Animated.View
                        key={item.definition.id}
                        entering={FadeInDown.delay(index * 80).duration(350)}
                        style={{ width: '100%' }}
                      >
                        <AchievementBadgeCard
                          item={item}
                          onPress={() => setSelectedAchievement(item)}
                        />
                      </Animated.View>
                    ))}
                  </View>
                )}
              </View>
            </ScrollView>

            {/* Premium Specifications Bottom Sheet Details */}
            <AchievementDetailSheet
              item={selectedAchievement}
              onClose={() => setSelectedAchievement(null)}
            />
          </>
        )}
      </View>
    </AnimatedContourBackground>
  );
}
