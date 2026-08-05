import React, { useEffect } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import Animated, {
  FadeInRight,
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
import {
  BearBadge,
  DeerBadge,
  DolphinBadge,
  EagleBadge,
  FoxBadge,
  LionBadge,
  OctopusBadge,
  OwlBadge,
  TurtleBadge,
  WolfBadge,
} from '@/shared/icons/spirit-badges';

import type { CollectionProgress, RecentMilestone } from '../hooks/use-profile-data';
import { styles } from './profile.styles';

// ─── SVG Animated Circle & Pressable ──────────────────────
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// ─── useCountUp Hook ──────────────────────────────────────
function useCountUp(target: number, duration: number = 1200): number {
  const [count, setCount] = React.useState(0);

  useEffect(() => {
    let start = 0;
    const end = target;
    if (start === end) {
      setCount(end);
      return;
    }
    const totalSteps = 25;
    const stepDuration = Math.max(Math.floor(duration / totalSteps), 16);
    const increment = Math.ceil(end / totalSteps);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, stepDuration);
    return () => clearInterval(timer);
  }, [target, duration]);

  return count;
}

// ─── Spirit Badge Renderer ────────────────────────────────
function renderSpiritBadge(guide: string, size: number): React.ReactElement {
  switch (guide) {
    case 'wolf':
      return <WolfBadge size={size} />;
    case 'owl':
      return <OwlBadge size={size} />;
    case 'fox':
      return <FoxBadge size={size} />;
    case 'lion':
      return <LionBadge size={size} />;
    case 'bear':
      return <BearBadge size={size} />;
    case 'eagle':
      return <EagleBadge size={size} />;
    case 'dolphin':
      return <DolphinBadge size={size} />;
    case 'turtle':
      return <TurtleBadge size={size} />;
    case 'octopus':
      return <OctopusBadge size={size} />;
    case 'deer':
      return <DeerBadge size={size} />;
    default:
      return <WolfBadge size={size} />;
  }
}

// ─── Stat SVG Icons ───────────────────────────────────────
function StatIcon({ type }: { type: string }): React.ReactElement {
  const color = '#10B981';
  const size = 16;

  switch (type) {
    case 'xp':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" />
          <Circle cx="12" cy="12" r="4" fill={color} />
        </Svg>
      );
    case 'coins':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="12" r="10" stroke="#F59E0B" strokeWidth="2" />
          <Circle cx="12" cy="12" r="5" fill="#F59E0B" opacity={0.6} />
        </Svg>
      );
    case 'quests':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" />
          <Circle cx="8" cy="11" r="2" fill={color} />
          <Circle cx="16" cy="11" r="2" fill={color} />
        </Svg>
      );
    case 'achievements':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="10" r="8" stroke="#A78BFA" strokeWidth="2" />
          <Circle cx="12" cy="10" r="3" fill="#A78BFA" opacity={0.6} />
          <Circle cx="12" cy="21" r="2" fill="#A78BFA" opacity={0.4} />
        </Svg>
      );
    case 'streak':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="12" r="10" stroke="#F97316" strokeWidth="2" />
          <Circle cx="12" cy="8" r="3" fill="#F97316" opacity={0.7} />
        </Svg>
      );
    case 'longestStreak':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="12" r="10" stroke="#EF4444" strokeWidth="2" />
          <Circle cx="12" cy="8" r="4" fill="#EF4444" opacity={0.5} />
        </Svg>
      );
    case 'days':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="12" r="10" stroke="#3B82F6" strokeWidth="2" />
          <Circle cx="12" cy="12" r="4" fill="#3B82F6" opacity={0.6} />
        </Svg>
      );
    case 'hours':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="12" r="10" stroke="#06B6D4" strokeWidth="2" />
          <Circle cx="12" cy="12" r="3" fill="#06B6D4" opacity={0.6} />
        </Svg>
      );
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" />
        </Svg>
      );
  }
}

