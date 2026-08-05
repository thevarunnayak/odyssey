import type { Session, User } from '@supabase/supabase-js';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { zustandStorage } from '@/core/storage/mmkv';
import { supabase } from '@/infrastructure/supabase/client';

import { AuthService } from '../services/auth.service';
import type { UserProfile } from '../types/auth.types';
import type { SignInFormData, SignUpFormData } from '../validators/auth.validator';

interface AuthStoreState {
  user: User | null;
  profile: UserProfile | null;
  session: Session | null;
  loading: boolean;
  initialized: boolean;
  authenticated: boolean;
  error: string | null;

  // Actions
  initialize: () => Promise<void>;
  signIn: (data: SignInFormData) => Promise<void>;
  signUp: (data: SignUpFormData) => Promise<{ needVerification: boolean }>;
  verifySignUpOtp: (email: string, token: string) => Promise<void>;
  sendLoginOtp: (email: string) => Promise<void>;
  verifyLoginOtp: (email: string, token: string) => Promise<void>;
  resendSignUpOtp: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  fetchProfile: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthStoreState>()(
  persist(
    (set, get) => ({
      user: null,
      profile: null,
      session: null,
      loading: false,
      initialized: false,
      authenticated: false,
      error: null,

      clearError: () => set({ error: null }),

      initialize: async () => {
        try {
          set({ loading: true });
          const session = await AuthService.getSession();

          if (session?.user) {
            const profile = await AuthService.getProfile(session.user.id);
            set({
              user: session.user,
              session,
              profile,
              authenticated: true,
              initialized: true,
              loading: false,
            });
          } else {
            set({
              user: null,
              session: null,
              profile: null,
              authenticated: false,
              initialized: true,
              loading: false,
            });
          }

          // Subscribe to Supabase Auth changes
          supabase.auth.onAuthStateChange(async (_event, newSession) => {
            if (newSession?.user) {
              const profile = await AuthService.getProfile(newSession.user.id);
              set({
                user: newSession.user,
                session: newSession,
                profile,
                authenticated: true,
                initialized: true,
              });
            } else {
              set({
                user: null,
                session: null,
                profile: null,
                authenticated: false,
                initialized: true,
              });
            }
          });
        } catch {
          set({
            user: null,
            session: null,
            profile: null,
            authenticated: false,
            initialized: true,
            loading: false,
          });
        }
      },

      signIn: async (data: SignInFormData) => {
        try {
          set({ loading: true, error: null });
          const { user, session } = await AuthService.signIn(data);
          let profile: UserProfile | null = null;
          if (user) {
            profile = await AuthService.getProfile(user.id);
          }
          set({
            user,
            session,
            profile,
            authenticated: Boolean(session),
            loading: false,
          });
        } catch (err) {
          set({ loading: false });
          throw err;
        }
      },

      signUp: async (data: SignUpFormData) => {
        try {
          set({ loading: true, error: null });
          const { user, session } = await AuthService.signUp(data);
          let profile: UserProfile | null = null;
          if (user) {
            profile = await AuthService.getProfile(user.id);
          }
          set({
            user,
            session,
            profile,
            authenticated: Boolean(session),
            loading: false,
          });
          return { needVerification: !session };
        } catch (err) {
          set({ loading: false });
          throw err;
        }
      },

      verifySignUpOtp: async (email: string, token: string) => {
        try {
          set({ loading: true, error: null });
          const { user, session } = await AuthService.verifySignUpOtp(email, token);
          let profile: UserProfile | null = null;
          if (user) {
            profile = await AuthService.ensureProfile(user.id, user.user_metadata?.full_name);
          }
          set({
            user,
            session,
            profile,
            authenticated: Boolean(session),
            loading: false,
          });
        } catch (err) {
          set({ loading: false });
          throw err;
        }
      },

      sendLoginOtp: async (email: string) => {
        try {
          set({ loading: true, error: null });
          await AuthService.sendLoginOtp(email);
          set({ loading: false });
        } catch (err) {
          set({ loading: false });
          throw err;
        }
      },

      verifyLoginOtp: async (email: string, token: string) => {
        try {
          set({ loading: true, error: null });
          const { user, session } = await AuthService.verifyLoginOtp(email, token);
          let profile: UserProfile | null = null;
          if (user) {
            profile = await AuthService.getProfile(user.id);
          }
          set({
            user,
            session,
            profile,
            authenticated: Boolean(session),
            loading: false,
          });
        } catch (err) {
          set({ loading: false });
          throw err;
        }
      },

      resendSignUpOtp: async (email: string) => {
        try {
          set({ loading: true, error: null });
          await AuthService.resendSignUpOtp(email);
          set({ loading: false });
        } catch (err) {
          set({ loading: false });
          throw err;
        }
      },

      signOut: async () => {
        try {
          set({ loading: true, error: null });
          await AuthService.signOut();
          set({
            user: null,
            session: null,
            profile: null,
            authenticated: false,
            loading: false,
          });
        } catch (err) {
          set({ loading: false });
          throw err;
        }
      },

      forgotPassword: async (email: string) => {
        try {
          set({ loading: true, error: null });
          await AuthService.forgotPassword(email);
          set({ loading: false });
        } catch (err) {
          set({ loading: false });
          throw err;
        }
      },

      fetchProfile: async () => {
        const currentUser = get().user;
        if (!currentUser) return;
        try {
          const profile = await AuthService.getProfile(currentUser.id);
          set({ profile });
        } catch {
          // Keep existing state on fetch error
        }
      },
    }),
    {
      name: 'odyssey-auth-store',
      storage: createJSONStorage(() => zustandStorage),
      partialize: (state) => ({
        authenticated: state.authenticated,
        profile: state.profile,
      }),
    },
  ),
);
