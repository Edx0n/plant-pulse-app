import React from 'react';
import { Droplets, Sprout, Sun, Thermometer, Trash2 } from 'lucide-react';
import { Plant, Species } from '../types';
import { PREDEFINED_SPECIES } from '../data/species';
import { usePlantStore } from '../store/usePlantStore';
import { getDaysUntilNext, cn } from '../lib/utils';

interface PlantCardProps {
  plant: Plant;
}

export const PlantCard: React.FC<PlantCardProps> = ({ plant }) => {
  const { logCare, removePlant } = usePlantStore();
  const species = PREDEFINED_SPECIES.find(s => s.id === plant.speciesId) || PREDEFINED_SPECIES[0];

  const daysToWater = getDaysUntilNext(plant.lastWatered, species.waterIntervalDays);
  const isThirsty = daysToWater <= 0;

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative h-48">
        <img 
          src={species.imageUrl} 
          alt={species.commonName} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <button 
          onClick={() => removePlant(plant.id)}
          className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm text-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50"
        >
          <Trash2 size={16} />
        </button>
        <div className="absolute bottom-3 left-3">
          <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider rounded-md text-slate-700">
            {species.commonName}
          </span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">{plant.nickname}</h3>
            <p className="text-xs text-slate-500 italic">{species.scientificName}</p>
          </div>
          {isThirsty && (
            <span className="flex items-center gap-1 text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-full animate-pulse">
              <Droplets size={10} /> NEED WATER
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="flex items-center gap-2 text-slate-600">
            <Sun size={14} className="text-amber-500" />
            <span className="text-xs">{species.light}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <Thermometer size={14} className="text-blue-500" />
            <span className="text-xs">{species.humidity} Humidity</span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => logCare(plant.id, 'water')}
            className={cn(
              "flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors",
              isThirsty 
                ? "bg-blue-600 text-white hover:bg-blue-700" 
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            )}
          >
            <Droplets size={14} /> Water
          </button>
          <button
            onClick={() => logCare(plant.id, 'fertilize')}
            className="flex-1 py-2 px-3 rounded-lg text-xs font-semibold bg-forest-100 text-forest-700 hover:bg-forest-200 flex items-center justify-center gap-2 transition-colors"
          >
            <Sprout size={14} /> Feed
          </button>
        </div>
      </div>
    </div>
  );
};