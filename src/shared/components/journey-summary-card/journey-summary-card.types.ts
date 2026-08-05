import type { ReactNode } from 'react';
import type { ViewStyle } from 'react-native';

export interface JourneySummaryCardProps {
  title: string;
  iconNode?: ReactNode;
  valueText?: string;
  items?: string[];
  children?: ReactNode;
  style?: ViewStyle;
}
