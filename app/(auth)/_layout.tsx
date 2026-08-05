import React from 'react';
import { Stack } from 'expo-router';

export default function AuthLayoutGroup(): React.ReactElement {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        contentStyle: { backgroundColor: '#0B0D0E' },
      }}
    />
  );
}
