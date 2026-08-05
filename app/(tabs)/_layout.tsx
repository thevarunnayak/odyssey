import React from 'react';
import { Tabs } from 'expo-router';

import {
  BottomNavigation,
  NavigationProvider,
  type BottomNavigationProps,
} from '@/shared/components/bottom-navigation';

export default function TabsLayout(): React.ReactElement {
  return (
    <NavigationProvider>
      <Tabs
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        tabBar={(props: any) => <BottomNavigation {...(props as BottomNavigationProps)} />}
        screenOptions={{ headerShown: false }}
      >
        <Tabs.Screen name="index" />
        <Tabs.Screen name="journey" />
        <Tabs.Screen name="achievements" />
        <Tabs.Screen name="profile" />
      </Tabs>
    </NavigationProvider>
  );
}
