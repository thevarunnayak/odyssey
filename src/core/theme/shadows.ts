/**
  Odyssey Elevation & Atmosphere System
  Avoid heavy drop shadows. Depth is created through:
  - Background Layering (Charcoal 950 -> 900 -> 800)
  - 1px Borders (`border`: #252B32, `divider`: #1F242B)
  - Ambient Soft Gradients & Glow Accents
*/

export const ambientGlows = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  emeraldGlow: {
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 6,
  },
  goldGlow: {
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 6,
  },
  subtleGlow: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 3,
  },
} as const;

export const shadows = ambientGlows;
export type Shadows = typeof shadows;
