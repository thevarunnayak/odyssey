import React from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { useAppFonts } from '@/core/theme/font-loader';
import { t } from '@/shared/i18n';
import { BrainIcon } from '@/shared/icons/brain-icon';
import { CalendarIcon } from '@/shared/icons/calendar-icon';
import { FireIcon } from '@/shared/icons/fire-icon';
import { SparklesIcon } from '@/shared/icons/sparkles-icon';

import { styles } from './bottom-navigation.styles';
import { useNavigationContext } from './navigation-context';

export function CompassBottomSheet(): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const { isCompassOpen, closeCompass } = useNavigationContext();

  const actions = [
    {
      id: 'create_quest',
      title: t('navigation.compassSheet.createQuest.title'),
      description: t('navigation.compassSheet.createQuest.description'),
      iconNode: <SparklesIcon size={24} color="#10B981" />,
    },
    {
      id: 'daily_reflection',
      title: t('navigation.compassSheet.dailyReflection.title'),
      description: t('navigation.compassSheet.dailyReflection.description'),
      iconNode: <CalendarIcon size={24} color="#14B8A6" />,
    },
    {
      id: 'quick_challenge',
      title: t('navigation.compassSheet.quickChallenge.title'),
      description: t('navigation.compassSheet.quickChallenge.description'),
      iconNode: <FireIcon size={24} color="#F59E0B" />,
    },
    {
      id: 'inventory',
      title: t('navigation.compassSheet.inventory.title'),
      description: t('navigation.compassSheet.inventory.description'),
      iconNode: <BrainIcon size={24} color="#10B981" />,
    },
    {
      id: 'settings',
      title: t('navigation.compassSheet.settings.title'),
      description: t('navigation.compassSheet.settings.description'),
      iconNode: (
        <Svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <Path
            d="M12 15a3 3 0 100-6 3 3 0 000 6z"
            stroke="#10B981"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path
            d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"
            stroke="#10B981"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      ),
    },
  ];

  return (
    <Modal visible={isCompassOpen} transparent animationType="none" onRequestClose={closeCompass}>
      <Animated.View
        entering={FadeIn.duration(200)}
        exiting={FadeOut.duration(150)}
        style={styles.modalOverlay}
      >
        <Pressable style={styles.sheetBackdropPressable} onPress={closeCompass} />

        <Animated.View
          entering={SlideInDown.springify().damping(18).stiffness(180)}
          exiting={SlideOutDown.duration(200)}
          style={styles.sheetContainer}
        >
          {/* Drag Handle Indicator */}
          <View style={styles.sheetHandle} />

          {/* Sheet Header */}
          <View style={styles.sheetHeader}>
            <View>
              <Text style={[styles.sheetTitle, fontsLoaded && styles.fontJakartaBold]}>
                ✨ {t('navigation.compassSheet.title')}
              </Text>
              <Text style={[styles.sheetSubtitle, fontsLoaded && styles.fontJakarta]}>
                {t('navigation.compassSheet.subtitle')}
              </Text>
            </View>

            <Pressable
              onPress={closeCompass}
              style={styles.sheetCloseButton}
              accessibilityRole="button"
              accessibilityLabel={t('common.cancel')}
            >
              <Svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <Path
                  d="M18 6L6 18M6 6l12 12"
                  stroke="#94A3B8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            </Pressable>
          </View>

          {/* Quick Actions List */}
          <ScrollView
            contentContainerStyle={styles.actionsList}
            showsVerticalScrollIndicator={false}
          >
            {actions.map((action) => (
              <Pressable
                key={action.id}
                onPress={closeCompass}
                style={styles.actionCard}
                accessibilityRole="button"
                accessibilityLabel={action.title}
              >
                <View style={styles.actionIconContainer}>{action.iconNode}</View>

                <View style={styles.actionContent}>
                  <Text style={[styles.actionTitle, fontsLoaded && styles.fontJakartaBold]}>
                    {action.title}
                  </Text>
                  <Text style={[styles.actionDescription, fontsLoaded && styles.fontJakarta]}>
                    {action.description}
                  </Text>
                </View>

                <Svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M9 18l6-6-6-6"
                    stroke="#64748B"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              </Pressable>
            ))}
          </ScrollView>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}
