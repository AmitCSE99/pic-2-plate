export type DietaryPreference = 'vegetarian' | 'vegan' | 'non-vegetarian' | 'eggetarian';

export type SubscriptionTier = 'free' | 'premium';

export interface UserProfile {
  userId: string;
  dietaryPreference: DietaryPreference;
  allergens: string[];
  cuisinePreferences: string[];
  subscriptionTier: SubscriptionTier;
  monthlyScansUsed: number;
  monthlyScansLimit: number;
  wasteReductionScore: number;
}
