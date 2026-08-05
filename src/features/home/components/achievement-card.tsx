import React from 'react';
import { Text, View } from 'react-native';

import { useAppFonts } from '@/core/theme/font-loader';
import { TargetIcon } from '@/shared/icons/target-icon';

import { styles } from './home.styles';

interface AchievementCardProps {
  latestTitle?: string;
  unlockedBadge?: string;
}

export function AchievementCard({
  latestTitle = 'Achievement Unlocked',
  unlockedBadge = 'Novice Adventurer Unlocked',
}: AchievementCardProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  return (
    <View style={styles.achievementCard}>
      <View style={styles.achievementIconWrapper}>
        <TargetIcon size={24} color="#A78BFA" />
      </View>

      <View style={styles.achievementContent}>
        <Text style={[styles.achievementTitle, fontsLoaded && styles.fontJakartaBold]}>
          {latestTitle}
        </Text>
        <Text style={[styles.achievementBadgeText, fontsLoaded && styles.fontJakarta]}>
          🏆 {unlockedBadge}
        </Text>
      </View>
    </View>
  );
}
