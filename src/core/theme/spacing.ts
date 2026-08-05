/**
  8pt Grid System Tokens for Odyssey
  All spacing in components, padding, margins, and layouts must follow this scale.
*/

export const spacing = {
  0: 0,
  1: 4, // 0.5x
  2: 8, // 1x (Base Grid Unit)
  3: 12, // 1.5x
  4: 16, // 2x
  5: 20, // 2.5x
  6: 24, // 3x
  8: 32, // 4x
  10: 40, // 5x
  12: 48, // 6x
  16: 64, // 8x
  20: 80, // 10x
  24: 96, // 12x
} as const;

export type Spacing = typeof spacing;
