export type Category = 'meat' | 'vegetable' | 'fruit' | 'drink' | 'snack' | 'packaged_food' | 'other';

export interface FridgeItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  category: Category;
  expiryDate?: string; // ISO string
}

export interface MealItem {
  fridgeItemId: string;
  quantity: number;
}

export interface Meal {
  id: string;
  date: string; // YYYY-MM-DD
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  time?: string; // HH:mm
  items: MealItem[];
}

export interface AppState {
  version: number;
  fridgeItems: FridgeItem[];
  meals: Meal[];
}