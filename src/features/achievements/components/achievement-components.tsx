import React, { useEffect } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import Animated, {
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { useAppFonts } from '@/core/theme/font-loader';
import { BalanceIcon } from '@/shared/icons/balance-icon';
import { CompassIcon } from '@/shared/icons/compass-icon';
import { FireIcon } from '@/shared/icons/fire-icon';
import { MoonIcon } from '@/shared/icons/moon-icon';
import { SwordsIcon } from '@/shared/icons/swords-icon';
import { TargetIcon } from '@/shared/icons/target-icon';
import { useCountUp } from '@/features/journey/components/journey-components';

import type {
  AchievementItem,
  CollectionSummary,
  RarityType,
} from '../hooks/use-achievement-vault';
import { AchievementBadge } from './achievement-badge';
import { styles } from './achievements.styles';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export function getBannerText(id: string): string {
  switch (id) {
    case 'first-quest':
      return '1 Quest';
    case '10-quests':
      return '10 Quests';
    case '50-quests':
      return '50 Quests';
    case '100-xp':
      return '100 XP';
    case '500-xp':
      return '500 XP';
    case '7-day-streak':
      return '7 Days';
    case 'clarity-master':
      return 'Lvl 5';
    case 'camp-sentinel':
      return 'Lvl 10';
    case 'deep-ocean-clarity':
      return 'Amazing';
    case 'ancient-scroll':
      return 'Lvl 12';
    default:
      return '';
  }
}

// --- SUB-COMPONENT: METALLIC SHINE SWEET LAYER ---
export function MetallicShine(): React.ReactElement {
  const shineX = useSharedValue(-150);

  useEffect(() => {
    shineX.value = withRepeat(
      withSequence(
        withTiming(180, { duration: 1800 }),
        withDelay(3500, withTiming(-150, { duration: 0 })),
      ),
      -1,
      false,
    );
  }, [shineX]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shineX.value }, { rotate: '25deg' }],
  }));

  return <Animated.View style={[styles.shineOverlay, animatedStyle]} />;
}

// --- SECTION 1: ACHIEVEMENT HERO ---
interface AchievementHeroProps {
  unlockedCount: number;
  totalCount: number;
  percentage: number;
  score: number;
}

export function AchievementHero({
  unlockedCount,
  totalCount,
  percentage,
  score,
}: AchievementHeroProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  const animatedPercent = useCountUp(percentage, 1500);
  const animatedScore = useCountUp(score, 1500);
  const animatedUnlocked = useCountUp(unlockedCount, 1500);

  const progressVal = useSharedValue(0);
  useEffect(() => {
    progressVal.value = withTiming(percentage, { duration: 1500 });
  }, [percentage, progressVal]);

  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const animatedProps = useAnimatedProps(() => {
    return {
      strokeDashoffset: circumference - (circumference * progressVal.value) / 100,
    };
  });

  return (
    <View style={styles.heroCard}>
      <View style={styles.heroHeaderRow}>
        <View style={styles.heroTitleBlock}>
          <Text style={[styles.heroTitle, fontsLoaded && styles.fontJakartaBold]}>
            🏆 Achievement Vault
          </Text>
          <Text style={[styles.heroSubtitle, fontsLoaded && styles.fontJakarta]}>
            Every milestone tells the story of your journey.
          </Text>
        </View>

        <View style={styles.completionIndicator}>
          <Svg width={44} height={44} viewBox="0 0 44 44">
            <Circle
              cx="22"
              cy="22"
              r={radius}
              stroke="#252B32"
              strokeWidth="3.5"
              fill="transparent"
            />
            <AnimatedCircle
              cx="22"
              cy="22"
              r={radius}
              stroke="#10B981"
              strokeWidth="3.5"
              fill="transparent"
              strokeDasharray={`${circumference} ${circumference}`}
              animatedProps={animatedProps}
              strokeLinecap="round"
            />
          </Svg>
          <Text style={[styles.percentText, fontsLoaded && styles.fontJakartaBold]}>
            {animatedPercent}%
          </Text>
        </View>
      </View>

      <View style={styles.rewardRow}>
        <View>
          <Text style={[styles.rewardLabel, fontsLoaded && styles.fontJakarta]}>UNLOCKED</Text>
          <Text
            style={[
              styles.heroTitle,
              { fontSize: 18, marginTop: 2 },
              fontsLoaded && styles.fontJakartaBold,
            ]}
          >
            {animatedUnlocked} / {totalCount}
          </Text>
        </View>

        <View style={{ width: 1.5, height: 28, backgroundColor: '#252B32' }} />

        <View>
          <Text style={[styles.rewardLabel, fontsLoaded && styles.fontJakarta]}>VAULT SCORE</Text>
          <Text
            style={[
              styles.heroTitle,
              { fontSize: 18, color: '#F59E0B', marginTop: 2 },
              fontsLoaded && styles.fontJakartaBold,
            ]}
          >
            {animatedScore} pts
          </Text>
        </View>
      </View>
    </View>
  );
}

