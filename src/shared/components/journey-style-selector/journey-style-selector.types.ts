import type { ReactNode } from 'react';
import type { ViewStyle } from 'react-native';

export type JourneyStyleType = 'explorer' | 'balanced' | 'challenger';

export interface JourneyStyleOption {
  id: JourneyStyleType;
  title: string;
  description: string;
  iconNode?: ReactNode;
}

export interface JourneyStyleSelectorProps {
  /** Options list (defaults to Explorer, Balanced, Challenger) */
  options?: JourneyStyleOption[];

  /** Currently selected style ID */
  value?: JourneyStyleType | null;

  /** Selection callback */
  onSelect: (style: JourneyStyleType) => void;

  /** Disabled state */
  disabled?: boolean;

  /** Container style override */
  style?: ViewStyle;
}
