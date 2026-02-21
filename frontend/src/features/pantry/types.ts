export interface PantryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  expiryDate: string | null;
  addedAt: string;
  isExpiringSoon: boolean;
  isExpired: boolean;
}

export type PantryFilter = 'all' | 'expiring-soon' | 'expired';
