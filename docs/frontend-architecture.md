# Pic 2 Plate — Frontend Architecture & Project Documentation

**Version:** 1.0
**Date:** February 21, 2026
**Framework:** React Native + Expo SDK (Managed Workflow)
**Routing:** Expo Router (file-based)
**Produced by:** Frontend Mobile Architect Agent

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [Project Directory Structure](#2-project-directory-structure)
3. [Expo Router Navigation Map](#3-expo-router-navigation-map)
4. [Feature-to-File Mapping Table](#4-feature-to-file-mapping-table)
5. [State Management Plan](#5-state-management-plan)
6. [API Integration Layer](#6-api-integration-layer)
7. [Component Hierarchy](#7-component-hierarchy)
8. [Theming & Design System](#8-theming--design-system)
9. [Offline Strategy](#9-offline-strategy)
10. [Performance Strategy](#10-performance-strategy)
11. [Error Handling Strategy](#11-error-handling-strategy)
12. [Testing Strategy](#12-testing-strategy)
13. [Accessibility Plan](#13-accessibility-plan)
14. [Internationalization (i18n)](#14-internationalization-i18n)
15. [Security Considerations](#15-security-considerations)
16. [Dependency List](#16-dependency-list)
17. [Scalability Considerations & Phased Build Order](#17-scalability-considerations--phased-build-order)

---

## 1. Architecture Overview

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     React Native + Expo App                      │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐   │
│  │                    Expo Router (app/)                      │   │
│  │  File-based routing — each file IS a route segment        │   │
│  └───────────────────────────────────────────────────────────┘   │
│                              │                                    │
│        ┌─────────────────────┼─────────────────────┐             │
│        ▼                     ▼                     ▼             │
│  ┌──────────┐        ┌──────────────┐      ┌──────────────┐      │
│  │  Zustand │        │  TanStack    │      │  Expo SQLite │      │
│  │  Stores  │        │  Query Cache │      │  + MMKV      │      │
│  │(UI/App   │        │(Server State)│      │(Offline Data)│      │
│  │ State)   │        │              │      │              │      │
│  └──────────┘        └──────┬───────┘      └──────────────┘      │
│                             │                                     │
│  ┌──────────────────────────▼────────────────────────────────┐   │
│  │                    API Client Layer                        │   │
│  │   src/shared/services/api-client.ts                       │   │
│  │   Axios instance + TanStack Query hooks + interceptors     │   │
│  └──────────────────────────┬────────────────────────────────┘   │
└─────────────────────────────┼───────────────────────────────────┘
                              │ HTTPS / REST
                              ▼
              ┌───────────────────────────────┐
              │     FastAPI Backend (Python)   │
              │     AWS ap-south-1 (Mumbai)    │
              └──────────────┬────────────────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
         Supabase        OpenAI API    RevenueCat
     (PostgreSQL +      (GPT-4V +      (Entitlements
      Auth + Storage)    GPT-4o)        Validation)
```

### Architectural Patterns & Rationale

| Pattern | Decision | Rationale |
|---|---|---|
| Feature-based vertical slicing | Features are self-contained modules under `src/features/` | Enables parallel team development; reduces cross-feature coupling; each feature ships independently |
| Expo Router (file-based) | `app/` directory for all routes | Zero-config deep linking, native stack navigation, type-safe routing via `expo-router`; aligns with Expo's managed workflow |
| Zustand for client state | Minimal boilerplate, no provider wrapping, colocated slices | Simpler than Redux for a team that needs to move fast; supports computed selectors and middleware |
| TanStack Query for server state | All API calls behind `useQuery` / `useMutation` | Built-in caching, background refetch, loading/error states, offline queue, retry logic — eliminates manual fetch state management |
| MMKV for fast key-value | Auth tokens, user preferences, feature flags | 10-100x faster than AsyncStorage on native; synchronous reads on main thread for instant access |
| Expo SQLite for structured offline | Pantry, saved recipes, meal logs | Relational queries over local data; sync-friendly with TanStack Query's `persistQueryClient` |
| Shared/Feature split | `src/shared/` + `src/features/` | `shared/` contains zero business logic; `features/` may import from `shared/` but never cross-import between features |

### Key Architectural Constraints

1. Features MUST NOT import from other feature modules directly. Cross-feature communication happens through shared Zustand stores or navigation params.
2. All API calls MUST go through the API client (`src/shared/services/api-client.ts`). No bare `fetch` calls in components or hooks.
3. OpenAI API keys MUST NEVER be present in the mobile bundle. All AI calls are proxied through the FastAPI backend.
4. Entitlement checks MUST always be validated server-side. Client-side entitlement state from RevenueCat is for UI gating only — never for actual access control.
5. All user-facing strings MUST live in `src/shared/i18n/locales/`. No hardcoded strings in components.

---

## 2. Project Directory Structure

```
pic-2-plate/
├── app/                                    # Expo Router — all routes live here
│   ├── _layout.tsx                         # Root layout: providers, fonts, Sentry, PostHog init
│   ├── +not-found.tsx                      # 404 / unmatched route screen
│   ├── index.tsx                           # Redirect logic: → /onboarding or /(tabs)/home
│   │
│   ├── (auth)/                             # Auth group — unauthenticated routes
│   │   ├── _layout.tsx                     # Auth layout (no bottom tab bar)
│   │   ├── welcome.tsx                     # Welcome / landing screen
│   │   ├── sign-in.tsx                     # Sign-in screen (Google, Apple, Email)
│   │   ├── sign-up.tsx                     # Email sign-up screen
│   │   └── forgot-password.tsx             # Password reset screen
│   │
│   ├── (onboarding)/                       # Progressive onboarding group
│   │   ├── _layout.tsx                     # Onboarding layout (progress bar, skip)
│   │   ├── phase-1.tsx                     # Diet, allergens, cuisines (shown at signup)
│   │   ├── phase-2.tsx                     # Skill, household size, cook time (after first scan)
│   │   └── phase-3.tsx                     # Budget, health goals, health app connect (Day 3)
│   │
│   ├── (tabs)/                             # Main app — bottom tab navigator
│   │   ├── _layout.tsx                     # Tab bar config: Home, Scan, Social, Meal Plan, Profile
│   │   ├── home/
│   │   │   ├── index.tsx                   # Home screen
│   │   │   └── notifications.tsx           # Notification center
│   │   ├── scan/
│   │   │   └── index.tsx                   # Scan entry (redirects to modal camera)
│   │   ├── social/
│   │   │   ├── index.tsx                   # Social feed screen
│   │   │   ├── discover.tsx                # Discover / trending / search
│   │   │   └── challenges.tsx              # Weekly challenges screen
│   │   ├── meal-plan/
│   │   │   └── index.tsx                   # Weekly meal plan screen (premium gate)
│   │   └── profile/
│   │       └── index.tsx                   # User profile & settings screen
│   │
│   ├── (modals)/                           # Full-screen modals (presented over tabs)
│   │   ├── _layout.tsx                     # Modal stack layout
│   │   ├── camera.tsx                      # Camera / scan screen (modal)
│   │   ├── ingredient-confirmation.tsx     # Post-scan ingredient editing screen
│   │   ├── recipe-list.tsx                 # Generated recipes list screen
│   │   ├── recipe-detail/
│   │   │   └── [id].tsx                    # Recipe detail screen (dynamic route)
│   │   ├── paywall.tsx                     # Paywall / upsell screen
│   │   └── post-cook/
│   │       └── [recipeId].tsx              # Post-cook logging modal
│   │
│   ├── pantry/
│   │   ├── _layout.tsx
│   │   ├── index.tsx                       # Pantry list screen
│   │   └── add-item.tsx                    # Add pantry item screen
│   │
│   ├── nutrition/
│   │   ├── _layout.tsx
│   │   └── dashboard.tsx                   # Nutrition & macro dashboard (premium gate)
│   │
│   ├── waste-score/
│   │   ├── _layout.tsx
│   │   └── dashboard.tsx                   # Waste reduction score & gamification dashboard
│   │
│   ├── social/
│   │   ├── profile/
│   │   │   └── [userId].tsx                # Other user's public profile
│   │   ├── post/
│   │   │   └── [postId].tsx                # Individual post detail + comments
│   │   ├── collection/
│   │   │   └── [collectionId].tsx          # Recipe collection / cookbook view
│   │   └── create-post.tsx                 # Create social post screen (premium)
│   │
│   ├── meal-plan/
│   │   ├── grocery-list.tsx                # Smart grocery list screen (premium)
│   │   └── meal-detail/
│   │       └── [mealId].tsx                # Individual meal in plan detail
│   │
│   └── settings/
│       ├── _layout.tsx
│       ├── index.tsx                       # Settings root (links to sub-settings)
│       ├── dietary-profile.tsx             # Edit dietary prefs, allergens, cuisines
│       ├── subscription.tsx                # Subscription management (RevenueCat)
│       ├── notifications.tsx               # Notification preferences
│       ├── privacy.tsx                     # Privacy settings + data export + account deletion
│       └── about.tsx                       # App version, legal, credits
│
├── src/
│   ├── features/                           # Feature modules (vertical slices)
│   │
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   │   ├── AuthButton.tsx          # Google/Apple/Email social sign-in button
│   │   │   │   ├── EmailAuthForm.tsx       # Email + password form
│   │   │   │   └── AuthDivider.tsx         # "or continue with" divider
│   │   │   ├── hooks/
│   │   │   │   ├── useSignIn.ts            # Sign-in mutation + navigation side effects
│   │   │   │   ├── useSignUp.ts            # Sign-up mutation
│   │   │   │   ├── useSignOut.ts           # Sign-out + cache clear
│   │   │   │   └── usePasswordReset.ts     # Password reset mutation
│   │   │   ├── services/
│   │   │   │   └── auth.service.ts         # Supabase Auth wrappers (signIn, signUp, OAuth)
│   │   │   ├── store/
│   │   │   │   └── auth.store.ts           # Zustand: session, user object, isAuthenticated
│   │   │   ├── types/
│   │   │   │   └── auth.types.ts
│   │   │   └── utils/
│   │   │       └── apple-auth.utils.ts     # Apple relay email handling
│   │   │
│   │   ├── onboarding/
│   │   │   ├── components/
│   │   │   │   ├── DietarySelector.tsx     # Diet preference selector (chips)
│   │   │   │   ├── AllergenSelector.tsx    # Multi-select allergen chips
│   │   │   │   ├── CuisineTileGrid.tsx     # Visual cuisine tile grid
│   │   │   │   ├── SkillSelector.tsx       # Cooking skill level selector
│   │   │   │   ├── TimePreferenceSelector.tsx
│   │   │   │   ├── BudgetSelector.tsx
│   │   │   │   ├── HealthGoalSelector.tsx
│   │   │   │   ├── HealthAppConnect.tsx    # Apple Health / Google Fit connect prompt
│   │   │   │   └── OnboardingProgress.tsx  # Progress bar / step indicator
│   │   │   ├── hooks/
│   │   │   │   ├── useOnboardingPhase.ts   # Current phase, completion logic
│   │   │   │   └── useSaveOnboarding.ts    # Save partial onboarding to backend
│   │   │   ├── services/
│   │   │   │   └── onboarding.service.ts   # PATCH /users/profile with onboarding data
│   │   │   ├── store/
│   │   │   │   └── onboarding.store.ts     # Zustand: phase progress, collected data
│   │   │   └── types/
│   │   │       └── onboarding.types.ts
│   │   │
│   │   ├── home/
│   │   │   ├── components/
│   │   │   │   ├── ScanCTAButton.tsx       # Primary "Scan My Fridge" hero button
│   │   │   │   ├── ScanUsageIndicator.tsx  # "X of 5 free scans remaining" badge
│   │   │   │   ├── ExpiryAlertStrip.tsx    # Horizontal scroll of near-expiry alerts
│   │   │   │   ├── RecentRecipesSection.tsx# Recently viewed/cooked recipes
│   │   │   │   ├── WeeklyStreakCard.tsx     # Streak + waste score summary card
│   │   │   │   └── QuickActionRow.tsx      # Quick links: Meal Plan, Pantry, Waste Score
│   │   │   ├── hooks/
│   │   │   │   ├── useHomeData.ts          # Aggregates home screen data
│   │   │   │   └── useExpiryAlerts.ts      # Alerts for near-expiry pantry items
│   │   │   └── types/
│   │   │       └── home.types.ts
│   │   │
│   │   ├── scan/
│   │   │   ├── components/
│   │   │   │   ├── CameraView.tsx          # Expo Camera wrapper with framing overlay
│   │   │   │   ├── CaptureButton.tsx       # Shutter button
│   │   │   │   ├── FramingGuide.tsx        # SVG/View framing guide overlay
│   │   │   │   ├── ScanLoadingState.tsx    # AI processing animation + progress
│   │   │   │   ├── OfflineScanBanner.tsx   # Offline warning overlay
│   │   │   │   ├── IngredientCard.tsx      # Individual detected ingredient card
│   │   │   │   ├── ConfidenceBadge.tsx     # High/Medium/Low confidence chip
│   │   │   │   ├── IngredientEditModal.tsx # Edit ingredient name/quantity
│   │   │   │   └── ManualAddIngredient.tsx # Add ingredient not in scan
│   │   │   ├── hooks/
│   │   │   │   ├── useCameraPermission.ts  # Request + check camera permission
│   │   │   │   ├── useScanIngredients.ts   # Mutation: upload image → get ingredients
│   │   │   │   ├── useIngredientConfirmation.ts # Manage confirmed/edited ingredient list
│   │   │   │   └── useScanLimit.ts         # Check remaining free scans
│   │   │   ├── services/
│   │   │   │   ├── scan.service.ts         # POST /scans — image upload + detection
│   │   │   │   └── image.utils.ts          # Client-side image compression (max 1024x1024, 5MB)
│   │   │   ├── store/
│   │   │   │   └── scan.store.ts           # Zustand: current scan session, confirmed ingredients
│   │   │   └── types/
│   │   │       └── scan.types.ts           # DetectedIngredient, ScanSession, ConfidenceLevel
│   │   │
│   │   ├── recipes/
│   │   │   ├── components/
│   │   │   │   ├── RecipeCard.tsx          # Recipe list card (name, tags, match%, time, kcal)
│   │   │   │   ├── RecipeHeroImage.tsx     # Full-bleed hero image with loading shimmer
│   │   │   │   ├── RecipeTagChip.tsx       # Cuisine/diet/time tag chip
│   │   │   │   ├── IngredientMatchPill.tsx # "87% match" pill component
│   │   │   │   ├── AllergenWarningBanner.tsx # Safety disclaimer banner (always shown)
│   │   │   │   ├── RecipeIngredientList.tsx # Ingredients tab content
│   │   │   │   ├── RecipeStepsList.tsx     # Step-by-step instructions tab
│   │   │   │   ├── RecipeNutritionTab.tsx  # Nutrition facts tab
│   │   │   │   ├── RecipeSubstitutions.tsx # Ingredient substitution suggestions
│   │   │   │   ├── CookTimeFilter.tsx      # "Cook in X minutes" filter bar
│   │   │   │   ├── CuisineFilterBar.tsx    # Horizontal scrollable cuisine filter chips
│   │   │   │   ├── RecipeListEmptyState.tsx # "Try relaxing your filters" empty state
│   │   │   │   ├── RecipeShareCard.tsx     # Shareable recipe card image generator
│   │   │   │   ├── SaveRecipeButton.tsx    # Save to library button (with limit check)
│   │   │   │   ├── CookThisButton.tsx      # "I cooked this!" sticky CTA
│   │   │   │   └── BudgetCostBadge.tsx     # Cost per serving badge (premium only)
│   │   │   ├── hooks/
│   │   │   │   ├── useGenerateRecipes.ts   # Mutation: confirmed ingredients → recipe list
│   │   │   │   ├── useRecipeDetail.ts      # Query: get full recipe by ID
│   │   │   │   ├── useSaveRecipe.ts        # Mutation: save recipe to library
│   │   │   │   ├── useRecipeFilters.ts     # Manage active time/cuisine filters
│   │   │   │   └── useRecipeShare.ts       # Generate and share recipe card image
│   │   │   ├── services/
│   │   │   │   └── recipes.service.ts      # POST /recipes/generate, GET /recipes/:id
│   │   │   ├── store/
│   │   │   │   └── recipes.store.ts        # Zustand: active filters, current recipe session
│   │   │   └── types/
│   │   │       └── recipe.types.ts         # Recipe, RecipeIngredient, NutritionFacts, etc.
│   │   │
│   │   ├── pantry/
│   │   │   ├── components/
│   │   │   │   ├── PantryItemCard.tsx      # Individual pantry item (name, qty, expiry)
│   │   │   │   ├── ExpiryBadge.tsx         # "Expires in 2 days" / "Expired" badge
│   │   │   │   ├── PantryItemForm.tsx      # Add/edit pantry item form
│   │   │   │   ├── ExpiryDatePicker.tsx    # Date picker for expiry
│   │   │   │   ├── PantryEmptyState.tsx    # Empty state when pantry has no items
│   │   │   │   └── PantryLimitBanner.tsx   # Free tier 5-item limit banner
│   │   │   ├── hooks/
│   │   │   │   ├── usePantryItems.ts       # Query: load pantry from SQLite (offline-first)
│   │   │   │   ├── useAddPantryItem.ts     # Mutation: add item to pantry + sync backend
│   │   │   │   ├── useUpdatePantryItem.ts  # Mutation: edit pantry item
│   │   │   │   ├── useDeletePantryItem.ts  # Mutation: remove pantry item
│   │   │   │   └── useExpirySync.ts        # Background sync of pantry to server
│   │   │   ├── services/
│   │   │   │   ├── pantry.service.ts       # API: GET/POST/PATCH/DELETE /pantry
│   │   │   │   └── pantry-sqlite.service.ts # SQLite: local pantry CRUD operations
│   │   │   └── types/
│   │   │       └── pantry.types.ts         # PantryItem, ExpiryStatus
│   │   │
│   │   ├── nutrition/
│   │   │   ├── components/
│   │   │   │   ├── MacroRingChart.tsx      # Circular macro progress chart (Skia/SVG)
│   │   │   │   ├── DailyMacroCard.tsx      # Daily protein/carbs/fat card
│   │   │   │   ├── WeeklyTrendChart.tsx    # 7-day macro trend line chart
│   │   │   │   ├── CalorieProgressBar.tsx  # Daily calorie progress bar
│   │   │   │   ├── NutritionPremiumGate.tsx # Blurred overlay + upgrade prompt
│   │   │   │   └── HealthAppSyncButton.tsx # Connect to Apple Health / Google Fit
│   │   │   ├── hooks/
│   │   │   │   ├── useNutritionDashboard.ts # Query: daily + weekly nutrition data
│   │   │   │   ├── useHealthSync.ts        # Apple HealthKit / Google Fit integration
│   │   │   │   └── useMealLog.ts           # Mutation: log cooked meal + update nutrition
│   │   │   ├── services/
│   │   │   │   ├── nutrition.service.ts    # GET /nutrition/dashboard, POST /meal-logs
│   │   │   │   └── health-kit.service.ts   # HealthKit / Google Fit write wrappers
│   │   │   └── types/
│   │   │       └── nutrition.types.ts      # NutritionEntry, MacroTarget, MealLog
│   │   │
│   │   ├── waste-score/
│   │   │   ├── components/
│   │   │   │   ├── WasteScoreRing.tsx      # Circular score progress ring (Skia)
│   │   │   │   ├── StreakCounter.tsx        # Flame icon + streak number
│   │   │   │   ├── BadgeGrid.tsx           # Achievement badges grid
│   │   │   │   ├── WeeklyImpactCard.tsx    # "You saved X ingredients this week"
│   │   │   │   ├── LeaderboardList.tsx     # Community leaderboard (premium)
│   │   │   │   └── WastePremiumGate.tsx    # Premium gate for full gamification
│   │   │   ├── hooks/
│   │   │   │   ├── useWasteScore.ts        # Query: user's waste score + streak
│   │   │   │   ├── useLeaderboard.ts       # Query: weekly/all-time leaderboard
│   │   │   │   └── useBadges.ts            # Query: earned + available badges
│   │   │   ├── services/
│   │   │   │   └── waste-score.service.ts  # GET /waste-score, GET /leaderboard
│   │   │   └── types/
│   │   │       └── waste-score.types.ts    # WasteScore, Badge, LeaderboardEntry, Streak
│   │   │
│   │   ├── meal-plan/
│   │   │   ├── components/
│   │   │   │   ├── WeeklyPlanGrid.tsx      # 5-day meal plan calendar grid
│   │   │   │   ├── MealSlotCard.tsx        # Individual meal slot (B/L/D) card
│   │   │   │   ├── RegenerateMealButton.tsx # "Regenerate this meal" per-slot button
│   │   │   │   ├── GroceryListView.tsx     # Smart grocery list display
│   │   │   │   ├── GroceryItem.tsx         # Individual grocery item with checkbox
│   │   │   │   ├── ShareGroceryButton.tsx  # WhatsApp/text share
│   │   │   │   └── MealPlanPremiumGate.tsx # Blurred overlay for free users
│   │   │   ├── hooks/
│   │   │   │   ├── useWeeklyMealPlan.ts    # Query: current week's meal plan
│   │   │   │   ├── useRegenerateMeal.ts    # Mutation: regenerate single meal slot
│   │   │   │   └── useGroceryList.ts       # Query + share: smart grocery list
│   │   │   ├── services/
│   │   │   │   └── meal-plan.service.ts    # GET /meal-plan, POST /meal-plan/regenerate
│   │   │   └── types/
│   │   │       └── meal-plan.types.ts      # MealPlan, MealSlot, GroceryListItem
│   │   │
│   │   ├── social/
│   │   │   ├── components/
│   │   │   │   ├── SocialPostCard.tsx      # Feed post card (photo, recipe snippet, likes)
│   │   │   │   ├── PostActions.tsx         # Like, comment, save action bar
│   │   │   │   ├── CommentItem.tsx         # Individual comment with @mention
│   │   │   │   ├── CommentInput.tsx        # Comment text input with @mention support
│   │   │   │   ├── UserAvatar.tsx          # User avatar with follow indicator
│   │   │   │   ├── FollowButton.tsx        # Follow/unfollow toggle button
│   │   │   │   ├── TrendingSection.tsx     # "Trending This Week" recipe cards
│   │   │   │   ├── ChallengeCard.tsx       # Weekly challenge banner card
│   │   │   │   ├── ChallengeBanner.tsx     # Active challenge header banner
│   │   │   │   ├── CollectionCard.tsx      # Recipe collection / cookbook card
│   │   │   │   ├── SearchBar.tsx           # Unified search (cuisine/ingredient/user)
│   │   │   │   ├── SocialFeedEmptyState.tsx
│   │   │   │   └── SocialPremiumGate.tsx   # Gate for posting (premium only)
│   │   │   ├── hooks/
│   │   │   │   ├── useSocialFeed.ts        # Infinite query: paginated feed
│   │   │   │   ├── usePostDetail.ts        # Query: single post + comments
│   │   │   │   ├── useLikePost.ts          # Mutation: like/unlike a post
│   │   │   │   ├── useAddComment.ts        # Mutation: post a comment
│   │   │   │   ├── useFollowUser.ts        # Mutation: follow/unfollow
│   │   │   │   ├── useCreatePost.ts        # Mutation: create social post
│   │   │   │   ├── useChallenges.ts        # Query: active + past challenges
│   │   │   │   ├── useCollections.ts       # Query: user + community collections
│   │   │   │   └── useSearchSocial.ts      # Query: search posts/users/recipes
│   │   │   ├── services/
│   │   │   │   └── social.service.ts       # /feed, /posts, /follows, /challenges, /collections
│   │   │   └── types/
│   │   │       └── social.types.ts         # Post, Comment, Collection, Challenge, UserProfile
│   │   │
│   │   ├── paywall/
│   │   │   ├── components/
│   │   │   │   ├── PaywallModal.tsx        # Full-screen upsell modal
│   │   │   │   ├── PlanCard.tsx            # Monthly / Annual plan option card
│   │   │   │   ├── FeatureList.tsx         # Premium features checklist
│   │   │   │   ├── SocialProofBadge.tsx    # Ratings + download count
│   │   │   │   └── RestorePurchasesButton.tsx # Required for App Store compliance
│   │   │   ├── hooks/
│   │   │   │   ├── usePaywall.ts           # RevenueCat offerings + purchase flow
│   │   │   │   ├── useEntitlements.ts      # Current user entitlement status
│   │   │   │   └── useRestorePurchases.ts  # RevenueCat restore
│   │   │   ├── services/
│   │   │   │   └── revenue-cat.service.ts  # RevenueCat SDK wrappers
│   │   │   ├── store/
│   │   │   │   └── entitlements.store.ts   # Zustand: isPremium, entitlement keys
│   │   │   └── types/
│   │   │       └── paywall.types.ts
│   │   │
│   │   ├── notifications/
│   │   │   ├── components/
│   │   │   │   ├── NotificationItem.tsx    # Individual notification row
│   │   │   │   └── NotificationBadge.tsx   # Unread count badge
│   │   │   ├── hooks/
│   │   │   │   ├── usePushPermission.ts    # Request + check push permission
│   │   │   │   ├── useNotifications.ts     # Query: notification list
│   │   │   │   └── useNotificationHandler.ts # Handle foreground + background notifications
│   │   │   ├── services/
│   │   │   │   └── notifications.service.ts # Register device token, manage preferences
│   │   │   └── types/
│   │   │       └── notification.types.ts
│   │   │
│   │   └── profile/
│   │       ├── components/
│   │       │   ├── ProfileHeader.tsx       # Avatar, name, stats row
│   │       │   ├── ProfileEditForm.tsx     # Edit personal profile fields
│   │       │   ├── SubscriptionStatusCard.tsx # Current plan + manage link
│   │       │   ├── DataExportButton.tsx    # DPDP: request data export
│   │       │   └── DeleteAccountFlow.tsx   # DPDP: account deletion with confirmation
│   │       ├── hooks/
│   │       │   ├── useProfile.ts           # Query: current user profile
│   │       │   └── useUpdateProfile.ts     # Mutation: update profile fields
│   │       ├── services/
│   │       │   └── profile.service.ts      # GET/PATCH /users/profile
│   │       └── types/
│   │           └── profile.types.ts
│   │
│   └── shared/                             # Shared code — no business logic
│       │
│       ├── components/                     # Reusable UI primitives
│       │   ├── atoms/
│       │   │   ├── Button.tsx              # Primary, Secondary, Ghost, Danger variants
│       │   │   ├── Text.tsx                # Themed text with i18n support
│       │   │   ├── Icon.tsx                # MaterialCommunityIcons wrapper
│       │   │   ├── Badge.tsx               # Pill badge (count, label)
│       │   │   ├── Avatar.tsx              # User avatar with fallback initials
│       │   │   ├── Divider.tsx
│       │   │   ├── Chip.tsx                # Selectable filter chip
│       │   │   ├── Tag.tsx                 # Display-only tag
│       │   │   └── Skeleton.tsx            # Loading skeleton placeholder
│       │   ├── molecules/
│       │   │   ├── Card.tsx                # Base card container (shadow, border-radius)
│       │   │   ├── ListItem.tsx            # Row list item with left/right slots
│       │   │   ├── FormField.tsx           # Label + input + error message wrapper
│       │   │   ├── SearchInput.tsx         # Styled search text input
│       │   │   ├── BottomSheetModal.tsx    # Reusable bottom sheet (gorhom)
│       │   │   ├── Toast.tsx               # Toast notification (react-native-toast)
│       │   │   ├── ConfirmDialog.tsx       # Confirmation alert dialog
│       │   │   ├── PremiumGate.tsx         # Generic blurred premium gate wrapper
│       │   │   └── EmptyState.tsx          # Illustration + title + CTA empty state
│       │   └── organisms/
│       │       ├── ScreenHeader.tsx        # Screen header with back button + title
│       │       ├── TabBar.tsx              # Custom bottom tab bar component
│       │       ├── InfiniteScrollList.tsx  # FlatList with auto pagination
│       │       ├── KeyboardAvoidingView.tsx # Cross-platform keyboard handling
│       │       └── NetworkStatusBanner.tsx # Offline/reconnected banner
│       │
│       ├── hooks/
│       │   ├── useNetworkStatus.ts         # NetInfo: online/offline detection
│       │   ├── useColorScheme.ts           # Dark/light mode detection + override
│       │   ├── useDebounce.ts
│       │   ├── useImagePicker.ts           # Camera roll / photo picker
│       │   ├── useHaptics.ts               # Haptic feedback wrapper
│       │   ├── useAnalytics.ts             # PostHog event tracking hook
│       │   ├── useSentryError.ts           # Manual Sentry capture
│       │   └── useSafeArea.ts              # Safe area insets shorthand
│       │
│       ├── services/
│       │   ├── api-client.ts               # Axios instance: base URL, auth headers, interceptors
│       │   ├── query-client.ts             # TanStack Query client config + persistor
│       │   ├── storage/
│       │   │   ├── mmkv.service.ts         # MMKV instance + typed get/set helpers
│       │   │   └── sqlite.service.ts       # SQLite connection + migration runner
│       │   └── analytics/
│       │       ├── posthog.service.ts      # PostHog init + event capture
│       │       └── events.constants.ts     # All analytics event name constants
│       │
│       ├── navigation/
│       │   ├── linking.config.ts           # Deep link URL scheme config
│       │   └── navigation.utils.ts         # Type-safe navigation helpers
│       │
│       ├── theme/
│       │   ├── colors.ts                   # Color tokens (light + dark)
│       │   ├── typography.ts               # Font sizes, weights, line heights
│       │   ├── spacing.ts                  # Spacing scale (4px base grid)
│       │   ├── shadows.ts                  # Elevation / shadow tokens
│       │   ├── radii.ts                    # Border radius scale
│       │   ├── animations.ts               # Reanimated animation presets
│       │   └── index.ts                    # Merged theme export
│       │
│       ├── i18n/
│       │   ├── index.ts                    # react-i18next init + language detection
│       │   └── locales/
│       │       ├── en-IN.json              # English (India) strings — launch language
│       │       └── hi.json                 # Hindi strings (Phase 4 — skeleton only)
│       │
│       ├── types/
│       │   ├── api.types.ts                # ApiResponse<T>, PaginatedResponse<T>, ApiError
│       │   ├── navigation.types.ts         # Expo Router typed route params
│       │   └── global.types.ts             # Shared utility types
│       │
│       ├── constants/
│       │   ├── cuisine.constants.ts        # Cuisine list with Indian sub-types
│       │   ├── allergen.constants.ts       # Allergen list
│       │   ├── entitlement.constants.ts    # RevenueCat entitlement key strings
│       │   ├── query-keys.constants.ts     # TanStack Query key factory
│       │   └── app.constants.ts            # App-wide constants (free tier limits, etc.)
│       │
│       └── utils/
│           ├── date.utils.ts               # Date formatting (Indian locale)
│           ├── currency.utils.ts           # INR/USD formatting
│           ├── image.utils.ts              # Image compression, resizing
│           ├── nutrition.utils.ts          # Macro calculation helpers
│           ├── validation.utils.ts         # Form validation rules
│           └── string.utils.ts             # Text truncation, slug generation
│
├── assets/
│   ├── fonts/
│   │   ├── NunitoSans/                     # Nunito Sans variable font files
│   │   └── PlusJakartaSans/                # Plus Jakarta Sans variable font files
│   ├── images/
│   │   ├── onboarding/                     # Onboarding illustration assets
│   │   ├── empty-states/                   # Empty state illustrations (Indian food themed)
│   │   ├── badges/                         # Gamification badge assets
│   │   └── icons/                          # Custom icon assets
│   └── animations/
│       ├── scan-loading.json               # Lottie: AI scanning animation
│       ├── cook-success.json               # Lottie: "I cooked this!" celebration
│       └── streak-milestone.json           # Lottie: streak badge unlock animation
│
├── tests/
│   ├── unit/                               # Jest unit tests (mirrors src/ structure)
│   ├── integration/                        # Integration tests (hooks + services)
│   └── e2e/                                # Maestro E2E test suites
│       ├── auth.yaml
│       ├── scan-flow.yaml
│       ├── recipe-flow.yaml
│       └── paywall.yaml
│
├── app.json                                # Expo config
├── eas.json                                # EAS Build + Submit config
├── babel.config.js
├── tsconfig.json
├── package.json
└── .env.example                            # Environment variable template
```

---

## 3. Expo Router Navigation Map

### Navigation Architecture

Expo Router uses file-system routing. Every file in `app/` becomes a navigatable route. Groups `(group-name)` create layout boundaries without adding URL segments. Dynamic segments `[param]` create parameterized routes.

```
Root Stack (app/_layout.tsx)
│
├── / (index.tsx)
│   └── Redirect → /welcome (unauthenticated) or /(tabs)/home (authenticated)
│
├── (auth)/                     ← Stack navigator, no tab bar
│   ├── welcome
│   ├── sign-in
│   ├── sign-up
│   └── forgot-password
│
├── (onboarding)/               ← Stack navigator with progress bar
│   ├── phase-1
│   ├── phase-2
│   └── phase-3
│
├── (tabs)/                     ← Bottom Tab navigator (5 tabs)
│   ├── home/
│   │   ├── index               ← HOME TAB (active tab: house icon)
│   │   └── notifications
│   ├── scan/
│   │   └── index               ← SCAN TAB (active tab: camera icon) → opens camera modal
│   ├── social/
│   │   ├── index               ← SOCIAL TAB (people icon)
│   │   ├── discover
│   │   └── challenges
│   ├── meal-plan/
│   │   └── index               ← MEAL PLAN TAB (calendar icon, premium gate)
│   └── profile/
│       └── index               ← PROFILE TAB (user icon)
│
├── (modals)/                   ← Modal stack (presented over tabs)
│   ├── camera                  ← Full-screen camera
│   ├── ingredient-confirmation ← Post-scan ingredient edit
│   ├── recipe-list             ← Generated recipes
│   ├── recipe-detail/[id]      ← Full recipe card
│   ├── paywall                 ← Upsell modal
│   └── post-cook/[recipeId]    ← Meal logging modal
│
├── pantry/
│   ├── index
│   └── add-item
│
├── nutrition/
│   └── dashboard
│
├── waste-score/
│   └── dashboard
│
├── social/
│   ├── profile/[userId]
│   ├── post/[postId]
│   ├── collection/[collectionId]
│   └── create-post
│
├── meal-plan/
│   ├── grocery-list
│   └── meal-detail/[mealId]
│
└── settings/
    ├── index
    ├── dietary-profile
    ├── subscription
    ├── notifications
    ├── privacy
    └── about
```

### Core User Flow — Scan-to-Cook

```
                    ┌─────────────────────┐
                    │   (tabs)/home       │
                    │   [Home Screen]     │
                    └──────────┬──────────┘
                               │ Tap "Scan My Fridge"
                               ▼
                    ┌─────────────────────┐
         Free: 5    │  Check scan limit   │
         remaining? │  (useScanLimit)     │
                    └──────────┬──────────┘
             limit not reached │               limit reached
                ───────────────┼──────────────────────────────
                               ▼                              ▼
               ┌───────────────────────┐    ┌────────────────────────┐
               │  (modals)/camera      │    │   (modals)/paywall     │
               │  [Camera Screen]      │    │   [Upsell Screen]      │
               └──────────┬────────────┘    └────────────────────────┘
                          │ Photo captured
                          ▼
               ┌─────────────────────────────┐
               │  AI processing (< 4s)        │
               │  POST /scans                 │
               └──────────┬──────────────────┘
                          │
                          ▼
               ┌───────────────────────────────┐
               │  (modals)/ingredient-         │
               │  confirmation                 │
               │  [Ingredient Edit Screen]     │
               └──────────┬────────────────────┘
                          │ Tap "Find Recipes"
                          ▼
               ┌───────────────────────┐
               │  (modals)/recipe-list │
               │  [Recipe List Screen] │
               └──────────┬────────────┘
                          │ Tap recipe card
                          ▼
               ┌────────────────────────────────┐
               │  (modals)/recipe-detail/[id]   │
               │  [Full Recipe Card Screen]     │
               └──────────┬─────────────────────┘
                          │ Tap "I cooked this!"
                          ▼
               ┌────────────────────────────────┐
               │  (modals)/post-cook/[recipeId] │
               │  [Meal Logging Screen]         │
               └────────────────────────────────┘
```

---

## 4. Feature-to-File Mapping Table

| PRD Feature | Priority | Screens (app/) | Components (src/features/) | Hooks | Services | Store |
|---|---|---|---|---|---|---|
| P0-1: Photo-to-Ingredient AI Detection | P0 | `(modals)/camera`, `(modals)/ingredient-confirmation` | `scan/components/CameraView`, `IngredientCard`, `ConfidenceBadge`, `IngredientEditModal`, `ManualAddIngredient` | `useCameraPermission`, `useScanIngredients`, `useIngredientConfirmation`, `useScanLimit` | `scan.service.ts`, `image.utils.ts` | `scan.store.ts` |
| P0-2: AI-Generated Personalized Recipes | P0 | `(modals)/recipe-list` | `recipes/components/RecipeCard`, `CookTimeFilter`, `CuisineFilterBar`, `RecipeListEmptyState`, `AllergenWarningBanner` | `useGenerateRecipes`, `useRecipeFilters` | `recipes.service.ts` | `recipes.store.ts` |
| P0-3: In-App Full Recipe Card | P0 | `(modals)/recipe-detail/[id]` | `RecipeHeroImage`, `RecipeIngredientList`, `RecipeStepsList`, `RecipeNutritionTab`, `RecipeSubstitutions`, `SaveRecipeButton`, `CookThisButton`, `RecipeShareCard` | `useRecipeDetail`, `useSaveRecipe`, `useRecipeShare` | `recipes.service.ts` | — |
| P0-4: Expiry-Aware Prioritization | P0 | `pantry/index`, `pantry/add-item`, `(tabs)/home` | `pantry/PantryItemCard`, `ExpiryBadge`, `ExpiryDatePicker`, `PantryLimitBanner`, `home/ExpiryAlertStrip` | `usePantryItems`, `useAddPantryItem`, `useExpiryAlerts` | `pantry.service.ts`, `pantry-sqlite.service.ts` | — |
| P0-5: "Cook in X Minutes" Filter | P0 | `(modals)/recipe-list` | `recipes/CookTimeFilter` | `useRecipeFilters` | `recipes.service.ts` (filter param) | `recipes.store.ts` |
| P0-6: Indian Cuisine Filters | P0 | `(modals)/recipe-list`, `(onboarding)/phase-1` | `recipes/CuisineFilterBar`, `onboarding/CuisineTileGrid` | `useRecipeFilters` | `recipes.service.ts` (filter param) | `recipes.store.ts`, `onboarding.store.ts` |
| P0-7: Allergen Hard Filter & Safety | P0 | `(onboarding)/phase-1`, `settings/dietary-profile` | `onboarding/AllergenSelector`, `recipes/AllergenWarningBanner` | — | `recipes.service.ts` (server enforced) | `auth.store.ts` (user profile) |
| P0-8: Freemium Paywall & Subscription | P0 | `(modals)/paywall`, `settings/subscription` | `paywall/PaywallModal`, `PlanCard`, `FeatureList`, `RestorePurchasesButton`, `home/ScanUsageIndicator` | `usePaywall`, `useEntitlements`, `useRestorePurchases` | `revenue-cat.service.ts` | `entitlements.store.ts` |
| P0-9: Auth & User Profile | P0 | `(auth)/sign-in`, `sign-up`, `forgot-password`, `(tabs)/profile`, `settings/dietary-profile` | `auth/AuthButton`, `EmailAuthForm`, `profile/ProfileHeader`, `ProfileEditForm` | `useSignIn`, `useSignUp`, `useSignOut`, `useProfile`, `useUpdateProfile` | `auth.service.ts`, `profile.service.ts` | `auth.store.ts` |
| P1-1: Nutrition & Macro Dashboard | P1 | `nutrition/dashboard` | `nutrition/MacroRingChart`, `DailyMacroCard`, `WeeklyTrendChart`, `CalorieProgressBar`, `NutritionPremiumGate`, `HealthAppSyncButton` | `useNutritionDashboard`, `useHealthSync`, `useMealLog` | `nutrition.service.ts`, `health-kit.service.ts` | — |
| P1-2: Waste Reduction Score & Gamification | P1 | `waste-score/dashboard` | `waste-score/WasteScoreRing`, `StreakCounter`, `BadgeGrid`, `WeeklyImpactCard`, `LeaderboardList` | `useWasteScore`, `useLeaderboard`, `useBadges` | `waste-score.service.ts` | — |
| P1-3: AI Weekly Meal Planner + Grocery List | P1 | `(tabs)/meal-plan`, `meal-plan/grocery-list`, `meal-plan/meal-detail/[mealId]` | `meal-plan/WeeklyPlanGrid`, `MealSlotCard`, `RegenerateMealButton`, `GroceryListView`, `MealPlanPremiumGate` | `useWeeklyMealPlan`, `useRegenerateMeal`, `useGroceryList` | `meal-plan.service.ts` | — |
| P1-4: Budget Mode | P1 | `(modals)/recipe-detail/[id]` | `recipes/BudgetCostBadge` | `useRecipeDetail` (budget field) | `recipes.service.ts` (premium field) | `entitlements.store.ts` |
| P1-5: Social Features | P1 | `(tabs)/social`, `social/post/[postId]`, `social/profile/[userId]`, `social/collection/[collectionId]`, `social/create-post`, `(tabs)/social/challenges` | `social/SocialPostCard`, `PostActions`, `CommentItem`, `FollowButton`, `TrendingSection`, `ChallengeCard`, `CollectionCard`, `SearchBar` | `useSocialFeed`, `useLikePost`, `useAddComment`, `useFollowUser`, `useCreatePost`, `useChallenges`, `useCollections` | `social.service.ts` | — |
| Progressive Onboarding | P0 | `(onboarding)/phase-1`, `phase-2`, `phase-3` | `onboarding/DietarySelector`, `AllergenSelector`, `CuisineTileGrid`, `SkillSelector`, `HealthAppConnect` | `useOnboardingPhase`, `useSaveOnboarding` | `onboarding.service.ts` | `onboarding.store.ts` |
| Push Notifications | P0/P1 | `(tabs)/home/notifications`, `settings/notifications` | `notifications/NotificationItem`, `NotificationBadge` | `usePushPermission`, `useNotifications`, `useNotificationHandler` | `notifications.service.ts` | — |

---

## 5. State Management Plan

### Architecture: Three-Layer State

```
┌─────────────────────────────────────────────────────────────────┐
│  Layer 1: Server State — TanStack Query                         │
│  - All data fetched from API                                    │
│  - Automatic caching, background refetch, stale-while-revalidate│
│  - Persisted to SQLite via persistQueryClient (offline recipes) │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│  Layer 2: Client/UI State — Zustand                             │
│  - Auth session and user object                                 │
│  - Active filter selections (cuisine, cook time)               │
│  - Current scan session (detected ingredients)                  │
│  - Onboarding progress state                                    │
│  - Entitlement status (isPremium, entitlement keys)            │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│  Layer 3: Persistent Local State — MMKV + Expo SQLite           │
│  MMKV (fast key-value):                                         │
│  - JWT tokens and refresh tokens                               │
│  - User preferences (dark mode, language)                      │
│  - Feature flags                                                │
│  - Onboarding completion flags                                  │
│                                                                 │
│  Expo SQLite (structured offline data):                         │
│  - Pantry items + expiry dates                                  │
│  - Saved recipes (full content for offline viewing)            │
│  - Meal logs (buffered until online)                           │
│  - Nutrition entries (locally cached)                          │
│  - TanStack Query cache persistence (via AsyncStorage adapter)  │
└─────────────────────────────────────────────────────────────────┘
```

### Zustand Store Inventory

| Store File | State It Owns | Persisted? |
|---|---|---|
| `auth.store.ts` | `session`, `user` (id, email, name, avatar), `isAuthenticated`, `userProfile` (dietary prefs, allergens, cuisines) | MMKV (tokens only) |
| `scan.store.ts` | `currentScanId`, `detectedIngredients`, `confirmedIngredients`, `scanStatus` | No (session only) |
| `recipes.store.ts` | `activeCookTimeFilter`, `activeCuisineFilters`, `currentRecipeSession[]` | No (session only) |
| `onboarding.store.ts` | `currentPhase`, `phase1Data`, `phase2Data`, `phase3Data`, `isComplete` | MMKV |
| `entitlements.store.ts` | `isPremium`, `scanCount`, `scansRemaining`, `entitlementKeys`, `offeringsLoaded` | MMKV |

### TanStack Query Key Factory

All query keys are centralized in `src/shared/constants/query-keys.constants.ts` to prevent duplication and enable precise cache invalidation:

```typescript
export const queryKeys = {
  // Auth
  profile: () => ['profile'] as const,

  // Recipes
  recipes: {
    all: () => ['recipes'] as const,
    session: (scanId: string) => ['recipes', 'session', scanId] as const,
    detail: (id: string) => ['recipes', id] as const,
    saved: () => ['recipes', 'saved'] as const,
  },

  // Pantry
  pantry: {
    all: () => ['pantry'] as const,
    expiring: () => ['pantry', 'expiring'] as const,
  },

  // Nutrition
  nutrition: {
    daily: (date: string) => ['nutrition', 'daily', date] as const,
    weekly: (weekStart: string) => ['nutrition', 'weekly', weekStart] as const,
  },

  // Social
  social: {
    feed: () => ['social', 'feed'] as const,
    post: (id: string) => ['social', 'post', id] as const,
    userProfile: (userId: string) => ['social', 'profile', userId] as const,
    challenges: () => ['social', 'challenges'] as const,
    collections: (userId: string) => ['social', 'collections', userId] as const,
  },

  // Meal Plan
  mealPlan: {
    current: () => ['meal-plan', 'current'] as const,
    groceryList: () => ['meal-plan', 'grocery-list'] as const,
  },

  // Waste Score
  wasteScore: () => ['waste-score'] as const,
  leaderboard: (type: 'weekly' | 'all-time') => ['leaderboard', type] as const,
};
```

### State Decision Guide

| Data Type | Where It Lives | Why |
|---|---|---|
| JWT access token | MMKV | Synchronous read needed for every API call |
| User profile (dietary prefs, allergens) | Zustand (`auth.store`) + server sync via TanStack Query | Needed synchronously in AI prompts; fetched fresh on login |
| Detected ingredients from scan | Zustand (`scan.store`) | Ephemeral session data; cleared after navigation back |
| Active cuisine/time filters | Zustand (`recipes.store`) | UI state; session-scoped per PRD spec |
| Generated recipe list | TanStack Query cache | Server data with caching; invalidated on new scan |
| Recipe detail | TanStack Query cache + SQLite persist | Offline viewing of saved recipes |
| Pantry items | SQLite (source of truth) + TanStack Query wrapper | Offline-first: local mutations, background server sync |
| Saved recipes | SQLite (offline cache) + server | Full recipe content available offline |
| Entitlement status | Zustand (`entitlements.store`) + MMKV | Fast UI gating; server-validated on every launch |
| Social feed | TanStack Query (infinite) + read-only cache | Large paginated data; online-primary with last-page cache |
| Onboarding completion | MMKV | Checked synchronously at app launch to decide first route |

---

## 6. API Integration Layer

### API Client Architecture

`src/shared/services/api-client.ts` is a singleton Axios instance shared across all features.

```
Request Flow:
Component/Hook → TanStack Query hook → Feature service function → api-client.ts
                                                                        │
                                          ┌─────────────────────────────┤
                                          ▼                             ▼
                               Request Interceptor              Response Interceptor
                               - Attach Bearer token            - Handle 401 (refresh token)
                               - Add PostHog session ID         - Log errors to Sentry
                               - Add platform + app version     - Normalize error shape
                               - Add idempotency key (writes)   - Handle 429 (rate limit backoff)
```

### API Service Layer Convention

Each feature has its own `[feature].service.ts` that exports plain async functions. These functions are called only from TanStack Query hooks — never directly from components.

```typescript
// Pattern: feature service function signature
// src/features/recipes/services/recipes.service.ts

export async function generateRecipes(
  payload: GenerateRecipesPayload
): Promise<Recipe[]> {
  const response = await apiClient.post<ApiResponse<Recipe[]>>(
    '/recipes/generate',
    payload
  );
  return response.data.data;
}
```

### Backend API Endpoint Map

| Feature | Method | Endpoint | Auth | Entitlement |
|---|---|---|---|---|
| Upload scan image | POST | `/scans` | Required | scan_count check |
| Get scan result | GET | `/scans/:id` | Required | — |
| Generate recipes | POST | `/recipes/generate` | Required | recipes_per_scan check |
| Get recipe detail | GET | `/recipes/:id` | Required | — |
| Save recipe | POST | `/recipes/saved` | Required | saved_recipes limit |
| Delete saved recipe | DELETE | `/recipes/saved/:id` | Required | — |
| Get pantry | GET | `/pantry` | Required | — |
| Add pantry item | POST | `/pantry` | Required | expiry_tracking limit |
| Update pantry item | PATCH | `/pantry/:id` | Required | — |
| Delete pantry item | DELETE | `/pantry/:id` | Required | — |
| Get user profile | GET | `/users/profile` | Required | — |
| Update profile | PATCH | `/users/profile` | Required | — |
| Delete account | DELETE | `/users/me` | Required | — |
| Log meal | POST | `/meal-logs` | Required | — |
| Get nutrition dashboard | GET | `/nutrition/dashboard` | Required | nutrition_tracking |
| Get meal plan | GET | `/meal-plan/current` | Required | meal_planning |
| Regenerate meal slot | POST | `/meal-plan/regenerate` | Required | meal_planning |
| Get grocery list | GET | `/meal-plan/grocery-list` | Required | grocery_list |
| Get social feed | GET | `/social/feed` | Required | — |
| Create social post | POST | `/social/posts` | Required | social_posting |
| Like post | POST | `/social/posts/:id/like` | Required | — |
| Add comment | POST | `/social/posts/:id/comments` | Required | social_posting |
| Follow user | POST | `/social/follows` | Required | social_posting |
| Get waste score | GET | `/waste-score` | Required | — |
| Get leaderboard | GET | `/leaderboard` | Required | — |
| Get notifications | GET | `/notifications` | Required | — |
| Register push token | POST | `/notifications/token` | Required | — |

### Token Refresh Strategy

```
API call → 401 Unauthorized
         → Interceptor queues pending request
         → Call POST /auth/refresh with refresh token
         → On success: update MMKV token, replay queued requests
         → On failure: sign out user, navigate to /sign-in
```

### Rate Limit & Retry Strategy

- TanStack Query configured with `retry: 2` for reads, `retry: 0` for mutations
- 429 (Too Many Requests): exponential backoff via Axios interceptor (1s, 2s, 4s)
- OpenAI timeout (>8s with no response): show "AI is taking longer than usual" inline message, continue waiting up to 15s, then show error state with retry CTA

---

## 7. Component Hierarchy

### Atomic Design Levels

```
Atoms (src/shared/components/atoms/)
├── Button          — 4 variants: Primary, Secondary, Ghost, Danger
├── Text            — semantic sizes: display, h1-h4, body, caption, label
├── Icon            — MaterialCommunityIcons with accessible label prop
├── Badge           — pill shape, count + label variants
├── Avatar          — image with fallback to initials monogram
├── Chip            — selectable (toggle state) filter chip
├── Tag             — display-only label chip (non-interactive)
├── Skeleton        — animated loading placeholder (width/height props)
└── Divider         — horizontal separator

Molecules (src/shared/components/molecules/)
├── Card            — base card (shadow, radius, padding) used by all feature cards
├── ListItem        — row item with leading/trailing slot + title/subtitle
├── FormField       — label + TextInput + helper text + error message
├── SearchInput     — styled search bar with clear button
├── BottomSheetModal — gorhom bottom sheet wrapper with standard handle
├── Toast           — success/error/info toast notification
├── ConfirmDialog   — platform-native alert dialog wrapper
├── PremiumGate     — blurred overlay with lock icon + upgrade CTA button
└── EmptyState      — illustration + heading + body + optional CTA button

Organisms (src/shared/components/organisms/)
├── ScreenHeader    — back button + title + optional right action
├── TabBar          — custom bottom tab bar with active state, badge count
├── InfiniteScrollList — FlatList with `useInfiniteQuery` integration, footer spinner
├── KeyboardAvoidingView — cross-platform keyboard displacement wrapper
└── NetworkStatusBanner — top-of-screen offline/reconnected status bar
```

### Recipe Detail Tab Structure

```
RecipeDetailScreen
├── RecipeHeroImage            (full-bleed, fade-in on load)
│   └── AllergenWarningBanner  (always rendered, never hidden)
├── RecipeMetaRow              (time, servings, difficulty, kcal)
├── BudgetCostBadge            (premium only, else null)
├── TabView                    (Expo Tab View)
│   ├── Tab: Ingredients
│   │   └── RecipeIngredientList
│   │       └── RecipeSubstitutions
│   ├── Tab: Steps
│   │   └── RecipeStepsList
│   │       └── StepCard (numbered, expandable)
│   └── Tab: Nutrition
│       └── RecipeNutritionTab
│           └── NutritionPremiumGate (if free user)
└── StickyFooter
    ├── SaveRecipeButton
    └── CookThisButton         (primary CTA)
```

---

## 8. Theming & Design System

### Token Structure

```typescript
// src/shared/theme/colors.ts
export const colors = {
  // Brand
  primary: {
    saffron: '#FF9933',
    saffronLight: '#FFB366',
    saffronDark: '#E6851A',
  },
  secondary: {
    forestGreen: '#2D6A4F',
    forestGreenLight: '#52B788',
    forestGreenDark: '#1B4332',
  },
  accent: {
    turmeric: '#E9C46A',
    turmericLight: '#F4D88C',
    turmericDark: '#D4A843',
  },

  // Neutrals
  background: {
    light: '#FFFDF7',   // Warm Off-White (light mode)
    dark: '#1A1A1A',    // Warm dark (dark mode — not pure black)
    card: {
      light: '#FFFFFF',
      dark: '#242424',
    },
  },
  text: {
    primary: { light: '#1A1A1A', dark: '#F5F5F0' },
    secondary: { light: '#6B7280', dark: '#9CA3AF' },
    disabled: { light: '#D1D5DB', dark: '#4B5563' },
  },
  border: {
    light: '#E5E7EB',
    dark: '#2D2D2D',
  },

  // Semantic
  success: '#52B788',
  warning: '#E9C46A',
  error: '#EF4444',
  info: '#3B82F6',

  // Confidence levels (scan)
  confidence: {
    high: '#52B788',    // Green
    medium: '#E9C46A',  // Turmeric Yellow
    low: '#EF4444',     // Red
  },

  // Expiry status
  expiry: {
    fresh: '#52B788',
    expiringSoon: '#FF9933',   // Saffron — urgency
    expired: '#EF4444',
  },

  // Allergen warning
  allergenBanner: {
    background: '#FEF3C7',
    border: '#F59E0B',
    text: '#92400E',
  },
};
```

### Typography System

```typescript
// src/shared/theme/typography.ts
// Font: Nunito Sans (primary) or Plus Jakarta Sans (alternative)
export const typography = {
  fonts: {
    regular: 'NunitoSans_400Regular',
    medium: 'NunitoSans_600SemiBold',
    bold: 'NunitoSans_700Bold',
    extraBold: 'NunitoSans_800ExtraBold',
  },

  // Scale uses sp units (scale-independent pixels) on Android,
  // and pt units on iOS — via React Native's built-in font scaling
  sizes: {
    display: 32,      // App name, splash
    h1: 28,           // Screen titles
    h2: 24,           // Section headers
    h3: 20,           // Card titles
    h4: 18,           // Subsection headers
    body: 16,         // Default body text
    bodySmall: 14,    // Secondary body, descriptions
    caption: 12,      // Metadata, timestamps
    label: 11,        // Badges, chips, tags
  },

  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};
```

### Spacing Scale

```typescript
// src/shared/theme/spacing.ts
// Base unit: 4px
export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
};

// Touch targets — enforced via minHeight/minWidth
export const touchTarget = {
  min: 44,   // Apple HIG minimum (44pt)
  comfortable: 48,  // Material Design comfortable (48dp)
};
```

### Dark Mode Strategy

All components consume the `useColorScheme` hook and reference semantic color tokens (not raw hex values). No component hardcodes a color value directly.

```typescript
// Pattern in every component that uses color:
const scheme = useColorScheme(); // 'light' | 'dark'
const backgroundColor = colors.background[scheme];
const textColor = colors.text.primary[scheme];
```

The `Text` atom and `Button` atom handle this internally. Feature components receive theme-aware colors through the shared theme system.

---

## 9. Offline Strategy

### Offline-First Decision Tree

| Screen / Feature | Offline Behavior | Implementation |
|---|---|---|
| Home Screen | Fully available (local data) | Pantry items from SQLite, saved recipes from SQLite |
| Pantry | Fully available + editable | SQLite source of truth; sync to server on reconnect |
| Saved Recipes | Full recipe content available | Persisted in SQLite via TanStack Query persistor |
| Nutrition Dashboard | Read from local cache | SQLite nutrition entries; "Last synced X ago" indicator |
| Camera / Scan | Camera opens; scan blocked | Show `OfflineScanBanner` after tap — "Scanning requires internet" |
| Recipe Generation | Blocked | Graceful error state with retry CTA |
| Social Feed | Read-only last loaded page | TanStack Query cache; posting disabled offline |
| Meal Plan | Last fetched plan shown | TanStack Query cache; "Synced Sunday" label |

### SQLite Schema (Frontend)

```sql
-- Pantry items (offline source of truth)
CREATE TABLE pantry_items (
  id TEXT PRIMARY KEY,
  server_id TEXT,          -- null until synced
  name TEXT NOT NULL,
  quantity TEXT,
  expiry_date TEXT,        -- ISO 8601
  created_at TEXT NOT NULL,
  synced_at TEXT,
  is_deleted INTEGER DEFAULT 0
);

-- Saved recipes (full content cache)
CREATE TABLE saved_recipes (
  id TEXT PRIMARY KEY,
  recipe_json TEXT NOT NULL,  -- Full Recipe object serialized
  saved_at TEXT NOT NULL,
  last_accessed TEXT
);

-- Meal logs (buffer for offline logging)
CREATE TABLE meal_logs (
  id TEXT PRIMARY KEY,
  recipe_id TEXT NOT NULL,
  servings INTEGER,
  logged_at TEXT NOT NULL,
  synced INTEGER DEFAULT 0  -- 0 = pending sync, 1 = synced
);

-- Nutrition entries (local cache)
CREATE TABLE nutrition_entries (
  date TEXT NOT NULL,
  calories REAL,
  protein REAL,
  carbs REAL,
  fat REAL,
  last_synced TEXT,
  PRIMARY KEY (date)
);
```

### Sync Strategy

- Pantry changes made offline are queued in SQLite (`synced_at = null`)
- `useExpirySync` hook runs on app foreground + reconnect, POSTing unsynced items
- Meal logs buffered in SQLite when offline, batch-synced on reconnect
- TanStack Query's `persistQueryClient` with `expo-sqlite-async-storage` adapter persists the query cache across app restarts

### Network Detection

`src/shared/hooks/useNetworkStatus.ts` wraps `@react-native-community/netinfo` and:
1. Triggers a `NetworkStatusBanner` at the top of every screen when offline
2. Triggers TanStack Query's background refetch on reconnect
3. Blocks write operations to API when offline (UI-level gate; optimistic updates for pantry only)

---

## 10. Performance Strategy

### App Cold Start Target: < 3 Seconds

| Optimization | Implementation | Impact |
|---|---|---|
| Deferred navigation | Expo Router's lazy loading — tab screens load on first visit | Reduces initial JS bundle parse |
| MMKV for auth check | Auth token read is synchronous via MMKV — no async wait on launch | Eliminates 50-200ms AsyncStorage delay |
| Font preloading | `expo-font` preloads Nunito Sans in `_layout.tsx` before rendering | Prevents FOUT (Flash of Unstyled Text) |
| Splash screen | `expo-splash-screen` keeps splash visible until fonts + MMKV init complete | Smooth handoff from native to RN |
| Query prefetch | On authenticated launch, prefetch home screen queries in parallel | Eliminates skeleton loading on home |

### Scan & AI Response Performance

| Optimization | Implementation |
|---|---|
| Client-side image compression | `image.utils.ts` resizes to max 1024x1024 and compresses to < 1MB before upload using `expo-image-manipulator` |
| Upload progress indicator | Axios `onUploadProgress` drives the `ScanLoadingState` progress bar — user sees progress, not a spinner |
| Streaming recipe response | Backend streams GPT-4o response via Server-Sent Events (SSE); client renders recipes as they arrive — first recipe appears in ~2s |
| Optimistic UI | Ingredient edits (add/remove/edit) are immediately reflected in UI; corrections sent to server in background |

### List Performance

| List | Optimization |
|---|---|
| Recipe List | `FlashList` from Shopify (`@shopify/flash-list`) replaces FlatList — 5-10x faster for variable-height items |
| Social Feed | `FlashList` with `estimatedItemSize` + `recyclingType` for post cards |
| Pantry List | Standard `FlatList` (small datasets; SQLite-driven) |
| Ingredient Confirmation | `ScrollView` (typically < 30 items after scan) |

### Image Performance

- `expo-image` (replaces `Image` from React Native) — disk + memory caching, blur placeholder, progressive loading
- Social feed images: low-res `thumbhash` placeholder → full resolution on viewport entry
- Recipe hero images: 400px thumbnail in list → full 1024px on detail tap
- All images from Supabase Storage served via CDN with appropriate cache headers

### Memoization Rules

- `React.memo` on all list item components (`RecipeCard`, `SocialPostCard`, `PantryItemCard`, `IngredientCard`)
- `useMemo` for filtered/sorted recipe lists and expensive derived state
- `useCallback` on all event handlers passed as props to list items
- No anonymous functions inside `renderItem` (defeats memoization)

### Bundle Size Strategy

- Expo's metro bundler with tree shaking enabled
- `expo-router` automatically code-splits by route segment
- `lodash-es` instead of `lodash` (tree-shakeable)
- Lottie animations loaded lazily (only `scan-loading.json` is critical path)

---

## 11. Error Handling Strategy

### Error Layers

```
Layer 1: React Error Boundary (app/_layout.tsx)
└── Catches unhandled render errors; shows fallback UI + "Restart app" button
    └── Reports to Sentry with full component stack

Layer 2: TanStack Query Error Handling
└── useQuery: error → component receives { isError, error }
    └── Each screen/hook has its own error UI (not a global modal)
└── useMutation: onError callback → Toast notification or inline error

Layer 3: API Client Interceptor (api-client.ts)
└── 401 → trigger token refresh flow
└── 429 → exponential backoff retry
└── 5xx → report to Sentry, surface "Something went wrong" + retry
└── Network error → surface offline state (NetworkStatusBanner)

Layer 4: Feature-Level Error States
└── Each screen defines its own error UI (inline, not modal)
└── Critical flows (scan, recipe gen) have dedicated error screens with retry CTA
```

### AI-Specific Error States

| AI Error Scenario | User-Facing Message | Action |
|---|---|---|
| GPT-4 Vision timeout (>8s) | "Taking a bit longer than usual..." → after 15s: "AI is unavailable right now" | Retry button; offer manual ingredient entry |
| No ingredients detected | "We couldn't spot ingredients. Try better lighting." | Retake option + manual entry |
| Recipe generation fails | "Couldn't generate recipes right now. Try again." | Retry button |
| Allergen found in generated recipe (server-side catch) | Transparent to user — recipe silently dropped; user sees remaining valid recipes | If all recipes dropped: "No matching recipes — try relaxing filters" |
| OpenAI rate limit (429) | "AI is busy right now — trying again in a moment" | Auto-retry with 2s delay indicator |

### Sentry Configuration

- Initialized in `app/_layout.tsx` before any rendering
- `Sentry.captureException` called in all `onError` mutation callbacks
- Custom breadcrumbs on: app launch, sign-in, scan start, scan complete, recipe generation, paywall shown
- Source maps uploaded via EAS Build post-hook for symbolicated crash reports
- Performance tracing enabled for scan and recipe generation flows

---

## 12. Testing Strategy

### Test Pyramid

```
E2E Tests (Maestro)              ← Fewest, highest confidence
├── auth.yaml                   Full auth + onboarding flow
├── scan-flow.yaml              Camera → ingredient confirm → recipe list
├── recipe-flow.yaml            Recipe detail → save → log meal
├── paywall.yaml                Free limit → paywall → upgrade
└── social-flow.yaml            Feed browse → like → comment

Integration Tests (Jest + RNTL) ← Hook + service layer
├── useScanIngredients          Mock API, test state transitions
├── useGenerateRecipes          Mock API, filter behavior
├── usePantryItems              SQLite mock, offline sync
├── useEntitlements             RevenueCat mock, gating behavior
└── usePaywall                  Purchase flow mock

Unit Tests (Jest)               ← Most, fastest
├── image.utils.ts              Compression, resize logic
├── nutrition.utils.ts          Macro calculation
├── date.utils.ts               Expiry formatting, locale
├── currency.utils.ts           INR formatting
├── validation.utils.ts         Form validation rules
└── All shared components       Render + accessibility snapshot tests
```

### Testing Tools

| Tool | Purpose |
|---|---|
| Jest + `@testing-library/react-native` | Unit + integration tests |
| Maestro | E2E mobile UI tests (YAML-based, runs on real device/simulator) |
| MSW (Mock Service Worker) via `msw/native` | API mocking in tests |
| `expo-sqlite/testing` | SQLite mock for offline tests |
| Jest coverage: 70% minimum | CI gate — fails if coverage drops below threshold |

### Key Test Scenarios (Per Feature)

**Scan Feature (P0-1):**
- Camera permission denied → correct error state shown
- Scan limit reached → paywall shown instead of camera
- Network offline during scan → `OfflineScanBanner` shown
- AI returns low-confidence items → flags shown correctly
- User edits ingredient → optimistic update reflected immediately

**Recipe Generation (P0-2):**
- Allergen in cuisine filter active → filtered from results
- No recipes match constraints → empty state with "relax filters" CTA
- 3-recipe limit for free users → 4th recipe hidden with upgrade prompt

**Paywall (P0-8):**
- "Restore Purchases" button visible and functional
- Purchase success → entitlement reflected immediately
- Purchase failure → error toast, no entitlement granted

---

## 13. Accessibility Plan

### Standards Target: WCAG AA (4.5:1 contrast normal text, 3:1 large text)

### Implementation Checklist

**Touch Targets:**
- All interactive elements: `minHeight: 44, minWidth: 44` (iOS HIG)
- Extra padding applied to icon-only buttons (`CaptureButton`, action icons in social)
- `PressableArea` utility component adds padding without changing visual size

**Screen Reader Support:**
- Every `Image` has `accessibilityLabel` describing the content
- All icons have `accessibilityLabel` (not icon name — human description)
- Interactive elements have `accessibilityRole` set (`button`, `link`, `header`, `image`, etc.)
- Custom `ConfidenceBadge` announces "High confidence" / "Medium confidence" (not just color)
- `ExpiryBadge` announces "Expires in 2 days" / "Expired" (not just icon + color)
- `AllergenWarningBanner` is always focusable and announces full text to screen reader

**Dynamic Font Scaling:**
- All text uses relative sizing; `maxFontSizeMultiplier={2}` on decorative/badge text only
- Screen layouts tested at 200% font scale to ensure no truncation of critical content
- `Text` atom accepts `allowFontScaling` prop; defaults to `true`

**Reduced Motion:**
- `useReducedMotion` hook (Reanimated 3) disables Lottie animations and route transitions
- Streaks and milestone celebrations fall back to simple opacity fade

**Color Independence:**
- Confidence levels use icon + color + text (not color alone)
- Expiry urgency uses icon + color + text label
- Form validation errors use icon + text (not red border alone)

**Keyboard Navigation (connected hardware keyboard):**
- `onboarding` form screens fully keyboard-navigable with `returnKeyType`
- `returnKeyType="next"` chains form field focus; final field `returnKeyType="done"`

---

## 14. Internationalization (i18n)

### Architecture

```
src/shared/i18n/
├── index.ts          — react-i18next init, language detection via expo-localization
└── locales/
    ├── en-IN.json    — English (India) — launch language (all strings must exist here)
    └── hi.json       — Hindi — skeleton (Phase 4)
```

### Rules

1. Zero hardcoded strings in any component or hook. Every user-facing string uses `t('key.path')`.
2. All string keys follow dot-notation namespacing by feature:
   - `scan.camera.instruction` → "Point your camera at your fridge"
   - `recipe.allergenWarning` → "Always check ingredients for allergens..."
   - `paywall.title` → "Unlock Your Full Kitchen"
3. `en-IN` as the default locale:
   - Use Indian English vocabulary: "coriander" not "cilantro", "capsicum" not "bell pepper", "tiffin" not "lunchbox"
   - Currency default: INR (₹)
   - Date format: DD/MM/YYYY
   - Number format: Indian system (1,00,000 not 100,000) via `Intl.NumberFormat('en-IN')`
4. AI recipe prompts include locale instruction: "Use Indian English names for ingredients and Indian measurement conventions (cups, tablespoons; also include 'katori' and 'bowl' measurements where appropriate)"

### Language Detection Flow

```
App launch
└── expo-localization.getLocales() → e.g., ['hi-IN', 'en-IN']
    └── i18next.changeLanguage('hi') — if 'hi.json' has full translations
    └── else fallback to 'en-IN'
    └── User can override in Settings > Language (Phase 4)
```

### Pluralization & Formatting

- `react-i18next` `Trans` component for strings with embedded components
- `i18next-intervalplural-postprocessor` for count-based pluralization:
  - "1 ingredient saved" / "3 ingredients saved"
- Date/time: `date-fns/locale/en-IN` for locale-aware formatting
- Currency: `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })`

---

## 15. Security Considerations

### Token Storage

| Token | Storage | Rationale |
|---|---|---|
| JWT access token | MMKV (encrypted, hardware-backed on device) | Synchronous access needed; MMKV encrypts using OS keychain |
| Refresh token | MMKV (encrypted) | Same rationale; short-lived access + long-lived refresh pattern |
| RevenueCat customer ID | MMKV | Non-sensitive; needed for entitlement restoration |

### API Security

- All API calls over HTTPS/TLS 1.3 only
- Certificate pinning via `react-native-ssl-public-key-pinning` for the FastAPI backend domain (protects against MITM on public WiFi, common in India)
- Supabase JWT validated on every request via RLS policies — no endpoint trusts client-reported user ID
- OpenAI API key: NEVER in the mobile bundle. All AI calls routed through FastAPI backend.

### Entitlement Validation

- RevenueCat webhook syncs entitlement status to Supabase `users` table on every purchase event
- Every premium API endpoint checks `users.is_premium` in Supabase (server-side) — client entitlement state is UI-only
- Client-side `entitlements.store.ts` is refreshed on app foreground to prevent stale premium status

### Sensitive Data Handling

- Fridge scan images: uploaded to private Supabase Storage bucket → server processes → image deleted from storage within 24 hours (backend scheduled job)
- Access to scan images via signed URLs with 1-hour expiry (used only during the scan session)
- No scan image is stored on device after upload (only extracted ingredient data)
- Allergen data: transmitted over HTTPS; stored in Supabase with RLS; never logged in analytics events

### DPDP Act 2023 Compliance (Frontend)

- Privacy policy shown at onboarding with explicit `<CheckboxField>` consent — required before proceeding
- Age gate at sign-up: checkbox "I confirm I am 18 years of age or older" (required)
- Push notification opt-in: per-category consent captured at onboarding Phase 3 (expiry alerts, streak reminders, meal plan, community — all individually opt-in)
- Data export: `DataExportButton` in settings calls `POST /users/data-export`; user receives email with data within 72 hours
- Account deletion: `DeleteAccountFlow` in settings calls `DELETE /users/me` with confirmation dialog; backend purges all PII within 30 days
- Analytics (PostHog): configured with IP anonymization, no PII in event properties. User ID is a UUID, not email.

---

## 16. Dependency List

### Core Framework

| Package | Version Guidance | Justification |
|---|---|---|
| `expo` | Latest stable SDK | Managed workflow; EAS Build integration; camera, fonts, SQLite |
| `expo-router` | Latest stable | File-based routing; native stack; type-safe params; deep linking |
| `react-native` | Via Expo SDK | Cross-platform base |

### State Management

| Package | Justification |
|---|---|
| `zustand` | Minimal boilerplate; no provider; works natively with React Native; colocated slices |
| `@tanstack/react-query` | Industry standard for server state; infinite queries for social feed; offline queue |
| `@react-native-mmkv/react-native-mmkv` | 10-100x faster than AsyncStorage; encrypted; synchronous; requires bare workflow OR Expo modules config plugin |
| `@journeyapps/react-query-sqlite-async-storage` or `expo-sqlite` + custom persister | Persist TanStack Query cache to SQLite for offline saved recipes |

### Navigation

| Package | Justification |
|---|---|
| `expo-router` | Already listed; file-based Expo Router is the specified choice |
| `@gorhom/bottom-sheet` | Production-grade bottom sheet for Expo Router; handles keyboard, gestures correctly |

### Camera & Media

| Package | Justification |
|---|---|
| `expo-camera` | Native camera access; specified in PRD; managed workflow compatible |
| `expo-image-manipulator` | Client-side compression/resize before scan upload (max 1024x1024) |
| `expo-image-picker` | Gallery access for social post photo upload |
| `expo-image` | Replaces RN `Image`; disk+memory cache; blur placeholder; progressive loading |
| `expo-media-library` | Save generated recipe card images to camera roll |

### UI & Animation

| Package | Justification |
|---|---|
| `react-native-reanimated` | Expo-compatible; required for smooth gesture animations and Lottie |
| `react-native-gesture-handler` | Required by Reanimated and bottom sheet |
| `lottie-react-native` | Lottie animations for scan loading, cook success, streak milestone |
| `@shopify/flash-list` | High-performance list replacement for recipe list and social feed |
| `@react-native-vector-icons/MaterialCommunityIcons` OR `expo-vector-icons` | MaterialCommunityIcons for food/cooking icons; `expo-vector-icons` is zero-config in Expo managed |
| `expo-google-fonts/nunito-sans` | Nunito Sans font loading via Expo managed font system |
| `react-native-tab-view` | Tab view for Recipe Detail (Ingredients / Steps / Nutrition tabs) |
| `expo-linear-gradient` | Gradient overlays on hero images, paywall screen |

### Data & Networking

| Package | Justification |
|---|---|
| `axios` | HTTP client with interceptor support for auth token injection and refresh |
| `@supabase/supabase-js` | Supabase client for Auth + Realtime (social notifications) |
| `expo-sqlite` | SQLite for pantry, saved recipes, meal logs offline storage |
| `react-i18next` | i18n framework; well-maintained; works in React Native with no caveats |
| `expo-localization` | System locale detection for language initialization |
| `date-fns` | Lightweight, tree-shakeable date library with Indian locale support |

### Monetization & Analytics

| Package | Justification |
|---|---|
| `react-native-purchases` | RevenueCat official SDK; iOS + Android; Expo config plugin available |
| `posthog-react-native` | PostHog analytics SDK for React Native |
| `@sentry/react-native` | Error monitoring with Expo integration; source map upload via EAS |

### Push Notifications

| Package | Justification |
|---|---|
| `expo-notifications` | Unified push notification API for iOS (APNs) + Android (FCM); Expo Push Service handles token management |

### Accessibility & Platform

| Package | Justification |
|---|---|
| `@react-native-community/netinfo` | Network connectivity detection for offline state management |
| `expo-haptics` | Haptic feedback (scan capture, streak milestone, like action) |
| `react-native-ssl-public-key-pinning` | Certificate pinning for MITM protection (important for Indian public WiFi) |
| `expo-tracking-transparency` | ATT permission prompt required for iOS (analytics uses device identifiers) |

### Health Integration (P1-1)

| Package | Justification |
|---|---|
| `react-native-health` | Apple HealthKit write integration for nutrition data (iOS only) |
| `@kingstinct/react-native-healthkit` | Alternative HealthKit library with better TypeScript support |
| `react-native-google-fit` | Google Fit write integration for nutrition data (Android only) |

### Development Tools

| Package | Justification |
|---|---|
| `typescript` | Type safety across the entire codebase |
| `eslint` + `@typescript-eslint` | Code quality + type-aware linting |
| `prettier` | Code formatting |
| `jest` + `@testing-library/react-native` | Unit + integration testing |
| `msw` | API mocking in tests |
| `maestro` | E2E testing (YAML-based; runs on iOS Simulator + Android Emulator) |

### Notable Compatibility Considerations

- `react-native-mmkv` requires the Expo config plugin — use `expo-build-properties` to ensure it compiles correctly in EAS managed build
- `react-native-health` (HealthKit) is iOS-only; wrap in `Platform.OS === 'ios'` guards and use conditional imports
- `@gorhom/bottom-sheet` requires `react-native-reanimated` v3 and `react-native-gesture-handler` — both available in Expo SDK 51+
- `lottie-react-native` has an Expo config plugin; must be added to `app.json` plugins array
- `react-native-ssl-public-key-pinning` may need custom native build steps — verify Expo managed workflow compatibility before committing; fallback: implement pinning in the FastAPI nginx layer instead

---

## 17. Scalability Considerations & Phased Build Order

### Module Boundary Rules

To keep the codebase maintainable as it scales to Phase 3 and beyond:

1. **No cross-feature imports.** `src/features/scan` cannot import from `src/features/recipes`. If data is needed across features, it flows via Zustand shared stores or navigation params.
2. **Shared code has no business logic.** `src/shared/` contains primitives, utilities, and infrastructure — never feature-specific logic.
3. **API services are feature-scoped.** Each feature has its own `[feature].service.ts`. The shared `api-client.ts` is only the transport layer.
4. **Query key namespacing.** All TanStack Query keys are centralized in `query-keys.constants.ts` — this prevents key collisions as features grow.
5. **Route groups prevent layout leakage.** The `(auth)`, `(onboarding)`, `(tabs)`, and `(modals)` groups each have their own `_layout.tsx`, ensuring navigation chrome (tab bar, header) only appears where intended.

### Accommodating New Features

Adding a new P2 feature (e.g., Cooking Mode, Voice Input):

1. Create `src/features/cooking-mode/` with its full vertical slice
2. Add `app/(modals)/cooking-mode.tsx` (or appropriate route)
3. Add query keys to `query-keys.constants.ts`
4. Add i18n strings to `en-IN.json`
5. Add entitlement key to `entitlement.constants.ts` if premium-gated
6. Zero changes to existing feature modules

### Phased Build Order (Aligned with PRD Milestones)

#### Phase 1 — Foundation (Months 1–3): P0 Core

```
Week 1–2:  Project scaffold
├── Expo project init with TypeScript
├── Expo Router setup + `_layout.tsx` with providers
├── Design token system (colors, typography, spacing)
├── Shared atoms/molecules (Button, Text, Card, Skeleton)
├── API client + TanStack Query client config
├── MMKV + SQLite init
├── Sentry + PostHog init
└── EAS Build (dev/staging profiles)

Week 3–4:  Auth + Onboarding (M2)
├── auth.store.ts + Supabase Auth service
├── (auth) route group: welcome, sign-in, sign-up, forgot-password
├── (onboarding)/phase-1 with CuisineTileGrid + AllergenSelector
└── MMKV token persistence

Week 5–7:  Scan + Ingredient Confirmation (M3)
├── scan.store.ts
├── (modals)/camera with Expo Camera + FramingGuide
├── image.utils.ts (compression)
├── scan.service.ts (POST /scans)
├── (modals)/ingredient-confirmation
├── useScanLimit (scan counter display)
└── OfflineScanBanner

Week 8–10: Recipe Generation + Detail (M4)
├── recipes.store.ts
├── (modals)/recipe-list with FlashList
├── recipes.service.ts (POST /recipes/generate — SSE streaming)
├── CookTimeFilter + CuisineFilterBar (M5, M6)
├── (modals)/recipe-detail/[id]
├── AllergenWarningBanner (M5)
└── RecipeNutritionTab, RecipeStepsList, RecipeIngredientList

Week 11–12: Alpha Polish + Internal Testing
├── RecipeShareCard (generate shareable image)
├── SaveRecipeButton + SQLite save
├── (modals)/post-cook/[recipeId] (basic meal log)
├── Home screen assembly (ScanCTAButton, ExpiryAlertStrip stub, RecentRecipesSection)
└── Alpha TestFlight + Play Console Internal release
```

#### Phase 2 — Monetization & Retention (Months 4–6): P0 Remaining + Paywall

```
Month 4:   Freemium + Paywall (M7)
├── entitlements.store.ts
├── revenue-cat.service.ts + react-native-purchases SDK
├── (modals)/paywall (PaywallModal, PlanCard, FeatureList)
├── Server-side scan limit enforcement
├── ScanUsageIndicator on home screen
└── settings/subscription

Month 4–5: Pantry + Expiry (M8)
├── pantry-sqlite.service.ts (SQLite CRUD)
├── pantry.service.ts (server sync)
├── pantry/ routes + PantryItemCard, ExpiryBadge
├── ExpiryAlertStrip on home screen (live data)
└── Expiry-aware recipe ranking (backend param)

Month 5:   Notifications (M9)
├── expo-notifications setup + FCM config
├── notifications.service.ts (device token registration)
├── usePushPermission + useNotificationHandler
├── Expiry alert push notification (backend trigger)
└── settings/notifications (per-category opt-in)

Month 5–6: Gamification (M10) + Time Filter (M11) + Onboarding P2/P3 (M12)
├── waste-score/ dashboard (basic: score + streak)
├── (onboarding)/phase-2 + phase-3 (trigger-based)
├── HealthAppConnect (HealthKit/Google Fit stub)
└── Beta release: Public TestFlight + Play Store Open Testing
→ PUBLIC LAUNCH v1.0
```

#### Phase 3 — Growth Features (Months 7–10): P1 Suite

```
Month 7:   Nutrition Dashboard (M13)
├── nutrition/ routes + MacroRingChart, WeeklyTrendChart
├── nutrition.service.ts + health-kit.service.ts
├── useMealLog (full implementation linking to nutrition)
└── NutritionPremiumGate

Month 8:   Meal Planner + Grocery List (M14, M15)
├── meal-plan/ routes + WeeklyPlanGrid, MealSlotCard
├── meal-plan.service.ts
├── grocery-list screen + ShareGroceryButton
└── MealPlanPremiumGate

Month 8–9: Budget Mode (M16)
├── BudgetCostBadge component
├── Ingredient price database integration (server-side)
└── Budget filter on recipe list

Month 9–10: Social Features (M17, M18)
├── social/ routes: feed, discover, post detail, user profile, collections
├── social.service.ts (feed, posts, follows, likes, comments)
├── Challenge system: useChallenges, ChallengeCard, ChallengeBanner
├── Collections: useCollections, CollectionCard
├── LeaderboardList (full gamification — premium)
└── v1.5 Release
```

#### Phase 4 — Scale & Expansion (Months 11–18)

```
Month 11–12: i18n Foundation (M19)
├── Full en-IN.json audit and completion
├── hi.json translation (Hindi)
├── Language switcher in settings
└── AI prompt localization

Month 13–15: P2 Feature Sprints (M20–M22)
├── Multi-photo scanning
├── Seasonal/festival recipe collections
├── Grocery API deep link (Blinkit/Zepto/BigBasket)
└── Performance hardening: load testing, DB optimization

Month 16+: International Expansion
├── Additional language translations
├── USD pricing + international billing
└── International ingredient aliases
```

### Team Scaling Guidance

| Team Size | Recommended Structure |
|---|---|
| 1–2 engineers | Single person owns all features; vertical slicing still enforced for clarity |
| 3–5 engineers | Split by feature ownership: Auth+Profile, Scan+Recipes, Social, Premium features |
| 5–10 engineers | Feature squads per vertical slice; shared component library owned by one engineer |
| 10+ engineers | Consider splitting `src/shared/` into its own internal package (monorepo with Turborepo) |

The feature-based vertical slice architecture scales cleanly from a 1-person side project to a 10+ engineer product team. Feature modules can be extracted into a monorepo package boundary when team size demands it — no architectural rework needed.

---

*Frontend Architecture Document — Pic 2 Plate v1.0*
*Generated: February 21, 2026*
*Next review: After Phase 1 Alpha (Month 3)*