// --- SECTION 2: FEATURED ACHIEVEMENT CARD ---
interface FeaturedCardProps {
  item: AchievementItem;
  onPress: () => void;
}

export function FeaturedAchievementCard({ item, onPress }: FeaturedCardProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const { definition, unlockedAt } = item;

  // 3D Tilting rotation loop
  const tiltZ = useSharedValue(0);
  useEffect(() => {
    tiltZ.value = withRepeat(
      withSequence(withTiming(3, { duration: 2500 }), withTiming(-3, { duration: 2500 })),
      -1,
      true,
    );
  }, [tiltZ]);

  const tiltStyle = useAnimatedStyle(() => ({
    transform: [{ rotateZ: `${tiltZ.value}deg` }],
  }));

  const cardScale = useSharedValue(1);
  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cardScale.value }],
  }));

  // Map rarity configurations
  const rarityColors: Record<RarityType, { bg: string; text: string }> = {
    Common: { bg: '#475569', text: '#F8FAFC' },
    Rare: { bg: '#2563EB', text: '#F8FAFC' },
    Epic: { bg: '#7C3AED', text: '#F8FAFC' },
    Legendary: { bg: '#D97706', text: '#0F1216' },
    Mythic: { bg: '#059669', text: '#F8FAFC' },
  };

  const currentRarity = rarityColors[definition.rarity];

  return (
    <Pressable
      onPressIn={() => {
        cardScale.value = withSpring(0.98);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }}
      onPressOut={() => {
        cardScale.value = withSpring(1);
      }}
      onPress={onPress}
    >
      <Animated.View style={[styles.featuredCard, cardStyle]}>
        <MetallicShine />

        <View style={styles.featuredBadgeRow}>
          <Animated.View
            style={[
              styles.featuredBadgeFrame,
              tiltStyle,
              { borderColor: definition.rarity === 'Legendary' ? '#F59E0B' : '#10B981' },
            ]}
          >
            <AchievementBadge
              rarity={definition.rarity}
              category={definition.category}
              bannerText={getBannerText(definition.id)}
              status={item.status}
              size={58}
            />
          </Animated.View>

          <View style={styles.featuredMetaBlock}>
            <View style={[styles.rarityTag, { backgroundColor: currentRarity.bg }]}>
              <Text
                style={[
                  styles.rarityTagText,
                  { color: currentRarity.text },
                  fontsLoaded && styles.fontJakartaBold,
                ]}
              >
                Rare Featured {definition.rarity}
              </Text>
            </View>
            <Text style={[styles.featuredTitle, fontsLoaded && styles.fontJakartaBold]}>
              {definition.title}
            </Text>
            <Text style={[styles.featuredDate, fontsLoaded && styles.fontJakarta]}>
              Earned on {unlockedAt}
            </Text>
          </View>
        </View>

        <Text style={[styles.featuredDesc, fontsLoaded && styles.fontJakarta]}>
          {definition.description}
        </Text>

        <View style={styles.rewardRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={[styles.rewardLabel, fontsLoaded && styles.fontJakarta]}>XP</Text>
            <Text style={[styles.rewardValue, fontsLoaded && styles.fontJakartaBold]}>
              +{definition.xpReward} XP
            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={[styles.rewardLabel, fontsLoaded && styles.fontJakarta]}>COINS</Text>
            <Text
              style={[
                styles.rewardValue,
                { color: '#F59E0B' },
                fontsLoaded && styles.fontJakartaBold,
              ]}
            >
              +{definition.coinReward} Coins
            </Text>
          </View>
        </View>
      </Animated.View>
    </Pressable>
  );
}

