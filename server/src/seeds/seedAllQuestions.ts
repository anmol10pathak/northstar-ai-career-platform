
import db from "../config/database.js";
import {
  softwareEngineeringQuestions,
  dataAnalyticsQuestions,
  machineLearningQuestions,
  artificialIntelligenceQuestions,
  cybersecurityQuestions,
  uiuxQuestions,
  frontendDevelopmentQuestions
} from "./advancedQuestions.js";
import {
  dsaQuestions,
  dbmsQuestions,
  osQuestions,
  computerNetworksQuestions
} from "./computerScienceQuestions.js";
import {
  htmlQuestions,
  cssQuestions,
  reactQuestions,
  nodeQuestions
} from "./webQuestions.js";
import {
  javaQuestions,
  cQuestions,
  cppQuestions,
  javascriptQuestions
} from "./programmingQuestions.js";
import { subjects } from "./subjects.js";
import {
  pythonQuestions,
  type QuestionSeed
} from "./pythonQuestions.js";

// Add each completed subject batch here.
// We will add the remaining 19 datasets as they are authored.

const questionBank: Record<string, QuestionSeed[]> = {
  "Python Programming": pythonQuestions,
  "Java Programming": javaQuestions,
  "C Programming": cQuestions,
  "C++ Programming": cppQuestions,
  "JavaScript": javascriptQuestions,

  "HTML": htmlQuestions,
  "CSS": cssQuestions,
  "React.js": reactQuestions,
  "Node.js": nodeQuestions,
  "Data Structures & Algorithms": dsaQuestions,
"Database Management Systems": dbmsQuestions,
"Operating Systems": osQuestions,
"Computer Networks": computerNetworksQuestions,
"Software Engineering": softwareEngineeringQuestions,
"Data Analytics": dataAnalyticsQuestions,
"Machine Learning": machineLearningQuestions,
"Artificial Intelligence": artificialIntelligenceQuestions,
"Cybersecurity": cybersecurityQuestions,
"UI/UX Design": uiuxQuestions,
"Frontend Development": frontendDevelopmentQuestions,
};


// Prepare database statements
const insertSubject = db.prepare(`
  INSERT INTO skills (skill_name, category)
  VALUES (?, ?)
  ON CONFLICT(skill_name) DO UPDATE SET
    category = excluded.category
`);

const getSubject = db.prepare(`
  SELECT id FROM skills WHERE skill_name = ?
`);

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

const getQuestionCount = db.prepare(`
  SELECT COUNT(*) AS total
  FROM assessment_questions
  WHERE skill_id = ?
`);

const getDifficultySummary = db.prepare(`
  SELECT difficulty, COUNT(*) AS total
  FROM assessment_questions
  WHERE skill_id = ?
  GROUP BY difficulty
  ORDER BY difficulty
`);

// Validate question data before inserting
function validateQuestion(
  question: QuestionSeed,
  subjectName: string
): void {
  if (!question.question.trim()) {
    throw new Error(`Empty question found in ${subjectName}`);
  }

  if (question.options.length !== 4) {
    throw new Error(
      `Question must have exactly 4 options: ${question.question}`
    );
  }

  if (
    !Number.isInteger(question.answer) ||
    question.answer < 0 ||
    question.answer > 3
  ) {
    throw new Error(
      `Invalid answer index in: ${question.question}`
    );
  }

  if (!question.explanation.trim()) {
    throw new Error(
      `Missing explanation in: ${question.question}`
    );
  }

  if (!["Easy", "Medium", "Hard"].includes(question.difficulty)) {
    throw new Error(
      `Invalid difficulty in: ${question.question}`
    );
  }
}

// Seed everything in one transaction
const seedAll = db.transaction(() => {
  let totalInserted = 0;

  // 1. Seed all 20 subjects
  for (const subject of subjects) {
    insertSubject.run(subject.name, subject.category);
  }

  // 2. Insert questions for each available batch
  for (const [subjectName, questions] of Object.entries(questionBank)) {
    const subject = getSubject.get(subjectName) as
      | { id: number }
      | undefined;

    if (!subject) {
      throw new Error(
        `Subject not found in skills table: ${subjectName}`
      );
    }

    // Prevent duplicate questions inside the same batch
    const seen = new Set<string>();

    let insertedForSubject = 0;

    for (const question of questions) {
      validateQuestion(question, subjectName);

      const normalizedQuestion = question.question
        .trim()
        .toLowerCase();

      if (seen.has(normalizedQuestion)) {
        throw new Error(
          `Duplicate question inside ${subjectName}: ${question.question}`
        );
      }

      seen.add(normalizedQuestion);

      const result = insertQuestion.run(
        subject.id,
        question.question.trim(),
        JSON.stringify(question.options),
        question.answer,
        question.explanation,
        question.difficulty,
        JSON.stringify(question.tags),
        subject.id,
        question.question.trim()
      );

      insertedForSubject += result.changes;
    }

    totalInserted += insertedForSubject;

    console.log(
      `${subjectName}: ${insertedForSubject} new questions`
    );
  }

  return totalInserted;
});

// Execute seeding
try {
  const inserted = seedAll();

  console.log("\n================================");
  console.log("NORTHSTAR QUESTION BANK REPORT");
  console.log("================================");

  console.log("Subjects registered:", subjects.length);
  console.log("New questions inserted:", inserted);

  let totalQuestions = 0;
  let completedSubjects = 0;

  for (const subject of subjects) {
    const savedSubject = getSubject.get(subject.name) as
      | { id: number }
      | undefined;

    if (!savedSubject) continue;

    const result = getQuestionCount.get(savedSubject.id) as {
      total: number;
    };

    totalQuestions += result.total;

    if (result.total >= 40) {
      completedSubjects++;
    }

    console.log(
      `${subject.name}: ${result.total}/40 questions`
    );
  }

  console.log("\nTotal questions in all subjects:", totalQuestions);
  console.log("Subjects with at least 40 questions:", completedSubjects);
  console.log("Target questions: 800");
  console.log("Remaining questions:", Math.max(0, 800 - totalQuestions));

  const pythonSubject = getSubject.get("Python Programming") as
    | { id: number }
    | undefined;

  if (pythonSubject) {
    console.log("\nPython difficulty breakdown:");
    console.table(
      getDifficultySummary.all(pythonSubject.id)
    );
  }

  console.log("\nMaster seeding completed successfully.");

} catch (error) {
  console.error("\nQuestion bank seeding failed:");
  console.error(error);
  process.exitCode = 1;
}
