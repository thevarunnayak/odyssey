import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { useAppFonts } from '@/core/theme/font-loader';
import { CompassIcon } from '@/shared/icons/compass-icon';

import { styles } from './home.styles';

interface AdventureEmptyStateProps {
  onGeneratePress: () => void;
}

export function AdventureEmptyState({
  onGeneratePress,
}: AdventureEmptyStateProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  return (
    <View style={styles.emptyStateCard}>
      <View style={styles.emptyIconWrapper}>
        <CompassIcon size={44} color="#94A3B8" accentColor="#10B981" />
      </View>

      <Text style={[styles.emptyStateTitle, fontsLoaded && styles.fontJakartaBold]}>
        No adventure has been prepared for today.
      </Text>

      <Text style={[styles.emptyStateSubtitle, fontsLoaded && styles.fontJakarta]}>
        Tap below to generate your personalized quest recommendations for today.
      </Text>

      <Pressable onPress={onGeneratePress} style={styles.generateButton}>
        <Text style={[styles.generateButtonText, fontsLoaded && styles.fontJakartaBold]}>
          ✨ Generate Adventure
        </Text>
      </Pressable>
    </View>
  );
}
