import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import healthRoutes from "./routes/healthRoutes.js";

const app = express();

// Allow requests from the React frontend origin
app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  })
);

// Parse incoming JSON request bodies
app.use(express.json());

// Root welcome route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to the Findora API. Visit /api/health to check status.",
  });
});

// API routes
app.use("/api", healthRoutes);

// Handle unknown routes (404)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Server error:", err.message);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

export default app;
