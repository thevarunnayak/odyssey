import type { Session, User } from '@supabase/supabase-js';

export interface UserProfile {
  id: string;
  full_name: string;
  avatar_url: string | null;
  spirit_guide?: string;
  secondary_spirit_guide?: string;
  onboarding_completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface AuthState {
  user: User | null;
  profile: UserProfile | null;
  session: Session | null;
  loading: boolean;
  initialized: boolean;
  authenticated: boolean;
}

export interface AuthError {
  message: string;
  code?: string;
}
