import React, { useState } from 'react';
import { Leaf, Plus, Sprout, Droplets, Calendar } from 'lucide-react';
import { usePlantStore } from './store/usePlantStore';
import { PlantCard } from './components/PlantCard';
import { CareHeatmap } from './components/CareHeatmap';
import { AddPlantModal } from './components/AddPlantModal';

function App() {
  const plants = usePlantStore((state) => state.plants);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8faf9] pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-forest-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-forest-200">
              <Leaf size={24} />
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight">PLANT PULSE</h1>
              <p className="text-[10px] font-bold text-forest-600 uppercase tracking-[0.2em]">Care Tracker</p>
            </div>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-slate-800 transition-all active:scale-95"
          >
            <Plus size={18} /> Add Plant
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Stats & Heatmap */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-forest-900 text-white p-6 rounded-3xl shadow-xl shadow-forest-900/20">
              <h2 className="text-sm font-bold uppercase tracking-widest opacity-60 mb-4">Collection Stats</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 p-4 rounded-2xl">
                  <p className="text-2xl font-black">{plants.length}</p>
                  <p className="text-xs opacity-60">Total Plants</p>
                </div>
                <div className="bg-white/10 p-4 rounded-2xl">
                  <p className="text-2xl font-black">{plants.filter(p => !p.lastWatered).length}</p>
                  <p className="text-xs opacity-60">New Additions</p>
                </div>
              </div>
            </div>

            <CareHeatmap />

            <div className="bg-white p-6 rounded-2xl border border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Calendar size={16} className="text-forest-500" /> Quick Tips
              </h3>
              <ul className="space-y-3">
                <li className="text-xs text-slate-600 flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-forest-400 mt-1 shrink-0" />
                  Water when the top inch of soil feels dry to the touch.
                </li>
                <li className="text-xs text-slate-600 flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-forest-400 mt-1 shrink-0" />
                  Rotate your plants every week for even growth.
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Plant Grid */}
          <div className="lg:col-span-2">
            {plants.length === 0 ? (
              <div className="bg-white rounded-3xl border-2 border-dashed border-slate-200 p-12 text-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sprout size={32} className="text-slate-300" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">Your nursery is empty</h3>
                <p className="text-slate-500 text-sm mb-6">Start tracking your green friends today.</p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-2 text-forest-600 font-bold hover:underline"
                >
                  <Plus size={18} /> Add your first plant
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {plants.map((plant) => (
                  <PlantCard key={plant.id} plant={plant} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {isModalOpen && <AddPlantModal onClose={() => setIsModalOpen(false)} />}

      {/* Bottom Floating Bar for Mobile */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-md px-6 py-3 rounded-full flex items-center gap-8 shadow-2xl lg:hidden">
        <button className="text-white opacity-100"><Leaf size={20} /></button>
        <button className="text-white opacity-50"><Calendar size={20} /></button>
        <button className="text-white opacity-50"><Droplets size={20} /></button>
      </div>
    </div>
  );
}

export default App;