export const animationDurations = {
  instant: 0,
  fastest: 100,
  faster: 150,
  fast: 200,
  normal: 300,
  slow: 450,
  slower: 600,
  slowest: 1000,
} as const;

export const animationEasing = {
  easeIn: [0.4, 0, 1, 1],
  easeOut: [0, 0, 0.2, 1],
  easeInOut: [0.4, 0, 0.2, 1],
  bounce: [0.68, -0.55, 0.265, 1.55],
} as const;

export const animation = {
  durations: animationDurations,
  easing: animationEasing,
} as const;

export type Animation = typeof animation;
