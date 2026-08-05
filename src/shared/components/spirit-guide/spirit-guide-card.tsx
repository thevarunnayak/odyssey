import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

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
import type { SpiritGuide } from '@/engine/personalization/spirit-guide.types';

interface SpiritGuideCardProps {
  guide: SpiritGuide;
  supportingText?: string;
}

export function SpiritGuideBadge({
  guideId,
  size = 130,
}: {
  guideId: string;
  size?: number;
}): React.ReactElement {
  switch (guideId) {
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
    case 'turtle':
      return <TurtleBadge size={size} />;
    case 'dolphin':
      return <DolphinBadge size={size} />;
    case 'octopus':
      return <OctopusBadge size={size} />;
    case 'deer':
      return <DeerBadge size={size} />;
    default:
      return <WolfBadge size={size} />;
  }
}

export function SpiritGuideCard({
  guide,
  supportingText,
}: SpiritGuideCardProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  return (
    <View style={[styles.cardContainer, { borderColor: guide.accentColor }]}>
      {/* Circular Glowing Aura Ring + Large Badge Showcase */}
      <View style={[styles.badgeAuraRing, { borderColor: guide.accentColor }]}>
        <View style={styles.badgeWrapper}>
          <SpiritGuideBadge guideId={guide.id} size={130} />
        </View>
      </View>

      {/* Guide Name & Title */}
      <Text style={[styles.guideHeader, fontsLoaded && styles.fontJakartaBold]}>
        Your Spirit Guide
      </Text>
      <Text
        style={[
          styles.guideName,
          fontsLoaded && styles.fontJakartaBold,
          { color: guide.accentColor },
        ]}
      >
        {guide.name}
      </Text>
      <Text style={[styles.guideTitle, fontsLoaded && styles.fontJakartaBold]}>
        "{guide.title}"
      </Text>
      <Text style={[styles.guideDescription, fontsLoaded && styles.fontJakarta]}>
        {guide.description}
      </Text>

      {/* Strengths Pills */}
      <View style={styles.strengthsRow}>
        {guide.strengths.map((str, idx) => (
          <View key={idx} style={[styles.strengthPill, { borderColor: guide.accentColor }]}>
            <Text
              style={[
                styles.strengthText,
                fontsLoaded && styles.fontJakartaBold,
                { color: guide.accentColor },
              ]}
            >
              ✨ {str}
            </Text>
          </View>
        ))}
      </View>

      {/* Motivational Quote Box */}
      <View style={styles.quoteBox}>
        <Text style={[styles.quoteText, fontsLoaded && styles.fontJakartaBold]}>
          "{supportingText ?? guide.motivationalQuote}"
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#121518',
    borderWidth: 1.5,
    borderRadius: 36,
    padding: 24,
    alignItems: 'center',
    width: '100%',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 6,
  },
  badgeAuraRing: {
    width: 144,
    height: 144,
    borderRadius: 72,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(18, 21, 24, 0.6)',
    marginBottom: 16,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.45,
    shadowRadius: 20,
    elevation: 10,
  },
  badgeWrapper: {
    width: 130,
    height: 130,
    borderRadius: 65,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  guideHeader: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  guideName: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 2,
  },
  guideTitle: {
    color: '#F8FAFC',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  guideDescription: {
    color: '#94A3B8',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 16,
  },
  strengthsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'center',
    marginBottom: 18,
  },
  strengthPill: {
    backgroundColor: 'rgba(18, 21, 24, 0.8)',
    borderWidth: 1,
    borderRadius: 9999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  strengthText: {
    fontSize: 12,
    fontWeight: '700',
  },
  quoteBox: {
    width: '100%',
    paddingTop: 14,
    borderTopWidth: 1,
    borderColor: '#1E242B',
    alignItems: 'center',
  },
  quoteText: {
    color: '#F8FAFC',
    fontSize: 13,
    fontWeight: '600',
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 20,
  },
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
});
