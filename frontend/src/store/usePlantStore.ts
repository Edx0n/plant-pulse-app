import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Plant, CareLog, CareActionType } from '../types';
import { format } from 'date-fns';

interface PlantState {
  plants: Plant[];
  logs: CareLog[];
  addPlant: (plant: Omit<Plant, 'id' | 'dateAdded'>) => void;
  removePlant: (id: string) => void;
  logCare: (plantId: string, action: CareActionType) => void;
}

export const usePlantStore = create<PlantState>()(
  persist(
    (set) => ({
      plants: [],
      logs: [],
      addPlant: (plantData) => set((state) => ({
        plants: [
          ...state.plants,
          {
            ...plantData,
            id: crypto.randomUUID(),
            dateAdded: new Date().toISOString(),
          }
        ]
      })),
      removePlant: (id) => set((state) => ({
        plants: state.plants.filter(p => p.id !== id),
        logs: state.logs.filter(l => l.plantId !== id)
      })),
      logCare: (plantId, action) => set((state) => {
        const now = new Date().toISOString();
        const newLog: CareLog = {
          id: crypto.randomUUID(),
          plantId,
          action,
          date: now,
        };
        
        const updatedPlants = state.plants.map(p => {
          if (p.id === plantId) {
            return {
              ...p,
              ...(action === 'water' ? { lastWatered: now } : {}),
              ...(action === 'fertilize' ? { lastFertilized: now } : {}),
            };
          }
          return p;
        });

        return {
          logs: [...state.logs, newLog],
          plants: updatedPlants,
        };
      }),
    }),
    { name: 'plant-pulse-storage' }
  )
);