export const radius = {
  small: 6,
  medium: 12,
  large: 16,
  extraLarge: 24,
  pill: 9999,
} as const;

export type Radius = typeof radius;
