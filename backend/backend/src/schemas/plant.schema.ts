import { z } from "zod";

const LevelSchema = z.enum(["Low", "Medium", "High"]);

export const CreatePlantSchema = z.object({
  name: z.string().min(1).max(50),
  species: z.string().min(1).max(50),
  light: LevelSchema,
  humidity: LevelSchema,
  wateringFrequencyDays: z.number().int().positive(),
  fertilizingFrequencyDays: z.number().int().positive(),
});

export const UpdatePlantSchema = CreatePlantSchema.partial();

export const CreateCareLogSchema = z.object({
  action: z.enum(["Water", "Fertilize", "Mist", "Repot"]),
  notes: z.string().optional(),
});