
import express from "express";
import cors from "cors";

import healthRoutes from "./routes/healthRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import skillRoutes from "./routes/skillRoutes.js";
import documentRoutes from "./routes/documentRoutes.js";
import assessmentRoutes from "./routes/assessmentRoutes.js";

const app = express();

// ==========================================
// MIDDLEWARE
// ==========================================

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json({ limit: "10mb" }));

// ==========================================
// ROOT ROUTE
// ==========================================

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "Welcome to Northstar AI Career Learning Platform",
    version: "1.0.0",
    status: "running"
  });
});

// ==========================================
// API ROUTES
// ==========================================

app.use("/api/health", healthRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/skills", skillRoutes);

app.use("/api/documents", documentRoutes);

app.use("/api/assessments", assessmentRoutes);

// ==========================================
// 404 HANDLER
// ==========================================

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found."
  });
});

// ==========================================
// GLOBAL ERROR HANDLER
// ==========================================

app.use((
  error: Error,
  _req: express.Request,
  res: express.Response,
  _next: express.NextFunction
) => {
  console.error("Server error:", error);

  res.status(500).json({
    success: false,
    message: "Internal server error."
  });
});

export default app;
