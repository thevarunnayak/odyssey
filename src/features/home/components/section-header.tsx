import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { useAppFonts } from '@/core/theme/font-loader';

import { styles } from './home.styles';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionText?: string;
  onActionPress?: () => void;
}

export function SectionHeader({
  title,
  subtitle,
  actionText,
  onActionPress,
}: SectionHeaderProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  return (
    <View style={styles.sectionHeader}>
      <View>
        <Text style={[styles.sectionTitle, fontsLoaded && styles.fontJakartaBold]}>{title}</Text>
        {subtitle ? (
          <Text style={[styles.sectionSubtitle, fontsLoaded && styles.fontJakarta]}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      {actionText && onActionPress ? (
        <Pressable onPress={onActionPress} style={styles.sectionActionButton}>
          <Text style={[styles.sectionActionText, fontsLoaded && styles.fontJakartaBold]}>
            {actionText}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}
