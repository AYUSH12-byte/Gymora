import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import authRoutes from "./routes/authRoutes.js";
import trainerRoutes from "./routes/trainerRoutes.js";

const app = express();

// Security middleware
app.use(helmet());

// Cross-origin resource sharing
app.use(cors());

// Parse incoming JSON requests
app.use(express.json());

// Parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true }));

// HTTP request logging during development
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// API health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Gymora API is running",
    environment: process.env.NODE_ENV,
  });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Trainer routes
app.use("/api/trainers", trainerRoutes);

export default app;
