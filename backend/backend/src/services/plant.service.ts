import { nanoid } from "nanoid";
import { store } from "../store/memory-store.js";
import { Plant, CareLog, CareActionType } from "../types/index.js";

export const PlantService = {
  listAll: () => store.getAllPlants(),

  getById: (id: string) => store.getPlantById(id),

  create: (data: Omit<Plant, "id" | "createdAt" | "lastWateredAt" | "lastFertilizedAt">) => {
    const newPlant: Plant = {
      ...data,
      id: nanoid(),
      createdAt: new Date().toISOString(),
      lastWateredAt: null,
      lastFertilizedAt: null,
    };
    store.upsertPlant(newPlant);
    return newPlant;
  },

  update: (id: string, data: Partial<Plant>) => {
    const existing = store.getPlantById(id);
    if (!existing) return null;
    const updated = { ...existing, ...data };
    store.upsertPlant(updated);
    return updated;
  },

  delete: (id: string) => store.deletePlant(id),

  recordCare: (plantId: string, action: CareActionType, notes?: string) => {
    const plant = store.getPlantById(plantId);
    if (!plant) return null;

    const now = new Date().toISOString();
    const log: CareLog = {
      id: nanoid(),
      plantId,
      action,
      timestamp: now,
      notes
    };
    store.addLog(log);

    if (action === "Water") plant.lastWateredAt = now;
    if (action === "Fertilize") plant.lastFertilizedAt = now;
    store.upsertPlant(plant);

    return log;
  },

  getUpcomingTasks: () => {
    const plants = store.getAllPlants();
    const now = new Date();
    
    return plants.map(p => {
      const lastWatered = p.lastWateredAt ? new Date(p.lastWateredAt) : new Date(p.createdAt);
      const nextWatering = new Date(lastWatered.getTime() + p.wateringFrequencyDays * 86400000);
      const daysRemaining = Math.ceil((nextWatering.getTime() - now.getTime()) / 86400000);
      
      return {
        plantId: p.id,
        name: p.name,
        task: "Water",
        dueDate: nextWatering.toISOString(),
        daysRemaining
      };
    }).sort((a, b) => a.daysRemaining - b.daysRemaining);
  }
};