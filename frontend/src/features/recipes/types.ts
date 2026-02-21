export type Cuisine = 'indian' | 'chinese' | 'italian' | 'mexican' | 'mediterranean' | 'other';

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface Recipe {
  id: string;
  title: string;
  description: string;
  cuisine: Cuisine;
  difficulty: DifficultyLevel;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  allergens: string[];
  isPremium: boolean;
  createdAt: string;
}

export interface RecipeIngredient {
  name: string;
  quantity: string;
  unit: string;
  isOptional: boolean;
}

export interface RecipeStep {
  stepNumber: number;
  instruction: string;
  durationMinutes?: number;
}

export type RecipeGenerationStatus = 'idle' | 'streaming' | 'done' | 'error';
