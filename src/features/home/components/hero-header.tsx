import React from 'react';
import { Text, View } from 'react-native';

import { useAppFonts } from '@/core/theme/font-loader';
import { t } from '@/shared/i18n';
import { WolfBadge } from '@/shared/icons/spirit-badges/wolf-badge';

import { styles } from './home.styles';

interface HeroHeaderProps {
  userName: string;
  level: number;
  spiritGuide?: string;
  bondLevel: number;
}

export function HeroHeader({ userName, level, bondLevel }: HeroHeaderProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  // Dynamic time-of-day greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t('home.greetings.morning');
    if (hour < 18) return t('home.greetings.afternoon');
    return t('home.greetings.evening');
  };

  return (
    <View style={styles.heroContainer}>
      <View style={styles.heroLeft}>
        <Text style={[styles.heroGreeting, fontsLoaded && styles.fontJakarta]}>
          {getGreeting()},
        </Text>
        <Text style={[styles.heroName, fontsLoaded && styles.fontJakartaBold]}>{userName}</Text>

        <View style={styles.heroBadgesRow}>
          <View style={styles.levelBadge}>
            <Text style={[styles.levelBadgeText, fontsLoaded && styles.fontJakartaBold]}>
              {t('home.hero.levelBadge', { level: String(level) })}
            </Text>
          </View>

          <View style={styles.bondBadge}>
            <Text style={[styles.bondBadgeText, fontsLoaded && styles.fontJakartaBold]}>
              {t('home.hero.bondLevel', { level: String(bondLevel) })}
            </Text>
          </View>
        </View>
      </View>

      {/* Spirit Guide Medallion */}
      <View style={styles.spiritAvatarWrapper}>
        <WolfBadge size={44} />
      </View>
    </View>
  );
}
