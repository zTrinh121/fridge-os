import AddFridgeItem from '../components/AddFridgeItem';
import FridgeItemList from '../components/FridgeItemList';

export default function FridgePage() {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8 rounded-3xl bg-white/90 p-8 shadow-xl ring-1 ring-slate-200">
        <h2 className="text-3xl font-semibold text-slate-900 mb-2">Fridge</h2>
        <p className="text-slate-500 max-w-2xl">Add ingredients, organize them by category, and keep a close eye on expiry dates.</p>
      </div>
      <AddFridgeItem />
      <FridgeItemList />
    </div>
  );
}