// ─── Insight Icons ────────────────────────────────────────
function InsightIcon(): React.ReactElement {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" stroke="#10B981" strokeWidth="2" />
      <Circle cx="12" cy="12" r="3" fill="#10B981" />
    </Svg>
  );
}

// ═══════════════════════════════════════════════════════════
// SECTION 1: Profile Hero
// ═══════════════════════════════════════════════════════════
interface ProfileHeroProps {
  name: string;
  title: string;
  level: number;
  spiritGuide: string;
  currentStreak: number;
  xpPercentage: number;
  bondLevel: number;
  currentChapter: string;
}

export function ProfileHero({
  name,
  title,
  level,
  spiritGuide,
  currentStreak,
  xpPercentage,
  bondLevel,
  currentChapter,
}: ProfileHeroProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const ringProgress = useSharedValue(0);

  const radius = 44;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    ringProgress.value = withTiming(xpPercentage / 100, { duration: 1500 });
  }, [xpPercentage, ringProgress]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - ringProgress.value),
  }));

  return (
    <View style={styles.heroContainer}>
      {/* Animated XP Ring + Avatar */}
      <View style={styles.avatarRing}>
        <Svg width={100} height={100} viewBox="0 0 100 100" style={{ position: 'absolute' }}>
          {/* Track */}
          <Circle cx="50" cy="50" r={radius} stroke="#252B32" strokeWidth="4" fill="none" />
          {/* Animated Progress */}
          <AnimatedCircle
            cx="50"
            cy="50"
            r={radius}
            stroke="#10B981"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            animatedProps={animatedProps}
            rotation={-90}
            origin="50,50"
          />
        </Svg>
        <View style={styles.avatarInner}>{renderSpiritBadge(spiritGuide, 42)}</View>
      </View>

      {/* Name & Title */}
      <Text style={[styles.heroName, fontsLoaded && styles.fontJakartaBold]}>{name}</Text>
      <Text style={[styles.heroTitle, fontsLoaded && styles.fontJakartaBold]}>
        {title.toUpperCase()}
      </Text>

      {/* Badge Row */}
      <View style={styles.heroBadgeRow}>
        <View style={styles.heroBadge}>
          <Text style={[styles.heroBadgeText, fontsLoaded && styles.fontJakartaBold]}>
            LVL {level}
          </Text>
        </View>
        <View style={[styles.heroBadge, styles.heroGoldBadge]}>
          <Text
            style={[
              styles.heroBadgeText,
              styles.heroGoldBadgeText,
              fontsLoaded && styles.fontJakartaBold,
            ]}
          >
            🔥 {currentStreak}
          </Text>
        </View>
        <View style={styles.heroBadge}>
          <Text style={[styles.heroBadgeText, fontsLoaded && styles.fontJakartaBold]}>
            BOND {bondLevel}
          </Text>
        </View>
      </View>

      {/* Chapter */}
      <Text
        style={[
          { color: '#94A3B8', fontSize: 12, fontWeight: '600', marginTop: 2 },
          fontsLoaded && styles.fontJakarta,
        ]}
      >
        {currentChapter}
      </Text>
    </View>
  );
}

// ═══════════════════════════════════════════════════════════
// SECTION 2: Player Card (Glassmorphic RPG Card with Shine)
// ═══════════════════════════════════════════════════════════
interface PlayerCardProps {
  level: number;
  title: string;
  currentChapter: string;
  spiritGuide: string;
  favoriteCategory: string;
  xpPercentage: number;
}

