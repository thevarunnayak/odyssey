import type { ViewStyle } from 'react-native';

export interface JourneySliderOption {
  value: number;
  label?: string;
}

export interface JourneySliderProps {
  /** Array of discrete values or minimum / maximum boundaries */
  values?: number[];

  /** Current selected numerical value */
  value?: number | null;

  /** Minimum value if continuous (default: 0) */
  minimumValue?: number;

  /** Maximum value if continuous (default: 100) */
  maximumValue?: number;

  /** Step increment if continuous (default: 1) */
  step?: number;

  /** Value change callback */
  onValueChange: (val: number) => void;

  /** Optional value formatting function for floating bubble (e.g. 20 min) */
  formatValue?: (val: number) => string;

  /** Optional left track label */
  leftLabel?: string;

  /** Optional right track label */
  rightLabel?: string;

  /** Disabled state */
  disabled?: boolean;

  /** Container style override */
  style?: ViewStyle;

  /** Accessibility label */
  accessibilityLabel?: string;
}
