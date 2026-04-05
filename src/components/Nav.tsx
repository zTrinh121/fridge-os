import { Link } from 'react-router-dom';

export default function Nav() {
  return (
    <nav className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Fridge & Meal Planner</h1>
          <p className="text-sm text-slate-500">Track ingredients, plan meals, and stay on top of expiry dates.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link to="/" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-primary hover:text-primary">
            Dashboard
          </Link>
          <Link to="/fridge" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-secondary hover:text-secondary">
            Fridge
          </Link>
          <Link to="/meals" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-accent hover:text-accent">
            Meal Planner
          </Link>
        </div>
      </div>
    </nav>
  );
}