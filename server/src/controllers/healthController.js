import { env } from "../config/env.js";
import { getDbStatus } from "../config/db.js";
import * as models from "../models/index.js";

/**
 * Returns server health, database connection state, and active schema count.
 */
export const getHealthStatus = (req, res) => {
  res.status(200).json({
    success: true,
    project: "Findora",
    phase: "Phase 3 - MongoDB & Mongoose Schemas",
    message: "Findora Express API is running smoothly.",
    environment: env.nodeEnv,
    database: getDbStatus(),
    schemasLoaded: Object.keys(models),
    timestamp: new Date().toISOString(),
  });
};
