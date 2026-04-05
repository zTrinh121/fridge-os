import { useState } from 'react';
import { useStore } from '../store/store';
import type { Category, FridgeItem } from '../types';

const categories: Category[] = ['meat', 'vegetable', 'fruit', 'drink', 'snack', 'packaged_food', 'other'];

export default function FridgeItemList() {
  const { fridgeItems, deleteFridgeItem } = useStore();
  const [filter, setFilter] = useState<Category | 'all'>('all');

  const filteredItems = filter === 'all' ? fridgeItems : fridgeItems.filter((item) => item.category === filter);

  const sortedItems = [...filteredItems].sort((a, b) => {
    if (!a.expiryDate && !b.expiryDate) return 0;
    if (!a.expiryDate) return 1;
    if (!b.expiryDate) return -1;
    return new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime();
  });

  const getExpiryClass = (expiryDate?: string) => {
    if (!expiryDate) return 'bg-slate-100 text-slate-600';
    const days = Math.ceil((new Date(expiryDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    if (days <= 1) return 'bg-red-500 text-white';
    if (days <= 3) return 'bg-orange-500 text-white';
    if (days <= 7) return 'bg-yellow-400 text-slate-900';
    return 'bg-slate-100 text-slate-600';
  };

  const grouped = sortedItems.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<Category, FridgeItem[]>);

  return (
    <div className="rounded-3xl bg-white/95 p-6 shadow-lg ring-1 ring-slate-200">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">Fridge Items</h3>
          <p className="text-sm text-slate-500">Filter by category and keep an eye on every ingredient.</p>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as Category | 'all')}
          className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat.replace('_', ' ')}
            </option>
          ))}
        </select>
      </div>

      {sortedItems.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-slate-500">
          No fridge items yet. Add something fresh to get started.
        </div>
      ) : (
        Object.entries(grouped).map(([category, items]) => (
          <div key={category} className="mb-8 last:mb-0">
            <div className="mb-4 flex items-center justify-between gap-3 rounded-3xl bg-slate-100 px-4 py-3 text-slate-700">
              <span className="font-semibold capitalize">{category.replace('_', ' ')}</span>
              <span className="rounded-full bg-slate-200 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-600">{items.length} items</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((item) => (
                <div key={item.id} className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-lg font-semibold text-slate-900">{item.name}</h4>
                      <p className="mt-1 text-sm text-slate-500">{item.quantity} {item.unit}</p>
                    </div>
                    <button
                      onClick={() => deleteFridgeItem(item.id)}
                      className="rounded-full border border-red-200 px-3 py-1 text-sm font-medium text-red-600 transition hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                  {item.expiryDate && (
                    <span className={`mt-4 inline-flex rounded-full px-3 py-1 text-sm font-semibold ${getExpiryClass(item.expiryDate)}`}>
                      Expires {new Date(item.expiryDate).toLocaleDateString()}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}