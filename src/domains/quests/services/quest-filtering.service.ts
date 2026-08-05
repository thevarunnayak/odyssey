import type { QuestFilterOptions, QuestTemplate } from '../types/quest.types';

export class QuestFilteringService {
  /**
   * Filter quest templates based on criteria and JSONB tag arrays.
   */
  static filterTemplates(
    templates: QuestTemplate[],
    options: QuestFilterOptions = {},
  ): QuestTemplate[] {
    return templates.filter((template) => {
      // 1. Is Active
      if (!template.isActive) return false;

      // 2. Category Filter
      if (options.categories && options.categories.length > 0) {
        if (!options.categories.includes(template.category)) return false;
      }

      // 3. Difficulty Filter
      if (options.difficulties && options.difficulties.length > 0) {
        if (!options.difficulties.includes(template.difficulty)) return false;
      }

      // 4. Energy Level Filter
      if (options.energyLevels && options.energyLevels.length > 0) {
        if (!options.energyLevels.includes(template.energyLevel)) return false;
      }

      // 5. Time of Day Filter
      if (options.timeOfDay && options.timeOfDay !== 'Any') {
        if (template.timeOfDay !== 'Any' && template.timeOfDay !== options.timeOfDay) {
          return false;
        }
      }

      // 6. Season Filter
      if (options.season && options.season !== 'Any') {
        if (template.season !== 'Any' && template.season !== options.season) {
          return false;
        }
      }

      // 7. User Level Range Filter
      if (options.userLevel !== undefined) {
        if (template.minimumLevel > options.userLevel) return false;
        if (template.maximumLevel && template.maximumLevel < options.userLevel) return false;
      }

      // 8. Max Duration Filter
      if (options.maxMinutes !== undefined) {
        if (template.estimatedMinutes > options.maxMinutes) return false;
      }

      // 9. JSONB Goal Tags Match
      if (options.goalTags && options.goalTags.length > 0) {
        const questGoalTags = template.metadata.goal_tags ?? [];
        if (questGoalTags.length > 0) {
          const hasMatch = options.goalTags.some((tag) => questGoalTags.includes(tag));
          if (!hasMatch) return false;
        }
      }

      // 10. JSONB Life Stage Tags Match
      if (options.lifeStageTags && options.lifeStageTags.length > 0) {
        const questLifeStageTags = template.metadata.life_stage_tags ?? [];
        if (questLifeStageTags.length > 0) {
          const hasMatch = options.lifeStageTags.some((tag) => questLifeStageTags.includes(tag));
          if (!hasMatch) return false;
        }
      }

      // 11. JSONB Journey Style Tags Match
      if (options.journeyStyleTags && options.journeyStyleTags.length > 0) {
        const questStyleTags = template.metadata.journey_style_tags ?? [];
        if (questStyleTags.length > 0) {
          const hasMatch = options.journeyStyleTags.some((tag) => questStyleTags.includes(tag));
          if (!hasMatch) return false;
        }
      }

      return true;
    });
  }

  /**
   * Calculate a match relevance score (0 - 100) for a template against user tags.
   */
  static calculateRelevanceScore(
    template: QuestTemplate,
    userProfile: {
      goals?: string[];
      lifeStage?: string;
      journeyStyle?: string;
      obstacles?: string[];
      spiritGuide?: string;
    },
  ): number {
    let score = 50; // Base score
    const meta = template.metadata;

    // Goals Match (+20)
    if (userProfile.goals && meta.goal_tags) {
      const matches = userProfile.goals.filter((g) => meta.goal_tags?.includes(g)).length;
      if (matches > 0) score += Math.min(20, matches * 10);
    }

    // Life Stage Match (+10)
    if (userProfile.lifeStage && meta.life_stage_tags?.includes(userProfile.lifeStage)) {
      score += 10;
    }

    // Journey Style Match (+10)
    if (userProfile.journeyStyle && meta.journey_style_tags?.includes(userProfile.journeyStyle)) {
      score += 10;
    }

    // Spirit Guide Match (+10)
    if (userProfile.spiritGuide && meta.spirit_guide_tags?.includes(userProfile.spiritGuide)) {
      score += 10;
    }

    return Math.min(100, score);
  }
}
