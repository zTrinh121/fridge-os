import { useStore } from '../store/store';

export default function Dashboard() {
  const { fridgeItems, meals } = useStore();

  const today = new Date().toISOString().split('T')[0];
  const todayMeals = meals.filter((meal) => meal.date === today);

  const expiringSoon = fridgeItems
    .filter((item) => {
      if (!item.expiryDate) return false;
      const days = Math.ceil((new Date(item.expiryDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
      return days <= 7;
    })
    .sort((a, b) => new Date(a.expiryDate!).getTime() - new Date(b.expiryDate!).getTime());

  const lowStock = fridgeItems.filter((item) => item.quantity < 2);

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8 rounded-3xl bg-white/90 p-8 shadow-xl ring-1 ring-slate-200">
        <h2 className="text-3xl font-semibold text-slate-900 mb-2">Dashboard</h2>
        <p className="text-slate-500 max-w-2xl">Quick overview of your fridge inventory, expiry alerts, and today's meals so you can stay organized.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-slate-200">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-red-600">Expiring Soon</h3>
            <span className="rounded-full bg-red-50 px-3 py-1 text-sm text-red-700">{expiringSoon.length}</span>
          </div>
          {expiringSoon.length === 0 ? (
            <p className="text-slate-500">All items are in good shape.</p>
          ) : (
            <ul className="space-y-3">
              {expiringSoon.map((item) => (
                <li key={item.id} className="flex items-center justify-between rounded-2xl bg-slate-50 p-3">
                  <div>
                    <p className="font-medium text-slate-900">{item.name}</p>
                    <p className="text-sm text-slate-500">{item.quantity} {item.unit}</p>
                  </div>
                  <span className="text-sm text-slate-500">{item.expiryDate}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-slate-200">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-orange-600">Low Stock</h3>
            <span className="rounded-full bg-orange-50 px-3 py-1 text-sm text-orange-700">{lowStock.length}</span>
          </div>
          {lowStock.length === 0 ? (
            <p className="text-slate-500">Nothing needs restocking yet.</p>
          ) : (
            <ul className="space-y-3">
              {lowStock.map((item) => (
                <li key={item.id} className="flex items-center justify-between rounded-2xl bg-slate-50 p-3">
                  <span className="font-medium text-slate-900">{item.name}</span>
                  <span className="text-sm text-slate-500">{item.quantity} {item.unit}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-slate-200">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-slate-900">Today's Meals</h3>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{todayMeals.length}</span>
          </div>
          {todayMeals.length === 0 ? (
            <p className="text-slate-500">No meals planned for today.</p>
          ) : (
            <ul className="space-y-3">
              {todayMeals.map((meal) => (
                <li key={meal.id} className="rounded-2xl bg-slate-50 p-4">
                  <p className="font-medium capitalize text-slate-900">{meal.type}</p>
                  <p className="text-sm text-slate-500">{meal.time ? `at ${meal.time}` : 'No time set'}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}