export function PlayerCard({
  level,
  title,
  currentChapter,
  spiritGuide,
  favoriteCategory,
  xpPercentage,
}: PlayerCardProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  // Metallic shine sweep
  const shineX = useSharedValue(-150);

  useEffect(() => {
    shineX.value = withRepeat(
      withSequence(
        withTiming(400, { duration: 2200 }),
        withDelay(4000, withTiming(-150, { duration: 0 })),
      ),
      -1,
      false,
    );
  }, [shineX]);

  const shineStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shineX.value }],
  }));

  const guideName = spiritGuide.charAt(0).toUpperCase() + spiritGuide.slice(1);

  return (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, fontsLoaded && styles.fontJakartaBold]}>
          Player Card
        </Text>
        <Text style={[styles.sectionSubtitle, fontsLoaded && styles.fontJakarta]}>
          Your RPG identity at a glance
        </Text>
      </View>

      <View style={styles.playerCard}>
        {/* Metallic Shine */}
        <Animated.View style={[styles.shineOverlay, shineStyle]} />

        {/* Top Row */}
        <View style={styles.playerCardRow}>
          <View>
            <Text style={[styles.playerCardLabel, fontsLoaded && styles.fontJakartaBold]}>
              RANK
            </Text>
            <Text style={[styles.playerCardValue, fontsLoaded && styles.fontJakartaBold]}>
              {title}
            </Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={[styles.playerCardLabel, fontsLoaded && styles.fontJakartaBold]}>
              LEVEL
            </Text>
            <Text
              style={[
                styles.playerCardValue,
                { color: '#10B981' },
                fontsLoaded && styles.fontJakartaBold,
              ]}
            >
              {level}
            </Text>
          </View>
        </View>

        <View style={styles.playerCardDivider} />

        {/* Stat Row */}
        <View style={styles.playerCardStatRow}>
          <View style={styles.playerCardStatItem}>
            <Text style={[styles.playerCardLabel, fontsLoaded && styles.fontJakartaBold]}>
              CHAPTER
            </Text>
            <Text
              style={[
                styles.playerCardValue,
                { fontSize: 12 },
                fontsLoaded && styles.fontJakartaBold,
              ]}
            >
              {currentChapter.split(':')[0]}
            </Text>
          </View>
          <View style={styles.playerCardStatItem}>
            <Text style={[styles.playerCardLabel, fontsLoaded && styles.fontJakartaBold]}>
              GUIDE
            </Text>
            <Text
              style={[
                styles.playerCardValue,
                { fontSize: 12 },
                fontsLoaded && styles.fontJakartaBold,
              ]}
            >
              {guideName}
            </Text>
          </View>
          <View style={styles.playerCardStatItem}>
            <Text style={[styles.playerCardLabel, fontsLoaded && styles.fontJakartaBold]}>
              COMPLETION
            </Text>
            <Text
              style={[
                styles.playerCardValue,
                { fontSize: 12, color: '#10B981' },
                fontsLoaded && styles.fontJakartaBold,
              ]}
            >
              {xpPercentage}%
            </Text>
          </View>
        </View>

        <View style={styles.playerCardDivider} />

        {/* Favorite Category */}
        <View
          style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <Text style={[styles.playerCardLabel, fontsLoaded && styles.fontJakartaBold]}>
            STRONGEST CATEGORY
          </Text>
          <Text
            style={[
              styles.playerCardValue,
              { fontSize: 13 },
              fontsLoaded && styles.fontJakartaBold,
            ]}
          >
            {favoriteCategory}
          </Text>
        </View>
      </View>
    </View>
  );
}

// ═══════════════════════════════════════════════════════════
// SECTION 3: Journey Progress
// ═══════════════════════════════════════════════════════════
interface JourneyProgressProps {
  currentXP: number;
  targetXP: number;
  xpPercentage: number;
  currentChapter: string;
  nextChapter: string;
}

