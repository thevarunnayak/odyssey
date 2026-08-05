import { SPIRIT_GUIDES } from './spirit-guide-data';
import type { CalculationResult, GuideScores, SpiritGuideId } from './spirit-guide.types';

export interface OnboardingAnswersParams {
  selectedAdventures?: string[];
  lifeStage?: string | null;
  motivationType?: string | null;
  dailyAvailableMinutes?: number | null;
  journeyStyle?: 'explorer' | 'balanced' | 'challenger' | null;
  obstacles?: string[];
}

export function calculateSpiritGuides({
  selectedAdventures = [],
  lifeStage = null,
  motivationType = null,
  dailyAvailableMinutes = null,
  journeyStyle = null,
  obstacles = [],
}: OnboardingAnswersParams): CalculationResult {
  const scores: GuideScores = {
    wolf: 0,
    owl: 0,
    fox: 0,
    lion: 0,
    bear: 0,
    eagle: 0,
    turtle: 0,
    dolphin: 0,
    octopus: 0,
    deer: 0,
  };

  // 1. Adventures Weights
  selectedAdventures.forEach((adv) => {
    switch (adv) {
      case 'health_fitness':
        scores.wolf += 2;
        scores.bear += 2;
        scores.lion += 1;
        break;
      case 'learning_knowledge':
        scores.owl += 3;
        scores.fox += 2;
        scores.octopus += 1;
        break;
      case 'career_growth':
        scores.eagle += 3;
        scores.wolf += 2;
        scores.lion += 1;
        break;
      case 'personal_finance':
        scores.fox += 3;
        scores.bear += 2;
        scores.turtle += 1;
        break;
      case 'reading':
        scores.owl += 3;
        scores.deer += 2;
        break;
      case 'creativity':
        scores.octopus += 3;
        scores.dolphin += 2;
        scores.fox += 1;
        break;
      case 'relationships':
        scores.dolphin += 3;
        scores.deer += 2;
        break;
      case 'mindfulness':
        scores.deer += 3;
        scores.turtle += 2;
        break;
      case 'better_daily_life':
        scores.bear += 2;
        scores.turtle += 2;
        break;
      case 'build_business':
        scores.lion += 3;
        scores.eagle += 2;
        scores.fox += 1;
        break;
      case 'travel_exploration':
        scores.wolf += 3;
        scores.dolphin += 2;
        break;
    }
  });

  // 2. Life Stage Weights
  switch (lifeStage) {
    case 'student':
      scores.owl += 3;
      scores.fox += 1;
      break;
    case 'working_professional':
      scores.bear += 2;
      scores.wolf += 1;
      break;
    case 'entrepreneur':
      scores.lion += 3;
      scores.eagle += 2;
      break;
    case 'freelancer_creator':
      scores.octopus += 2;
      scores.fox += 2;
      break;
    case 'parent_caregiver':
      scores.bear += 3;
      scores.deer += 2;
      break;
    case 'exam_prep':
      scores.owl += 3;
      scores.wolf += 2;
      break;
    case 'taking_break':
      scores.turtle += 3;
      scores.deer += 2;
      break;
  }

  // 3. Motivation Weights
  switch (motivationType) {
    case 'best_version':
      scores.wolf += 2;
      scores.eagle += 2;
      break;
    case 'build_discipline':
      scores.wolf += 3;
      scores.bear += 2;
      break;
    case 'health_happiness':
      scores.dolphin += 2;
      scores.deer += 2;
      break;
    case 'achieve_dreams':
      scores.lion += 3;
      scores.eagle += 2;
      break;
    case 'fresh_start':
      scores.turtle += 2;
      scores.bear += 2;
      break;
  }

  // 4. Journey Style Weights
  switch (journeyStyle) {
    case 'explorer':
      scores.owl += 3;
      scores.turtle += 2;
      break;
    case 'balanced':
      scores.bear += 3;
      scores.wolf += 2;
      break;
    case 'challenger':
      scores.lion += 4;
      scores.eagle += 2;
      break;
  }

  // 5. Daily Minutes Weights
  if (dailyAvailableMinutes) {
    if (dailyAvailableMinutes <= 15) {
      scores.fox += 2;
      scores.turtle += 2;
    } else if (dailyAvailableMinutes >= 60) {
      scores.lion += 2;
      scores.wolf += 2;
    }
  }

  // 6. Obstacles Weights
  obstacles.forEach((obs) => {
    switch (obs) {
      case 'too_busy':
        scores.fox += 2;
        break;
      case 'forgetfulness':
        scores.owl += 1;
        break;
      case 'low_energy':
        scores.bear += 2;
        scores.turtle += 1;
        break;
      case 'stress':
        scores.deer += 2;
        scores.turtle += 1;
        break;
      case 'easily_distracted':
        scores.wolf += 1;
        break;
    }
  });

  // Sort scores descending
  const sorted = (Object.keys(scores) as SpiritGuideId[]).sort((a, b) => scores[b] - scores[a]);

  const primaryId = sorted[0] ?? 'wolf';
  const secondaryId = sorted[1] && sorted[1] !== primaryId ? sorted[1] : (sorted[2] ?? 'owl');

  return {
    primaryGuide: SPIRIT_GUIDES[primaryId],
    secondaryGuide: SPIRIT_GUIDES[secondaryId],
    scores,
  };
}