// --- SECTION 3: CATEGORY COLLECTIONSGRID ---
interface CollectionGridProps {
  collections: CollectionSummary[];
  activeFilter: string;
  onSelectFilter: (category: string) => void;
}

export function CollectionGrid({
  collections,
  activeFilter,
  onSelectFilter,
}: CollectionGridProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  return (
    <View style={styles.collectionsGrid}>
      {collections.map((col) => {
        const isActive = activeFilter === col.category;

        // Render custom vector SVG icons instead of emojis
        let catIcon = null;
        const iconColor = isActive ? '#10B981' : '#94A3B8';
        if (col.category === 'Explorer') {
          catIcon = (
            <CompassIcon
              size={18}
              color={iconColor}
              accentColor={isActive ? '#059669' : '#3B82F6'}
            />
          );
        } else if (col.category === 'Adventure') {
          catIcon = <SwordsIcon size={18} color={iconColor} />;
        } else if (col.category === 'Milestones') {
          catIcon = <TargetIcon size={18} color={iconColor} />;
        } else if (col.category === 'Streaks') {
          catIcon = <FireIcon size={18} color={iconColor} />;
        } else if (col.category === 'Mindfulness') {
          catIcon = <BalanceIcon size={18} color={iconColor} />;
        } else if (col.category === 'Secret') {
          catIcon = <MoonIcon size={18} color={iconColor} />;
        }

        return (
          <Pressable
            key={col.category}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              onSelectFilter(isActive ? 'All' : col.category);
            }}
            style={[styles.collectionCard, isActive && styles.collectionCardActive]}
          >
            <View style={styles.collectionHeader}>
              <View style={styles.collectionIconBox}>{catIcon}</View>
              <Text style={[styles.collectionRatio, fontsLoaded && styles.fontJakartaBold]}>
                {col.unlockedCount}/{col.totalCount}
              </Text>
            </View>

            <Text style={[styles.collectionTitle, fontsLoaded && styles.fontJakartaBold]}>
              {col.category}
            </Text>
            <Text style={[styles.collectionPercent, fontsLoaded && styles.fontJakarta]}>
              {col.percentage}% Completed
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

// --- SECTION 4: FILTER PILLS BAR ---
interface FilterBarProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export function FilterBar({ activeFilter, onFilterChange }: FilterBarProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const filtersList = [
    { key: 'All', label: 'All Badges' },
    { key: 'Unlocked', label: 'Unlocked' },
    { key: 'Locked', label: 'Locked' },
    { key: 'In Progress', label: 'In Progress' },
    { key: 'Common', label: 'Common' },
    { key: 'Rare', label: 'Rare' },
    { key: 'Epic', label: 'Epic' },
    { key: 'Legendary', label: 'Legendary' },
    { key: 'Mythic', label: 'Mythic' },
  ];

  return (
    <View style={{ marginVertical: 4 }}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScrollView}
        contentContainerStyle={styles.filterScrollContent}
      >
        {filtersList.map((f) => {
          const isActive = activeFilter === f.key;
          return (
            <Pressable
              key={f.key}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                onFilterChange(f.key);
              }}
              style={[styles.filterChip, isActive && styles.filterChipActive]}
            >
              <Text
                style={[
                  styles.filterChipText,
                  isActive && styles.filterChipTextActive,
                  fontsLoaded && styles.fontJakartaBold,
                ]}
              >
                {f.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

// --- SECTION 5: ACHIEVEMENT GALLERY BADGE ITEM ---
interface BadgeCardProps {
  item: AchievementItem;
  onPress: () => void;
}

export function AchievementBadgeCard({ item, onPress }: BadgeCardProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const { definition, status, percentage } = item;

  const isUnlocked = status === 'unlocked';
  const isProgress = status === 'in_progress';
  const isSecret = status === 'secret';

  // Press Scale Animation
  const scale = useSharedValue(1);
  const animatedScaleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      onPressIn={() => {
        scale.value = withSpring(0.96);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }}
      onPressOut={() => {
        scale.value = withSpring(1);
      }}
      onPress={onPress}
      style={[
        styles.badgeCard,
        isUnlocked && styles.badgeCardUnlocked,
        !isUnlocked && styles.badgeCardLocked,
      ]}
    >
      <Animated.View
        style={[animatedScaleStyle, { flexDirection: 'row', alignItems: 'center', width: '100%' }]}
      >
        {/* Left Column: Medal & Glows */}
        <View style={styles.badgeLeft}>
          <AchievementBadge
            rarity={definition.rarity}
            category={definition.category}
            bannerText={getBannerText(definition.id)}
            status={status}
            size={52}
          />
        </View>

        {/* Center Column: Text & Progress Bar */}
        <View style={styles.badgeCenter}>
          <Text style={[styles.badgeTitle, fontsLoaded && styles.fontJakartaBold]}>
            {isSecret ? 'Secret Milestone' : definition.title}
          </Text>
          <Text numberOfLines={2} style={[styles.badgeDesc, fontsLoaded && styles.fontJakarta]}>
            {isSecret ? 'Continue your adventure to unlock...' : definition.description}
          </Text>
          {isProgress && (
            <View
              style={{
                marginTop: 8,
                width: '100%',
                height: 4,
                backgroundColor: '#0B0D0E',
                borderRadius: 2,
                overflow: 'hidden',
              }}
            >
              <View
                style={{
                  width: `${percentage}%`,
                  height: '100%',
                  backgroundColor: '#10B981',
                  borderRadius: 2,
                }}
              />
            </View>
          )}
        </View>

        {/* Right Column: Status & Reward */}
        <View style={styles.badgeRight}>
          {isUnlocked ? (
            <Text
              style={[
                styles.badgeStatusText,
                { color: '#10B981' },
                fontsLoaded && styles.fontJakartaBold,
              ]}
            >
              Unlocked
            </Text>
          ) : isProgress ? (
            <Text
              style={[
                styles.badgeStatusText,
                { color: '#3B82F6' },
                fontsLoaded && styles.fontJakartaBold,
              ]}
            >
              {percentage}%
            </Text>
          ) : (
            <Text
              style={[
                styles.badgeStatusText,
                { color: '#64748B' },
                fontsLoaded && styles.fontJakartaBold,
              ]}
            >
              Locked
            </Text>
          )}
          <Text style={[styles.badgeXP, fontsLoaded && styles.fontJakartaBold]}>
            +{definition.xpReward} XP
          </Text>
        </View>
      </Animated.View>
    </Pressable>
  );
}

// --- SECTION 6: DETAILED SPECIFICATIONS BOTTOM SHEET ---
interface DetailSheetProps {
  item: AchievementItem | null;
  onClose: () => void;
}

export function AchievementDetailSheet({
  item,
  onClose,
}: DetailSheetProps): React.ReactElement | null {
  const [fontsLoaded] = useAppFonts();

  if (!item) return null;

  const { definition, status, currentProgress, percentage, unlockedAt } = item;
  const isUnlocked = status === 'unlocked';
  const isSecret = status === 'secret';

  return (
    <Pressable style={styles.sheetBackdrop} onPress={onClose}>
      <Pressable style={styles.sheetContainer} pointerEvents="box-none">
        <View style={styles.sheetHandle} />

        <View style={styles.sheetHeader}>
          <View
            style={{
              width: 72,
              height: 72,
              borderRadius: 36,
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 12,
            }}
          >
            <AchievementBadge
              rarity={definition.rarity}
              category={definition.category}
              bannerText={getBannerText(definition.id)}
              status={status}
              size={72}
            />
          </View>

          <Text style={[styles.sheetTitle, fontsLoaded && styles.fontJakartaBold]}>
            {isSecret ? 'Secret Milestone Achievement' : definition.title}
          </Text>
          <Text style={[styles.sheetDescription, fontsLoaded && styles.fontJakarta]}>
            {isSecret
              ? 'This milestone is hidden. Keep exploring and completing camp quests to unlock this mysterious award.'
              : definition.description}
          </Text>
        </View>

        {/* Specifications Grid */}
        <View style={styles.sheetMetaGrid}>
          {/* 1. Category */}
          <View style={styles.sheetMetaItem}>
            <Text style={[styles.sheetMetaLabel, fontsLoaded && styles.fontJakarta]}>CATEGORY</Text>
            <Text style={[styles.sheetMetaValue, fontsLoaded && styles.fontJakartaBold]}>
              {definition.category}
            </Text>
          </View>

          {/* 2. Rarity */}
          <View style={styles.sheetMetaItem}>
            <Text style={[styles.sheetMetaLabel, fontsLoaded && styles.fontJakarta]}>RARITY</Text>
            <Text
              style={[
                styles.sheetMetaValue,
                { color: definition.rarity === 'Legendary' ? '#F59E0B' : '#10B981' },
                fontsLoaded && styles.fontJakartaBold,
              ]}
            >
              {definition.rarity}
            </Text>
          </View>

          {/* 3. XP Reward */}
          <View style={styles.sheetMetaItem}>
            <Text style={[styles.sheetMetaLabel, fontsLoaded && styles.fontJakarta]}>
              REWARD XP
            </Text>
            <Text style={[styles.sheetMetaValue, fontsLoaded && styles.fontJakartaBold]}>
              +{definition.xpReward} XP
            </Text>
          </View>

          {/* 4. Coins Reward */}
          <View style={styles.sheetMetaItem}>
            <Text style={[styles.sheetMetaLabel, fontsLoaded && styles.fontJakarta]}>
              REWARD COINS
            </Text>
            <Text
              style={[
                styles.sheetMetaValue,
                { color: '#F59E0B' },
                fontsLoaded && styles.fontJakartaBold,
              ]}
            >
              +{definition.coinReward} Coins
            </Text>
          </View>

          {/* 5. Requirements Progress */}
          <View style={[styles.sheetMetaItem, { width: '100%' }]}>
            <Text style={[styles.sheetMetaLabel, fontsLoaded && styles.fontJakarta]}>
              REQUIREMENTS
            </Text>
            <Text
              style={[
                styles.sheetMetaValue,
                { color: '#CBD5E1', fontSize: 12 },
                fontsLoaded && styles.fontJakarta,
              ]}
            >
              {isSecret ? 'Unknown requirements...' : definition.conditionDescription}
            </Text>

            {!isUnlocked && !isSecret && (
              <View style={{ marginTop: 8 }}>
                <View
                  style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}
                >
                  <Text style={{ fontSize: 10, color: '#94A3B8' }}>Progress</Text>
                  <Text style={{ fontSize: 10, color: '#10B981', fontWeight: 'bold' }}>
                    {currentProgress} / {definition.targetCount} ({percentage}%)
                  </Text>
                </View>
                <View
                  style={{
                    height: 6,
                    backgroundColor: '#0B0D0E',
                    borderRadius: 3,
                    overflow: 'hidden',
                  }}
                >
                  <View
                    style={{
                      width: `${percentage}%`,
                      height: '100%',
                      backgroundColor: '#10B981',
                      borderRadius: 3,
                    }}
                  />
                </View>
              </View>
            )}
          </View>

          {/* 6. Perk */}
          {definition.perk && (
            <View
              style={[
                styles.sheetMetaItem,
                { width: '100%', borderColor: 'rgba(245, 158, 11, 0.4)' },
              ]}
            >
              <Text
                style={[
                  styles.sheetMetaLabel,
                  { color: '#F59E0B' },
                  fontsLoaded && styles.fontJakarta,
                ]}
              >
                PERK UNLOCKED
              </Text>
              <Text
                style={[
                  styles.sheetMetaValue,
                  { color: '#F8FAFC' },
                  fontsLoaded && styles.fontJakartaBold,
                ]}
              >
                ✨ {definition.perk}
              </Text>
            </View>
          )}

          {/* 7. Unlocked Date */}
          {isUnlocked && unlockedAt && (
            <View style={[styles.sheetMetaItem, { width: '100%' }]}>
              <Text style={[styles.sheetMetaLabel, fontsLoaded && styles.fontJakarta]}>
                EARNED AT
              </Text>
              <Text
                style={[
                  styles.sheetMetaValue,
                  { color: '#10B981' },
                  fontsLoaded && styles.fontJakartaBold,
                ]}
              >
                Unlocked on {unlockedAt}
              </Text>
            </View>
          )}
        </View>

        {/* Close Button */}
        <Pressable
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onClose();
          }}
          style={styles.sheetCloseButton}
        >
          <Text style={[styles.sheetCloseText, fontsLoaded && styles.fontJakartaBold]}>
            Close Specifications
          </Text>
        </Pressable>
      </Pressable>
    </Pressable>
  );
}
