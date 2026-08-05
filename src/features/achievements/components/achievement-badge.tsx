import React, { useEffect } from 'react';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, {
  Circle,
  Defs,
  G,
  Path,
  Polygon,
  RadialGradient,
  Rect,
  Stop,
  Text as SvgText,
} from 'react-native-svg';

import type { CategoryType, RarityType } from '../hooks/use-achievement-vault';

interface AchievementBadgeProps {
  rarity: RarityType;
  category: CategoryType;
  bannerText: string;
  status: 'unlocked' | 'in_progress' | 'locked' | 'secret';
  size?: number;
}

export function AchievementBadge({
  rarity,
  category,
  bannerText,
  status,
  size = 72,
}: AchievementBadgeProps): React.ReactElement {
  const isUnlocked = status === 'unlocked';
  const isProgress = status === 'in_progress';
  const isSecret = status === 'secret';

  // Float animation shared value
  const floatY = useSharedValue(0);
  const rotateAngle = useSharedValue(0);

  useEffect(() => {
    if (isUnlocked) {
      floatY.value = withRepeat(
        withSequence(withTiming(-2.5, { duration: 2000 }), withTiming(2.5, { duration: 2000 })),
        -1,
        true,
      );
      if (rarity === 'Mythic' || rarity === 'Legendary') {
        rotateAngle.value = withRepeat(
          withSequence(withTiming(1.5, { duration: 3000 }), withTiming(-1.5, { duration: 3000 })),
          -1,
          true,
        );
      }
    }
  }, [isUnlocked, rarity, floatY, rotateAngle]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value }, { rotate: `${rotateAngle.value}deg` }],
  }));

  const glowId = `glow_${rarity}_${category}_${status}`;

  // Color Definitions
  const colors = {
    Common: { stroke: '#475569', fill: '#1E293B', accent: '#64748B' },
    Rare: { stroke: '#3B82F6', fill: '#1E3A8A', accent: '#60A5FA' },
    Epic: { stroke: '#8B5CF6', fill: '#3B0764', accent: '#A78BFA' },
    Legendary: { stroke: '#F59E0B', fill: '#451A03', accent: '#FCD34D' },
    Mythic: { stroke: '#10B981', fill: '#064E3B', accent: '#34D399' },
  };

  const currentColors = colors[rarity];

  // Render Layer 1 & 2: Rarity Frames & Ornaments
  const renderFrameAndOrnaments = () => {
    switch (rarity) {
      case 'Common':
        // Iron/Stone: Simple circular frame with rivets
        return (
          <G>
            <Circle cx="60" cy="60" r="44" stroke="#475569" strokeWidth="4" fill="#1E293B" />
            <Circle cx="60" cy="60" r="38" stroke="#334155" strokeWidth="1" fill="none" />
            {/* Rivets */}
            <Circle cx="60" cy="22" r="2" fill="#94A3B8" />
            <Circle cx="60" cy="98" r="2" fill="#94A3B8" />
            <Circle cx="22" cy="60" r="2" fill="#94A3B8" />
            <Circle cx="98" cy="60" r="2" fill="#94A3B8" />
          </G>
        );
      case 'Rare':
        // Silver/Blue: Octagon border with gems
        return (
          <G>
            {/* Octagonal Frame */}
            <Polygon
              points="60,16 91,29 104,60 91,91 60,104 29,91 16,60 29,29"
              stroke="#3B82F6"
              strokeWidth="4.5"
              fill="#0F172A"
            />
            {/* Inner Ring */}
            <Circle
              cx="60"
              cy="60"
              r="32"
              stroke="rgba(59, 130, 246, 0.3)"
              strokeWidth="1.5"
              fill="none"
            />
            {/* Gems */}
            <Circle cx="60" cy="18" r="3.5" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="1" />
            <Circle cx="60" cy="102" r="3.5" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="1" />
            <Circle cx="18" cy="60" r="3.5" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="1" />
            <Circle cx="102" cy="60" r="3.5" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="1" />
          </G>
        );
      case 'Epic':
        // Purple crystal: Shield-shaped frame with ornate wings
        return (
          <G>
            {/* Ornate Wings */}
            <Path
              d="M18,48 Q8,35 6,60 Q8,85 18,72 M102,48 Q112,35 114,60 Q112,85 102,72"
              stroke="#8B5CF6"
              strokeWidth="2.5"
              fill="rgba(139, 92, 246, 0.15)"
            />
            {/* Shield Frame */}
            <Path
              d="M30,30 Q60,20 90,30 L90,65 Q90,95 60,108 Q30,95 30,65 Z"
              stroke="#A78BFA"
              strokeWidth="4"
              fill="#3B0764"
            />
            {/* Diamond Corner Accents */}
            <Polygon points="60,24 64,28 60,32 56,28" fill="#F472B6" />
          </G>
        );
      case 'Legendary':
        // Gold: Ornate circular crest with laurels/wings
        return (
          <G>
            {/* Laurels/Wings background */}
            <Path
              d="M20,60 C12,40 10,25 28,25 C34,25 38,32 40,40 M100,60 C108,40 110,25 92,25 C86,25 82,32 80,40"
              stroke="#F59E0B"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />
            {/* Inner Gold Circle Frame */}
            <Circle cx="60" cy="60" r="44" stroke="#F59E0B" strokeWidth="5.5" fill="#451A03" />
            <Circle cx="60" cy="60" r="38" stroke="#FDE047" strokeWidth="1.5" fill="none" />
            {/* Runic engravings */}
            <Path
              d="M50,22 L52,26 M70,22 L68,26 M22,50 L26,52 M98,50 L94,52"
              stroke="#FCD34D"
              strokeWidth="1"
            />
          </G>
        );
      case 'Mythic':
        // Emerald + Gold: Hexagonal runic seal with orbiting sparks
        return (
          <G>
            {/* Star background aura */}
            <Path
              d="M60,10 L72,36 L98,36 L78,54 L88,80 L60,64 L32,80 L42,54 L22,36 L48,36 Z"
              fill="none"
              stroke="rgba(16, 185, 129, 0.4)"
              strokeWidth="2"
            />
            {/* Hexagon Frame */}
            <Polygon
              points="60,14 100,36 100,84 60,106 20,84 20,36"
              stroke="#10B981"
              strokeWidth="6"
              fill="#064E3B"
            />
            {/* Gold highlights */}
            <Polygon
              points="60,20 94,39 94,81 60,100 26,81 26,39"
              stroke="#F59E0B"
              strokeWidth="2.0"
              fill="none"
            />
          </G>
        );
    }
  };

  // Render Layer 3: Center Emblem based on category
  const renderEmblem = () => {
    if (isSecret) {
      // Hidden question mark
      return (
        <G>
          <Circle cx="60" cy="60" r="16" fill="rgba(255, 255, 255, 0.05)" />
          <SvgText x="60" y="68" fontSize="26" fontWeight="bold" fill="#475569" textAnchor="middle">
            ?
          </SvgText>
        </G>
      );
    }

    const strokeColor = isUnlocked ? currentColors.accent : '#64748B';
    const fillColor = isUnlocked ? 'rgba(255, 255, 255, 0.05)' : 'none';

    switch (category) {
      case 'Explorer':
        // Compass Symbol
        return (
          <G>
            <Circle
              cx="60"
              cy="60"
              r="15"
              stroke={strokeColor}
              strokeWidth="2.5"
              fill={fillColor}
            />
            <Path
              d="M60,49 L64,60 L60,71 L56,60 Z"
              fill="#EF4444"
              stroke="#EF4444"
              strokeWidth="1"
            />
            <Circle cx="60" cy="60" r="2" fill="#F8FAFC" />
          </G>
        );
      case 'Adventure':
        // Crossed Swords
        return (
          <G>
            <Path
              d="M44,76 L76,44 M48,80 L52,76 M68,48 L72,52 M42,78 L46,74"
              stroke={strokeColor}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <Path
              d="M76,76 L44,44 M72,80 L68,76 M52,48 L48,52 M78,78 L74,74"
              stroke={strokeColor}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </G>
        );
      case 'Milestones':
        // Ornate Star
        return (
          <G>
            <Path
              d="M60,42 L64,54 L76,54 L66,62 L70,74 L60,66 L50,74 L54,62 L44,54 L56,54 Z"
              fill={isUnlocked ? strokeColor : 'none'}
              stroke={strokeColor}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </G>
        );
      case 'Streaks':
        // Flame
        return (
          <G>
            <Path
              d="M60,40 C65,48 72,52 72,62 C72,69 66,74 60,74 C54,74 48,69 48,62 C48,50 56,46 60,40 Z"
              fill={isUnlocked ? '#EF4444' : 'none'}
              stroke={isUnlocked ? '#EF4444' : strokeColor}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <Path
              d="M60,48 C62,54 66,56 66,62 C66,66 63,69 60,69 C57,69 54,66 54,62 C54,54 58,52 60,48 Z"
              fill={isUnlocked ? '#F59E0B' : 'none'}
            />
          </G>
        );
      case 'Mindfulness':
        // Lotus
        return (
          <G>
            {/* Center petal */}
            <Path
              d="M60,44 Q63,56 60,72 Q57,56 60,44 Z"
              fill={fillColor}
              stroke={strokeColor}
              strokeWidth="2.5"
            />
            {/* Side petals */}
            <Path
              d="M60,54 Q72,50 72,64 Q68,72 60,72"
              fill="none"
              stroke={strokeColor}
              strokeWidth="2.5"
            />
            <Path
              d="M60,54 Q48,50 48,64 Q52,72 60,72"
              fill="none"
              stroke={strokeColor}
              strokeWidth="2.5"
            />
            {/* Bottom stones base */}
            <Path d="M44,73 Q60,71 76,73" fill="none" stroke={strokeColor} strokeWidth="2.5" />
          </G>
        );
      case 'Secret':
      default:
        // Locked Key Seal
        return (
          <G>
            <Circle cx="60" cy="60" r="16" fill="none" stroke={strokeColor} strokeWidth="2.5" />
            <Path
              d="M54,60 C54,55 66,55 66,60 L60,72 Z"
              fill="none"
              stroke={strokeColor}
              strokeWidth="2.5"
            />
          </G>
        );
    }
  };

  // Render Layer 4: Ribbon Banner (Bottom Milestone Target Label)
  const renderRibbon = () => {
    if (!bannerText) return null;

    let bannerBg = '#475569';
    let bannerTextCol = '#F8FAFC';

    if (rarity === 'Legendary') {
      bannerBg = '#F59E0B';
      bannerTextCol = '#0F1216';
    } else if (rarity === 'Mythic') {
      bannerBg = '#10B981';
      bannerTextCol = '#0F1216';
    } else if (rarity === 'Rare') {
      bannerBg = '#3B82F6';
    } else if (rarity === 'Epic') {
      bannerBg = '#8B5CF6';
    }

    const currentBannerBg = isUnlocked ? bannerBg : '#334155';
    const currentBannerTextCol = isUnlocked ? bannerTextCol : '#94A3B8';

    return (
      <G>
        {/* Ribbon Fold shadow paths */}
        <Path d="M22,86 L32,92 L32,80 Z" fill="rgba(0,0,0,0.4)" />
        <Path d="M98,86 L88,92 L88,80 Z" fill="rgba(0,0,0,0.4)" />

        {/* Ribbon Plate Card */}
        <Rect
          x="26"
          y="80"
          width="68"
          height="16"
          rx="4"
          fill={currentBannerBg}
          stroke={isUnlocked ? '#F8FAFC' : '#1E293B'}
          strokeWidth="0.8"
        />

        {/* Engraved Milestone text */}
        <SvgText
          x="60"
          y="92"
          fontSize="9.5"
          fontWeight="900"
          letterSpacing="0.4"
          fill={currentBannerTextCol}
          textAnchor="middle"
        >
          {bannerText}
        </SvgText>
      </G>
    );
  };

  return (
    <Animated.View style={[{ width: size, height: size }, isUnlocked && animatedStyle]}>
      <Svg width="100%" height="100%" viewBox="0 0 120 120">
        <Defs>
          {/* Ambient Rarity glow radial gradients */}
          <RadialGradient id={glowId} cx="50%" cy="50%" rx="50%" ry="50%">
            <Stop offset="0%" stopColor={currentColors.stroke} stopOpacity="0.45" />
            <Stop offset="100%" stopColor={currentColors.stroke} stopOpacity="0" />
          </RadialGradient>
        </Defs>

        {/* Layer 0: Glow Backdrop */}
        {isUnlocked && <Circle cx="60" cy="60" r="54" fill={`url(#${glowId})`} />}

        {/* Apply Grayscale / opacity filters for locked status */}
        <G opacity={isUnlocked ? 1.0 : isProgress ? 0.8 : 0.45}>
          {renderFrameAndOrnaments()}
          {renderEmblem()}
          {renderRibbon()}
        </G>
      </Svg>
    </Animated.View>
  );
}
