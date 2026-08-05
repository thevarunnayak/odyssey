# ODYSSEY - Permanent Design System Specification

## 1. Brand Philosophy & Core Identity

### App Identity

- **Name**: ODYSSEY
- **Tagline**: _Turn your goals into adventures._
- **Brand Archetype**: The **Modern Explorer**

### Brand Tone & Atmosphere

Odyssey blends the precision and minimalism of **Apple**, the fluid customizability of **Arc Browser**, the geographic wonder of **National Geographic**, and the physical elegance of **premium travel journals and modern cartography**.

#### Strictly Prohibited Aesthetics:

- ❌ **NOT Fantasy**: No magic scrolls, dragons, mana bars, or mystical runes.
- ❌ **NOT Medieval**: No shields, swords, wooden plaques, or parchment textures.
- ❌ **NOT Gaming**: No pixel art, retro HP bars, arcade sounds, or cartoonish avatars.
- ❌ **NOT Productivity Software**: No dense corporate spreadsheets, blue default buttons, or sterile admin forms.

---

## 2. Color System & Semantic Tokens

The Odyssey palette is dark-first, grounded, and sophisticated. Every UI component MUST consume **Semantic Tokens**. Hardcoding hex colors or introducing unapproved palette shades is strictly forbidden.

### Primary Palette Definition

- **Charcoal (`#0B0D0E` to `#F8FAFC`)**: Base structure, deep atmosphere, typography, and card surfaces.
- **Emerald (`#10B981`)**: Primary action, quest completion, and key momentum indicators.
- **Teal (`#14B8A6`)**: Secondary emphasis, discovery tracking, and navigation focus states.
- **Treasure Gold (`#F59E0B`)**: Milestones, achievements, rewards, and streak highlights.

### Permanent Semantic Token Specifications

| Token Name        | Hex Code  | Purpose & Usage                                                        |
| :---------------- | :-------- | :--------------------------------------------------------------------- |
| `background`      | `#0B0D0E` | Main application backdrop (Charcoal 950)                               |
| `surface`         | `#121518` | Top navigation headers, tab bars, standard list item backgrounds       |
| `surfaceElevated` | `#1A1E23` | Floating cards, modal sheets, popover surfaces                         |
| `card`            | `#15191E` | Container background for Quest, Journey, and Achievement cards         |
| `primary`         | `#10B981` | Main interactive CTA buttons, active progress rings, completion states |
| `secondary`       | `#14B8A6` | Secondary action buttons, active tab indicators, category chips        |
| `accent`          | `#F59E0B` | Highlight banners, quest reward indicators, level-up milestones        |
| `treasureGold`    | `#F59E0B` | Badges, streak flames, achievement stars, currency counts              |
| `success`         | `#10B981` | Verification checkmarks, positive delta indicators                     |
| `warning`         | `#F59E0B` | Expiration warnings, streak freeze alerts                              |
| `error`           | `#EF4444` | Destructive action buttons, validation errors, quest failure state     |
| `border`          | `#252B32` | 1px card borders, input borders, divider outlines                      |
| `divider`         | `#1F242B` | Horizontal rules, list section separators                              |
| `textPrimary`     | `#F8FAFC` | Screen titles, primary headings, high-contrast body text               |
| `textSecondary`   | `#94A3B8` | Subheadings, card metadata, active field labels                        |
| `muted`           | `#68778D` | Timestamps, inactive tab labels, secondary metadata                    |
| `disabled`        | `#343C46` | Inactive button fills, disabled input text                             |

---

## 3. Typography System & Scale

### Font Allocation Rules

#### 1. Brand Font: `Cinzel`

- **STRICT PROHIBITION**: `Cinzel` is **ONLY** used for the Splash Logo, marketing materials, and high-level brand identity.
- **NEVER** use `Cinzel` inside the application UI (buttons, cards, navigation, titles, or body text).

#### 2. Application Font: `Plus Jakarta Sans`

- Universal UI typeface used for **ALL** application text across iOS, Android, and Web.

---

### Typography Scale Tokens

| Token Name    | Typeface          | Size | Weight         | Line Height | Case / Tracking  | Usage                            |
| :------------ | :---------------- | :--- | :------------- | :---------- | :--------------- | :------------------------------- |
| `Display`     | Plus Jakarta Sans | 36px | 700 (Bold)     | 44px        | Normal           | Hero banners, milestone intros   |
| `Headline XL` | Plus Jakarta Sans | 30px | 700 (Bold)     | 38px        | Normal           | Primary screen headers           |
| `Headline LG` | Plus Jakarta Sans | 24px | 600 (SemiBold) | 32px        | Normal           | Section headers, modal titles    |
| `Headline MD` | Plus Jakarta Sans | 20px | 600 (SemiBold) | 28px        | Normal           | Card titles, drawer headings     |
| `Title`       | Plus Jakarta Sans | 18px | 500 (Medium)   | 24px        | Normal           | List headers, field titles       |
| `Body`        | Plus Jakarta Sans | 16px | 400 (Regular)  | 24px        | Normal           | Standard body copy, inputs       |
| `Caption`     | Plus Jakarta Sans | 12px | 400 (Regular)  | 16px        | Normal           | Secondary text, helper labels    |
| `Metadata`    | Plus Jakarta Sans | 11px | 500 (Medium)   | 14px        | UPPERCASE (+1px) | Tags, timestamps, category chips |
| `Button`      | Plus Jakarta Sans | 14px | 600 (SemiBold) | 20px        | Normal           | Interactive button labels        |

