import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { useAppFonts } from '@/core/theme/font-loader';
import { t } from '@/shared/i18n';

import { styles } from './home.styles';

interface AdventureSummaryCardProps {
  completedCount: number;
  totalCount: number;
  remainingMinutes: number;
  onContinuePress?: () => void;
}

export function AdventureSummaryCard({
  completedCount,
  totalCount,
  remainingMinutes,
  onContinuePress,
}: AdventureSummaryCardProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  const progressRatio = totalCount > 0 ? completedCount / totalCount : 0;
  const progressPercent = Math.round(progressRatio * 100);

  return (
    <View style={styles.summaryCard}>
      <View style={styles.summaryHeader}>
        <View style={{ flex: 1, marginRight: 12 }}>
          <Text style={[styles.summaryTitle, fontsLoaded && styles.fontJakartaBold]}>
            {t('home.summary.title')}
          </Text>
          <Text style={[styles.summarySubtitle, fontsLoaded && styles.fontJakarta]}>
            {t('home.summary.subtitle')}
          </Text>
        </View>

        <View style={styles.progressPercentBadge}>
          <Text style={[styles.progressPercentText, fontsLoaded && styles.fontJakartaBold]}>
            {progressPercent}%
          </Text>
        </View>
      </View>

      {/* Progress Track */}
      <View style={styles.progressBarTrack}>
        <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
      </View>

      <View style={styles.summaryStatsRow}>
        <Text style={[styles.summaryStatText, fontsLoaded && styles.fontJakartaBold]}>
          {t('home.summary.completedCount', { completed: completedCount, total: totalCount })}
        </Text>
        <Text style={[styles.summaryStatText, fontsLoaded && styles.fontJakarta]}>
          {t('home.summary.remainingTime', { minutes: remainingMinutes })}
        </Text>
      </View>

      <Pressable onPress={onContinuePress} style={styles.continueButton}>
        <Text style={[styles.continueButtonText, fontsLoaded && styles.fontJakartaBold]}>
          {t('home.summary.continueButton')}
        </Text>
      </Pressable>
    </View>
  );
}
