# Pic 2 Plate — Frontend CLAUDE.md

This file governs all AI-assisted development in the `frontend/` directory.
Read it in full before writing any code.

---

## Product Context

**Pic 2 Plate** is an AI-powered recipe recommendation SaaS app for iOS and Android.
Users photograph their fridge → AI detects ingredients → AI generates personalized recipes.

**Primary users:** Metro India professionals (26–35) and college students (18–23).
**Key differentiator:** Camera-first, India-aware, full in-app recipes — no manual entry, no external links.
**Monetization:** Freemium — 5 free scans/month; premium via RevenueCat subscription.

---

## Tech Stack (Locked — Do Not Change Without Architecture Review)

| Layer | Technology |
|---|---|
| Framework | React Native + Expo SDK (managed workflow) |
| Routing | Expo Router (file-based, `app/` directory) |
| Client state | Zustand |
| Server state | TanStack Query (React Query v5) |
| Fast KV storage | react-native-mmkv |
| Structured offline | Expo SQLite |
| HTTP client | Axios (singleton at `src/shared/services/api-client.ts`) |
| Font | Nunito Sans (via `expo-google-fonts/nunito-sans`) |
| Icons | MaterialCommunityIcons (via `expo-vector-icons`) |
| Lists | `@shopify/flash-list` (recipe list, social feed) |
| Images | `expo-image` (replaces React Native `Image`) |
| Analytics | PostHog (`posthog-react-native`) |
| Errors | Sentry (`@sentry/react-native`) |
| Subscriptions | RevenueCat (`react-native-purchases`) |
| E2E testing | Maestro (YAML-based) |
| Unit/integration | Jest + `@testing-library/react-native` |

---

## Non-Negotiable Architecture Rules

Violating these rules requires explicit sign-off — never break them silently.

### 1. No Cross-Feature Imports
`src/features/scan` CANNOT import from `src/features/recipes`.
Cross-feature data flows only via:
- Shared Zustand stores in `src/shared/stores/`
- Expo Router navigation params

### 2. All API Calls Through the Singleton API Client
All HTTP calls go through `src/shared/services/api-client.ts`.
No bare `fetch()` calls. No Axios instances created in features.
Feature services call the shared client, hooks call feature services, components call hooks.

```
Component → TanStack Query hook → Feature service → api-client.ts → FastAPI backend
```

### 3. No OpenAI Keys in the Mobile Bundle
All AI calls (GPT-4 Vision, GPT-4o) are proxied through the FastAPI backend.
The mobile app NEVER holds or sends OpenAI API keys.

### 4. Allergen Safety is Dual-Enforced — Never Weaken It
- Allergens are injected as hard constraints in every recipe generation prompt (backend).
- Server-side validation checks every generated recipe before returning to client.
- `AllergenWarningBanner` in `src/features/recipes/components/AllergenWarningBanner.tsx` is ALWAYS rendered on every recipe card — never conditionally hidden, never removed.
- Allergen data must NEVER appear in analytics events (PostHog).

### 5. Entitlements Are UI-Only on the Client
`entitlements.store.ts` is for UI gating only (show/hide premium content).
Every premium API endpoint validates entitlements server-side via Supabase `users.is_premium`.
Never trust client-reported entitlement status for actual access control.

### 6. Zero Hardcoded Strings
Every user-facing string MUST live in `src/shared/i18n/locales/en-IN.json`.
Use `t('namespace.key')` in all components. No string literals in JSX.

### 7. Shared Has No Business Logic
`src/shared/` contains UI primitives, utilities, and infrastructure only.
Feature-specific logic belongs in `src/features/[feature]/`.

---

## Folder Structure

