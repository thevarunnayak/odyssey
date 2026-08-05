import { animation } from './animation';
import { colors } from './colors';
import { opacity } from './opacity';
import { radius } from './radius';
import { shadows } from './shadows';
import { spacing } from './spacing';
import { typography } from './typography';
import { zIndex } from './zIndex';

export const theme = {
  colors,
  spacing,
  radius,
  typography,
  shadows,
  opacity,
  zIndex,
  animation,
} as const;

export type Theme = typeof theme;

export * from './colors';
export * from './spacing';
export * from './radius';
export * from './typography';
export * from './shadows';
export * from './opacity';
export * from './zIndex';
export * from './animation';
