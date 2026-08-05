import React, { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import Animated, {
  FadeInDown,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';

import { useAppFonts } from '@/core/theme/font-loader';
import { ClockIcon } from '@/shared/icons/clock-icon';
import { FireIcon } from '@/shared/icons/fire-icon';

import type { JourneyStats, MilestoneNodeData, TimelineEvent } from '../hooks/use-journey-data';
import { styles } from './journey.styles';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

// --- UTILITY: SMOOTH COUNT-UP TIMER HOOK ---
export function useCountUp(target: number, duration: number = 1200): number {
  const [count, setCount] = useState(0);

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

// --- SECTION 1: JOURNEY HERO ---
interface JourneyHeroProps {
  level: number;
  currentXP: number;
  targetXP: number;
  completionPercentage: number;
  chapterTitle: string;
}

export function JourneyHero({
  level,
  currentXP,
  targetXP,
  completionPercentage,
  chapterTitle,
}: JourneyHeroProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  const xpRatio = targetXP > 0 ? Math.min(currentXP / targetXP, 1) : 0;
  const progressPercent = Math.round(xpRatio * 100);

  // Animated Count-Up for XP and Percent
  const animatedXP = useCountUp(currentXP, 1500);
  const animatedPercent = useCountUp(progressPercent, 1500);

  // Float Animation for Spirit Guide avatar
  const floatY = useSharedValue(0);
  useEffect(() => {
    floatY.value = withRepeat(
      withSequence(withTiming(-4, { duration: 1600 }), withTiming(4, { duration: 1600 })),
      -1,
      true,
    );
  }, [floatY]);

  const floatStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value }],
  }));

  // Reanimated circular ring progress value
  const progressVal = useSharedValue(0);
  useEffect(() => {
    progressVal.value = withTiming(completionPercentage, { duration: 1500 });
  }, [completionPercentage, progressVal]);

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
            Level {level}
          </Text>
          <Text style={[styles.heroSubtitle, fontsLoaded && styles.fontJakarta]}>
            Explore the path ahead.
          </Text>
        </View>

        {/* Floating guide avatar medallion & Progress circle */}
        <Animated.View style={[floatStyle, { flexDirection: 'row', alignItems: 'center', gap: 8 }]}>
          <Svg width={40} height={40} viewBox="0 0 40 40">
            <Circle
              cx="20"
              cy="20"
              r={radius}
              stroke="#252B32"
              strokeWidth="2.5"
              fill="transparent"
            />
            <AnimatedCircle
              cx="20"
              cy="20"
              r={radius}
              stroke="#10B981"
              strokeWidth="2.5"
              fill="transparent"
              strokeDasharray={`${circumference} ${circumference}`}
              animatedProps={animatedProps}
              strokeLinecap="round"
            />
          </Svg>
          <View style={styles.chapterBadge}>
            <Text style={[styles.chapterBadgeText, fontsLoaded && styles.fontJakartaBold]}>
              {chapterTitle.split(':')[0]}
            </Text>
          </View>
        </Animated.View>
      </View>

      <View style={styles.xpLabelRow}>
        <Text style={[styles.xpLabelText, fontsLoaded && styles.fontJakarta]}>
          {animatedXP} / {targetXP} XP
        </Text>
        <Text style={[styles.percentBadgeText, fontsLoaded && styles.fontJakartaBold]}>
          {animatedPercent}%
        </Text>
      </View>

      <View style={styles.progressBarTrack}>
        <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
      </View>
    </View>
  );
}

// --- SECTION 2: JOURNEY PATH & NODES ---
interface JourneyNodeProps {
  node: MilestoneNodeData;
}