```
frontend/
├── app/                          ← Expo Router routes (files = routes)
│   ├── _layout.tsx               ← Root layout: providers, Sentry, PostHog, fonts
│   ├── +not-found.tsx            ← 404 handler
│   ├── index.tsx                 ← Redirect: /welcome or /(tabs)/home
│   ├── (auth)/                   ← Unauthenticated stack (no tab bar)
│   │   ├── _layout.tsx
│   │   ├── welcome.tsx
│   │   ├── sign-in.tsx
│   │   ├── sign-up.tsx
│   │   └── forgot-password.tsx
│   ├── (onboarding)/             ← Progressive onboarding (progress bar layout)
│   │   ├── _layout.tsx
│   │   ├── phase-1.tsx           ← Diet, allergens, cuisines (at signup)
│   │   ├── phase-2.tsx           ← Skill, household size, cook time (after first scan)
│   │   └── phase-3.tsx           ← Budget, health goals, health app (Day 3)
│   ├── (tabs)/                   ← Main app — bottom tab navigator (5 tabs)
│   │   ├── _layout.tsx
│   │   ├── home/index.tsx
│   │   ├── scan/index.tsx
│   │   ├── social/index.tsx
│   │   ├── meal-plan/index.tsx
│   │   └── profile/index.tsx
│   ├── (modals)/                 ← Full-screen modals over tabs
│   │   ├── _layout.tsx
│   │   ├── camera.tsx
│   │   ├── ingredient-confirmation.tsx
│   │   ├── recipe-list.tsx
│   │   ├── recipe-detail/[id].tsx
│   │   ├── paywall.tsx
│   │   └── post-cook/[recipeId].tsx
│   ├── pantry/
│   ├── nutrition/
│   ├── waste-score/
│   ├── social/
│   ├── meal-plan/
│   └── settings/
│
├── src/
│   ├── features/                 ← Vertical feature slices (ADR-002)
│   │   ├── auth/
│   │   ├── onboarding/
│   │   ├── home/
│   │   ├── scan/
│   │   ├── recipes/
│   │   ├── pantry/
│   │   ├── nutrition/
│   │   ├── waste-score/
│   │   ├── meal-plan/
│   │   ├── social/
│   │   ├── paywall/
│   │   ├── notifications/
│   │   └── profile/
│   │   (each feature has: components/ hooks/ screens/ services/ store/ types/)
│   │
│   └── shared/
│       ├── components/
│       │   ├── atoms/            ← Button, Text, Icon, Badge, Avatar, Chip, Tag, Skeleton, Divider
│       │   ├── molecules/        ← Card, ListItem, FormField, BottomSheetModal, Toast, PremiumGate, EmptyState
│       │   └── organisms/        ← ScreenHeader, TabBar, InfiniteScrollList, NetworkStatusBanner
│       ├── hooks/                ← useNetworkStatus, useColorScheme, useAnalytics, useHaptics, etc.
│       ├── services/
│       │   ├── api-client.ts     ← Axios singleton (the ONLY HTTP entry point)
│       │   ├── query-client.ts   ← TanStack Query client config
│       │   └── storage/          ← mmkv.service.ts, sqlite.service.ts
│       ├── stores/               ← Shared Zustand stores (cross-feature communication)
│       ├── theme/                ← colors.ts, typography.ts, spacing.ts, shadows.ts, radii.ts
│       ├── i18n/locales/         ← en-IN.json (all strings), hi.json (skeleton)
│       ├── constants/            ← query-keys.ts, cuisine.constants.ts, allergen.constants.ts, entitlement.constants.ts
│       ├── types/                ← api.types.ts, navigation.types.ts, global.types.ts
│       └── utils/                ← date.utils.ts, currency.utils.ts, image.utils.ts, nutrition.utils.ts
│
├── assets/
│   ├── fonts/                    ← NunitoSans/, PlusJakartaSans/
│   ├── images/                   ← onboarding/, empty-states/, badges/, icons/
│   └── animations/               ← scan-loading.json, cook-success.json, streak-milestone.json
│
└── tests/
    ├── unit/
    ├── integration/
    └── e2e/                      ← Maestro YAML files
```

**Path aliases (tsconfig.json):**
- `@features/*` → `src/features/*`
- `@shared/*` → `src/shared/*`

---

## State Management Rules

Three layers — each data type belongs in exactly one layer.

### Layer 1: Server State → TanStack Query
- All API-fetched data lives here
- Auto caching, background refetch, stale-while-revalidate
- Saved recipes + pantry cached to SQLite via `persistQueryClient`

### Layer 2: Client/UI State → Zustand
| Store | Owns |
|---|---|
| `auth.store.ts` | session, user object, isAuthenticated, dietary prefs, allergens |
| `scan.store.ts` | currentScanId, detectedIngredients, confirmedIngredients, scanStatus |
| `recipes.store.ts` | activeCookTimeFilter, activeCuisineFilters, currentRecipeSession |
| `onboarding.store.ts` | currentPhase, phase data, isComplete |
| `entitlements.store.ts` | isPremium, scansRemaining, entitlementKeys |

