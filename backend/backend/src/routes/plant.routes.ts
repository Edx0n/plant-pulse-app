import { Router, Request, Response } from "express";
import { PlantService } from "../services/plant.service.js";
import { CreatePlantSchema, UpdatePlantSchema, CreateCareLogSchema } from "../schemas/plant.schema.js";
import { store } from "../store/memory-store.js";

const router = Router();

router.get("/", (req, res) => {
  res.json(PlantService.listAll());
});

router.get("/:id", (req, res) => {
  const plant = PlantService.getById(req.params.id);
  if (!plant) return res.status(404).json({ error: "Plant not found" });
  res.json(plant);
});

router.post("/", (req, res) => {
  const result = CreatePlantSchema.safeParse(req.body);
  if (!result.success) return res.status(400).json(result.error);
  const plant = PlantService.create(result.data);
  res.status(201).json(plant);
});

router.patch("/:id", (req, res) => {
  const result = UpdatePlantSchema.safeParse(req.body);
  if (!result.success) return res.status(400).json(result.error);
  const plant = PlantService.update(req.params.id, result.data);
  if (!plant) return res.status(404).json({ error: "Plant not found" });
  res.json(plant);
});

router.delete("/:id", (req, res) => {
  const deleted = PlantService.delete(req.params.id);
  if (!deleted) return res.status(404).json({ error: "Plant not found" });
  res.status(204).send();
});

router.get("/:id/logs", (req, res) => {
  const logs = store.getLogsByPlant(req.params.id);
  res.json(logs);
});

router.post("/:id/logs", (req, res) => {
  const result = CreateCareLogSchema.safeParse(req.body);
  if (!result.success) return res.status(400).json(result.error);
  const log = PlantService.recordCare(req.params.id, result.data.action, result.data.notes);
  if (!log) return res.status(404).json({ error: "Plant not found" });
  res.status(201).json(log);
});

export default router;