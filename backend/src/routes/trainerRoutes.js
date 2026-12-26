
import express from "express";

import {
  createTrainer,
  getAllTrainers,
  getTrainerById,
} from "../controllers/trainerController.js";

import { protect } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";

const router = express.Router();

// All Trainer Management Routes require Admin access
router.use(protect, authorize("admin"));

// Create Trainer
router.post("/", createTrainer);

// Get All Trainers
router.get("/", getAllTrainers);

// Get Trainer By ID
router.get("/:id", getTrainerById);

export default router;
