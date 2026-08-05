import React from 'react';
import { Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useAppFonts } from '@/core/theme/font-loader';
import { t } from '@/shared/i18n';

import { styles } from './home.styles';

interface WeeklyProgressCardProps {
  completedDays?: boolean[]; // Mon through Sun (length 7)
}

export function WeeklyProgressCard({
  completedDays = [false, false, false, false, false, false, false],
}: WeeklyProgressCardProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  const todayIndex = (new Date().getDay() + 6) % 7; // Mon=0, Sun=6

  const daysList = [
    {
      label: t('home.weekly.days.mon'),
      completed: Boolean(completedDays[0]),
      isToday: todayIndex === 0,
    },
    {
      label: t('home.weekly.days.tue'),
      completed: Boolean(completedDays[1]),
      isToday: todayIndex === 1,
    },
    {
      label: t('home.weekly.days.wed'),
      completed: Boolean(completedDays[2]),
      isToday: todayIndex === 2,
    },
    {
      label: t('home.weekly.days.thu'),
      completed: Boolean(completedDays[3]),
      isToday: todayIndex === 3,
    },
    {
      label: t('home.weekly.days.fri'),
      completed: Boolean(completedDays[4]),
      isToday: todayIndex === 4,
    },
    {
      label: t('home.weekly.days.sat'),
      completed: Boolean(completedDays[5]),
      isToday: todayIndex === 5,
    },
    {
      label: t('home.weekly.days.sun'),
      completed: Boolean(completedDays[6]),
      isToday: todayIndex === 6,
    },
  ];

  return (
    <View style={styles.weeklyCard}>
      <Text style={[styles.sectionTitle, fontsLoaded && styles.fontJakartaBold]}>
        {t('home.weekly.title')}
      </Text>
      <Text style={[styles.sectionSubtitle, fontsLoaded && styles.fontJakarta]}>
        {t('home.weekly.subtitle')}
      </Text>

      <View style={styles.weeklyDaysRow}>
        {daysList.map((day, index) => (
          <View key={index} style={styles.dayCol}>
            <Text
              style={[
                styles.dayLabel,
                day.isToday && styles.dayLabelToday,
                fontsLoaded && styles.fontJakartaBold,
              ]}
            >
              {day.label}
            </Text>

            <View style={[styles.dayDot, day.completed && styles.dayDotCompleted]}>
              {day.completed ? (
                <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M20 6L9 17l-5-5"
                    stroke="#0F1216"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              ) : null}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}