export function JourneyNode({ node }: JourneyNodeProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const { title, subtitle, status } = node;

  const isCompleted = status === 'completed';
  const isCurrent = status === 'current';
  const isLocked = status === 'locked';

  // Node scale spring offset
  const scale = useSharedValue(1);

  // Pulse & Breathing loop animations
  const pulseScale = useSharedValue(1);
  const pulseOpacity = useSharedValue(0.4);
  const orbitalRotation = useSharedValue(0);

  useEffect(() => {
    if (isCurrent) {
      pulseScale.value = withRepeat(
        withSequence(withTiming(1.4, { duration: 1100 }), withTiming(1, { duration: 1100 })),
        -1,
        true,
      );
      pulseOpacity.value = withRepeat(
        withSequence(withTiming(0, { duration: 1100 }), withTiming(0.4, { duration: 1100 })),
        -1,
        true,
      );
      orbitalRotation.value = withRepeat(withTiming(360, { duration: 9000 }), -1, false);
    } else if (isCompleted) {
      // Soft breathing scale animation
      pulseScale.value = withRepeat(
        withSequence(withTiming(1.05, { duration: 2500 }), withTiming(1, { duration: 2500 })),
        -1,
        true,
      );
    }
  }, [isCurrent, isCompleted, pulseScale, pulseOpacity, orbitalRotation]);

  const animatedPulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
    opacity: isCurrent ? pulseOpacity.value : 0.6,
  }));

  const orbitalStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${orbitalRotation.value}deg` }],
  }));

  const scaleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  // Handle micro-interaction tap on nodes
  const handlePressIn = () => {
    scale.value = withSpring(0.96, { damping: 10 });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 12 });
  };

  return (
    <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut}>
      <View style={styles.nodeRow}>
        {/* Visual indicators */}
        <View style={styles.nodeIndicatorWrapper}>
          {isCurrent && <Animated.View style={[styles.orbitalRing, orbitalStyle]} />}

          {/* Breathing/pulsing background glow circle */}
          {(isCurrent || isCompleted) && (
            <Animated.View
              style={[
                {
                  position: 'absolute',
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: isCurrent
                    ? 'rgba(16, 185, 129, 0.4)'
                    : 'rgba(16, 185, 129, 0.15)',
                  zIndex: 1,
                },
                animatedPulseStyle,
              ]}
            />
          )}

          <View
            style={[
              styles.nodeRing,
              isCompleted && styles.nodeRingCompleted,
              isCurrent && styles.nodeRingCurrent,
              { zIndex: 2 },
            ]}
          >
            {isCompleted ? (
              <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M20 6L9 17l-5-5"
                  stroke="#0F1216"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            ) : (
              <View
                style={[
                  styles.nodeDot,
                  isCompleted && styles.nodeDotCompleted,
                  isCurrent && styles.nodeDotCurrent,
                ]}
              />
            )}
          </View>
        </View>

        {/* Content Box with scale animation */}
        <Animated.View
          style={[
            styles.nodeContent,
            isCurrent && styles.nodeContentCurrent,
            isLocked && styles.nodeContentLocked,
            scaleStyle,
          ]}
        >
          <Text style={[styles.nodeTitle, fontsLoaded && styles.fontJakartaBold]}>{title}</Text>
          <Text style={[styles.nodeSubtitle, fontsLoaded && styles.fontJakarta]}>{subtitle}</Text>
        </Animated.View>
      </View>
    </Pressable>
  );
}

interface JourneyPathProps {
  milestones: MilestoneNodeData[];
}

export function JourneyPath({ milestones }: JourneyPathProps): React.ReactElement {
  const completedCount = milestones.filter((m) => m.status === 'completed').length;
  const progressRatio = milestones.length > 1 ? completedCount / (milestones.length - 1) : 0;
  const linePercent = Math.min(Math.round(progressRatio * 100), 100);

  return (
    <View style={styles.pathContainer}>
      {/* Background track line */}
      <View style={styles.pathLine} />

      {/* Progressive drawing colored line overlay */}
      <View
        style={[
          styles.pathLine,
          styles.pathLineCompleted,
          { height: `${linePercent}%`, bottom: undefined },
        ]}
      />

      {milestones.map((node, index) => (
        <Animated.View
          key={node.id}
          entering={FadeInDown.delay(index * 120).duration(400)}
          style={{ zIndex: 10 }}
        >
          <JourneyNode node={node} />
        </Animated.View>
      ))}
    </View>
  );
}

// --- SECTION 3: CURRENT CHAPTER CARD ---
interface CurrentChapterCardProps {
  title: string;
  description: string;
  completionPercentage: number;
  objectives: string[];
  nextMilestone: string;
}

export function CurrentChapterCard({
  title,
  description,
  completionPercentage,
  objectives,
  nextMilestone,
}: CurrentChapterCardProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  // Animating scale spring on card press
  const cardScale = useSharedValue(1);
  const pressStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cardScale.value }],
  }));

  // Reanimated progress ring values
  const currentProgress = useSharedValue(0);
  useEffect(() => {
    currentProgress.value = withTiming(completionPercentage, { duration: 1500 });
  }, [completionPercentage, currentProgress]);

  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const progressProps = useAnimatedProps(() => {
    return {
      strokeDashoffset: circumference - (circumference * currentProgress.value) / 100,
    };
  });

  return (
    <Pressable
      onPressIn={() => {
        cardScale.value = withSpring(0.98);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }}
      onPressOut={() => {
        cardScale.value = withSpring(1);
      }}
    >
      <Animated.View style={[styles.chapterCard, pressStyle]}>
        {/* Soft Background Gradient Effect */}
        <View
          style={[
            styles.gradientOverlay,
            { backgroundColor: 'rgba(16, 185, 129, 0.05)', borderRadius: 24 },
          ]}
        />

        <View
          style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <View style={{ flex: 1, marginRight: 16 }}>
            <Text style={[styles.sectionTitle, fontsLoaded && styles.fontJakartaBold]}>
              {title}
            </Text>
            <Text
              style={[
                styles.sectionSubtitle,
                fontsLoaded && styles.fontJakarta,
                { lineHeight: 18, marginTop: 4 },
              ]}
            >
              {description}
            </Text>
          </View>

          {/* Large Circular Progress Ring */}
          <Svg width={60} height={60} viewBox="0 0 60 60">
            <Circle
              cx="30"
              cy="30"
              r={radius}
              stroke="#252B32"
              strokeWidth="4"
              fill="transparent"
            />
            <AnimatedCircle
              cx="30"
              cy="30"
              r={radius}
              stroke="#10B981"
              strokeWidth="4"
              fill="transparent"
              strokeDasharray={`${circumference} ${circumference}`}
              animatedProps={progressProps}
              strokeLinecap="round"
            />
          </Svg>
        </View>

        {/* Objectives Checklist */}
        <View style={{ marginVertical: 14 }}>
          {objectives.map((obj, i) => {
            const isObjDone = completionPercentage > (i + 1) * 25;
            return (
              <View key={i} style={styles.objectiveRow}>
                <View style={[styles.objectiveBox, isObjDone && styles.objectiveBoxCompleted]}>
                  {isObjDone && (
                    <Svg width={10} height={10} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M20 6L9 17l-5-5"
                        stroke="#10B981"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </Svg>
                  )}
                </View>
                <Text
                  style={[
                    styles.objectiveText,
                    isObjDone && styles.objectiveTextCompleted,
                    fontsLoaded && styles.fontJakarta,
                  ]}
                >
                  {obj}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Next Milestone Box */}
        <View
          style={{
            borderTopWidth: 1,
            borderColor: '#252B32',
            paddingTop: 14,
            marginTop: 4,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <View>
            <Text
              style={[
                styles.nodeSubtitle,
                fontsLoaded && styles.fontJakarta,
                { textTransform: 'uppercase', letterSpacing: 0.5 },
              ]}
            >
              Next Milestone
            </Text>
            <Text
              style={[
                styles.timelineEventTitle,
                fontsLoaded && styles.fontJakartaBold,
                { color: '#10B981', marginTop: 2 },
              ]}
            >
              {nextMilestone}
            </Text>
          </View>
        </View>
      </Animated.View>
    </Pressable>
  );
}

// --- SECTION 4: JOURNEY TIMELINE ---
interface JourneyTimelineProps {
  events: TimelineEvent[];
}

export function JourneyTimeline({ events }: JourneyTimelineProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  return (
    <View style={styles.timelineCard}>
      <Text
        style={[styles.sectionTitle, fontsLoaded && styles.fontJakartaBold, { marginBottom: 14 }]}
      >
        Adventure Timeline
      </Text>

      {events.map((event, index) => {
        const isQuest = event.type === 'quest';
        const isAchievement = event.type === 'achievement';

        return (
          <Animated.View
            key={event.id}
            entering={FadeInDown.delay(index * 100).duration(400)}
            style={styles.timelineEvent}
          >
            {/* Timestamp date column */}
            <View style={styles.timelineLeft}>
              <Text style={[styles.timelineDate, fontsLoaded && styles.fontJakartaBold]}>
                {event.date}
              </Text>
            </View>

            {/* Path connector line */}
            <View style={styles.timelineCenter}>
              {index < events.length - 1 && <View style={styles.timelineLine} />}
              <View
                style={[
                  styles.timelineDot,
                  isQuest && styles.timelineDotQuest,
                  isAchievement && styles.timelineDotAchievement,
                ]}
              />
            </View>

            {/* Info details */}
            <View style={styles.timelineRight}>
              <Text style={[styles.timelineEventTitle, fontsLoaded && styles.fontJakartaBold]}>
                {event.title}
              </Text>
              <Text style={[styles.timelineEventDesc, fontsLoaded && styles.fontJakarta]}>
                {event.description}
              </Text>
            </View>
          </Animated.View>
        );
      })}
    </View>
  );
}

// --- SECTION 5: JOURNEY STATISTICS GRID ---
interface StatisticCardProps {
  value: number;
  label: string;
  icon: React.ReactNode;
}

export function StatisticCard({ value, label, icon }: StatisticCardProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const animatedValue = useCountUp(value, 1500);

  return (
    <View style={styles.statCard}>
      <View style={styles.statHeader}>
        <View style={styles.statIconBox}>{icon}</View>
      </View>
      <Text style={[styles.statValue, fontsLoaded && styles.fontJakartaBold]}>{animatedValue}</Text>
      <Text style={[styles.statLabel, fontsLoaded && styles.fontJakarta]}>{label}</Text>
    </View>
  );
}

interface JourneyStatsGridProps {
  stats: JourneyStats;
}

export function JourneyStatsGrid({ stats }: JourneyStatsGridProps): React.ReactElement {
  return (
    <View style={styles.statsGrid}>
      {/* 1. Total XP Card */}
      <StatisticCard
        value={stats.totalXP}
        label="Total XP Earned"
        icon={
          <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
            <Path
              d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
              stroke="#10B981"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        }
      />

      {/* 2. Quests Completed Card */}
      <StatisticCard
        value={stats.questsCompleted}
        label="Quests Completed"
        icon={
          <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
            <Path
              d="M22 11.08V12a10 10 0 1 1-5.93-9.14"
              stroke="#A78BFA"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Path
              d="M22 4L12 14.01l-3-3"
              stroke="#A78BFA"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        }
      />

      {/* 3. Coins Earned Card */}
      <StatisticCard
        value={stats.coinsEarned}
        label="Coins Gathered"
        icon={
          <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
            <Circle cx="12" cy="12" r="8" stroke="#F59E0B" strokeWidth="2" />
            <Path d="M12 8v8M9 12h6" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
          </Svg>
        }
      />

      {/* 4. Active Streak Card */}
      <StatisticCard
        value={stats.currentStreak}
        label="Streak Count (Days)"
        icon={<FireIcon size={16} color="#EF4444" />}
      />

      {/* 5. Longest Streak Card */}
      <StatisticCard
        value={stats.longestStreak}
        label="Best Streak (Days)"
        icon={
          <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
            <Path
              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
              stroke="#EF4444"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        }
      />

      {/* 6. Hours Invested Card */}
      <StatisticCard
        value={Math.round(stats.hoursInvested)}
        label="Hours Invested"
        icon={<ClockIcon size={16} color="#38BDF8" />}
      />
    </View>
  );
}

// --- SECTION 6: UPCOMING ADVENTURE CARD ---
interface UpcomingAdventureCardProps {
  nextChapterTitle: string;
  xpRemaining: number;
  questsEstimated: number;
}

export function UpcomingAdventureCard({
  nextChapterTitle,
  xpRemaining,
  questsEstimated,
}: UpcomingAdventureCardProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  // Animating scale spring on card press
  const destScale = useSharedValue(1);
  const destStyle = useAnimatedStyle(() => ({
    transform: [{ scale: destScale.value }],
  }));

  const handlePressIn = () => {
    destScale.value = withSpring(0.98);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handlePressOut = () => {
    destScale.value = withSpring(1);
  };

  return (
    <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut}>
      <Animated.View
        style={[styles.chapterCard, { borderColor: 'rgba(245, 158, 11, 0.35)' }, destStyle]}
      >
        <View
          style={[
            styles.gradientOverlay,
            { backgroundColor: 'rgba(245, 158, 11, 0.04)', borderRadius: 24 },
          ]}
        />

        <View style={styles.sectionHeader}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
              <Path
                d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"
                stroke="#F59E0B"
                strokeWidth="2"
              />
              <Path d="M12 6v6l4 2" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
            </Svg>
            <Text
              style={[
                styles.sectionTitle,
                { color: '#F59E0B' },
                fontsLoaded && styles.fontJakartaBold,
              ]}
            >
              Upcoming Challenge
            </Text>
          </View>
          <Text style={[styles.sectionSubtitle, fontsLoaded && styles.fontJakarta]}>
            Scale to the next zone: **{nextChapterTitle}**
          </Text>
        </View>

        <View style={{ flexDirection: 'row', gap: 20, marginTop: 8 }}>
          <View>
            <Text style={[styles.nodeSubtitle, fontsLoaded && styles.fontJakarta]}>
              XP Remaining
            </Text>
            <Text
              style={[
                styles.heroTitle,
                { fontSize: 18, color: '#F8FAFC', marginTop: 2 },
                fontsLoaded && styles.fontJakartaBold,
              ]}
            >
              {xpRemaining} XP
            </Text>
          </View>

          <View style={{ width: 1.5, backgroundColor: '#252B32' }} />

          <View>
            <Text style={[styles.nodeSubtitle, fontsLoaded && styles.fontJakarta]}>
              Est. Quests
            </Text>
            <Text
              style={[
                styles.heroTitle,
                { fontSize: 18, color: '#F8FAFC', marginTop: 2 },
                fontsLoaded && styles.fontJakartaBold,
              ]}
            >
              ~{questsEstimated} Challenges
            </Text>
          </View>
        </View>

        {/* Continue Journey animated Button */}
        <Pressable
          onPress={() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)}
          style={styles.continueButton}
        >
          <Text style={[styles.continueButtonText, fontsLoaded && styles.fontJakartaBold]}>
            ⚔️ Continue Journey
          </Text>
        </Pressable>
      </Animated.View>
    </Pressable>
  );
}
