import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { FridgeItem, Meal, MealItem } from '../types';

interface Store {
  fridgeItems: FridgeItem[];
  meals: Meal[];

  // Fridge actions
  addFridgeItem: (item: Omit<FridgeItem, 'id'>) => void;
  updateFridgeItem: (id: string, updates: Partial<FridgeItem>) => void;
  deleteFridgeItem: (id: string) => void;

  // Meal actions
  addMeal: (meal: Omit<Meal, 'id'>) => void;
  updateMeal: (id: string, updates: Partial<Meal>) => void;
  deleteMeal: (id: string) => void;

  // Inventory management
  deductInventory: (items: MealItem[]) => void;
  restoreInventory: (items: MealItem[]) => void;
}

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      fridgeItems: [],
      meals: [],

      addFridgeItem: (item) => {
        const newItem: FridgeItem = {
          ...item,
          id: crypto.randomUUID(),
        };
        set((state) => ({
          fridgeItems: [...state.fridgeItems, newItem],
        }));
      },

      updateFridgeItem: (id, updates) => {
        set((state) => ({
          fridgeItems: state.fridgeItems.map((item) =>
            item.id === id ? { ...item, ...updates } : item
          ),
        }));
      },

      deleteFridgeItem: (id) => {
        // Check if used in meals
        const { meals } = get();
        const usedInMeals = meals.some((meal) =>
          meal.items.some((item) => item.fridgeItemId === id)
        );
        if (usedInMeals) {
          throw new Error('Cannot delete item used in meals');
        }
        set((state) => ({
          fridgeItems: state.fridgeItems.filter((item) => item.id !== id),
        }));
      },

      addMeal: (mealData) => {
        const { date, type } = mealData;
        const { meals } = get();
        // Check for duplicate
        const existing = meals.find((m) => m.date === date && m.type === type);
        if (existing) {
          // Rollback existing
          get().restoreInventory(existing.items);
          // Update existing
          get().updateMeal(existing.id, { ...mealData, items: mealData.items });
          get().deductInventory(mealData.items);
          return;
        }
        const newMeal: Meal = {
          ...mealData,
          id: crypto.randomUUID(),
        };
        get().deductInventory(mealData.items);
        set((state) => ({
          meals: [...state.meals, newMeal],
        }));
      },

      updateMeal: (id, updates) => {
        set((state) => ({
          meals: state.meals.map((meal) =>
            meal.id === id ? { ...meal, ...updates } : meal
          ),
        }));
      },

      deleteMeal: (id) => {
        const { meals } = get();
        const meal = meals.find((m) => m.id === id);
        if (meal) {
          get().restoreInventory(meal.items);
        }
        set((state) => ({
          meals: state.meals.filter((m) => m.id !== id),
        }));
      },

      deductInventory: (items) => {
        set((state) => ({
          fridgeItems: state.fridgeItems.map((item) => {
            const deduction = items.find((i) => i.fridgeItemId === item.id);
            if (deduction) {
              return { ...item, quantity: item.quantity - deduction.quantity };
            }
            return item;
          }),
        }));
      },

      restoreInventory: (items) => {
        set((state) => ({
          fridgeItems: state.fridgeItems.map((item) => {
            const addition = items.find((i) => i.fridgeItemId === item.id);
            if (addition) {
              return { ...item, quantity: item.quantity + addition.quantity };
            }
            return item;
          }),
        }));
      },
    }),
    {
      name: 'fridge-app',
      version: 1,
    }
  )
);