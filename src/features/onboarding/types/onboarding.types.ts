import type { ImageSourcePropType } from 'react-native';

export interface AdventureOption {
  id: string;
  title: string;
  description: string;
  image: ImageSourcePropType | string;
}

export interface OnboardingState {
  currentStep: number;
  selectedAdventures: string[];
}
