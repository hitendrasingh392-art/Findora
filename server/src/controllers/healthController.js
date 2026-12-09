import { env } from "../config/env.js";

/**
 * Returns server health and Phase 1 status so the React frontend
 * can verify live communication with the Express backend.
 */
export const getHealthStatus = (req, res) => {
  res.status(200).json({
    success: true,
    project: "Findora",
    phase: "Phase 1 - Project Initialization",
    message: "Findora Express API is running smoothly.",
    environment: env.nodeEnv,
    timestamp: new Date().toISOString(),
  });
};
