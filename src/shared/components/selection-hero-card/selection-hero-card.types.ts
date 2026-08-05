import type { ReactNode } from 'react';
import type { ImageSourcePropType, ViewStyle } from 'react-native';

export type SelectionHeroCardVariant = 'large' | 'medium' | 'small';

export interface SelectionHeroCardProps {
  /** Main title displayed at the bottom of the card */
  title: string;

  /** Short description displayed under the title */
  description?: string;

  /** Hero image source (URL string or local require asset) */
  image: ImageSourcePropType | string;

  /** Selected state */
  selected?: boolean;

  /** Disabled state */
  disabled?: boolean;

  /** Press handler */
  onPress: () => void;

  /** Card size variant (default: 'medium') */
  variant?: SelectionHeroCardVariant;

  /** Optional top badge label (e.g. "Popular", "New") */
  badge?: string;

  /** Optional footer content slot */
  footer?: ReactNode;

  /** Custom container style override */
  style?: ViewStyle;

  /** Accessibility label override */
  accessibilityLabel?: string;
}
