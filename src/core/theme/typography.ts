export const fontFamilies = {
  brand: 'Cinzel', // Branding, Splash Logo, Marketing ONLY. Never inside app UI.
  app: 'PlusJakartaSans', // Universal Application UI Font.
  appMedium: 'PlusJakartaSans_Medium',
  appSemiBold: 'PlusJakartaSans_SemiBold',
  appBold: 'PlusJakartaSans_Bold',
} as const;

export const fontSizes = {
  display: 36,
  headlineXL: 30,
  headlineLG: 24,
  headlineMD: 20,
  title: 18,
  body: 16,
  bodySm: 14,
  caption: 12,
  metadata: 11,
  button: 14,
} as const;

export const fontWeights = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export const lineHeights = {
  display: 44,
  headlineXL: 38,
  headlineLG: 32,
  headlineMD: 28,
  title: 24,
  body: 24,
  bodySm: 20,
  caption: 16,
  metadata: 14,
  button: 20,
} as const;

/**
 * Permanent Typography Scale Tokens for Odyssey UI.
 * All application UI text must use the 'app' font (Plus Jakarta Sans).
 */
export const typographyScale = {
  display: {
    fontFamily: fontFamilies.appBold,
    fontSize: fontSizes.display,
    lineHeight: lineHeights.display,
    fontWeight: fontWeights.bold,
  },
  headlineXL: {
    fontFamily: fontFamilies.appBold,
    fontSize: fontSizes.headlineXL,
    lineHeight: lineHeights.headlineXL,
    fontWeight: fontWeights.bold,
  },
  headlineLG: {
    fontFamily: fontFamilies.appSemiBold,
    fontSize: fontSizes.headlineLG,
    lineHeight: lineHeights.headlineLG,
    fontWeight: fontWeights.semibold,
  },
  headlineMD: {
    fontFamily: fontFamilies.appSemiBold,
    fontSize: fontSizes.headlineMD,
    lineHeight: lineHeights.headlineMD,
    fontWeight: fontWeights.semibold,
  },
  title: {
    fontFamily: fontFamilies.appMedium,
    fontSize: fontSizes.title,
    lineHeight: lineHeights.title,
    fontWeight: fontWeights.medium,
  },
  body: {
    fontFamily: fontFamilies.app,
    fontSize: fontSizes.body,
    lineHeight: lineHeights.body,
    fontWeight: fontWeights.regular,
  },
  caption: {
    fontFamily: fontFamilies.app,
    fontSize: fontSizes.caption,
    lineHeight: lineHeights.caption,
    fontWeight: fontWeights.regular,
  },
  metadata: {
    fontFamily: fontFamilies.appMedium,
    fontSize: fontSizes.metadata,
    lineHeight: lineHeights.metadata,
    fontWeight: fontWeights.medium,
    textTransform: 'uppercase' as const,
    letterSpacing: 1,
  },
  button: {
    fontFamily: fontFamilies.appSemiBold,
    fontSize: fontSizes.button,
    lineHeight: lineHeights.button,
    fontWeight: fontWeights.semibold,
  },
} as const;

export const typography = {
  families: fontFamilies,
  sizes: fontSizes,
  weights: fontWeights,
  lineHeights,
  scale: typographyScale,
} as const;

export type Typography = typeof typography;
