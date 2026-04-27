export type LightLevel = 'Low' | 'Medium' | 'Bright Indirect' | 'Direct';
export type HumidityLevel = 'Low' | 'Medium' | 'High';
export type CareActionType = 'water' | 'fertilize' | 'mist';

export interface Species {
  id: string;
  commonName: string;
  scientificName: string;
  waterIntervalDays: number;
  fertilizeIntervalDays: number;
  light: LightLevel;
  humidity: HumidityLevel;
  imageUrl: string;
}

export interface CareLog {
  id: string;
  plantId: string;
  action: CareActionType;
  date: string;
}

export interface Plant {
  id: string;
  nickname: string;
  speciesId: string;
  dateAdded: string;
  lastWatered?: string;
  lastFertilized?: string;
}