### Layer 3: Persistent Local State → MMKV + SQLite
| Data | Storage |
|---|---|
| JWT access + refresh tokens | MMKV (encrypted) |
| User preferences, dark mode | MMKV |
| Onboarding completion flag | MMKV |
| Pantry items + expiry dates | SQLite (offline source of truth) |
| Saved recipes (full content) | SQLite |
| Meal logs (offline buffer) | SQLite |
| Nutrition entries | SQLite |

### Quick Decision Guide
- API-fetched, cacheable data? → TanStack Query
- Session-scoped UI state (filters, form state)? → Zustand
- Needs to survive app kill? → MMKV (key-value) or SQLite (structured)
- Auth token? → MMKV only (synchronous access required)

---

## TanStack Query Key Registry

All keys are centralized in `src/shared/constants/query-keys.ts`.
NEVER invent ad-hoc query keys inline. Add new keys to the registry.

```typescript
export const queryKeys = {
  profile: () => ['profile'] as const,
  recipes: {
    session: (scanId: string) => ['recipes', 'session', scanId] as const,
    detail: (id: string) => ['recipes', id] as const,
    saved: () => ['recipes', 'saved'] as const,
  },
  pantry: {
    all: () => ['pantry'] as const,
    expiring: () => ['pantry', 'expiring'] as const,
  },
  nutrition: {
    daily: (date: string) => ['nutrition', 'daily', date] as const,
    weekly: (weekStart: string) => ['nutrition', 'weekly', weekStart] as const,
  },
  social: {
    feed: () => ['social', 'feed'] as const,
    post: (id: string) => ['social', 'post', id] as const,
    userProfile: (userId: string) => ['social', 'profile', userId] as const,
  },
  mealPlan: {
    current: () => ['meal-plan', 'current'] as const,
    groceryList: () => ['meal-plan', 'grocery-list'] as const,
  },
  wasteScore: () => ['waste-score'] as const,
};
```

---

## Feature Service Pattern

Feature service functions are plain async functions. They are called ONLY from TanStack Query hooks, never from components directly.

```typescript
// src/features/recipes/services/recipes.service.ts
export async function generateRecipes(payload: GenerateRecipesPayload): Promise<Recipe[]> {
  const response = await apiClient.post<ApiResponse<Recipe[]>>('/recipes/generate', payload);
  return response.data.data;
}

// src/features/recipes/hooks/useGenerateRecipes.ts
export function useGenerateRecipes() {
  return useMutation({
    mutationFn: generateRecipes,
    onError: (error) => { /* Sentry + Toast */ },
  });
}
```

---

## Design System

### Color Tokens (use semantic names, never raw hex in components)
```
Primary:    Saffron #FF9933 / Light #FFB366 / Dark #E6851A
Secondary:  Forest Green #2D6A4F / Light #52B788 / Dark #1B4332
Accent:     Turmeric Yellow #E9C46A
Background: Warm Off-White #FFFDF7 (light) / #1A1A1A (dark — NOT pure black)
Cards:      #FFFFFF (light) / #242424 (dark)

Semantic:
  success: #52B788   warning: #E9C46A   error: #EF4444   info: #3B82F6

Confidence badges (scan):
  high: #52B788 (green)   medium: #E9C46A (yellow)   low: #EF4444 (red)

Expiry status:
  fresh: #52B788   expiringSoon: #FF9933   expired: #EF4444

Allergen banner:
  bg: #FEF3C7   border: #F59E0B   text: #92400E
```

### Typography
- Font: **Nunito Sans** (primary). Fallback: Plus Jakarta Sans.
- `NunitoSans_400Regular` / `NunitoSans_600SemiBold` / `NunitoSans_700Bold` / `NunitoSans_800ExtraBold`
- Scale: display(32) / h1(28) / h2(24) / h3(20) / h4(18) / body(16) / bodySmall(14) / caption(12) / label(11)
- NEVER use fixed pixel sizes for font. Use the typography scale tokens.

### Spacing
Base unit: **4px**. Use multiples: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80.

