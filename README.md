# Odyssey

> Turn your goals into adventures.

Odyssey is a mobile application that transforms real-life goals into engaging adventures using quests, progression systems, rewards, achievements, social features, and personalization.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Architecture](#architecture)
- [Folder Structure](#folder-structure)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Scripts](#scripts)
- [Conventions](#conventions)
- [Future Roadmap](#future-roadmap)

---

## Project Overview

Odyssey reimagines personal productivity and goal achievement through gamified adventure mechanics. Users decompose long-term life goals into actionable quests, earn experience points (XP), unlock rewards, maintain streaks, and collaborate with friends in adventuring circles.

---

## Architecture

Odyssey follows a **Feature-First Architecture** with a dedicated **Game/Logic Engine** layer:

- **Core (`src/core`)**: Application bootstrap, configuration, navigation root, theme system, storage adapters, and global providers.
- **Engine (`src/engine`)**: Pure business logic modules (quest state machines, XP formulas, streak tracking, AI goal breakdown). Business logic is isolated from UI components.
- **Features (`src/features`)**: Self-contained domain modules containing UI screens, components, feature stores, and services.
- **Shared (`src/shared`)**: Reusable UI components, design system primitives, custom hooks, icons, and utilities.
- **Infrastructure (`src/infrastructure`)**: External services integration, Supabase client, repositories, caching, and sync.

---

## Folder Structure

```
odyssey/
├── app/                  # Expo Router filesystem navigation routes
├── src/
│   ├── core/             # Bootstrap, config, theme, providers, storage, errors
│   ├── engine/           # Game & logic calculation engines (quest, xp, streak, etc.)
│   ├── features/         # Modular feature domain modules (17 feature domains)
│   ├── shared/           # Reusable UI primitives, components, hooks, utils
│   ├── infrastructure/   # Supabase client, repository pattern, API & sync
│   ├── hooks/            # Global custom hooks
│   ├── styles/           # Global CSS styles (NativeWind / Tailwind)
│   └── types/            # Global TypeScript definitions
├── assets/               # Static assets (fonts, images, icons)
├── docs/                 # System documentation
├── supabase/             # Supabase migrations & configurations
├── scripts/              # Build & maintenance scripts
└── .github/              # GitHub Actions workflows & issue templates
```

---

## Tech Stack

- **Framework**: React Native, Expo (SDK 51+), Expo Router, TypeScript
- **Styling**: NativeWind v4, Tailwind CSS, tailwind-merge, clsx
- **Animations & Graphics**: React Native Reanimated, Gesture Handler, Skia, Lottie, Expo Blur, Expo Linear Gradient
- **Backend & Database**: Supabase (`@supabase/supabase-js`)
- **State Management**: Zustand, TanStack Query (`@tanstack/react-query`)
- **Forms & Validation**: React Hook Form, Zod
- **Storage**: MMKV (`react-native-mmkv`)
- **Lists**: FlashList (`@shopify/flash-list`)
- **Notifications**: Expo Notifications
- **Utilities**: dayjs, nanoid, react-native-safe-area-context, react-native-svg
- **Quality & Tooling**: ESLint, Prettier, Husky, lint-staged, Commitlint, EditorConfig

---

## Getting Started

### Prerequisites

- Node.js >= 18
- npm or yarn
- Expo Go app or iOS Simulator / Android Emulator

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-repo/odyssey.git
   cd odyssey
   ```
2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
4. Start the Expo development server:
   ```bash
   npm run start
   ```

---

## Scripts

- `npm run start`: Launch Expo dev server.
- `npm run ios`: Launch iOS simulator.
- `npm run android`: Launch Android emulator.
- `npm run web`: Launch web dev build.
- `npm run typecheck`: Run TypeScript static type check across codebase.
- `npm run lint`: Run ESLint checks.
- `npm run lint:fix`: Automatically fix lint errors.
- `npm run format`: Format files with Prettier.
- `npm run format:check`: Check code formatting compliance.

---

## Verification & Testing

Detailed step-by-step verification commands, routes, and expected outcomes are maintained in [docs/VERIFICATION.md](file:///Users/varunnayak/Documents/proj/odyssey/docs/VERIFICATION.md).

---

## Conventions

- **Components**: PascalCase (e.g. `QuestCard.tsx`).
- **Hooks**: camelCase beginning with `use` (e.g. `useQuestState.ts`).
- **Files/Folders**: kebab-case unless React components (e.g. `base.repository.ts`, `auth/`).
- **Types/Interfaces**: PascalCase (e.g. `QuestObjective`).
- **Constants**: UPPER_SNAKE_CASE (e.g. `DEFAULT_XP_MULTIPLIER`).
- **Imports**: Absolute path aliases (`@/core`, `@/shared`, `@/features`, `@/engine`, `@/infrastructure`).

---

## Future Roadmap

- **Milestone 1**: Project Foundation Setup (Current)
- **Milestone 2**: Core Engine Implementation (Quest, XP, Streak, Rewards)
- **Milestone 3**: Authentication, User Profile & Onboarding
- **Milestone 4**: Goal & Quest Management UI
- **Milestone 5**: Social Adventuring Circles & Leaderboards
- **Milestone 6**: AI Companion & Dynamic Adventure Personalization
