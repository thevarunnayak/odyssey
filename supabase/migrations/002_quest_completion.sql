-- ==============================================================================
-- ODYSSEY DATABASE MIGRATION: 002_quest_completion.sql
-- Description: Creates public.user_quests and public.user_achievements tables,
--              adds necessary columns to user_progress, and creates the complete_quest RPC.
-- ==============================================================================

-- 1. Create User Quests Table
CREATE TABLE IF NOT EXISTS public.user_quests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  quest_id UUID NOT NULL REFERENCES public.quest_templates(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'started', -- 'started', 'completed'
  reflection TEXT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT unique_user_quest UNIQUE (user_id, quest_id)
);

-- Enable RLS on user_quests
ALTER TABLE public.user_quests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can manage own quests" ON public.user_quests;
CREATE POLICY "Users can manage own quests"
  ON public.user_quests FOR ALL
  USING (auth.uid() = user_id);


-- 2. Create User Achievements Table
CREATE TABLE IF NOT EXISTS public.user_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  badge_name TEXT NOT NULL,
  unlocked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT unique_user_achievement UNIQUE (user_id, title)
);

-- Enable RLS on user_achievements
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own achievements" ON public.user_achievements;
CREATE POLICY "Users can view own achievements"
  ON public.user_achievements FOR SELECT
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own achievements" ON public.user_achievements;
CREATE POLICY "Users can insert own achievements"
  ON public.user_achievements FOR INSERT
  WITH CHECK (auth.uid() = user_id);


-- 3. Enhance user_progress table with last completion tracking columns
ALTER TABLE public.user_progress ADD COLUMN IF NOT EXISTS last_completion_date DATE NULL;
ALTER TABLE public.user_progress RENAME COLUMN streak TO streak_count; -- Ensure naming matches hook queries if needed

-- Create complete_quest database function (RPC)
CREATE OR REPLACE FUNCTION public.complete_quest(
  p_user_id UUID,
  p_quest_id UUID,
  p_reflection TEXT
)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_xp_reward INT;
  v_coin_reward INT;
  v_estimated_minutes INT;
  v_old_level INT;
  v_old_xp INT;
  v_old_coins INT;
  v_completed_quests INT;
  v_streak INT;
  v_last_completion_date DATE;
  v_new_xp INT;
  v_new_level INT;
  v_level_up BOOLEAN;
  v_required_xp INT;
  v_new_coins INT;
  v_new_completed_quests INT;
  v_new_streak INT;
  v_today DATE;
  v_completed_today INT;
  v_total_quests INT;
  v_remaining_today INT;
  v_completion_percentage INT;
  v_achievements_unlocked JSON;