---

## 4. Spacing System (8pt Grid)

All component dimensions, margins, padding, and layout grids adhere strictly to an **8pt Grid System**.

| Token         | Pixels | Grid Multiple | Typical Usage                                  |
| :------------ | :----- | :------------ | :--------------------------------------------- |
| `spacing[1]`  | 4px    | 0.5x          | Icon-to-text gap, badge inner padding          |
| `spacing[2]`  | 8px    | 1.0x          | Small component gap, compact padding           |
| `spacing[3]`  | 12px   | 1.5x          | Standard card inner padding                    |
| `spacing[4]`  | 16px   | 2.0x          | Screen side margins, default container padding |
| `spacing[6]`  | 24px   | 3.0x          | Section gaps, header bottom margins            |
| `spacing[8]`  | 32px   | 4.0x          | Major layout gaps, modal container margins     |
| `spacing[12]` | 48px   | 6.0x          | Hero section spacing                           |

---

## 5. Radius System

Shape language relies on smooth, modern rounded corners that feel architectural and tactile.

| Radius Token | Value  | Applied Components                                  |
| :----------- | :----- | :-------------------------------------------------- |
| `small`      | 6px    | Badges, small tags, inline code snippets            |
| `medium`     | 12px   | Form inputs, standard buttons, dialog action boxes  |
| `large`      | 16px   | Quest cards, Journey cards, Achievement cards       |
| `extraLarge` | 24px   | Bottom sheets, modal containers, hero banners       |
| `pill`       | 9999px | Avatars, floating pill buttons, active status chips |

---

## 6. Elevation, Atmosphere & Layering

### Shadow Prohibition & Depth Rules

To maintain a modern cartographic feel, **heavy drop shadows are prohibited**. Depth is created exclusively via:

1. **Background Layering**: Contrast created by shifting from `background` (`#0B0D0E`) to `surface` (`#121518`) to `surfaceElevated` (`#1A1E23`).
2. **1px Subtle Borders**: All floating cards and inputs use 1px borders (`#252B32`).
3. **Ambient Glow Accents**:
   - `glowEmerald`: Subtle `#10B981` ambient glow (opacity 0.35, radius 16) used for active quest highlights.
   - `glowGold`: Subtle `#F59E0B` ambient glow (opacity 0.40, radius 16) used for level-ups and treasure unlocks.

---

## 7. Iconography & Brand Identity

### The Compass Symbol

The **Compass** is Odyssey’s central identity mark. It symbolizes direction, purpose, exploration, and progress.

### Universal Icon Style Guidelines

- **Stroke Weight**: Thin, uniform 1.5px to 2.0px stroke.
- **Caps & Joins**: Round stroke caps, geometric join radius.
- **Style**: Minimalist, geometric, non-skeuomorphic.
- **Coloring**: Consumes `textPrimary` by default, or semantic status tokens (`primary`, `treasureGold`).

---

## 8. Motion Principles

Motion in Odyssey communicates intent, momentum, and premium craftsmanship.

- **Philosophy**: Elegant, smooth, and purposeful.
- **Prohibitions**: **NOT** bouncy, **NOT** playful, **NOT** rubber-banding.
- **Transitions**:
  - Screen transitions: Fade-slide with cubic-bezier (`[0, 0, 0.2, 1]`) over 300ms.
  - Interactive press feedback: Subtle scale shrink (`0.98`) over 150ms.
  - Sheet entrances: Spring slide with low damping over 350ms.

---

## 9. Component Visual Language Specifications

### Buttons

- **Primary Button**: `primary` fill (`#10B981`), `textPrimary` contrast label, `medium` radius (12px), 48px height, `Button` typography (14px SemiBold).
- **Secondary Button**: `surfaceElevated` fill, 1px `border` outline, `textPrimary` label.
- **Ghost Button**: Transparent background, `secondary` text color, subtle hover/press state.

### Cards

- **Container**: `card` fill (`#15191E`), 1px `border` outline (`#252B32`), `large` radius (16px), 16px inner padding.

### Inputs

- **Container**: `surface` fill (`#121518`), 1px `border` outline (`#252B32`), `medium` radius (12px), 48px height.
- **Focus State**: Border transitions to `primary` (`#10B981`) with subtle emerald ambient glow.

### Quest Cards

- Structured layout with category metadata tag (top), title (18px Medium), progress bar (6px height, `primary` gradient fill), and reward chip (`treasureGold` text).

### Journey Cards

- Waypoint milestone timeline indicators, route connectors using 2px `divider` lines, active step highlighted in `secondary` Teal.

### Achievement Cards

- Dark surface background with `glowGold` accent, circular icon frame with 1.5px gold border, title (16px SemiBold), unlocked timestamp metadata.

### Navigation & Bottom Sheets

- **Bottom Navigation Bar**: `surface` fill (`#121518`), 1px top `divider` line, active items highlighted with `primary` Emerald indicator.
- **Bottom Sheets**: `surfaceElevated` fill (`#1A1E23`), `extraLarge` top radius (24px), centered drag handle bar (4px height, `muted` color).