### Dark Mode Rule
Every component uses `useColorScheme()` and references semantic color tokens.
No component hardcodes a hex color. The `Text` and `Button` atoms handle this internally.

```typescript
const scheme = useColorScheme(); // 'light' | 'dark'
const bg = colors.background[scheme];
```

---

## Internationalization (i18n) Rules

1. **Zero hardcoded strings.** Every user-visible string: `t('namespace.key')`.
2. Keys use dot-notation scoped by feature: `scan.camera.instruction`, `paywall.title`.
3. Default locale: **en-IN** (English, India). Use Indian English:
   - "coriander" not "cilantro"
   - "capsicum" not "bell pepper"
   - "tiffin" not "lunchbox"
4. Currency: INR (₹) default. Format: `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })`.
5. Numbers: Indian system — `1,00,000` not `100,000`.
6. Dates: DD/MM/YYYY format.
7. When adding a new feature, add ALL its strings to `en-IN.json` first.

---

## Offline Behavior Rules

| Feature | Offline Behavior |
|---|---|
| Home screen | Available — reads from SQLite |
| Pantry | Fully available + editable (SQLite source of truth; sync on reconnect) |
| Saved recipes | Full content available (SQLite via TanStack Query persistor) |
| Nutrition dashboard | Read from local cache |
| Camera/Scan | Camera opens, scan blocked — show `OfflineScanBanner` after tap |
| Recipe generation | Blocked — show error state with retry CTA |
| Social feed | Read-only last cached page — posting disabled |
| Meal plan | Last fetched plan shown — "Synced Sunday" label |

Always check `useNetworkStatus()` before initiating writes to the API.
`NetworkStatusBanner` (organism) auto-shows on offline state — do not add duplicate offline UIs.

---

## Performance Rules

1. **Use `FlashList` (not `FlatList`)** for recipe list and social feed.
2. **Use `expo-image` (not React Native `Image`)** everywhere.
3. `React.memo` on ALL list item components: `RecipeCard`, `SocialPostCard`, `PantryItemCard`, `IngredientCard`.
4. `useMemo` for filtered/sorted lists and expensive derived state.
5. `useCallback` on all event handlers passed as props to list items.
6. No anonymous functions inside `renderItem` (defeats memoization).
7. Client-side image compression before scan upload: max 1024×1024, < 1MB (use `expo-image-manipulator`).
8. Recipe streaming: backend sends GPT-4o response via SSE — render recipes as they arrive, do NOT wait for full response.
9. Lottie animations: load lazily. Only `scan-loading.json` is on critical path.

---

## Accessibility Rules

All interactive elements must meet these:
- Touch target: `minHeight: 44, minWidth: 44` (Apple HIG / Material Design).
- `accessibilityLabel` on every `Image` and icon-only button.
- `accessibilityRole` on all interactive elements (`button`, `link`, `header`, etc.).
- `ConfidenceBadge` announces text ("High confidence"), not just color.
- `ExpiryBadge` announces text ("Expires in 2 days"), not just icon.
- `AllergenWarningBanner` is always focusable and announces full text to screen reader.
- All form errors conveyed via icon + text, not red border color alone.
- `useReducedMotion()` (Reanimated 3) disables Lottie and route transition animations when system preference is set.
- Dynamic font scaling: respect system font size; test layouts at 200% font scale.
- Color contrast minimum: 4.5:1 (normal text), 3:1 (large text) — WCAG AA.

---

## Security Rules

1. JWT tokens stored in **MMKV only** (encrypted, hardware-backed). Never AsyncStorage, never SecureStore for tokens.
2. OpenAI API key: **never in the mobile bundle**. All AI calls go to FastAPI backend.
3. Fridge scan images: uploaded to private Supabase Storage → backend processes → deleted within 24h. No image retained on device after upload.
4. Allergen data: never included in PostHog analytics event properties.
5. All API calls over HTTPS/TLS 1.3.
6. Certificate pinning via `react-native-ssl-public-key-pinning` for the FastAPI backend domain.
7. RevenueCat entitlements: refreshed on every app foreground. UI state only — never trusted for server access.

