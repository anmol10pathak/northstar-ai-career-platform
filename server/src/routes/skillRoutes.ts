
import { Router, Request, Response } from "express";
import db from "../config/database.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();

// All skill endpoints require login.
router.use(authMiddleware);

// GET: View logged-in student's skills
router.get("/", (req: Request, res: Response) => {
  try {
    const skills = db.prepare(`
      SELECT
        us.id AS userSkillId,
        s.id AS skillId,
        s.skill_name AS skillName,
        s.category,
        us.proficiency
      FROM user_skills us
      JOIN skills s ON s.id = us.skill_id
      WHERE us.user_id = ?
      ORDER BY s.skill_name
    `).all(req.userId);

    return res.json({
      success: true,
      skills
    });

  } catch (error) {
    console.error("Get skills error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve skills."
    });
  }
});

// POST: Add a skill
router.post("/", (req: Request, res: Response) => {
  try {
    const { skillName, category, proficiency } = req.body;

    if (
      typeof skillName !== "string" ||
      skillName.trim().length < 2 ||
      skillName.trim().length > 80
    ) {
      return res.status(400).json({
        success: false,
        message: "Skill name must contain 2 to 80 characters."
      });
    }

    if (
      proficiency !== undefined &&
      (!Number.isInteger(proficiency) ||
        proficiency < 0 ||
        proficiency > 100)
    ) {
      return res.status(400).json({
        success: false,
        message: "Proficiency must be a whole number between 0 and 100."
      });
    }

    if (
      category !== undefined &&
      (typeof category !== "string" || category.trim().length > 60)
    ) {
      return res.status(400).json({
        success: false,
        message: "Category must be a text value of at most 60 characters."
      });
    }

    const normalizedName = skillName.trim();
    const normalizedCategory =
      typeof category === "string" && category.trim()
        ? category.trim()
        : "General";

    const skillResult = db.prepare(`
      INSERT OR IGNORE INTO skills (skill_name, category)
      VALUES (?, ?)
    `).run(normalizedName, normalizedCategory);

    const skill = db.prepare(`
      SELECT id FROM skills WHERE skill_name = ?
    `).get(normalizedName) as { id: number } | undefined;

    if (!skill) {
      throw new Error("Unable to create or find skill.");
    }

    const existing = db.prepare(`
      SELECT id FROM user_skills
      WHERE user_id = ? AND skill_id = ?
    `).get(req.userId, skill.id);

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "You have already added this skill."
      });
    }

    const result = db.prepare(`
      INSERT INTO user_skills (user_id, skill_id, proficiency)
      VALUES (?, ?, ?)
    `).run(
      req.userId,
      skill.id,
      proficiency ?? 0
    );

    return res.status(201).json({
      success: true,
      message: "Skill added successfully!",
      userSkillId: Number(result.lastInsertRowid)
    });

  } catch (error) {
    console.error("Add skill error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to add skill."
    });
  }
});

// PUT: Update skill proficiency
router.put("/:id", (req: Request, res: Response) => {
  try {
    const userSkillId = Number(req.params.id);
    const { proficiency } = req.body;

    if (
      !Number.isInteger(userSkillId) ||
      userSkillId <= 0 ||
      !Number.isInteger(proficiency) ||
      proficiency < 0 ||
      proficiency > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Provide a valid skill ID and proficiency between 0 and 100."
      });
    }

    const result = db.prepare(`
      UPDATE user_skills
      SET proficiency = ?
      WHERE id = ? AND user_id = ?
    `).run(proficiency, userSkillId, req.userId);

    if (result.changes === 0) {
      return res.status(404).json({
        success: false,
        message: "Skill not found."
      });
    }

    return res.json({
      success: true,
      message: "Skill proficiency updated successfully!"
    });

  } catch (error) {
    console.error("Update skill error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update skill."
    });
  }
});

// DELETE: Remove a skill from student's profile
router.delete("/:id", (req: Request, res: Response) => {
  try {
    const userSkillId = Number(req.params.id);

    if (!Number.isInteger(userSkillId) || userSkillId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid skill ID."
      });
    }

    const result = db.prepare(`
      DELETE FROM user_skills
      WHERE id = ? AND user_id = ?
    `).run(userSkillId, req.userId);

    if (result.changes === 0) {
      return res.status(404).json({
        success: false,
        message: "Skill not found."
      });
    }

    return res.json({
      success: true,
      message: "Skill removed successfully!"
    });

  } catch (error) {
    console.error("Delete skill error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete skill."
    });
  }
});

export default router;
