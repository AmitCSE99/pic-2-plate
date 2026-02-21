# Pic 2 Plate — Product Requirements Document

**Version:** 1.0
**Date:** February 21, 2026
**Status:** Draft — Pending Engineering Review
**Author:** PRD Planner (AI-assisted requirements session)

---

## Table of Contents

1. [Overview](#1-overview)
2. [Problem Statement](#2-problem-statement)
3. [Goals & Success Metrics](#3-goals--success-metrics)
4. [Target Audience](#4-target-audience)
5. [Scope](#5-scope)
6. [User Stories & Journeys](#6-user-stories--journeys)
7. [Feature Requirements](#7-feature-requirements)
8. [Non-Functional Requirements](#8-non-functional-requirements)
9. [Technical Considerations](#9-technical-considerations)
10. [Design & UX Requirements](#10-design--ux-requirements)
11. [Dependencies & Risks](#11-dependencies--risks)
12. [Timeline & Milestones](#12-timeline--milestones)
13. [Open Questions](#13-open-questions)

---

## 1. Overview

### Product Summary

Pic 2 Plate is an AI-powered recipe recommendation SaaS mobile application for iOS and Android. Users photograph the contents of their fridge or lay out leftover ingredients on a countertop, and the app's AI identifies those ingredients and generates fresh, personalized recipe suggestions in seconds — eliminating food waste and removing the daily friction of "what should I cook tonight?"

### Vision Statement

To become the default cooking companion for every Indian household and cost-conscious young adult — a product that turns whatever is left in the fridge into a delicious, nutritious meal, every single day.

### Key Differentiators

- No manual ingredient entry — a single photo does all the work
- Recipes are AI-generated fresh every time, personalized to the user's dietary profile, available ingredients, available time, and budget
- Expiry-aware intelligence: the app knows what's about to go bad and prioritizes those ingredients first
- First-class Indian cuisine support: North Indian, South Indian, Bengali, Gujarati, Street Food, and more — not an afterthought
- Full in-app recipes — no redirects to external websites (the Supercook problem, solved)
- A sustainability layer: gamified waste reduction scoring makes doing the right thing feel rewarding

### Document Version & Date

| Version | Date | Notes |
|---|---|---|
| 1.0 | February 21, 2026 | Initial PRD — full product vision |

---

## 2. Problem Statement

### The Pain Points

**For busy office-going professionals:**
- After a long workday, deciding what to cook from whatever is left in the fridge is cognitively exhausting
- Ingredients expire and get thrown away because users don't remember what they have or can't think of a recipe that uses them
- Ordering food delivery is expensive but feels easier than navigating recipe apps that require manual ingredient input

**For budget-conscious college students:**
- Grocery budgets are tight; wasting food means wasting money
- Students often have a random assortment of ingredients with no clear idea how to combine them into a proper meal
- Existing recipe apps show recipes that require ingredients they don't have, making suggestions feel irrelevant

**The broader problem:**
According to UNEP data, approximately 40% of food produced in India is wasted — a significant portion at the household level due to poor inventory awareness and lack of cooking inspiration. There is no mainstream mobile app that solves this with a camera-first, AI-native experience.

### Current Solutions & Their Gaps

| Competitor | Core Gap |
|---|---|
| Supercook | Manual ingredient entry; redirects to external ad-filled websites; no photo recognition |
| Yummly | Shut down December 2024; had broken diet filters, poor pantry management |
| BigOven | No smart ingredient parsing; poor recipe import; outdated UX |
| Fridgely | Sync bugs; no recipe integration; abandoned by support |
| PlantJammer | No photo recognition; confusing ingredient input; no Indian cuisine support |
| ChatGPT (ad hoc) | No persistent profile, no meal planning, no nutrition tracking, no social layer |

**The gap Pic 2 Plate fills:** A camera-first, AI-native, India-aware recipe companion with persistent user profiles, nutrition intelligence, and a social community — all in one app.

---

## 3. Goals & Success Metrics

### Business Goals

| Goal | Metric | Target (Year 1) |
|---|---|---|
| Drive premium subscriptions | Monthly paying subscribers | 5,000 paying subscribers by Month 12 |
| Free-to-premium conversion | Conversion rate | 8–12% of registered free users convert to premium |
| User acquisition | Monthly Active Users (MAU) | 50,000 MAU by Month 12 |
| Retention | Day-30 retention rate | 35%+ |
| Revenue | Monthly Recurring Revenue (MRR) | ₹30,00,000 (~$36,000 USD) MRR by Month 12 |

### User Goals

- Reduce time spent deciding what to cook to under 2 minutes
- Reduce household food waste measurably (tracked via the Waste Reduction Score)
- Discover new recipes that match personal taste, dietary needs, and available time
- Stay within weekly food budget

### KPIs & Measurable Success Criteria

**Top 3 Analytics Priorities (in order):**

1. **Scan-to-Recipe Conversion Rate** — % of scans that result in a user selecting and viewing a recipe. Target: >70% within 3 months of launch.
2. **Free-to-Premium Conversion Funnel** — Track: Register → First Scan → Hit Scan Limit → See Upsell → Convert. Target: 10% conversion at the paywall.
3. **Feature Adoption Rate** — % of active users who use each P1 feature at least once per week (meal planner, nutrition dashboard, waste score, social sharing). Target: >40% weekly engagement on at least 2 P1 features among premium users.

**Secondary KPIs:**
- Average recipes generated per session
- Average sessions per user per week
- Ingredient correction rate (proxy for AI detection accuracy)
- Social engagement rate (likes + comments per post)
- Push notification open rate by notification type
- App Store rating (target: 4.5+ stars)

---

## 4. Target Audience

### Primary Personas

**Persona 1: Rahul — The Busy Professional**
- Age: 26–35
- Location: Metro India (Bengaluru, Mumbai, Delhi, Hyderabad, Pune)
- Occupation: Software engineer, analyst, marketing professional
- Situation: Rents a flat, cooks 3–4 times a week, has a stocked fridge but low cooking inspiration after work
- Pain: Opens the fridge, sees ingredients, draws a blank. Orders Swiggy instead. Feels guilty about wasted food.
- Goal: A fast, zero-effort way to turn whatever is in the fridge into a decent meal in 30 minutes or less
- Device: iPhone or mid-range Android; app-native; comfortable with subscriptions

**Persona 2: Priya — The College Student**
- Age: 18–23
- Location: College town or PG/hostel accommodation in Tier-1/2 Indian cities
- Situation: Fixed monthly budget of ₹3,000–5,000 for food; buys groceries weekly; limited cooking experience
- Pain: Buys ingredients with vague intentions, ends up wasting half of them. Wants to cook more but doesn't know what to make.
- Goal: Stretch every rupee, cook something tasty without expertise, discover easy recipes
- Device: Budget Android device; price-sensitive; needs a compelling free tier before converting

### User Segments

| Segment | Size Estimate | Priority |
|---|---|---|
| Metro India professionals (25–35) | Large | Primary |
| Indian college students (18–23) | Very large | Primary |
| Health-conscious young adults | Medium | Secondary |
| Indian diaspora globally | Medium | Future |
| International users | Large | Future |

---

## 5. Scope

### In Scope (Version 1.0)

- iOS and Android mobile application (React Native + Expo)
- AI-powered photo-to-ingredient detection (OpenAI GPT-4 Vision)
- AI-generated personalized recipes (OpenAI GPT-4o)
- Progressive deep onboarding (dietary profile, allergies, cuisine preferences, skill level, budget, health goals)
- Expiry-aware recipe prioritization
- Indian cuisine filters as first-class P0 feature
- "Cook in X Minutes" time filter
- In-app full recipe cards (ingredients, steps, kcal, macros, cook time, cost estimate, substitutions)
- Meal logging and nutrition tracking
- Waste Reduction Score and gamification (streaks, badges, leaderboard)
- AI Weekly Meal Planner and smart grocery list (premium)
- Budget Mode — cost per serving estimate (premium)
- Social features: follow users, like, comment, share dish + recipe card, trending section, weekly challenges, recipe collections/cookbooks
- Freemium model with hard paywall (5 scans/month free) via RevenueCat
- Push notifications (expiry alerts, streaks, community, recommendations, meal plan reminders)
- Offline support for saved recipes, pantry list, expiry tracking
- India DPDP Act 2023 compliance
- Accessibility: dynamic font scaling, VoiceOver (iOS), TalkBack (Android)
- Analytics via PostHog, error monitoring via Sentry

### Out of Scope (Version 1.0)

- Family or group/shared accounts
- Web application (browser-based)
- In-app grocery ordering or delivery integration
- Custom AI model training (using off-the-shelf APIs)
- Multilingual UI (Hindi, Tamil, etc.) — architecture ready but not built at launch
- Video recipe tutorials
- Integration with smart home devices (smart fridge, Alexa, Google Home)
- B2B or restaurant-facing product
- Nutritionist or dietitian live consultation

### Future Considerations (Post v1.0)

- Hindi and regional Indian language support (Tamil, Telugu, Bengali, Marathi, Gujarati)
- Family/group accounts with shared pantry and meal planning
- Grocery delivery API integration (Zepto, Blinkit, BigBasket)
- Smart fridge integration (Samsung Food API, LG ThinQ)
- Video recipe tutorials (user-generated or AI-generated)
- Web application
- International expansion and localization
- Dietitian-reviewed recipe collections
- Wearable integration (Apple Watch, Fitbit)
- Restaurant mode: "I'm eating out — log a meal from a restaurant menu photo"

---

## 6. User Stories & Journeys

### Core User Journey — First-Time User

**Step 1: Download & Launch**
User downloads Pic 2 Plate from the App Store or Google Play Store.

**Step 2: Authentication**
User is presented with three sign-in options:
- Continue with Google
- Continue with Apple (iOS only)
- Continue with Email & Password

**Step 3: Progressive Onboarding — Phase 1 (Light, shown immediately)**
- What's your dietary preference? (Non-vegetarian / Vegetarian / Vegan / Jain / Keto / Other)
- Do you have any food allergies? (Multi-select: Nuts, Dairy, Gluten, Shellfish, Eggs, Soy, None)
- What cuisines do you love? (Multi-select including: North Indian, South Indian, Bengali, Gujarati, Street Food, Chinese, Italian, Mediterranean, Mexican, Continental)

**Step 4: Progressive Onboarding — Phase 2 (Prompted after first scan)**
- What's your cooking skill level? (Beginner / Intermediate / Advanced)
- How many people do you usually cook for?
- How much time do you typically have to cook? (Under 15 min / 15–30 min / 30–60 min / No preference)

**Step 5: Progressive Onboarding — Phase 3 (Prompted after Day 3 or after first premium feature access)**
- What's your approximate budget per meal? (Under ₹50 / ₹50–150 / ₹150–300 / No limit)
- What are your health goals? (Lose weight / Build muscle / Maintain weight / Eat healthier / No specific goal)
- Connect to Apple Health or Google Fit? (Optional)

**Step 6: Home Screen**
User lands on the home screen featuring:
- Prominent "Scan My Fridge" CTA button
- Scan usage indicator ("3 of 5 free scans used this month")
- Recent recipes section
- Expiry alerts strip (if items are near expiry)
- Quick access to meal plan, waste score, and social feed

**Step 7: Ingredient Scan**
- User taps "Scan My Fridge"
- Camera opens with framing guides
- User photographs fridge contents or ingredients laid on a surface
- AI processes the image (loading state with progress indicator, target: < 4 seconds)
- Results screen shows detected ingredients with confidence indicator (e.g., "Chicken Breast — High confidence", "Yellow object — Is this Mango or Papaya?")
- User can confirm, edit, or remove any detected item
- User can manually add ingredients not visible in the photo
- Corrections are logged centrally to improve the global model

**Step 8: Recipe Generation**
- User taps "Find Recipes"
- AI generates personalized recipes (target: < 6–8 seconds) based on:
  - Detected/confirmed ingredients
  - User's dietary profile and allergen filters (hard filter applied — no allergen-containing recipes ever surface)
  - Cuisine preferences
  - Available time (if "Cook in X Minutes" filter is active)
  - Health goals and macro targets
- Recipe list displayed, ranked by: ingredient match %, cook time, personalization score
- Each recipe card in the list shows: recipe name, cuisine tag, cook time, kcal, difficulty, ingredient match %

**Step 9: Recipe Detail View**
User taps a recipe and sees the full in-app recipe card:
- Recipe name and hero image (AI-generated or stock)
- Cuisine tag, difficulty rating, cook time, servings
- Total kcal and macro breakdown (protein, carbs, fat)
- Estimated cost per serving (Budget Mode — premium)
- Allergen warning banner if applicable (always visible even if filtered)
- Full ingredients list with quantities
- Step-by-step cooking instructions
- Ingredient substitution suggestions ("Don't have cumin? Try coriander seeds.")
- "Save Recipe" and "Share" buttons

**Step 10: Post-Cook Logging**
- After cooking, user taps "I cooked this!"
- Meal is logged with timestamp
- Nutrition data added to daily/weekly dashboard
- Waste Reduction Score updated (ingredients used before expiry are credited)
- Streak counter incremented if applicable

---

### Core User Journey — Returning Premium User (Weekly Loop)

1. Sunday evening: receives push notification "Your weekly meal plan is ready — review it now"
2. Opens app, reviews AI-generated 5-day meal plan based on current pantry items
3. Taps "Generate Grocery List" — app identifies missing ingredients for the week's plan
4. Grocery list saved/shared
5. Monday–Friday: opens app, scans updated fridge, cooks from suggestions
6. Receives expiry alert mid-week: "Your spinach expires in 2 days — here are 3 recipes"
7. Friday: checks Waste Reduction Score — "You saved 4 ingredients from going to waste this week"
8. Weekend: shares a dish photo to the social feed, earns community likes

---

### User Stories by Feature Area

**Ingredient Scanning**
- As a user, I want to photograph my fridge so that the app identifies what I have without manual entry
- As a user, I want to correct misidentified ingredients so that my recipe suggestions are accurate
- As a user, I want to see how confident the AI is about each identified item so that I know what to double-check

**Recipe Discovery**
- As a user, I want recipes ranked by how many of my available ingredients they use so that I don't need to buy extra items
- As a user, I want to filter recipes by cook time so that I can find something quick on busy weeknights
- As a user, I want Indian cuisine filters (North Indian, South Indian, Bengali, etc.) so that I get recipes that match my food culture
- As a user with a nut allergy, I want allergen-filtered recipes so that I never accidentally cook something unsafe
- As a free user, I want to know how many scans I have left so that I'm not surprised by the paywall

**Recipe Cards**
- As a user, I want to see the full recipe in-app (ingredients, steps, nutrition, cost) so that I never have to leave the app to cook
- As a user, I want ingredient substitution suggestions so that I can cook even if I'm missing one or two items

**Meal Planning (Premium)**
- As a premium user, I want a weekly AI meal plan generated from my pantry so that I minimize grocery shopping and food waste
- As a premium user, I want a smart grocery list showing only what I'm missing so that I shop efficiently

**Nutrition Tracking (Premium)**
- As a premium user, I want to see my daily macros and calories after logging a meal so that I can stay aligned with my health goals
- As a premium user, I want my nutrition data synced to Apple Health / Google Fit so that I have a complete health picture

**Waste Reduction & Gamification**
- As a user, I want a waste reduction score that tracks ingredients I've saved from expiry so that I feel motivated to cook regularly
- As a user, I want streak badges and a leaderboard so that reducing food waste feels fun and competitive

**Social Features**
- As a user, I want to share a photo of my finished dish with its recipe card so that I can inspire others
- As a user, I want to follow other cooks and see their dishes in my feed so that I discover new ideas
- As a user, I want to participate in weekly cooking challenges so that I stay engaged with the community
- As a user, I want to create recipe collections/cookbooks that others can follow so that I build a presence in the community

**Notifications**
- As a user, I want to receive expiry alerts 2 days before an ingredient expires so that I use it in time
- As a premium user, I want a weekly meal plan reminder every Sunday evening so that I plan my week ahead
- As a user on a streak, I want a nudge if I haven't cooked in 24 hours so that I maintain my streak

---

## 7. Feature Requirements

### P0 — Must-Have Features (Launch Blockers)

---

#### P0-1: Photo-to-Ingredient AI Detection

**Description:** The core product interaction. Users open the in-app camera, photograph their fridge or a spread of ingredients, and the AI identifies each food item with a confidence score. Users can confirm, edit, or remove any detected item and add items manually. All user corrections are logged centrally to improve model accuracy over time.

**Acceptance Criteria:**
- Camera opens within 1 second of tapping "Scan My Fridge"
- AI returns ingredient list within 4 seconds of image submission (p95 latency)
- Each detected ingredient shows a confidence level (High / Medium / Low)
- Users can tap any ingredient to edit its name, quantity, or remove it
- Users can manually add ingredients not detected by the AI
- Ingredient corrections are captured and sent to the backend correction pipeline
- Free users see a scan counter ("X of 5 scans used") before and after each scan
- On the 3rd remaining free scan, a soft countdown warning is shown
- On the 6th scan attempt for free users, a hard paywall upsell screen is shown instead of the camera — with option to upgrade or dismiss

**Dependencies:** OpenAI GPT-4 Vision API, Supabase storage (image upload), user auth

---

#### P0-2: AI-Generated Personalized Recipes

**Description:** After ingredient confirmation, the app generates fresh, personalized recipe suggestions using GPT-4o. Every generation is unique and tailored to the user's dietary profile, available ingredients, allergen filters, cuisine preferences, cook time preference, and health goals. A hard allergen filter ensures no recipe containing a user-flagged allergen is ever surfaced — regardless of whether that allergen appears in the scanned ingredients.

**Acceptance Criteria:**
- Recipe list returned within 6–8 seconds of tapping "Find Recipes" (p95 latency)
- Free users receive 3 recipe suggestions per scan; premium users receive unlimited
- Each recipe in the list shows: name, cuisine tag, difficulty, cook time, kcal, ingredient match %
- Recipes are ranked by: ingredient match % (primary), cook time (secondary), personalization score (tertiary)
- Allergen hard filter is always active — recipes containing any allergen flagged in the user profile are never shown
- A visible allergen warning banner appears on every recipe card regardless (safety disclaimer)
- If no recipes can be generated with the given constraints, show a graceful "Try relaxing your filters" empty state
- Recipes are never repeated in the same session

**Dependencies:** OpenAI GPT-4o API, user dietary profile, allergen data, ingredient list from P0-1

---

#### P0-3: In-App Full Recipe Card

**Description:** Every recipe opens to a complete, self-contained recipe detail screen inside the app. No external redirects. This directly addresses the biggest user complaint against Supercook and similar apps.

**Acceptance Criteria:**
- Recipe detail screen loads within 2 seconds of tap
- Recipe card contains: recipe name, hero image, cuisine tag, difficulty (Easy/Medium/Hard), total cook time, number of servings, total kcal, macro breakdown (protein g, carbs g, fat g), estimated cost per serving (premium only), allergen warning banner, full ingredients list with quantities, step-by-step numbered cooking instructions, ingredient substitution suggestions for up to 3 items
- "Save Recipe" button saves to the user's recipe library (up to 10 for free, unlimited for premium)
- "Share" button generates a shareable recipe card image (dish photo + recipe summary)
- "I cooked this!" CTA button triggers meal logging flow

**Dependencies:** Recipe generation (P0-2), nutrition data calculation, cost estimation module (premium), image generation/stock photo service

---

#### P0-4: Expiry-Aware Recipe Prioritization

**Description:** Users can log expiry dates for ingredients in their pantry. The app surfaces recipes that use soon-to-expire ingredients first, with a visible "use it up" badge on relevant recipes. Push notifications alert users 48 hours before an ingredient expires.

**Acceptance Criteria:**
- Pantry screen allows users to log ingredients with optional expiry dates
- Free users can track up to 5 items; premium users have no limit
- Recipes using items expiring within 48 hours are visually badged ("Use It Up") and ranked higher in suggestions
- Push notification sent 48 hours before expiry: "Your [ingredient] expires soon — here are recipes to use it"
- Expired items are visually flagged in the pantry with a distinct indicator
- Pantry list is fully available offline

**Dependencies:** Local storage (offline support), push notification service (FCM + Expo Push)

---

#### P0-5: "Cook in X Minutes" Time Filter

**Description:** A persistent filter on the recipe discovery screen that allows users to specify their available cooking time. Recipes outside the selected time window are excluded from results.

**Acceptance Criteria:**
- Time filter options: Under 15 min / 15–30 min / 30–60 min / Over 60 min / No preference
- Filter is accessible from the recipe list screen without re-scanning
- Selected filter is passed as a constraint to the recipe generation prompt
- Filter persists within the session; resets to "No preference" on app restart (or respects user's default if set in profile)
- Recipe cook time shown on both list and detail views

**Dependencies:** Recipe generation (P0-2)

---

#### P0-6: Indian Cuisine Filters

**Description:** Indian cuisine is a first-class citizen in Pic 2 Plate, not an afterthought. Users can filter recipe suggestions by specific regional Indian cuisines, and these preferences are captured during onboarding and honored in every recipe generation call.

**Acceptance Criteria:**
- Cuisine filter options include (minimum): North Indian, South Indian, Bengali, Gujarati, Maharashtrian, Rajasthani, Punjabi, Street Food / Chaat, Indo-Chinese, Continental, Italian, Mediterranean, Mexican, Chinese, Thai, Middle Eastern
- Cuisine preferences set during onboarding are automatically applied as default filters
- Users can override cuisine filters per session from the recipe discovery screen
- Multiple cuisines can be selected simultaneously
- Indian cuisine-specific ingredients and cooking techniques are recognized by the AI (e.g., tadka, tempering, pressure cooker instructions)
- Recipe generation prompts include Indian measurement conventions (cups, tablespoons, and common Indian units)

**Dependencies:** Recipe generation (P0-2), onboarding flow

---

#### P0-7: Allergen Hard Filter & Safety System

**Description:** User safety is non-negotiable. Any allergen flagged during onboarding (or updated in profile settings) is permanently excluded from all AI-generated recipe content. A visible warning banner appears on all recipe cards as a secondary safety reminder.

**Acceptance Criteria:**
- Onboarding captures allergens from: Nuts (peanuts, tree nuts), Dairy, Gluten/Wheat, Shellfish, Eggs, Soy, Sesame, Fish, Mustard, and a free-text "Other" field
- Allergen list is injected as a hard constraint into every GPT-4o recipe generation prompt
- AI prompt explicitly instructs the model: "Never include [allergen list] in any ingredient, step, or substitution suggestion"
- A visible yellow/orange warning banner on every recipe card reads: "Always check all ingredients for allergens. This app is not a substitute for medical advice."
- Users can update their allergen list at any time in profile settings; change takes effect immediately on next generation
- Allergen filter failure (i.e., a flagged allergen appearing in a generated recipe) should be caught server-side before returning to the client — flagged recipes are regenerated, not shown

**Dependencies:** User profile, recipe generation (P0-2), server-side recipe validation

---

#### P0-8: Freemium Paywall & Subscription System

**Description:** The monetization layer. Free users are limited to 5 AI scans per month. Premium users get unlimited access to all features. The paywall is implemented via RevenueCat across both App Store (iOS) and Google Play (Android).

**Acceptance Criteria:**
- Free tier limits enforced server-side (not just client-side): 5 scans/month, 3 recipes/scan, 10 saved recipes, 5 expiry-tracked items
- Scan counter displayed prominently on home screen: "X of 5 free scans remaining this month"
- Countdown warning shown when 3 or fewer scans remain
- On 6th scan attempt: full-screen upsell modal with premium benefits list, pricing (₹599/month, ₹3,999/year, $6.99/month, $49.99/year), and "Start Free Trial" CTA — with a dismissible "Not now" option
- RevenueCat handles all billing, receipt validation, and entitlement management
- Premium entitlements are restored automatically when user reinstalls the app
- Subscription management (cancel, upgrade, downgrade) accessible from Profile > Subscription
- Free trial option (7-day free trial for annual plan) configurable via RevenueCat dashboard

**Dependencies:** RevenueCat SDK, Supabase user entitlements sync, App Store Connect & Google Play Console setup

---

#### P0-9: Authentication & User Profile

**Description:** Secure, low-friction sign-in with support for Google, Apple, and Email/Password. User profile stores dietary preferences, allergens, cuisine preferences, cooking skill, household size, budget, and health goals — all collected progressively.

**Acceptance Criteria:**
- Sign-in options on first launch: Google OAuth, Apple Sign-In (required for iOS App Store), Email + Password
- Apple Sign-In returns the user's name and email (handle the case where Apple hides email with a relay address)
- Password reset flow via email for Email/Password auth
- User profile screen allows editing of: name, photo, dietary preference, allergen list, cuisine preferences, cooking skill, household size, time preference, budget per meal, health goals
- Progressive onboarding: Phase 1 shown at signup, Phase 2 prompted after first scan, Phase 3 prompted after Day 3 or first premium feature access
- Profile data stored in Supabase; synced on login across devices
- Account deletion: user can delete account from Profile settings; all personal data purged within 30 days per DPDP Act 2023

**Dependencies:** Supabase Auth, Supabase database, DPDP Act 2023 compliance

---

### P1 — Should-Have Features (Strongly Recommended, Post-Launch Sprint)

---

#### P1-1: Nutrition & Macro Dashboard (Premium)

**Description:** After logging a cooked meal, nutritional data is accumulated in a daily and weekly dashboard. Premium users can track calories, protein, carbohydrates, and fat against personal goals set during onboarding.

**Acceptance Criteria:**
- Daily dashboard shows: total kcal consumed, protein (g), carbs (g), fat (g) vs. daily targets
- Weekly view shows 7-day trend charts for each macro
- Targets calculated from health goals set in onboarding (e.g., weight loss = calorie deficit, muscle gain = protein surplus)
- Apple Health (iOS) and Google Fit (Android) sync: logged meals push nutrition data to health platform
- Nutritional data for AI-generated recipes is computed server-side using a nutrition database (e.g., USDA FoodData or Open Food Facts API)
- Premium gate: non-premium users see a blurred dashboard with upgrade prompt

**Dependencies:** Nutrition data API integration, Apple HealthKit, Google Fit API, meal logging (P0-3)

---

#### P1-2: Waste Reduction Score & Gamification

**Description:** A persistent score that tracks how many ingredients a user has saved from expiry by cooking with them. Complemented by streaks (consecutive days of cooking), badges, and a community leaderboard.

**Acceptance Criteria:**
- Waste score increments each time a user cooks a recipe containing an ingredient that was within 48 hours of expiry
- Weekly summary card: "You saved X ingredients from going to waste this week" with aggregate weight/value estimate
- Streaks: consecutive days where the user logs at least one cooked meal; streak resets at midnight if no log
- Streak milestone badges at: 3 days, 7 days, 14 days, 30 days, 60 days, 100 days
- Community leaderboard: weekly and all-time, showing top waste reducers (opt-in, username shown)
- Free users see basic waste score and streak counter; premium users see full gamification (leaderboard, all badges, weekly impact report)
- Streak reminder push notification sent if user hasn't cooked by 7 PM on a streak day

**Dependencies:** Meal logging (P0-3), expiry tracking (P0-4), push notifications

---

#### P1-3: AI Weekly Meal Planner + Smart Grocery List (Premium)

**Description:** Every Sunday, the AI generates a personalized 5-day meal plan (Monday–Friday) based on current pantry contents, past recipe preferences, nutritional targets, and time constraints. A smart grocery list is then generated listing only the additional ingredients needed for the plan.

**Acceptance Criteria:**
- Weekly meal plan auto-generated and ready by Sunday 6 PM (configurable)
- Plan contains 5 days × up to 3 meals (breakfast, lunch, dinner) — user can configure which meals to plan
- AI batches ingredient use intelligently (e.g., one chicken purchase used across 3 meals)
- User can swap any individual meal in the plan with a "Regenerate this meal" option
- Grocery list auto-generated from plan, showing only ingredients not already in the pantry
- Grocery list is shareable as text (WhatsApp/SMS friendly) and saveable offline
- Push notification Sunday evening: "Your weekly meal plan is ready — review it now"
- Premium gate: non-premium users see a blurred meal plan with upgrade prompt

**Dependencies:** Pantry data, recipe generation (P0-2), nutrition targets (P1-1), push notifications

---

#### P1-4: Budget Mode (Premium)

**Description:** Each recipe card displays an estimated cost per serving based on approximate ingredient prices in India. Helps college students and budget-conscious users understand the actual cost of a meal.

**Acceptance Criteria:**
- Cost per serving shown on recipe detail card (premium users only)
- Cost estimated using a reference Indian grocery price database (initially hardcoded with quarterly updates; future: live API)
- Cost shown in INR by default; USD shown as secondary for diaspora/international users
- Weekly meal plan (P1-3) shows total estimated weekly food cost
- Budget filter on recipe discovery: "Recipes under ₹50 per serving / ₹50–150 / ₹150–300"
- Costs are approximate — disclaimer shown: "Prices are estimates based on average Indian grocery prices and may vary by city and season"

**Dependencies:** Recipe generation (P0-2), ingredient price reference database, meal planning (P1-3)

---

#### P1-5: Social Features — Community Feed, Follow, Like, Comment, Challenges, Collections

**Description:** A lightweight but complete social layer that lets users share cooked dishes, discover recipes from the community, follow favorite cooks, and participate in weekly challenges.

**Acceptance Criteria:**

**Sharing:**
- After cooking, user can share a photo of the finished dish to the community feed
- Share includes: dish photo, auto-generated recipe card (recipe name, key ingredients, cook time, kcal), user's handle
- Photo can be taken in-app or uploaded from camera roll

**Feed:**
- Home feed shows posts from followed users + algorithmically surfaced trending content
- Each post shows: dish photo, recipe card snippet, username, like count, comment count, timestamp
- Infinite scroll feed

**Engagement:**
- Like: single tap to like a post
- Comment: text comments with @mention support
- Save: save a community post to personal recipe collection

**Discovery:**
- "Trending Recipes This Week" section on Discover tab: top recipes by engagement
- Search by cuisine, ingredient, recipe name, or username

**Weekly Challenges:**
- New challenge posted every Monday (e.g., "Cook 3 meals from fridge leftovers this week", "Make a dish using only 5 ingredients")
- Users submit entries by sharing a dish photo tagged to the challenge
- Challenge leaderboard by entries and likes
- Winners featured on the app home screen the following week

**Recipe Collections/Cookbooks:**
- Users can create named collections (e.g., "My Weeknight Dinners", "Zero-Waste Favorites")
- Collections are shareable and followable by other users
- Community can save a collection to their library

**Social access for free vs. premium:**
- Free users: view feed, like posts, view collections — read-only
- Premium users: post dishes, comment, follow users, create collections, participate in challenges

**Dependencies:** Supabase database (social graph, posts, comments), Supabase Storage (dish photos), push notifications (community activity alerts)

---

### P2 — Nice-to-Have Features (Backlog / Future Sprints)

| Feature | Description |
|---|---|
| P2-1: Recipe Import | Import a recipe from a URL, Instagram post, or TikTok video link and save it to the recipe library |
| P2-2: Voice Input | Add ingredients by voice ("Add 2 chicken breasts and some spinach") |
| P2-3: Mood-Based Discovery | "I'm feeling comforting tonight" or "Something light and fresh" — mood tags that layer on top of ingredient-based recommendations |
| P2-4: Multi-Photo Scanning | Scan multiple angles of the fridge in sequence; AI merges ingredient lists from multiple photos |
| P2-5: Cooking Mode | Hands-free step-by-step cooking mode: auto-advance steps by voice command or timer; screen stays on |
| P2-6: Restaurant Menu Scanner | Scan a restaurant menu photo to log a meal for nutrition tracking |
| P2-7: Community Recipe Rating | After cooking a community recipe, rate it 1–5 stars; aggregate ratings surface quality |
| P2-8: Seasonal & Festival Recipes | Automated recipe collections around Indian festivals (Diwali, Holi, Eid, Pongal, Navratri, etc.) |
| P2-9: Grocery Delivery Integration | One-tap send of grocery list to Blinkit, Zepto, or BigBasket (via deep link or API) |
| P2-10: Smart Notifications Based on Weather | "It's raining in Bengaluru — perfect day for masala chai and pakoras. Here's a recipe." |

---

## 8. Non-Functional Requirements

### Performance

| Requirement | Target | Notes |
|---|---|---|
| Ingredient detection latency | < 4 seconds (p95) | Includes image upload + GPT-4 Vision API response |
| Recipe generation latency | < 6–8 seconds (p95) | GPT-4o API call with full user context |
| App cold start time | < 3 seconds | On mid-range Android device (4GB RAM) |
| Home screen render time | < 1 second | After authentication |
| Image upload size | Max 5 MB per scan photo | Client-side compression before upload |
| API availability | 99.5% uptime (excluding OpenAI outages) | Monitored via Sentry + PostHog |

### Scalability

- Architecture must support hundreds of thousands of concurrent users
- Supabase (PostgreSQL) to be configured with connection pooling (PgBouncer) from day one
- FastAPI backend deployed on containerized infrastructure (Docker + cloud run or equivalent) with horizontal scaling
- Image storage on Supabase Storage with CDN delivery; migrate to dedicated AWS S3 + CloudFront if storage costs become significant at scale
- OpenAI API rate limits must be accounted for — implement request queuing and graceful degradation (show "AI is busy, try again in a moment" rather than error)
- Database read replicas for analytics queries to avoid impacting production performance

### Offline Support

| Feature | Offline Behavior |
|---|---|
| Saved recipes | Fully available offline (cached locally) |
| Pantry / ingredient list | Fully available offline (local SQLite via Expo SQLite) |
| Expiry tracking | Fully available offline |
| Fridge scanning | Requires internet (OpenAI API) — show clear "You're offline" message |
| Recipe generation | Requires internet — show clear "You're offline" message |
| Social feed | Read-only cache of last loaded feed; no posting offline |
| Nutrition dashboard | Locally cached; syncs when online |

### Security

- All API communication over HTTPS/TLS 1.3
- JWT-based auth tokens via Supabase Auth with short expiry + refresh token rotation
- OpenAI API keys stored server-side only — never exposed to the mobile client
- Row-Level Security (RLS) enforced in Supabase for all user data tables
- Fridge scan images stored in private Supabase Storage buckets; access via signed URLs only
- Subscription entitlements validated server-side via RevenueCat webhooks — client cannot spoof premium status
- Rate limiting on all public API endpoints (FastAPI middleware)
- OWASP Mobile Top 10 considerations reviewed before launch

### Compliance — India DPDP Act 2023

- Clear, plain-language privacy policy shown at onboarding with explicit consent checkbox
- Data collection limited to what is necessary for app functionality (data minimization)
- User rights implemented:
  - Right to access: users can request a data export from Profile settings (delivered within 72 hours)
  - Right to erasure: users can delete their account; all personal data purged within 30 days
  - Right to correction: users can edit all personal data from Profile settings
- Fridge scan photos: deleted from server storage within 24 hours of processing (only extracted ingredient data is retained)
- Push notification consent: explicit opt-in per notification category at onboarding
- Age gate: users must confirm they are 13+ years old at sign-up (consider 18+ given financial subscription)
- Data residency: evaluate India-based cloud region (AWS ap-south-1 Mumbai or GCP asia-south1 Mumbai) for user data

### Accessibility

- Dynamic font scaling: all UI text must respect system font size settings (use relative font units, not fixed pixel sizes)
- Screen reader support:
  - iOS: VoiceOver compatible — all interactive elements have accessibility labels
  - Android: TalkBack compatible — all interactive elements have contentDescription attributes
  - Images have descriptive alt text
  - Touch targets minimum 44×44 points (Apple HIG) / 48×48 dp (Material Design)
- Color contrast ratio minimum 4.5:1 for normal text, 3:1 for large text (WCAG AA)
- No color-only information (e.g., expiry status shown with icon + text, not just red/green color)
- Reduce motion: respect system "Reduce Motion" preference for animations

### Localization Architecture

- English (en-IN) at launch — use Indian English spellings and terminology (e.g., "coriander" not "cilantro", "capsicum" not "bell pepper")
- i18n architecture implemented from day one using react-i18next or expo-localization
- All user-facing strings externalized to translation JSON files (never hardcoded in components)
- Date, time, number, and currency formatting use locale-aware libraries (respects Indian number formatting: ₹1,00,000 not ₹100,000)
- Future languages queued: Hindi (hi), Tamil (ta), Telugu (te), Bengali (bn), Marathi (mr), Gujarati (gu)
- AI recipe generation prompts to include language preference when non-English is supported

---

## 9. Technical Considerations

### Architecture Overview

```
Mobile App (React Native + Expo)
        |
        | HTTPS / REST + WebSocket
        |
FastAPI Backend (Python)
        |
   _____|_____
  |           |
Supabase    OpenAI API
(PostgreSQL  (GPT-4 Vision
 + Auth      + GPT-4o)
 + Storage
 + Realtime)
        |
   RevenueCat
   (Subscription
    Entitlements)
```

### Tech Stack — Full Detail

| Component | Technology | Version / Notes |
|---|---|---|
| Mobile framework | React Native + Expo SDK | Latest stable Expo SDK; managed workflow |
| Navigation | Expo Router | File-based routing |
| State management | Zustand | Lightweight, no boilerplate |
| API client | React Query (TanStack Query) | Caching, background refetch, offline support |
| Local storage | Expo SQLite + MMKV | SQLite for structured offline data; MMKV for fast key-value |
| Camera | Expo Camera | Image capture for ingredient scanning |
| Backend framework | Python 3.11+ + FastAPI | Async, auto-OpenAPI docs |
| Database | PostgreSQL 15 via Supabase | Managed, with RLS, PgBouncer pooling |
| Auth | Supabase Auth | Google OAuth, Apple Sign-In, Email/Password |
| File storage | Supabase Storage (primary), AWS S3 (overflow) | CDN-backed |
| AI — image | OpenAI GPT-4 Vision API | gpt-4-vision-preview or latest stable |
| AI — recipes | OpenAI GPT-4o API | Structured output with JSON mode |
| Push notifications | Expo Push Notifications + Firebase Cloud Messaging | Single API, handles iOS + Android |
| Subscriptions | RevenueCat iOS SDK + Android SDK | Entitlement management, webhook sync |
| Analytics | PostHog (cloud or self-hosted) | GDPR/DPDP friendly, event-based |
| Error monitoring | Sentry (mobile + backend) | Source maps for React Native |
| CI/CD — mobile | Expo EAS Build + EAS Submit | Automated App Store + Play Store submissions |
| CI/CD — backend | GitHub Actions + Docker | Automated tests, containerized deploys |
| Infrastructure | AWS ap-south-1 (Mumbai) | Data residency for Indian users |

### Database Schema — Key Tables (High Level)

```sql
users                    -- auth, profile, preferences, subscription status
ingredients              -- master ingredient list with aliases (e.g., capsicum = bell pepper)
pantry_items             -- user's pantry: ingredient_id, quantity, expiry_date
scan_sessions            -- each fridge scan: user_id, image_url, detected_ingredients, timestamp
ingredient_corrections   -- user corrections to AI detections (for global model improvement)
recipes                  -- AI-generated recipes: ingredients, steps, nutrition, metadata
saved_recipes            -- user's saved recipe library
meal_logs                -- logged meals: user_id, recipe_id, servings, timestamp
nutrition_entries        -- daily nutrition aggregates per user
meal_plans               -- weekly meal plans: user_id, week_start, plan_json
social_posts             -- dish photos with recipe card reference
social_follows           -- follower/following graph
social_likes             -- post likes
social_comments          -- post comments
collections              -- user recipe collections/cookbooks
challenges               -- weekly challenge definitions
challenge_entries        -- user challenge submissions
waste_score_events       -- ingredient-saved-from-expiry events (for scoring)
```

### AI Integration Details

**Ingredient Detection (GPT-4 Vision)**
- Image is compressed client-side to max 1024×1024 before upload
- System prompt instructs model to return structured JSON: `{ "ingredients": [{ "name": str, "confidence": "high|medium|low", "quantity_estimate": str }] }`
- Response validated server-side before returning to client
- If confidence is "low" for any item, flag for user confirmation

**Recipe Generation (GPT-4o)**
- User context injected into system prompt: dietary preferences, allergen list (hard exclusions), cuisine preferences, available time, health goals, budget range
- Detected ingredients passed as the available pantry
- System prompt requests structured JSON output: full recipe with ingredients, steps, nutrition facts, cost estimate, substitutions
- Server-side validation checks that no flagged allergen appears in any ingredient or step before returning to client
- Temperature: 0.8 (creative but coherent)
- Max tokens: 2,000 per recipe

**Correction Pipeline**
- User ingredient corrections stored in `ingredient_corrections` table with: original_detection, corrected_value, image_hash, timestamp
- Batch job (weekly) aggregates corrections for review; can be used to fine-tune prompts or build a custom ingredient classifier in future

### Subscription Entitlements (RevenueCat)

| Entitlement Key | Free | Premium |
|---|---|---|
| `scans_per_month` | 5 | Unlimited |
| `recipes_per_scan` | 3 | Unlimited |
| `saved_recipes` | 10 | Unlimited |
| `expiry_tracking_items` | 5 | Unlimited |
| `meal_planning` | false | true |
| `nutrition_tracking` | false | true |
| `budget_mode` | false | true |
| `social_posting` | false | true |
| `offline_mode` | false | true |
| `grocery_list` | false | true |
| `full_gamification` | false | true |

### Nutrition Data Source

- Primary: Open Food Facts API (open-source, includes Indian foods)
- Secondary: USDA FoodData Central (for missing items)
- Custom additions: Indian regional ingredients not in global databases (e.g., toor dal, poha, methi) to be manually seeded into a local ingredient-nutrition lookup table

---

## 10. Design & UX Requirements

### Core UX Principles

1. **Zero friction to first value** — A new user must be able to scan their fridge and see a recipe within 60 seconds of opening the app for the first time. Onboarding must not block the first scan.
2. **Camera is the hero** — The "Scan My Fridge" button is the most prominent element on the home screen. The entire app is designed around this gesture.
3. **Never leave the app** — Full recipe content, cooking instructions, and meal logging are all in-app. No external links for core functionality.
4. **India-first visual language** — UI uses warm, food-forward colors (saffron, turmeric, deep greens). Indian food photography in onboarding, empty states, and marketing screens. Indian ingredient names and units used by default.
5. **Progressive disclosure** — Don't overwhelm new users. Surface advanced features (meal planning, nutrition dashboard, leaderboard) after the user has had 2–3 successful cooking sessions.
6. **Delight at every step** — Micro-animations on scan completion, a satisfying streak counter tick, a celebratory moment when the user logs a cooked meal.

### Key Screens

| Screen | Key UX Notes |
|---|---|
| Onboarding Phase 1 | Maximum 3 questions on screen at once; visual cuisine tiles (not text dropdowns); progress indicator |
| Home Screen | Scan button dominates 40% of screen; scan counter badge; expiry alert strip above fold; bottom nav: Home, Scan, Social, Meal Plan, Profile |
| Camera / Scan Screen | Framing guide overlay; real-time "point at fridge" instruction; single tap to capture |
| Ingredient Confirmation | Card list of detected items; confidence badge color-coded (green/yellow/red); edit/delete/add inline |
| Recipe List | Card-based layout with hero food photo; cuisine tag chip; match % pill; time badge; kcal badge |
| Recipe Detail | Full-bleed hero image; tabbed layout (Ingredients / Steps / Nutrition); sticky "I cooked this!" button at bottom |
| Paywall / Upsell Screen | Emotional framing ("Unlock your full kitchen potential"); feature list with check icons; annual plan highlighted as "Best Value"; social proof (rating, download count) |
| Waste Score Dashboard | Circular progress ring; weekly impact numbers; streak flame icon; achievement badges grid |
| Social Feed | Instagram-like card feed; challenge banner at top when active; search bar |

### Design System Notes

- Design system: React Native Paper or a custom design system built on top of Expo's component primitives
- Color palette: Primary — Saffron (#FF9933); Secondary — Deep Forest Green (#2D6A4F); Accent — Turmeric Yellow (#E9C46A); Background — Warm Off-White (#FFFDF7)
- Typography: Use a warm, readable sans-serif — Nunito or Plus Jakarta Sans (both available on Google Fonts, work well in React Native via expo-google-fonts)
- Icons: react-native-vector-icons (MaterialCommunityIcons for food/cooking icons)
- Dark mode: Supported, with a warm dark palette (not pure black — use #1A1A1A base)

### Wireframe References

- To be produced by the design team based on this PRD
- Priority wireframes: Home Screen, Scan Flow (3 screens), Recipe Detail, Onboarding Phase 1, Paywall Screen

---

## 11. Dependencies & Risks

### External Dependencies

| Dependency | Purpose | Risk Level | Mitigation |
|---|---|---|---|
| OpenAI GPT-4 Vision API | Ingredient detection | High | OpenAI outages affect core feature. Implement graceful degradation (allow manual entry if AI fails). Monitor OpenAI status page. Cache recent scan results. |
| OpenAI GPT-4o API | Recipe generation | High | Same as above. Consider secondary provider (Google Gemini) as fallback. |
| RevenueCat | Subscription billing | Medium | Industry-standard tool, high reliability. Maintain server-side entitlement sync as backup. |
| Supabase | Database, auth, storage | Medium | Managed service. Regular backups. Have a migration plan to self-hosted Postgres if needed at scale. |
| Firebase Cloud Messaging | Push notifications | Low | Highly reliable Google infrastructure. |
| Open Food Facts API | Nutrition data | Low | Open-source, self-hostable. Mirror the dataset locally if API availability is a concern. |
| Apple App Store | iOS distribution, in-app purchase | High | Apple review can delay launches. Submit early. Follow App Store guidelines meticulously — especially for subscription apps. |
| Google Play Store | Android distribution, in-app purchase | Medium | Faster review than Apple. Similar compliance requirements. |
| Apple HealthKit / Google Fit | Nutrition sync | Low | Optional feature; app functions fully without it. |

### Known Risks & Mitigation

| Risk | Probability | Impact | Mitigation |
|---|---|---|---|
| OpenAI API cost overrun at scale | Medium | High | Implement aggressive caching (cache recipes for same ingredient set + profile), rate limiting per user, monitor cost per scan via PostHog. Set hard budget alerts on OpenAI dashboard. |
| AI generates recipe with user's allergen (safety incident) | Low | Critical | Server-side validation layer checks every recipe for allergens before returning to client. Allergens injected as hard constraints in prompt. Legal disclaimer at onboarding. |
| Low free-to-premium conversion | Medium | High | A/B test paywall copy and placement. Ensure the first 5 free scans deliver exceptional value — this is the conversion engine. Consider 7-day free trial for annual plan. |
| App Store rejection for subscription model | Low | High | Follow Apple's subscription guidelines precisely. Ensure "Restore Purchases" button is visible. Provide clear cancellation instructions. |
| Poor AI detection accuracy for Indian ingredients (dal, methi, poha, etc.) | Medium | High | Seed the GPT-4 Vision prompt with Indian ingredient context. Build a correction feedback loop from day one. Prioritize collecting correction data for Indian ingredients in beta. |
| User drop-off during deep onboarding | Medium | Medium | Make Phase 1 onboarding skippable (with defaults applied). Collect detailed preferences progressively — don't gate the first scan behind a long form. |
| Data privacy breach | Low | Critical | Follow DPDP Act 2023 compliance checklist. Store minimal PII. Encrypt data at rest and in transit. Regular security audits. Fridge photos deleted within 24 hours. |
| Social feature abuse (spam, inappropriate content) | Medium | Medium | Implement image moderation (Google Vision SafeSearch API or AWS Rekognition) on all dish photos before posting. Report/block user functionality from day one. |
| Supabase scalability limits at hundreds of thousands of users | Medium | Medium | Configure PgBouncer connection pooling from day one. Plan Supabase Pro/Enterprise tier upgrade path. Architect read replicas for analytics. |

---

## 12. Timeline & Milestones

Given there is no hard deadline, the following phased timeline is recommended. Adjust based on team size and velocity.

### Phase 1 — Foundation (Months 1–3)
**Goal: Working core product with AI scanning and recipe generation**

| Milestone | Deliverable |
|---|---|
| M1 — Project Setup | Repo, CI/CD, Expo project, Supabase setup, FastAPI boilerplate, dev/staging environments |
| M2 — Auth & Onboarding | Sign-in (Google, Apple, Email), Phase 1 onboarding, user profile schema |
| M3 — Scan & Detect | Camera integration, GPT-4 Vision integration, ingredient confirmation screen |
| M4 — Recipe Generation | GPT-4o integration, recipe list screen, recipe detail screen (full in-app card) |
| M5 — Allergen Safety | Hard allergen filter, server-side recipe validation, warning banners |
| M6 — Indian Cuisine Filters | Cuisine filter UI, Indian cuisine prompt engineering, onboarding cuisine selection |
| Alpha Release | Internal team testing on TestFlight (iOS) and Play Console Internal Track (Android) |

### Phase 2 — Monetization & Retention (Months 4–6)
**Goal: Freemium model live, retention features active, App Store launch**

| Milestone | Deliverable |
|---|---|
| M7 — Freemium & Paywall | RevenueCat integration, scan limits, paywall screen, subscription management |
| M8 — Pantry & Expiry | Pantry management screen, expiry tracking, expiry-aware recipe ranking |
| M9 — Notifications | Push notification setup (FCM + Expo), expiry alerts, streak nudges |
| M10 — Waste Score & Gamification | Waste score calculation, streaks, badges (basic set) |
| M11 — Cook in X Minutes | Time filter UI, prompt integration, default time preference in profile |
| M12 — Progressive Onboarding Phases 2 & 3 | Trigger-based onboarding prompts, fitness integration (HealthKit/Google Fit) |
| Beta Release | Public beta via TestFlight & Play Store Open Testing; gather user feedback |
| **Public Launch v1.0** | App Store + Google Play Store public release |

### Phase 3 — Growth Features (Months 7–10)
**Goal: Premium features that drive upgrade conversion and long-term retention**

| Milestone | Deliverable |
|---|---|
| M13 — Nutrition Dashboard | Daily/weekly macro tracking, health goal integration, Apple Health/Google Fit sync |
| M14 — Weekly Meal Planner | AI meal plan generation, meal plan UI, Sunday notification |
| M15 — Smart Grocery List | Grocery list generation from meal plan, offline save, WhatsApp share |
| M16 — Budget Mode | Ingredient price database, cost per serving on recipe cards, budget filter |
| M17 — Social Features v1 | Social feed, dish sharing, like/comment, follow, trending section |
| M18 — Challenges & Collections | Weekly challenges, recipe collections/cookbooks, leaderboard |
| v1.5 Release | Premium feature suite complete |

### Phase 4 — Scale & Expansion (Months 11–18)
**Goal: Hindi/regional language support, P2 features, international expansion groundwork**

| Milestone | Deliverable |
|---|---|
| M19 — i18n Foundation | Full string externalization, Hindi (hi) translation, language switcher |
| M20 — P2 Features (selected) | Cooking mode, multi-photo scanning, seasonal/festival recipe collections |
| M21 — Grocery API Integration | Blinkit/Zepto/BigBasket deep link integration for grocery list |
| M22 — Performance & Scale Hardening | Load testing, database optimization, CDN tuning, OpenAI cost optimization |

---

## 13. Open Questions

The following items require a decision before or during engineering implementation:

| # | Question | Owner | Priority | Notes |
|---|---|---|---|---|
| OQ-1 | Which cloud region for primary infrastructure — AWS ap-south-1 (Mumbai) or Supabase's nearest region? | Engineering Lead | High | Affects data residency compliance under DPDP Act 2023 |
| OQ-2 | Should the app offer a 7-day free trial for the premium annual plan? | Product / Business | High | Strong conversion tool — recommend yes; needs RevenueCat configuration |
| OQ-3 | What is the fallback recipe generation strategy when OpenAI API is down? | Engineering Lead | High | Options: (a) show "AI is busy" error, (b) serve cached recipes for similar ingredient sets, (c) integrate Google Gemini as secondary provider |
| OQ-4 | What image moderation approach for social dish photos? | Engineering Lead | High | Google Vision SafeSearch vs. AWS Rekognition vs. OpenAI moderation endpoint — evaluate cost and accuracy |
| OQ-5 | How should ingredient prices be maintained for Budget Mode — hardcoded quarterly updates, crowdsourced, or live API? | Product | Medium | A live grocery price API for India (e.g., BigBasket API, if available) would be ideal but may not be publicly accessible |
| OQ-6 | Should the waste leaderboard be national (all Indian users) or city-based? | Product | Medium | City-based leaderboard feels more personal and competitive for college students |
| OQ-7 | What age verification approach at sign-up — honor system checkbox (13+) or stricter gate? | Legal / Product | Medium | DPDP Act 2023 has specific provisions for child data; recommend 18+ gate given subscription product |
| OQ-8 | How should the app handle users who have no internet and attempt to scan — camera blocked, or camera open with graceful offline message? | UX / Engineering | Medium | UX recommendation: allow camera to open, show message after tap: "Scanning requires an internet connection" |
| OQ-9 | Should Indian cuisine sub-filters be selectable during a scan session or only set in profile? | UX | Low | Recommend: both — profile sets default, override available per session from recipe list screen |
| OQ-10 | What is the content moderation policy for social comments — keyword filter only, or human review queue for reported content? | Product / Trust & Safety | Low | At launch: keyword filter + user report → hide; scale to human review if MAU > 10,000 |

---

*Document prepared by: PRD Planner*
*Next step: Engineering kickoff review — walk through Sections 7, 9, and 12 with the full engineering team*
*PRD last updated: February 21, 2026*
