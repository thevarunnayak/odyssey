import type { ReactNode } from 'react';
import type { ViewStyle } from 'react-native';

export type ChoiceChipSelectionMode = 'single' | 'multi';

export interface ChipOption {
  id: string;
  label: string;
  iconNode?: ReactNode;
  disabled?: boolean;
}

export interface ChoiceChipProps {
  label: string;
  selected?: boolean;
  onPress: () => void;
  disabled?: boolean;
  showCheckmark?: boolean;
  iconNode?: ReactNode;
  style?: ViewStyle;
  accessibilityLabel?: string;
}

export interface ChoiceChipGroupProps {
  options: ChipOption[];
  selectedValues: string[];
  onChange: (values: string[]) => void;
  mode?: ChoiceChipSelectionMode;
  maxSelection?: number;
  disabled?: boolean;
  showCheckmark?: boolean;
  onMaxLimitExceeded?: () => void;
  style?: ViewStyle;
}
