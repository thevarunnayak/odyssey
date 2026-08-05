import React from 'react';
import { Text, View } from 'react-native';

import { useAppFonts } from '@/core/theme/font-loader';

import { styles } from './journey-summary-card.styles';
import type { JourneySummaryCardProps } from './journey-summary-card.types';

export function JourneySummaryCard({
  title,
  iconNode,
  valueText,
  items,
  children,
  style,
}: JourneySummaryCardProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  return (
    <View style={[styles.cardContainer, style]}>
      {/* Header Row */}
      <View style={styles.headerRow}>
        {iconNode ? <View style={styles.iconBadge}>{iconNode}</View> : null}
        <Text style={[styles.titleText, fontsLoaded && styles.fontJakartaBold]}>{title}</Text>
      </View>

      {/* Direct Value Text */}
      {valueText ? (
        <Text style={[styles.valueText, fontsLoaded && styles.fontJakartaBold]}>{valueText}</Text>
      ) : null}

      {/* Items List Pills */}
      {items && items.length > 0 ? (
        <View style={styles.itemsGrid}>
          {items.map((item, idx) => (
            <View key={idx} style={styles.itemPill}>
              <Text style={[styles.itemPillText, fontsLoaded && styles.fontJakartaBold]}>
                {item}
              </Text>
            </View>
          ))}
        </View>
      ) : null}

      {/* Custom Children */}
      {children}
    </View>
  );
}