export function JourneyProgressSection({
  currentXP,
  targetXP,
  xpPercentage,
  currentChapter,
  nextChapter,
}: JourneyProgressProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const animatedXP = useCountUp(currentXP);
  const barWidth = useSharedValue(0);

  useEffect(() => {
    barWidth.value = withTiming(xpPercentage, { duration: 1200 });
  }, [xpPercentage, barWidth]);

  const barStyle = useAnimatedStyle(() => ({
    width: `${barWidth.value}%`,
  }));

  return (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, fontsLoaded && styles.fontJakartaBold]}>
          Journey Progress
        </Text>
        <Text style={[styles.sectionSubtitle, fontsLoaded && styles.fontJakarta]}>
          Your path through Odyssey
        </Text>
      </View>

      <View style={styles.progressCard}>
        <View style={styles.progressRow}>
          <Text style={[styles.progressLabel, fontsLoaded && styles.fontJakarta]}>
            {currentChapter}
          </Text>
          <Text style={[styles.progressValue, fontsLoaded && styles.fontJakartaBold]}>
            {animatedXP} / {targetXP} XP
          </Text>
        </View>

        <View style={styles.progressBarTrack}>
          <Animated.View style={[styles.progressBarFill, barStyle]} />
        </View>

        <View style={styles.progressRow}>
          <Text style={[styles.progressLabel, fontsLoaded && styles.fontJakarta]}>
            Next: {nextChapter.split(':')[1]?.trim() ?? nextChapter}
          </Text>
          <Text style={[styles.progressValue, fontsLoaded && styles.fontJakartaBold]}>
            {xpPercentage}% Complete
          </Text>
        </View>
      </View>
    </View>
  );
}

// ═══════════════════════════════════════════════════════════
// SECTION 4: Statistics Grid
// ═══════════════════════════════════════════════════════════
interface StatsGridProps {
  totalXP: number;
  coins: number;
  questsCompleted: number;
  achievementsUnlocked: number;
  currentStreak: number;
  longestStreak: number;
  activeDays: number;
  hoursInvested: number;
}

interface StatCardEntry {
  icon: string;
  value: number;
  label: string;
  accentColor?: string;
}

export function StatisticsGrid({
  totalXP,
  coins,
  questsCompleted,
  achievementsUnlocked,
  currentStreak,
  longestStreak,
  activeDays,
  hoursInvested,
}: StatsGridProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  const statEntries: StatCardEntry[] = [
    { icon: 'xp', value: totalXP, label: 'Total XP', accentColor: '#10B981' },
    { icon: 'coins', value: coins, label: 'Coins Earned', accentColor: '#F59E0B' },
    { icon: 'quests', value: questsCompleted, label: 'Quests Done', accentColor: '#10B981' },
    {
      icon: 'achievements',
      value: achievementsUnlocked,
      label: 'Achievements',
      accentColor: '#A78BFA',
    },
    { icon: 'streak', value: currentStreak, label: 'Current Streak', accentColor: '#F97316' },
    {
      icon: 'longestStreak',
      value: longestStreak,
      label: 'Longest Streak',
      accentColor: '#EF4444',
    },
    { icon: 'days', value: activeDays, label: 'Active Days', accentColor: '#3B82F6' },
    { icon: 'hours', value: hoursInvested, label: 'Hours Invested', accentColor: '#06B6D4' },
  ];

  return (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, fontsLoaded && styles.fontJakartaBold]}>Statistics</Text>
        <Text style={[styles.sectionSubtitle, fontsLoaded && styles.fontJakarta]}>
          Your adventure in numbers
        </Text>
      </View>

      <View style={styles.statsGrid}>
        {statEntries.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </View>
    </View>
  );
}

function StatCard({ stat }: { stat: StatCardEntry }): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const animatedVal = useCountUp(stat.value);
  const scale = useSharedValue(1);

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = (): void => {
    scale.value = withSequence(withSpring(0.95, { damping: 15 }), withSpring(1, { damping: 12 }));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      style={[
        styles.statCard,
        { borderColor: stat.accentColor ? `${stat.accentColor}20` : '#252B32' },
        containerStyle,
      ]}
    >
      <View style={styles.statIconRow}>
        <View
          style={[styles.statIconBox, { backgroundColor: `${stat.accentColor ?? '#10B981'}15` }]}
        >
          <StatIcon type={stat.icon} />
        </View>
      </View>
      <Text style={[styles.statValue, fontsLoaded && styles.fontJakartaBold]}>{animatedVal}</Text>
      <Text style={[styles.statLabel, fontsLoaded && styles.fontJakarta]}>{stat.label}</Text>
    </AnimatedPressable>
  );
}

