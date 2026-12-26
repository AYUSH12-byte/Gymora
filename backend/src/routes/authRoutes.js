import express from "express";

import {
  registerUser,
  loginUser,
  getCurrentUser,
  getRoleDashboard,
} from "../controllers/authController.js";

import { protect } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";

const router = express.Router();

// Public Routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Authenticated Route
router.get("/me", protect, getCurrentUser);

// Role-Based Protected Routes
router.get("/admin", protect, authorize("admin"), getRoleDashboard);

router.get("/trainer", protect, authorize("trainer"), getRoleDashboard);

router.get("/member", protect, authorize("member"), getRoleDashboard);

export default router;
