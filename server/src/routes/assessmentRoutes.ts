
import { Router, Request, Response } from "express";
import db from "../config/database.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();

router.use(authMiddleware);

// 1. GET available subjects
router.get("/subjects", (_req: Request, res: Response) => {
  try {
    const subjects = db.prepare(`
      SELECT
        s.id AS skillId,
        s.skill_name AS subject,
        COUNT(q.id) AS totalQuestions
      FROM skills s
      JOIN assessment_questions q ON q.skill_id = s.id
      WHERE q.is_active = 1
      GROUP BY s.id, s.skill_name
      HAVING COUNT(q.id) > 0
      ORDER BY s.skill_name
    `).all();

    return res.json({ success: true, subjects });
  } catch (error) {
    console.error("Assessment subjects error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load assessment subjects."
    });
  }
});

// 2. GET questions (never reveal correct answers here)
router.get("/questions", (req: Request, res: Response) => {
  try {
    const skillId = Number(req.query.skillId);
    const difficulty = String(req.query.difficulty || "Easy");
    const limit = Math.min(
      Math.max(Number(req.query.limit) || 10, 1),
      30
    );

    if (!Number.isInteger(skillId) || skillId <= 0) {
      return res.status(400).json({
        success: false,
        message: "A valid skillId is required."
      });
    }

    if (!["Easy", "Medium", "Hard"].includes(difficulty)) {
      return res.status(400).json({
        success: false,
        message: "Difficulty must be Easy, Medium, or Hard."
      });
    }

    const questions = db.prepare(`
      SELECT id, question_text, options_json, difficulty, tags_json
      FROM assessment_questions
      WHERE skill_id = ? AND difficulty = ? AND is_active = 1
      ORDER BY RANDOM()
      LIMIT ?
    `).all(skillId, difficulty, limit) as Array<{
      id: number;
      question_text: string;
      options_json: string;
      difficulty: string;
      tags_json: string;
    }>;

    return res.json({
      success: true,
      total: questions.length,
      questions: questions.map((q) => ({
        id: q.id,
        questionText: q.question_text,
        options: JSON.parse(q.options_json),
        difficulty: q.difficulty,
        tags: JSON.parse(q.tags_json || "[]")
      }))
    });
  } catch (error) {
    console.error("Get assessment questions error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load assessment questions."
    });
  }
});

// 3. SUBMIT assessment
router.post("/submit", (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    const { skillId, answers } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please log in again."
      });
    }

    if (
      !Number.isInteger(skillId) ||
      skillId <= 0 ||
      !Array.isArray(answers) ||
      answers.length < 1 ||
      answers.length > 30
    ) {
      return res.status(400).json({
        success: false,
        message: "Provide a valid skillId and between 1 and 30 answers."
      });
    }

    const seen = new Set<number>();

    for (const answer of answers) {
      if (
        !Number.isInteger(answer.questionId) ||
        !Number.isInteger(answer.selectedOption) ||
        answer.selectedOption < 0 ||
        answer.selectedOption > 3 ||
        seen.has(answer.questionId)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid or duplicate answer provided."
        });
      }
      seen.add(answer.questionId);
    }

    const getQuestion = db.prepare(`
      SELECT id, question_text, correct_option, explanation, options_json
      FROM assessment_questions
      WHERE id = ? AND skill_id = ? AND is_active = 1
    `);

    const results = answers.map((answer: {
      questionId: number;
      selectedOption: number;
    }) => {
      const question = getQuestion.get(
        answer.questionId,
        skillId
      ) as {
        id: number;
        question_text: string;
        correct_option: number;
        explanation: string | null;
        options_json: string;
      } | undefined;

      if (!question) {
        throw new Error("INVALID_QUESTION");
      }

      return {
        questionId: question.id,
        questionText: question.question_text,
        options: JSON.parse(question.options_json),
        selectedOption: answer.selectedOption,
        correctOption: question.correct_option,
        isCorrect: answer.selectedOption === question.correct_option,
        explanation: question.explanation || ""
      };
    });

    const correctAnswers = results.filter(
      (answer) => answer.isCorrect
    ).length;

    const totalQuestions = results.length;
    const score = Number(
      ((correctAnswers / totalQuestions) * 100).toFixed(2)
    );

    const transaction = db.transaction(() => {
      db.prepare(`
        INSERT INTO attempts
          (user_id, skill_id, score, total_questions)
        VALUES (?, ?, ?, ?)
      `).run(userId, skillId, score, totalQuestions);

      const existing = db.prepare(`
        SELECT id, proficiency
        FROM user_skills
        WHERE user_id = ? AND skill_id = ?
      `).get(userId, skillId) as {
        id: number;
        proficiency: number;
      } | undefined;

      if (existing) {
        const updatedProficiency = Math.round(
          existing.proficiency * 0.6 + score * 0.4
        );

        db.prepare(`
          UPDATE user_skills
          SET proficiency = ?
          WHERE id = ? AND user_id = ?
        `).run(updatedProficiency, existing.id, userId);
      } else {
        db.prepare(`
          INSERT INTO user_skills (user_id, skill_id, proficiency)
          VALUES (?, ?, ?)
        `).run(userId, skillId, score);
      }
    });

    transaction();

    return res.json({
      success: true,
      message: "Assessment submitted successfully!",
      result: {
        score,
        correctAnswers,
        incorrectAnswers: totalQuestions - correctAnswers,
        totalQuestions,
        accuracy: `${score}%`,
        answers: results
      }
    });
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_QUESTION") {
      return res.status(400).json({
        success: false,
        message: "One or more questions are invalid for this subject."
      });
    }

    console.error("Assessment submission error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to submit assessment."
    });
  }
});

// 4. GET assessment history
router.get("/history", (req: Request, res: Response) => {
  try {
    const history = db.prepare(`
      SELECT
        a.id,
        a.score,
        a.total_questions AS totalQuestions,
        a.created_at AS createdAt,
        s.skill_name AS subject,
        (
          SELECT COUNT(*)
          FROM attempts previous
          WHERE previous.user_id = a.user_id
            AND previous.skill_id = a.skill_id
            AND previous.id <= a.id
        ) AS attemptNumber
      FROM attempts a
      JOIN skills s ON s.id = a.skill_id
      WHERE a.user_id = ?
      ORDER BY a.created_at DESC, a.id DESC
      LIMIT 50
    `).all(req.userId);

    return res.json({
      success: true,
      total: history.length,
      history
    });
  } catch (error) {
    console.error("Assessment history error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load assessment history."
    });
  }
});

export default router;