### DPDP Act 2023 Compliance (India)
- Privacy policy with explicit checkbox consent shown at onboarding (required to proceed).
- Age gate: "I confirm I am 18 years of age or older" checkbox at sign-up (required).
- Push notification opt-in: per-category in onboarding Phase 3 (all individually opt-in).
- Data export: `DataExportButton` → `POST /users/data-export` → email within 72h.
- Account deletion: `DeleteAccountFlow` → `DELETE /users/me` → backend purges all PII within 30 days.
- PostHog: IP anonymization on. User ID is a UUID, never email.

---

## Error Handling Pattern

```
Layer 1: React Error Boundary (app/_layout.tsx)
  → Catches unhandled render errors; fallback UI + Sentry report

Layer 2: TanStack Query
  → useQuery errors: { isError, error } → each screen defines its own error UI
  → useMutation errors: onError → Toast + Sentry

Layer 3: API client interceptors (api-client.ts)
  → 401: trigger token refresh → replay queued requests → or sign out
  → 429: exponential backoff (1s → 2s → 4s)
  → 5xx: Sentry report + "Something went wrong" + retry CTA
  → Network error: trigger NetworkStatusBanner (offline state)

Layer 4: Feature-level (inline, not modal)
  → Scan timeout (>15s): "AI is unavailable right now" + retry + manual entry offer
  → No ingredients detected: "Try better lighting" + retake + manual entry
  → Allergen found in recipe (server catch): silently drop recipe; show remaining valid ones
```

Do NOT use global error modals. Each screen/hook owns its own error UI.

---

## Navigation Rules

Expo Router route groups:
- `(auth)/` — unauthenticated screens, no tab bar
- `(onboarding)/` — progress bar layout, skip available
- `(tabs)/` — bottom tab navigator, 5 tabs: Home, Scan, Social, Meal Plan, Profile
- `(modals)/` — full-screen modals presented over tab bar

**Scan flow (core user journey):**
```
(tabs)/home → check scan limit → (modals)/camera → (modals)/ingredient-confirmation
→ (modals)/recipe-list → (modals)/recipe-detail/[id] → (modals)/post-cook/[recipeId]
```

**Scan limit gate:**
- ≥ 3 scans remaining: proceed normally
- < 3 remaining: show soft countdown warning on home
- Limit reached (6th attempt): navigate to `(modals)/paywall` instead of camera

---

## Naming Conventions

| Type | Convention | Example |
|---|---|---|
| Components | PascalCase | `RecipeCard.tsx`, `AllergenWarningBanner.tsx` |
| Hooks | camelCase with `use` prefix | `useGenerateRecipes.ts`, `useScanLimit.ts` |
| Services | camelCase with `.service.ts` suffix | `recipes.service.ts`, `auth.service.ts` |
| Stores | camelCase with `.store.ts` suffix | `recipes.store.ts`, `entitlements.store.ts` |
| Types files | camelCase with `.types.ts` suffix | `recipe.types.ts`, `scan.types.ts` |
| Utils | camelCase with `.utils.ts` suffix | `date.utils.ts`, `image.utils.ts` |
| Constants | camelCase with `.constants.ts` suffix | `query-keys.constants.ts` |
| Route files | kebab-case | `sign-in.tsx`, `ingredient-confirmation.tsx` |
| i18n keys | dot-notation by feature | `scan.camera.instruction` |

---

## Component Development Rules

1. **Atomic order:** Build atoms → molecules → organisms → feature components. Never build a feature component that duplicates shared atom behavior.
2. **`PremiumGate`** molecule wraps any premium-only content. Do not build custom premium gates per-feature.
3. **`EmptyState`** organism is the standard empty state. Do not create ad-hoc empty state UIs.
4. **`BottomSheetModal`** molecule wraps all bottom sheets (gorhom). Do not use RN Modal for sheets.
5. All recipe card variations must render `AllergenWarningBanner` — it is never optional.
6. The `Text` atom wraps all displayed text (handles dark mode + font scaling internally). Do not use raw RN `<Text>`.

---

## Testing Requirements

- Jest coverage minimum: **70%** (CI gate).
- Every new hook in `src/features/*/hooks/` needs an integration test.
- Every shared atom/molecule needs a render + accessibility snapshot test.
- E2E tests (Maestro) cover: auth flow, scan-to-recipe flow, recipe detail, paywall, meal logging.

