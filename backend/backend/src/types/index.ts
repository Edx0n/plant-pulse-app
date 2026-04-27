export type Level = "Low" | "Medium" | "High";

export type CareActionType = "Water" | "Fertilize" | "Mist" | "Repot";

export interface Plant {
  id: string;
  name: string;
  species: string;
  light: Level;
  humidity: Level;
  wateringFrequencyDays: number;
  fertilizingFrequencyDays: number;
  lastWateredAt: string | null;
  lastFertilizedAt: string | null;
  createdAt: string;
}

export interface CareLog {
  id: string;
  plantId: string;
  action: CareActionType;
  timestamp: string;
  notes?: string;
}