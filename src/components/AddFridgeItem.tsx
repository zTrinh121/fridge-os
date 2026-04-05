import { useState } from 'react';
import { useStore } from '../store/store';
import type { Category } from '../types';

const categories: Category[] = ['meat', 'vegetable', 'fruit', 'drink', 'snack', 'packaged_food', 'other'];

export default function AddFridgeItem() {
  const addFridgeItem = useStore((state) => state.addFridgeItem);
  const [form, setForm] = useState({
    name: '',
    quantity: 0,
    unit: '',
    category: 'other' as Category,
    expiryDate: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addFridgeItem({
      ...form,
      expiryDate: form.expiryDate || undefined,
    });
    setForm({
      name: '',
      quantity: 0,
      unit: '',
      category: 'other',
      expiryDate: '',
    });
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl bg-white/95 p-6 shadow-lg ring-1 ring-slate-200 mb-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">Add Fridge Item</h3>
          <p className="text-sm text-slate-500">Add fresh ingredients and keep your fridge inventory up to date.</p>
        </div>
        <span className="inline-flex items-center rounded-full bg-accent/25 px-3 py-1 text-sm font-medium text-[#7b5d1b]">
          Clean inventory
        </span>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
          required
        />
        <input
          type="number"
          placeholder="Quantity"
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
          className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
          required
        />
        <input
          type="text"
          placeholder="Unit"
          value={form.unit}
          onChange={(e) => setForm({ ...form, unit: e.target.value })}
          className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
          required
        />
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value as Category })}
          className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat.replace('_', ' ')}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={form.expiryDate}
          onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
          className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-3xl bg-primary px-5 py-3 text-sm font-semibold text-black shadow-sm transition hover:bg-[#9c3f34]"
        >
          Add Item
        </button>
      </div>
    </form>
  );
}