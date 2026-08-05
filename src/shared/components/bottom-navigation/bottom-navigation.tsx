import React from 'react';
import { View } from 'react-native';

import { t } from '@/shared/i18n';
import {
  NavAchievementsIcon,
  NavAdventureIcon,
  NavJourneyIcon,
  NavProfileIcon,
} from '@/shared/icons/navigation';

import { styles } from './bottom-navigation.styles';
import { CompassBottomSheet } from './compass-bottom-sheet';
import { CompassButton } from './compass-button';
import { NavigationItem } from './navigation-item';

export interface TabRoute {
  key: string;
  name: string;
}

export interface BottomNavigationProps {
  state: {
    index: number;
    routes: TabRoute[];
  };
  descriptors: Record<string, { options?: { tabBarAccessibilityLabel?: string } }>;
  navigation: {
    emit: (event: Record<string, unknown>) => { defaultPrevented: boolean };
    navigate: (name: string) => void;
  };
}

export function BottomNavigation({
  state,
  descriptors,
  navigation,
}: BottomNavigationProps): React.ReactElement {
  const routes = state.routes;

  // Dedicated custom icon mapper per route name
  const getTabDetails = (routeName: string) => {
    switch (routeName) {
      case 'index':
      case 'home':
        return {
          label: t('navigation.tabs.adventure'),
          icon: (props: { color: string; size: number }) => (
            <NavAdventureIcon size={props.size} color={props.color} />
          ),
        };
      case 'journey':
        return {
          label: t('navigation.tabs.journey'),
          icon: (props: { color: string; size: number }) => (
            <NavJourneyIcon size={props.size} color={props.color} />
          ),
        };
      case 'achievements':
        return {
          label: t('navigation.tabs.achievements'),
          icon: (props: { color: string; size: number }) => (
            <NavAchievementsIcon size={props.size} color={props.color} />
          ),
        };
      case 'profile':
        return {
          label: t('navigation.tabs.profile'),
          icon: (props: { color: string; size: number }) => (
            <NavProfileIcon size={props.size} color={props.color} />
          ),
        };
      default:
        return {
          label: routeName,
          icon: (props: { color: string; size: number }) => (
            <NavAdventureIcon size={props.size} color={props.color} />
          ),
        };
    }
  };

  // Find routes for left side (index, journey) and right side (achievements, profile)
  const leftRoutes = routes.filter((r: TabRoute) => r.name === 'index' || r.name === 'journey');
  const rightRoutes = routes.filter(
    (r: TabRoute) => r.name === 'achievements' || r.name === 'profile',
  );

  const renderTab = (route: TabRoute) => {
    const isFocused = state.routes[state.index]?.key === route.key;
    const details = getTabDetails(route.name);

    const onPress = () => {
      const event = navigation.emit({
        type: 'tabPress',
        target: route.key,
        canPreventDefault: true,
      });

      if (!isFocused && !event.defaultPrevented) {
        navigation.navigate(route.name);
      }
    };

    return (
      <NavigationItem
        key={route.key}
        label={details.label}
        icon={details.icon}
        isFocused={isFocused}
        onPress={onPress}
        accessibilityLabel={
          descriptors[route.key]?.options?.tabBarAccessibilityLabel ?? details.label
        }
      />
    );
  };

  return (
    <>
      <View style={styles.floatingContainer}>
        {/* Left Side Tabs: Adventure & Journey */}
        {leftRoutes.map(renderTab)}

        {/* Center Floating Action Button: Compass */}
        <CompassButton />

        {/* Right Side Tabs: Achievements & Profile */}
        {rightRoutes.map(renderTab)}
      </View>

      {/* Floating Action Bottom Sheet */}
      <CompassBottomSheet />
    </>
  );
}
