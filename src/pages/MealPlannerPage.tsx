import MealForm from '../components/MealForm';
import MealList from '../components/MealList';

export default function MealPlannerPage() {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8 rounded-3xl bg-white/90 p-8 shadow-xl ring-1 ring-slate-200">
        <h2 className="text-3xl font-semibold text-slate-900 mb-2">Meal Planner</h2>
        <p className="text-slate-500 max-w-2xl">Build meals from your fridge inventory and keep your weekly plan fresh.</p>
      </div>
      <MealForm />
      <MealList />
    </div>
  );
}