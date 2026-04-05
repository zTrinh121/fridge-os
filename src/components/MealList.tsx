import { useStore } from '../store/store';

export default function MealList() {
  const { meals, deleteMeal, fridgeItems } = useStore();

  const sortedMeals = [...meals].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const grouped = sortedMeals.reduce((acc, meal) => {
    if (!acc[meal.date]) acc[meal.date] = [];
    acc[meal.date].push(meal);
    return acc;
  }, {} as Record<string, typeof meals>);

  return (
    <div className="rounded-3xl bg-white/95 p-6 shadow-lg ring-1 ring-slate-200">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">Planned Meals</h3>
          <p className="text-sm text-slate-500">Review upcoming meals and restore fridge inventory with delete actions.</p>
        </div>
        <span className="rounded-full bg-accent/20 px-3 py-1 text-sm font-medium text-[#7d5b0a]">Meal summary</span>
      </div>

      {sortedMeals.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-slate-500">
          No meals have been planned yet.
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([date, dayMeals]) => (
            <div key={date} className="space-y-4">
              <div className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                {new Date(date).toLocaleDateString()}
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {dayMeals.map((meal) => (
                  <div key={meal.id} className="rounded-3xl bg-slate-50 p-5 shadow-sm ring-1 ring-slate-200">
                    <div className="mb-4 flex items-center justify-between gap-4">
                      <div>
                        <h5 className="text-lg font-semibold capitalize text-slate-900">{meal.type}</h5>
                        {meal.time && <p className="text-sm text-slate-500">at {meal.time}</p>}
                      </div>
                      <button
                        onClick={() => deleteMeal(meal.id)}
                        className="rounded-full border border-red-200 bg-white px-3 py-1 text-sm font-medium text-red-600 transition hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                    <ul className="space-y-2">
                      {meal.items.map((item, index) => {
                        const fridgeItem = fridgeItems.find((fi) => fi.id === item.fridgeItemId);
                        return (
                          <li key={index} className="rounded-2xl bg-white p-3 text-sm text-slate-600 shadow-sm">
                            <div className="flex items-center justify-between gap-2">
                              <span>{fridgeItem?.name}</span>
                              <span className="font-semibold text-slate-900">{item.quantity} {fridgeItem?.unit}</span>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}