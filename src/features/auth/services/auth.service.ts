import type { Session, User } from '@supabase/supabase-js';

import { zustandStorage } from '@/core/storage/mmkv';
import { supabase } from '@/infrastructure/supabase/client';

import type { UserProfile } from '../types/auth.types';
import type { SignInFormData, SignUpFormData } from '../validators/auth.validator';

export class AuthService {
  /**
   * Register a new user using Email & Password.
   * Supabase automatically sends an Email OTP code.
   */
  static async signUp(
    data: SignUpFormData,
  ): Promise<{ user: User | null; session: Session | null }> {
    const { data: res, error } = await supabase.auth.signUp({
      email: data.email.trim(),
      password: data.password,
      options: {
        data: {
          full_name: data.fullName.trim(),
        },
      },
    });

    if (error) {
      throw error;
    }

    return { user: res.user, session: res.session };
  }

  /**
   * Verify Signup Email 6-digit OTP code.
   */
  static async verifySignUpOtp(
    email: string,
    token: string,
  ): Promise<{ user: User | null; session: Session | null }> {
    const firstTry = await supabase.auth.verifyOtp({
      email: email.trim(),
      token: token.trim(),
      type: 'signup',
    });

    if (firstTry.error) {
      const secondTry = await supabase.auth.verifyOtp({
        email: email.trim(),
        token: token.trim(),
        type: 'email',
      });
      if (secondTry.error) {
        throw firstTry.error;
      }
      return { user: secondTry.data.user, session: secondTry.data.session };
    }

    return { user: firstTry.data.user, session: firstTry.data.session };
  }

  /**
   * Send 6-digit OTP code for Login (existing users).
   */
  static async sendLoginOtp(email: string): Promise<void> {
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        shouldCreateUser: false,
      },
    });

    if (error) {
      throw error;
    }
  }

  /**
   * Verify Login Email 6-digit OTP code.
   */
  static async verifyLoginOtp(
    email: string,
    token: string,
  ): Promise<{ user: User | null; session: Session | null }> {
    const { data: res, error } = await supabase.auth.verifyOtp({
      email: email.trim(),
      token: token.trim(),
      type: 'email',
    });

    if (error) {
      throw error;
    }

    return { user: res.user, session: res.session };
  }

  /**
   * Authenticate existing user with Email & Password.
   */
  static async signIn(
    data: SignInFormData,
  ): Promise<{ user: User | null; session: Session | null }> {
    const { data: res, error } = await supabase.auth.signInWithPassword({
      email: data.email.trim(),
      password: data.password,
    });

    if (error) {
      throw error;
    }

    return { user: res.user, session: res.session };
  }

  /**
   * Sign out the active user session.
   */
  static async signOut(): Promise<void> {
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw error;
    }
  }

  /**
   * Trigger password reset email.
   */
  static async forgotPassword(email: string): Promise<void> {
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim());
    if (error) {
      throw error;
    }
  }

  /**
   * Resend signup verification OTP email.
   */
  static async resendSignUpOtp(email: string): Promise<void> {
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email: email.trim(),
    });
    if (error) {
      throw error;
    }
  }

  /**
   * Get active user session and verify user still exists on server.
   */
  static async getSession(): Promise<Session | null> {
    const { data, error } = await supabase.auth.getSession();
    if (error || !data.session) {
      return null;
    }

    // Server check: Verify user was not deleted in Supabase Auth Dashboard
    try {
      const { data: userData, error: userError } = await supabase.auth.getUser();
      if (userError || !userData.user) {
        await supabase.auth.signOut();
        await zustandStorage.removeItem('odyssey_user_profile');
        await zustandStorage.removeItem('odyssey-auth-store');
        return null;
      }
    } catch {
      // Offline fallback: allow cached session
    }

    return data.session;
  }

  /**
   * Fetch active user profile details from public.profiles table or local MMKV fallback.
   */
  static async getProfile(userId: string): Promise<UserProfile | null> {
    let localProfile: UserProfile | null = null;
    try {
      const cached = await zustandStorage.getItem('odyssey_user_profile');
      if (cached) {
        localProfile = JSON.parse(cached);
      }
    } catch {
      // ignore
    }

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (!error && data) {
        const merged = { ...data };
        // Preserve onboarding_completed = true if completed locally
        if (localProfile?.onboarding_completed) {
          merged.onboarding_completed = true;
          if (!data.onboarding_completed) {
            await supabase.from('profiles').update({ onboarding_completed: true }).eq('id', userId);
          }
        }

        try {
          await zustandStorage.setItem('odyssey_user_profile', JSON.stringify(merged));
        } catch {
          // ignore
        }
        return merged as UserProfile;
      }
    } catch {
      // Supabase query failed
    }

    if (localProfile) {
      return localProfile;
    }

    return null;
  }

  /**
   * Ensure user profile exists after OTP verification.
   */
  static async ensureProfile(userId: string, fullName?: string): Promise<UserProfile | null> {
    const existing = await this.getProfile(userId);
    if (existing) return existing;

    const { data, error } = await supabase
      .from('profiles')
      .insert({
        id: userId,
        full_name: fullName ?? 'Explorer',
        onboarding_completed: false,
      })
      .select('*')
      .maybeSingle();

    if (error) {
      return null;
    }

    return data as UserProfile;
  }
}
