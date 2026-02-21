export interface DetectedIngredient {
  id: string;
  name: string;
  confidence: number;
  quantity?: string;
  unit?: string;
}

export interface ScanResult {
  id: string;
  imageUri: string;
  ingredients: DetectedIngredient[];
  scannedAt: string;
}

export type ScanStatus = 'idle' | 'capturing' | 'processing' | 'done' | 'error';
