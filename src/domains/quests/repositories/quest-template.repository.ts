import { zustandStorage } from '@/core/storage/mmkv';
import { supabase } from '@/infrastructure/supabase/client';

import { STARTER_QUEST_TEMPLATES } from '../constants/starter-templates';
import { mapRowToQuestTemplate, type RawQuestTemplateRow } from '../models/quest-template.model';
import type { QuestCategory } from '../types/quest.enums';
import type { QuestTemplate } from '../types/quest.types';

const QUEST_TEMPLATES_CACHE_KEY = 'odyssey_quest_templates_cache';

export class QuestTemplateRepository {
  /**
   * Fetch all active quest templates from Supabase with MMKV cache and starter template fallback.
   */
  static async getActiveTemplates(): Promise<QuestTemplate[]> {
    try {
      const { data, error } = await supabase
        .from('quest_templates')
        .select('*')
        .eq('is_active', true);

      if (!error && data && data.length > 0) {
        const templates = data.map((row) => mapRowToQuestTemplate(row as RawQuestTemplateRow));
        try {
          await zustandStorage.setItem(QUEST_TEMPLATES_CACHE_KEY, JSON.stringify(templates));
        } catch {
          // ignore
        }
        return templates;
      }
    } catch {
      // Supabase query failed
    }

    const cached = await QuestTemplateRepository.getCachedTemplates();
    if (cached.length > 0) return cached;

    // Default starter templates fallback pool
    return STARTER_QUEST_TEMPLATES;
  }

  /**
   * Fetch template by slug.
   */
  static async getBySlug(slug: string): Promise<QuestTemplate | null> {
    const all = await QuestTemplateRepository.getActiveTemplates();
    return all.find((t) => t.slug === slug) ?? null;
  }

  /**
   * Fetch templates by category.
   */
  static async getByCategory(category: QuestCategory): Promise<QuestTemplate[]> {
    const all = await QuestTemplateRepository.getActiveTemplates();
    return all.filter((t) => t.category === category);
  }

  /**
   * Read templates from local MMKV storage cache.
   */
  static async getCachedTemplates(): Promise<QuestTemplate[]> {
    try {
      const cached = await zustandStorage.getItem(QUEST_TEMPLATES_CACHE_KEY);
      const raw = typeof cached === 'string' ? cached : await cached;
      if (raw) {
        return JSON.parse(raw);
      }
    } catch {
      // ignore
    }
    return [];
  }
}