// ═══════════════════════════════════════════════════════════
// SECTION 5: Strengths / Insights
// ═══════════════════════════════════════════════════════════
interface StrengthsSectionProps {
  strengths: string[];
}

export function StrengthsSection({ strengths }: StrengthsSectionProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  if (strengths.length === 0) return <View />;

  return (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, fontsLoaded && styles.fontJakartaBold]}>
          Your Strengths
        </Text>
        <Text style={[styles.sectionSubtitle, fontsLoaded && styles.fontJakarta]}>
          Insights from your journey
        </Text>
      </View>

      <View style={{ gap: 10 }}>
        {strengths.map((s, i) => (
          <StrengthCard key={i} text={s} index={i} />
        ))}
      </View>
    </View>
  );
}

function StrengthCard({ text, index }: { text: string; index: number }): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = (): void => {
    scale.value = withSequence(withSpring(0.97, { damping: 15 }), withSpring(1, { damping: 12 }));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  return (
    <Pressable onPress={handlePress}>
      <Animated.View
        entering={FadeInRight.delay(index * 100).duration(500)}
        style={[styles.insightCard, animStyle]}
      >
        <View style={styles.insightIcon}>
          <InsightIcon />
        </View>
        <Text style={[styles.insightText, fontsLoaded && styles.fontJakarta]}>{text}</Text>
      </Animated.View>
    </Pressable>
  );
}

// ═══════════════════════════════════════════════════════════
// SECTION 6: Collections Grid (Progress Rings)
// ═══════════════════════════════════════════════════════════
interface CollectionsGridProps {
  collections: CollectionProgress[];
}

export function CollectionsGrid({ collections }: CollectionsGridProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  return (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, fontsLoaded && styles.fontJakartaBold]}>
          Collections
        </Text>
        <Text style={[styles.sectionSubtitle, fontsLoaded && styles.fontJakarta]}>
          Track your completion across Odyssey
        </Text>
      </View>

      <View style={styles.collectionsGrid}>
        {collections.map((col) => (
          <CollectionCard key={col.label} collection={col} />
        ))}
      </View>
    </View>
  );
}

function CollectionCard({ collection }: { collection: CollectionProgress }): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const ringProgress = useSharedValue(0);
  const radius = 28;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    ringProgress.value = withTiming(collection.percentage / 100, { duration: 1400 });
  }, [collection.percentage, ringProgress]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - ringProgress.value),
  }));

  const animatedPct = useCountUp(collection.percentage);

  return (
    <View style={styles.collectionCard}>
      <Svg width={70} height={70} viewBox="0 0 70 70">
        <Circle cx="35" cy="35" r={radius} stroke="#252B32" strokeWidth="4" fill="none" />
        <AnimatedCircle
          cx="35"
          cy="35"
          r={radius}
          stroke="#10B981"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          animatedProps={animatedProps}
          rotation={-90}
          origin="35,35"
        />
      </Svg>

      <Text style={[styles.collectionLabel, fontsLoaded && styles.fontJakartaBold]}>
        {collection.label}
      </Text>
      <Text style={[styles.collectionPercent, fontsLoaded && styles.fontJakartaBold]}>
        {animatedPct}% • {collection.current}/{collection.total}
      </Text>
    </View>
  );
}

// ═══════════════════════════════════════════════════════════
// SECTION 7: Recent Milestones Carousel
// ═══════════════════════════════════════════════════════════
interface RecentMilestonesProps {
  milestones: RecentMilestone[];
}

function formatRelativeDate(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  return `${Math.floor(diffDays / 30)}mo ago`;
}

