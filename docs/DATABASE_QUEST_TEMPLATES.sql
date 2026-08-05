-- ODYSSEY PHASE 2: QUEST ENGINE FOUNDATION
-- Database Migration Script for quest_templates table

CREATE TABLE IF NOT EXISTS public.quest_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  subcategory TEXT,
  difficulty TEXT NOT NULL DEFAULT 'Easy',
  estimated_minutes INT NOT NULL DEFAULT 15,
  energy_level TEXT NOT NULL DEFAULT 'Medium',
  xp_reward INT NOT NULL DEFAULT 50,
  coin_reward INT NOT NULL DEFAULT 10,
  repeatable BOOLEAN NOT NULL DEFAULT TRUE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  minimum_level INT NOT NULL DEFAULT 1,
  maximum_level INT,
  time_of_day TEXT NOT NULL DEFAULT 'Any',
  season TEXT NOT NULL DEFAULT 'Any',
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create GIN Index for fast JSONB tag array searches
CREATE INDEX IF NOT EXISTS idx_quest_templates_metadata ON public.quest_templates USING GIN (metadata);
CREATE INDEX IF NOT EXISTS idx_quest_templates_category ON public.quest_templates (category);
CREATE INDEX IF NOT EXISTS idx_quest_templates_active ON public.quest_templates (is_active);

-- Enable Row Level Security (RLS)
ALTER TABLE public.quest_templates ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view active quest templates" ON public.quest_templates;
CREATE POLICY "Public can view active quest templates"
  ON public.quest_templates FOR SELECT
  USING (is_active = TRUE);
