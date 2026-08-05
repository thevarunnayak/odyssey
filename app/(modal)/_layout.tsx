import React from 'react';
import { Stack } from 'expo-router';

export default function ModalLayout(): React.ReactElement {
  return <Stack screenOptions={{ headerShown: false, presentation: 'modal' }} />;
}
