import { Router } from "express";
import { PlantService } from "../services/plant.service.js";

const router = Router();

router.get("/upcoming", (req, res) => {
  const tasks = PlantService.getUpcomingTasks();
  res.json(tasks);
});

export default router;