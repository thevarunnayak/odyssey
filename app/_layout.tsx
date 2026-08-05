import '../src/styles/global.css';

import React, { useEffect, useState } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';

import { RootProvider } from '@/core/providers/root-provider';
import { SplashScreen } from '@/shared/components/splash-screen';
import { useAuthStore } from '@/features/auth';

function NavigationGuard({ children }: { children: React.ReactNode }): React.ReactElement {
  const router = useRouter();
  const segments = useSegments();

  const initialized = useAuthStore((state) => state.initialized);
  const authenticated = useAuthStore((state) => state.authenticated);
  const profile = useAuthStore((state) => state.profile);
  const initialize = useAuthStore((state) => state.initialize);

  const [splashFinished, setSplashFinished] = useState(false);

  useEffect(() => {
    initialize();
    // Allow splash screen animation to display gracefully for at least 1.5s
    const timer = setTimeout(() => {
      setSplashFinished(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, [initialize]);

  useEffect(() => {
    if (!initialized || !splashFinished) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!authenticated) {
      if (!inAuthGroup) {
        router.replace('/(auth)/welcome');
      }
    } else {
      // Authenticated state route guard
      const onboardingCompleted = profile?.onboarding_completed ?? false;
      if (!onboardingCompleted) {
        if (segments[0] !== '(onboarding)') {
          router.replace('/(onboarding)');
        }
      } else {
        if (segments[0] !== '(tabs)' && segments[0] !== '(modal)') {
          router.replace('/(tabs)');
        }
      }
    }
  }, [initialized, splashFinished, authenticated, profile?.onboarding_completed, segments, router]);

  if (!initialized || !splashFinished) {
    return <SplashScreen />;
  }

  return <>{children}</>;
}

export default function RootLayout(): React.ReactElement {
  return (
    <RootProvider>
      <NavigationGuard>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#0B0D0E' } }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(onboarding)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="(modal)" options={{ presentation: 'modal' }} />
        </Stack>
      </NavigationGuard>
    </RootProvider>
  );
}