BEGIN
  -- 1. Validate User exists
  IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE id = p_user_id) THEN
    RAISE EXCEPTION 'User profile does not exist';
  END IF;

  -- 2. Validate Quest exists and is active
  IF NOT EXISTS (SELECT 1 FROM public.quest_templates WHERE id = p_quest_id AND is_active = TRUE) THEN
    RAISE EXCEPTION 'Quest template does not exist or is inactive';
  END IF;

  -- 3. Validate if Quest is already completed
  IF EXISTS (
    SELECT 1 
    FROM public.user_quests 
    WHERE user_id = p_user_id 
      AND quest_id = p_quest_id 
      AND status = 'completed'
  ) THEN
    RAISE EXCEPTION 'Quest is already completed';
  END IF;

  -- 4. Retrieve Quest Details & Rewards
  SELECT xp_reward, coin_reward, estimated_minutes
  INTO v_xp_reward, v_coin_reward, v_estimated_minutes
  FROM public.quest_templates
  WHERE id = p_quest_id;

  -- 5. Mark Quest as Completed
  INSERT INTO public.user_quests (user_id, quest_id, status, reflection, completed_at, updated_at)
  VALUES (p_user_id, p_quest_id, 'completed', p_reflection, NOW(), NOW())
  ON CONFLICT (user_id, quest_id)
  DO UPDATE SET 
    status = 'completed', 
    reflection = p_reflection, 
    completed_at = NOW(), 
    updated_at = NOW();

  -- 6. Retrieve Current User Progress
  SELECT level, xp, coins, completed_quests, streak_count, last_completion_date
  INTO v_old_level, v_old_xp, v_old_coins, v_completed_quests, v_streak, v_last_completion_date
  FROM public.user_progress
  WHERE user_id = p_user_id;

  IF NOT FOUND THEN
    v_old_level := 1;
    v_old_xp := 0;
    v_old_coins := 0;
    v_completed_quests := 0;
    v_streak := 0;
    v_last_completion_date := NULL;
  END IF;

  -- 7. Calculate Level Up Progress
  v_new_xp := v_old_xp + v_xp_reward;
  v_new_level := v_old_level;
  v_level_up := FALSE;
  v_required_xp := v_new_level * 250;

  WHILE v_new_xp >= v_required_xp LOOP
    v_new_xp := v_new_xp - v_required_xp;
    v_new_level := v_new_level + 1;
    v_level_up := TRUE;
    v_required_xp := v_new_level * 250;
  END LOOP;

  v_new_coins := v_old_coins + v_coin_reward;
  v_new_completed_quests := v_completed_quests + 1;

  -- 8. Compute Daily Streak Progression
  v_today := CURRENT_DATE;

  IF v_last_completion_date IS NULL THEN
    v_new_streak := 1;
  ELSIF v_last_completion_date = v_today THEN
    v_new_streak := v_streak; -- Already counted today
  ELSIF v_last_completion_date = v_today - INTERVAL '1 day' THEN
    v_new_streak := v_streak + 1; -- Completed yesterday, continue streak
  ELSE
    v_new_streak := 1; -- Broke streak, reset
  END IF;

  -- 9. Atomic Update of User Progress
  INSERT INTO public.user_progress (user_id, level, xp, coins, streak_count, completed_quests, last_completion_date, updated_at)
  VALUES (p_user_id, v_new_level, v_new_xp, v_new_coins, v_new_streak, v_new_completed_quests, v_today, NOW())
  ON CONFLICT (user_id)
  DO UPDATE SET
    level = v_new_level,
    xp = v_new_xp,
    coins = v_new_coins,
    streak_count = v_new_streak,
    completed_quests = v_new_completed_quests,
    last_completion_date = v_today,
    updated_at = NOW();

  -- 10. Check & Grant Achievements
  -- Achievement: First Quest
  IF v_new_completed_quests >= 1 THEN
    INSERT INTO public.user_achievements (user_id, title, badge_name)
    VALUES (p_user_id, 'First Quest', 'owl')
    ON CONFLICT (user_id, title) DO NOTHING;
  END IF;

  -- Achievement: 10 Quests Completed
  IF v_new_completed_quests >= 10 THEN
    INSERT INTO public.user_achievements (user_id, title, badge_name)
    VALUES (p_user_id, '10 Quests Completed', 'wolf')
    ON CONFLICT (user_id, title) DO NOTHING;
  END IF;

  -- Achievement: 50 Quests Completed
  IF v_new_completed_quests >= 50 THEN
    INSERT INTO public.user_achievements (user_id, title, badge_name)
    VALUES (p_user_id, '50 Quests Completed', 'bear')
    ON CONFLICT (user_id, title) DO NOTHING;
  END IF;

  -- Achievement: 100 XP Earned
  IF (v_new_level - 1) * 250 + v_new_xp >= 100 THEN
    INSERT INTO public.user_achievements (user_id, title, badge_name)
    VALUES (p_user_id, '100 XP Earned', 'fox')
    ON CONFLICT (user_id, title) DO NOTHING;
  END IF;

  -- Achievement: 500 XP Earned
  IF (v_new_level - 1) * 250 + v_new_xp >= 500 THEN
    INSERT INTO public.user_achievements (user_id, title, badge_name)
    VALUES (p_user_id, '500 XP Earned', 'lion')
    ON CONFLICT (user_id, title) DO NOTHING;
  END IF;

  -- Achievement: 7 Day Streak
  IF v_new_streak >= 7 THEN
    INSERT INTO public.user_achievements (user_id, title, badge_name)
    VALUES (p_user_id, '7 Day Streak', 'eagle')
    ON CONFLICT (user_id, title) DO NOTHING;
  END IF;

  -- 11. Calculate Daily Aggregates for Returning JSON payload
  SELECT COUNT(*) INTO v_completed_today
  FROM public.user_quests
  WHERE user_id = p_user_id
    AND status = 'completed'
    AND completed_at::date = v_today;

  SELECT COALESCE(total_quests, 3) INTO v_total_quests
  FROM public.user_progress
  WHERE user_id = p_user_id;

  IF v_total_quests <= 0 THEN
    v_total_quests := 3;
  END IF;

  v_remaining_today := GREATEST(0, v_total_quests - v_completed_today);
  v_completion_percentage := ((v_completed_today::float / v_total_quests::float) * 100)::int;

  -- Collect newly unlocked achievements in this transaction to return to frontend
  SELECT COALESCE(json_agg(title), '[]'::json) INTO v_achievements_unlocked
  FROM public.user_achievements
  WHERE user_id = p_user_id 
    AND unlocked_at >= NOW() - INTERVAL '5 seconds';

  RETURN json_build_object(
    'success', TRUE,
    'xpEarned', v_xp_reward,
    'coinsEarned', v_coin_reward,
    'previousLevel', v_old_level,
    'currentLevel', v_new_level,
    'levelUp', v_level_up,
    'currentXP', v_new_xp,
    'nextLevelXP', v_new_level * 250,
    'completedToday', v_completed_today,
    'remainingToday', v_remaining_today,
    'completionPercentage', v_completion_percentage,
    'currentStreak', v_new_streak,
    'achievementsUnlocked', v_achievements_unlocked
  );
END;
$$;
