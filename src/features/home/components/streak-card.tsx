import React from 'react';
import { Text, View } from 'react-native';

import { useAppFonts } from '@/core/theme/font-loader';
import { t } from '@/shared/i18n';
import { FireIcon } from '@/shared/icons/fire-icon';

import { styles } from './home.styles';

interface StreakCardProps {
  streakDays?: number;
  multiplierText?: string;
}

export function StreakCard({
  streakDays = 0,
  multiplierText,
}: StreakCardProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  return (
    <View style={styles.streakCard}>
      <View style={styles.streakIconWrapper}>
        <FireIcon size={26} color="#F59E0B" />
      </View>

      <View style={styles.streakContent}>
        <Text style={[styles.streakTitle, fontsLoaded && styles.fontJakartaBold]}>
          {streakDays} Day Streak 🔥
        </Text>
        <Text style={[styles.streakSubtitle, fontsLoaded && styles.fontJakarta]}>
          {t('home.streak.subtitle')}
        </Text>

        {multiplierText ? (
          <View style={styles.multiplierBadge}>
            <Text style={[styles.multiplierText, fontsLoaded && styles.fontJakartaBold]}>
              {multiplierText}
            </Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}
