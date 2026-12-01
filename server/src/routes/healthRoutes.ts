import { Router } from "express";
import db from "../config/database.js";

const router = Router();

router.get("/", (_req, res) => {
  try {
    const result = db.prepare("SELECT sqlite_version() AS version").get() as {
      version: string;
    };

    res.json({
      success: true,
      message: "Northstar backend is running!",
      database: "Connected",
      sqliteVersion: result.version
    });
  } catch {
    res.status(500).json({
      success: false,
      message: "Database connection failed"
    });
  }
});

export default router;
