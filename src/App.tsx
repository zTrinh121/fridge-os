import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import Dashboard from './pages/Dashboard';
import FridgePage from './pages/FridgePage';
import MealPlannerPage from './pages/MealPlannerPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-100 text-slate-900">
        <Nav />
        <main className="relative overflow-hidden pb-16">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top_left,_rgba(196,74,58,0.16),_transparent_35%),radial-gradient(circle_at_top_right,_rgba(217,122,43,0.14),_transparent_28%)]" />
          <div className="relative">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/fridge" element={<FridgePage />} />
              <Route path="/meals" element={<MealPlannerPage />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
