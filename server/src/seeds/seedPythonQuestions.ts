
import db from "../config/database.js";
import { pythonQuestions } from "./pythonQuestions.js";

const subject = db.prepare(`
  SELECT id FROM skills
  WHERE skill_name = ?
`).get("Python Programming") as { id: number } | undefined;

if (!subject) {
  throw new Error(
    "Python Programming subject not found. Run npm run seed:subjects first."
  );
}

const insertQuestion = db.prepare(`
  INSERT INTO assessment_questions (
    skill_id,
    question_text,
    options_json,
    correct_option,
    explanation,
    difficulty,
    tags_json
  )
  SELECT ?, ?, ?, ?, ?, ?, ?
  WHERE NOT EXISTS (
    SELECT 1
    FROM assessment_questions
    WHERE skill_id = ?
      AND question_text = ?
  )
`);

const seedQuestions = db.transaction(() => {
  let inserted = 0;

  for (const question of pythonQuestions) {
    const result = insertQuestion.run(
      subject.id,
      question.question,
      JSON.stringify(question.options),
      question.answer,
      question.explanation,
      question.difficulty,
      JSON.stringify(question.tags),
      subject.id,
      question.question
    );

    inserted += result.changes;
  }

  return inserted;
});

const inserted = seedQuestions();

const summary = db.prepare(`
  SELECT difficulty, COUNT(*) AS total
  FROM assessment_questions
  WHERE skill_id = ?
  GROUP BY difficulty
  ORDER BY difficulty
`).all(subject.id);

console.log("Python question bank seeded.");
console.log("New questions inserted:", inserted);
console.log("Total Python questions:", db.prepare(`
  SELECT COUNT(*) AS total
  FROM assessment_questions
  WHERE skill_id = ?
`).get(subject.id));

console.table(summary);