export function RecentMilestonesCarousel({
  milestones,
}: RecentMilestonesProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  if (milestones.length === 0) return <View />;

  return (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, fontsLoaded && styles.fontJakartaBold]}>
          Recent Milestones
        </Text>
        <Text style={[styles.sectionSubtitle, fontsLoaded && styles.fontJakarta]}>
          Your latest accomplishments
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.milestoneScroll}
      >
        {milestones.map((m, i) => (
          <Animated.View
            key={m.id}
            entering={FadeInRight.delay(i * 80).duration(400)}
            style={styles.milestoneCard}
          >
            <Text style={[styles.milestoneType, fontsLoaded && styles.fontJakartaBold]}>
              {m.type === 'quest' ? '⚔️ QUEST' : '🏆 ACHIEVEMENT'}
            </Text>
            <Text
              style={[styles.milestoneTitle, fontsLoaded && styles.fontJakartaBold]}
              numberOfLines={2}
            >
              {m.title}
            </Text>
            <Text style={[styles.milestoneDate, fontsLoaded && styles.fontJakarta]}>
              {formatRelativeDate(m.date)}
            </Text>
          </Animated.View>
        ))}
      </ScrollView>
    </View>
  );
}

// ═══════════════════════════════════════════════════════════
// SECTION 8: Quick Actions + Account
// ═══════════════════════════════════════════════════════════
interface QuickActionsProps {
  onNavigate?: (tab: string) => void;
}

export function QuickActionsGrid({ onNavigate }: QuickActionsProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  const actions = [
    { label: 'Continue\nAdventure', icon: '⚔️', tab: 'index' },
    { label: 'View\nJourney', icon: '🗺️', tab: 'journey' },
    { label: 'Achievement\nVault', icon: '🏆', tab: 'achievements' },
    { label: 'Daily\nReflection', icon: '📖', tab: 'index' },
  ];

  return (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, fontsLoaded && styles.fontJakartaBold]}>
          Quick Actions
        </Text>
        <Text style={[styles.sectionSubtitle, fontsLoaded && styles.fontJakarta]}>
          Jump back into your adventure
        </Text>
      </View>

      <View style={styles.actionsGrid}>
        {actions.map((action) => (
          <ActionCard
            key={action.label}
            label={action.label}
            icon={action.icon}
            onPress={() => onNavigate?.(action.tab)}
          />
        ))}
      </View>
    </View>
  );
}

function ActionCard({
  label,
  icon,
  onPress,
}: {
  label: string;
  icon: string;
  onPress: () => void;
}): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = (): void => {
    scale.value = withSequence(withSpring(0.93, { damping: 15 }), withSpring(1, { damping: 12 }));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  return (
    <AnimatedPressable onPress={handlePress} style={[styles.actionCard, animStyle]}>
      <View style={styles.actionIcon}>
        <Text style={{ fontSize: 20 }}>{icon}</Text>
      </View>
      <Text style={[styles.actionLabel, fontsLoaded && styles.fontJakartaBold]} numberOfLines={2}>
        {label}
      </Text>
    </AnimatedPressable>
  );
}

// ─── Account Section ──────────────────────────────────────
interface AccountSectionProps {
  email: string;
  joinDate: string;
  onSignOut: () => void;
}

export function AccountSection({
  email,
  joinDate,
  onSignOut,
}: AccountSectionProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  const formattedDate = new Date(joinDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, fontsLoaded && styles.fontJakartaBold]}>Account</Text>
      </View>

      <View style={styles.accountCard}>
        <View style={styles.accountRow}>
          <Text style={[styles.accountLabel, fontsLoaded && styles.fontJakarta]}>Email</Text>
          <Text
            style={[styles.accountValue, fontsLoaded && styles.fontJakartaBold]}
            numberOfLines={1}
          >
            {email || 'Not set'}
          </Text>
        </View>

        <View style={{ height: 1, backgroundColor: '#252B32' }} />

        <View style={styles.accountRow}>
          <Text style={[styles.accountLabel, fontsLoaded && styles.fontJakarta]}>Member Since</Text>
          <Text style={[styles.accountValue, fontsLoaded && styles.fontJakartaBold]}>
            {formattedDate}
          </Text>
        </View>

        <View style={{ height: 1, backgroundColor: '#252B32' }} />

        <Pressable style={styles.signOutButton} onPress={onSignOut}>
          <Text style={[styles.signOutText, fontsLoaded && styles.fontJakartaBold]}>Sign Out</Text>
        </Pressable>
      </View>
    </View>
  );
}
