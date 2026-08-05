import { QuestTemplateRepository } from '../repositories/quest-template.repository';
import type { QuestCategory } from '../types/quest.enums';
import type { QuestFilterOptions, QuestTemplate } from '../types/quest.types';
import { QuestFilteringService } from './quest-filtering.service';

export class QuestLibraryService {
  /**
   * Get all active quest templates from the library.
   */
  static async getAllTemplates(): Promise<QuestTemplate[]> {
    return QuestTemplateRepository.getActiveTemplates();
  }

  /**
   * Get template by unique slug.
   */
  static async getTemplateBySlug(slug: string): Promise<QuestTemplate | null> {
    return QuestTemplateRepository.getBySlug(slug);
  }

  /**
   * Get templates by category.
   */
  static async getTemplatesByCategory(category: QuestCategory): Promise<QuestTemplate[]> {
    return QuestTemplateRepository.getByCategory(category);
  }

  /**
   * Search and filter library templates according to user criteria and tag options.
   */
  static async searchTemplates(options: QuestFilterOptions): Promise<QuestTemplate[]> {
    const all = await QuestTemplateRepository.getActiveTemplates();
    return QuestFilteringService.filterTemplates(all, options);
  }
}
