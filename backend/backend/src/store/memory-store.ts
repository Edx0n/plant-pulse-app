import { Plant, CareLog } from "../types/index.js";

class MemoryStore {
  private plants: Map<string, Plant> = new Map();
  private logs: CareLog[] = [];

  constructor() {
    this.seed();
  }

  private seed() {
    const initialPlants: Plant[] = [
      {
        id: "p1",
        name: "Monty",
        species: "Monstera Deliciosa",
        light: "High",
        humidity: "High",
        wateringFrequencyDays: 7,
        fertilizingFrequencyDays: 30,
        lastWateredAt: new Date(Date.now() - 86400000 * 3).toISOString(),
        lastFertilizedAt: new Date(Date.now() - 86400000 * 15).toISOString(),
        createdAt: new Date().toISOString(),
      },
      {
        id: "p2",
        name: "Sid",
        species: "Snake Plant",
        light: "Low",
        humidity: "Low",
        wateringFrequencyDays: 21,
        fertilizingFrequencyDays: 60,
        lastWateredAt: new Date(Date.now() - 86400000 * 10).toISOString(),
        lastFertilizedAt: null,
        createdAt: new Date().toISOString(),
      }
    ];
    initialPlants.forEach(p => this.plants.set(p.id, p));
  }

  getAllPlants(): Plant[] {
    return Array.from(this.plants.values());
  }

  getPlantById(id: string): Plant | undefined {
    return this.plants.get(id);
  }

  upsertPlant(plant: Plant): void {
    this.plants.set(plant.id, plant);
  }

  deletePlant(id: string): boolean {
    return this.plants.delete(id);
  }

  addLog(log: CareLog): void {
    this.logs.push(log);
  }

  getLogsByPlant(plantId: string): CareLog[] {
    return this.logs.filter(l => l.plantId === plantId).sort((a, b) => b.timestamp.localeCompare(a.timestamp));
  }

  getAllLogs(): CareLog[] {
    return this.logs;
  }
}

export const store = new MemoryStore();