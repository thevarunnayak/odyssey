import { Cinzel_400Regular, Cinzel_600SemiBold, Cinzel_700Bold } from '@expo-google-fonts/cinzel';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  useFonts,
} from '@expo-google-fonts/plus-jakarta-sans';

/**
 * Custom hook for loading application and brand fonts.
 * - Cinzel is strictly reserved for the Splash Logo, marketing, and top-level branding.
 * - Plus Jakarta Sans is the universal application UI font used across all screens and components.
 */
export function useAppFonts(): [boolean, Error | null] {
  const [fontsLoaded, error] = useFonts({
    Cinzel: Cinzel_400Regular,
    Cinzel_SemiBold: Cinzel_600SemiBold,
    Cinzel_Bold: Cinzel_700Bold,
    PlusJakartaSans: PlusJakartaSans_400Regular,
    PlusJakartaSans_Medium: PlusJakartaSans_500Medium,
    PlusJakartaSans_SemiBold: PlusJakartaSans_600SemiBold,
    PlusJakartaSans_Bold: PlusJakartaSans_700Bold,
  });

  return [fontsLoaded, error];
}
