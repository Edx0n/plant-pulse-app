import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { PREDEFINED_SPECIES } from '../data/species';
import { usePlantStore } from '../store/usePlantStore';

export const AddPlantModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const addPlant = usePlantStore((state) => state.addPlant);
  const [nickname, setNickname] = useState('');
  const [speciesId, setSpeciesId] = useState(PREDEFINED_SPECIES[0].id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nickname.trim()) return;
    addPlant({ nickname, speciesId });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="p-6 flex justify-between items-center border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-900">Add New Plant</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">What's their name?</label>
            <input
              type="text"
              required
              autoFocus
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="e.g. Sir Moss-a-lot"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-transparent transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Select Species</label>
            <div className="grid grid-cols-1 gap-3 max-h-60 overflow-y-auto pr-2 scrollbar-hide">
              {PREDEFINED_SPECIES.map((s) => (
                <label
                  key={s.id}
                  className={`flex items-center gap-4 p-3 rounded-xl border-2 cursor-pointer transition-all ${speciesId === s.id ? 'border-forest-500 bg-forest-50' : 'border-slate-100 hover:border-slate-200'}`}
                >
                  <input
                    type="radio"
                    name="species"
                    className="hidden"
                    value={s.id}
                    checked={speciesId === s.id}
                    onChange={() => setSpeciesId(s.id)}
                  />
                  <img src={s.imageUrl} className="w-12 h-12 rounded-lg object-cover" alt={s.commonName} />
                  <div>
                    <p className="text-sm font-bold text-slate-900">{s.commonName}</p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-tighter">{s.scientificName}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-forest-600 text-white py-4 rounded-xl font-bold hover:bg-forest-700 transition-colors flex items-center justify-center gap-2"
          >
            <Plus size={20} /> Bring Home
          </button>
        </form>
      </div>
    </div>
  );
};