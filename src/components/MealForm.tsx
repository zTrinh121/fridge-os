import { useState } from 'react';
import { useStore } from '../store/store';
import type { MealItem } from '../types';

export default function MealForm() {
  const { fridgeItems, addMeal } = useStore();
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [type, setType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('breakfast');
  const [time, setTime] = useState('');
  const [selectedItem, setSelectedItem] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [items, setItems] = useState<MealItem[]>([]);

  const availableItems = fridgeItems.filter(
    (item) => !items.some((mi) => mi.fridgeItemId === item.id) && item.quantity > 0
  );

  const selectedFridgeItem = fridgeItems.find((item) => item.id === selectedItem);
  const maxQuantity = selectedFridgeItem ? selectedFridgeItem.quantity : 0;
  const isValidQuantity = quantity > 0 && quantity <= maxQuantity;

  const addItem = () => {
    if (selectedItem && isValidQuantity) {
      setItems([...items, { fridgeItemId: selectedItem, quantity }]);
      setSelectedItem('');
      setQuantity(0);
    }
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length > 0) {
      addMeal({
        date,
        type,
        time: time || undefined,
        items,
      });
      setItems([]);
      setTime('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl bg-white/95 p-6 shadow-lg ring-1 ring-slate-200 mb-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">Plan Meal</h3>
          <p className="text-sm text-slate-500">Create meals using the ingredients already in your fridge.</p>
        </div>
        <span className="inline-flex items-center rounded-full bg-secondary/20 px-3 py-1 text-sm font-medium text-secondary">
          Quick meal prep
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
          required
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value as any)}
          className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
        >
          <option value="breakfast">Breakfast</option>
          <option value="lunch">Lunch</option>
          <option value="dinner">Dinner</option>
          <option value="snack">Snack</option>
        </select>
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
        />
      </div>

      <div className="mt-6 rounded-3xl bg-slate-50 p-5">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h4 className="font-semibold text-slate-900">Add Items</h4>
            <p className="text-sm text-slate-500">Choose items from available stock and set quantities.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-white px-3 py-1 text-sm font-medium text-slate-600 shadow-sm">Available {availableItems.length}</span>
            <span className="rounded-full bg-white px-3 py-1 text-sm font-medium text-slate-600 shadow-sm">Max {maxQuantity || '—'}</span>
          </div>
        </div>

        <div className="grid gap-3 lg:grid-cols-[2fr_1fr_auto]">
          <select
            value={selectedItem}
            onChange={(e) => setSelectedItem(e.target.value)}
            className="rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
          >
            <option value="">Select item</option>
            {availableItems.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} ({item.quantity} {item.unit})
              </option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
            min="0"
            max={maxQuantity}
          />
          <button
            type="button"
            onClick={addItem}
            disabled={!isValidQuantity}
            className="inline-flex items-center justify-center rounded-3xl bg-secondary px-4 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60 hover:bg-[#c47d31]"
          >
            Add
          </button>
        </div>
        {!isValidQuantity && selectedItem && (
          <p className="mt-3 text-sm text-red-600">Quantity must be between 1 and {maxQuantity}</p>
        )}
      </div>

      <div className="mt-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h4 className="font-semibold text-slate-900">Items in Meal</h4>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{items.length} selected</span>
        </div>
        {items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            Add ingredients here to build your meal.
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item, index) => {
              const fridgeItem = fridgeItems.find((fi) => fi.id === item.fridgeItemId);
              return (
                <div key={index} className="flex items-center justify-between rounded-3xl bg-white px-4 py-3 shadow-sm ring-1 ring-slate-200">
                  <div>
                    <p className="font-medium text-slate-900">{fridgeItem?.name}</p>
                    <p className="text-sm text-slate-500">{item.quantity} {fridgeItem?.unit}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="rounded-full border border-red-200 bg-white px-3 py-1 text-sm font-medium text-red-600 transition hover:bg-red-50"
                  >
                    Remove
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={items.length === 0}
        className="mt-6 inline-flex w-full items-center justify-center rounded-3xl bg-primary px-5 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60 hover:bg-[#9c3f34]"
      >
        Save Meal
      </button>
    </form>
  );
}