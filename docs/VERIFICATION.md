# Odyssey - Verification & Testing Guide (`docs/VERIFICATION.md`)

This living document provides step-by-step instructions, terminal commands, and app navigation routes to verify all current and incoming changes in the Odyssey codebase.

---

## Milestone 1: Foundation Setup Verification

### 1. Code Quality & Static Analysis Checks

Run these terminal commands from the project root directory (`/Users/varunnayak/Documents/proj/odyssey`):

#### A. Type Check

Verifies strict TypeScript compilation without type errors or broken imports.

```bash
npm run typecheck
```

#### B. ESLint Check

Verifies strict quality rules (no `any`, no unused variables, no production `console.log`, prefer `const`).

```bash
npm run lint
```

#### C. Prettier Code Style Check

```bash
npm run format:check
```

---

## Milestone 2: Authentication Module Verification (Email OTP Update)

### 1. Database Migration Setup

Copy the content of [supabase/migrations/001_profiles.sql](file:///Users/varunnayak/Documents/proj/odyssey/supabase/migrations/001_profiles.sql) and execute it in your Supabase Dashboard under **SQL Editor** -> **New Query** -> **Run**.

### 2. Environment Credentials Setup

Create `.env.local` in project root:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-supabase-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. Screen & Route Navigation Matrix

Launch the server with `npm run web` or `npx expo run:ios`:

| Route Path                | Auth Screen             | Purpose & Expected Behavior                                                                                                                                                                                                                                         |
| :------------------------ | :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/(auth)/welcome`         | Welcome Screen          | Renders Odyssey brand icon, tagline, description, "Get Started" (Sign Up CTA), and "I already have an account" (Sign In CTA). No social logins.                                                                                                                     |
| `/(auth)/sign-in`         | Sign In Screen          | Features `Password` and `OTP` tab switcher (`SegmentedControl`). Password tab supports Email + Password login. OTP tab sends 6-digit OTP code to user's email.                                                                                                      |
| `/(auth)/sign-up`         | Sign Up Screen          | Full Name, Email, Password, Confirm Password inputs. Form validation checks for strong password & matching confirmation. On submission, directs to OTP verification (`/verify-otp?email=...&purpose=signup`).                                                       |
| `/(auth)/verify-otp`      | OTP Verification Screen | Single reusable screen supporting `signup` and `login` OTP verification. Contains 6-digit PIN box array (`OTPInput`), 60s countdown timer (`OTPTimer`), and Resend code button. Verification automatically authenticates and redirects directly to `/(onboarding)`. |
| `/(auth)/forgot-password` | Forgot Password Screen  | Email input form. Upon submission, transitions to success state confirming reset email dispatched.                                                                                                                                                                  |

### 4. Route Guard & Session Protection Testing

1. **Unauthenticated Access**:
   - Open app without active session -> Automatically redirects to `/(auth)/welcome`.
2. **Sign Up with OTP**:
   - Complete form on `/(auth)/sign-up` -> Directs to `/verify-otp?purpose=signup` -> Enter 6-digit OTP -> User is authenticated -> Profile created -> Redirects DIRECTLY to `/(onboarding)`.
3. **Sign In with OTP**:
   - On `/(auth)/sign-in`, switch to `OTP` tab -> Enter Email -> Click "Send OTP Code" -> Directs to `/verify-otp?purpose=login` -> Enter 6-digit OTP -> Authenticated -> Redirects to `/(onboarding)` or `/(tabs)`.
4. **Persistent Session**:
   - Refresh browser or restart app -> Session restored from MMKV -> Automatically routes to app state without requiring re-authentication.
