/**
  ODYSSEY PERMANENT DESIGN SYSTEM COLOR TOKENS
  Philosophy: Modern Explorer (Apple x Arc Browser x National Geographic)
  Dark-first palette: Emerald, Teal, Gold, Charcoal.
  No purple, no medieval fantasy, no generic gaming palette.
*/

export const rawColors = {
  // Charcoal Palette (Deep dark surfaces & backgrounds)
  charcoal: {
    950: '#0B0D0E', // Background
    900: '#121518', // Surface
    850: '#15191E', // Card
    800: '#1A1E23', // Surface Elevated
    750: '#1F242B', // Divider
    700: '#252B32', // Border
    600: '#343C46', // Disabled
    500: '#4A5565', // Muted
    400: '#68778D', // Text Muted
    300: '#94A3B8', // Text Secondary
    100: '#F1F5F9', // Text Contrast
    50: '#F8FAFC', // Text Primary
  },

  // Emerald Palette (Primary Action & Quest Accent)
  emerald: {
    950: '#022C22',
    900: '#064E3B',
    800: '#065F46',
    700: '#047857',
    600: '#059669',
    500: '#10B981', // Main Emerald Primary
    400: '#34D399',
    300: '#6EE7B7',
    200: '#A7F3D0',
    100: '#D1FAE5',
    50: '#ECFDF5',
  },

  // Teal Palette (Secondary Focus & Discovery)
  teal: {
    950: '#042F2E',
    900: '#134E4A',
    800: '#115E59',
    700: '#0F766E',
    600: '#0D9488',
    500: '#14B8A6', // Main Teal Secondary
    400: '#2DD4BF',
    300: '#5EEAD4',
    200: '#99F6E4',
    100: '#CCFBF1',
    50: '#F0FDFA',
  },

  // Gold Palette (Treasure, Achievements & Progression Highlights)
  gold: {
    950: '#451A03',
    900: '#78350F',
    800: '#92400E',
    700: '#B45309',
    600: '#D97706',
    500: '#F59E0B', // Treasure Gold / Accent
    400: '#FBBF24',
    300: '#FCD34D',
    200: '#FDE68A',
    100: '#FEF3C7',
    50: '#FFFBEB',
  },

  // Functional Status
  red: {
    500: '#EF4444',
  },
} as const;

/**
 * Permanent Semantic Color Tokens
 * Every UI element MUST use these tokens. Raw colors are prohibited in components.
 */
export const semanticColors = {
  background: '#0B0D0E',
  surface: '#121518',
  surfaceElevated: '#1A1E23',
  card: '#15191E',

  primary: '#10B981',
  secondary: '#14B8A6',
  accent: '#F59E0B',
  treasureGold: '#F59E0B',

  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',

  border: '#252B32',
  divider: '#1F242B',

  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  muted: '#68778D',
  disabled: '#343C46',
} as const;

export const colors = {
  ...rawColors,
  semantic: semanticColors,
} as const;

export type Colors = typeof colors;
export type SemanticColors = typeof semanticColors;