**Key test scenarios to always cover:**
- Allergen filter active → allergen recipes never appear in results.
- Scan limit reached → paywall shown, not camera.
- Network offline → correct offline UI per feature.
- Free user hits save limit (10) → upgrade prompt shown.
- "Restore Purchases" on paywall screen is always visible and functional.

---

## Phased Build Order

Build in this order. Do not skip ahead without completing the current phase.

### Phase 1 (Months 1–3) — P0 Foundation
1. Expo project scaffold + design token system + shared atoms
2. API client + TanStack Query client + MMKV + SQLite init + Sentry + PostHog
3. Auth (Google, Apple, Email) + Supabase Auth + `auth.store.ts`
4. Onboarding Phase 1 (diet, allergens, cuisines)
5. Camera + GPT-4 Vision scan + ingredient confirmation
6. GPT-4o recipe generation + recipe list + recipe detail (full in-app card)
7. Allergen hard filter + server-side validation + `AllergenWarningBanner`
8. Indian cuisine filters + cook time filter
→ Alpha on TestFlight + Play Console Internal Track

### Phase 2 (Months 4–6) — Monetization + Retention
9. RevenueCat integration + freemium paywall + scan limits
10. Pantry management + expiry tracking (SQLite offline-first)
11. Push notifications (FCM + Expo Push) — expiry alerts, streak nudges
12. Waste Reduction Score + streaks + badges
13. Progressive onboarding Phases 2 + 3
→ Public Beta → v1.0 Launch

### Phase 3 (Months 7–10) — Growth (Premium)
14. Nutrition + macro dashboard (Apple Health / Google Fit sync)
15. AI Weekly Meal Planner + smart grocery list
16. Budget Mode (cost per serving)
17. Social features: feed, dish sharing, like/comment, follow, challenges, collections
→ v1.5 Release

### Phase 4 (Months 11+) — Scale + i18n
18. Hindi (hi) translations + language switcher
19. P2 features (cooking mode, multi-photo scan, seasonal recipes)
20. Grocery delivery API integration (Blinkit, Zepto, BigBasket)

---

## Free Tier Limits (Enforce These Everywhere)

| Entitlement | Free | Premium |
|---|---|---|
| Scans per month | 5 | Unlimited |
| Recipes per scan | 3 | Unlimited |
| Saved recipes | 10 | Unlimited |
| Expiry-tracked pantry items | 5 | Unlimited |
| Meal planning | No | Yes |
| Nutrition tracking | No | Yes |
| Budget mode | No | Yes |
| Social posting | No | Yes |
| Full gamification (leaderboard, all badges) | No | Yes |

Limits are enforced **server-side**. Client-side checks are for UI feedback only.

---

## Environment Variables

All env vars use `EXPO_PUBLIC_` prefix (exposed to app bundle) or are backend-only.
See `.env.example` for the full list.
NEVER commit `.env` to git. Copy `.env.example` to `.env` and fill in values locally.

Key variables:
- `EXPO_PUBLIC_API_BASE_URL` — FastAPI backend URL
- `EXPO_PUBLIC_SUPABASE_URL` + `EXPO_PUBLIC_SUPABASE_ANON_KEY` — Supabase client
- `EXPO_PUBLIC_REVENUECAT_API_KEY_IOS` + `EXPO_PUBLIC_REVENUECAT_API_KEY_ANDROID`
- `EXPO_PUBLIC_POSTHOG_API_KEY`
- `EXPO_PUBLIC_SENTRY_DSN`

OpenAI API key is **backend-only** — it is never an `EXPO_PUBLIC_` variable.

---

## Adding a New Feature (Checklist)

1. Create `src/features/[feature-name]/` with: `components/`, `hooks/`, `screens/`, `services/`, `store/`, `types/`
2. Add route(s) to `app/` in the appropriate group (`(tabs)/`, `(modals)/`, etc.)
3. Add query keys to `src/shared/constants/query-keys.ts`
4. Add all strings to `src/shared/i18n/locales/en-IN.json`
5. Add entitlement key to `src/shared/constants/entitlement.constants.ts` if premium-gated
6. Wrap premium content with `PremiumGate` molecule
7. Add integration tests for all hooks
8. Add E2E Maestro YAML for the core flow
9. Zero imports from other feature modules in your new feature
