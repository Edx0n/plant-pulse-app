import { Species } from '../types';

export const PREDEFINED_SPECIES: Species[] = [
  {
    id: 'monstera-deliciosa',
    commonName: 'Monstera Deliciosa',
    scientificName: 'Monstera deliciosa',
    waterIntervalDays: 7,
    fertilizeIntervalDays: 30,
    light: 'Bright Indirect',
    humidity: 'High',
    imageUrl: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'snake-plant',
    commonName: 'Snake Plant',
    scientificName: 'Dracaena trifasciata',
    waterIntervalDays: 14,
    fertilizeIntervalDays: 60,
    light: 'Low',
    humidity: 'Low',
    imageUrl: 'https://images.unsplash.com/photo-1593433561243-7b5028c31acc?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'pothos-golden',
    commonName: 'Golden Pothos',
    scientificName: 'Epipremnum aureum',
    waterIntervalDays: 7,
    fertilizeIntervalDays: 45,
    light: 'Medium',
    humidity: 'Medium',
    imageUrl: 'https://images.unsplash.com/photo-1596439678985-6309988123df?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'fiddle-leaf-fig',
    commonName: 'Fiddle Leaf Fig',
    scientificName: 'Ficus lyrata',
    waterIntervalDays: 10,
    fertilizeIntervalDays: 30,
    light: 'Bright Indirect',
    humidity: 'High',
    imageUrl: 'https://images.unsplash.com/photo-1542608643-b52bac542ff1?auto=format&fit=crop&q=80&w=800'
  }
];