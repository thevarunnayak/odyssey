export const opacity = {
  transparent: 0,
  subtle: 0.1,
  muted: 0.25,
  medium: 0.5,
  high: 0.75,
  opaque: 1,
} as const;

export type Opacity = typeof opacity;
