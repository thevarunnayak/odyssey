export type SpiritGuideId =
  'wolf' | 'owl' | 'fox' | 'lion' | 'bear' | 'eagle' | 'turtle' | 'dolphin' | 'octopus' | 'deer';

export interface SpiritGuide {
  id: SpiritGuideId;
  name: string;
  title: string;
  description: string;
  strengths: string[];
  watchOutFor: string[];
  motivationalQuote: string;
  accentColor: string;
  metalFinish: string;
}

export type GuideScores = Record<SpiritGuideId, number>;

export interface CalculationResult {
  primaryGuide: SpiritGuide;
  secondaryGuide: SpiritGuide;
  scores: GuideScores;
}
