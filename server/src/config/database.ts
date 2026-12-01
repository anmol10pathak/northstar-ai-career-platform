
import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

// ==========================================
// DATABASE CONFIGURATION
// ==========================================

const databasePath =
  process.env.DATABASE_PATH || "./database/northstar.db";

const absolutePath = path.resolve(databasePath);

fs.mkdirSync(path.dirname(absolutePath), {
  recursive: true,
});

const db = new Database(absolutePath);

db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

// ==========================================
// DATABASE TABLES
// ==========================================

db.exec(`

  -- ========================================
  -- 1. USERS
  -- ========================================

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- ========================================
  -- 2. SKILLS / SUBJECTS
  -- ========================================

  CREATE TABLE IF NOT EXISTS skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    skill_name TEXT UNIQUE NOT NULL,
    category TEXT
  );

  -- ========================================
  -- 3. USER SKILLS
  -- ========================================

  CREATE TABLE IF NOT EXISTS user_skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    skill_id INTEGER NOT NULL,
    proficiency INTEGER DEFAULT 0
      CHECK(proficiency BETWEEN 0 AND 100),

    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(skill_id) REFERENCES skills(id),

    UNIQUE(user_id, skill_id)
  );

  -- ========================================
  -- 4. CAREER ROLES
  -- ========================================

  CREATE TABLE IF NOT EXISTS career_roles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    role_name TEXT UNIQUE NOT NULL,
    description TEXT
  );

  -- ========================================
  -- 5. ASSESSMENT ATTEMPTS
  -- ========================================

  CREATE TABLE IF NOT EXISTS attempts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    skill_id INTEGER NOT NULL,
    score REAL NOT NULL,
    total_questions INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(skill_id) REFERENCES skills(id)
  );

  -- ========================================
  -- 6. LEARNING PLANS
  -- ========================================

  CREATE TABLE IF NOT EXISTS learning_plans (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  -- ========================================
  -- 7. ASSESSMENT QUESTIONS
  -- ========================================

  CREATE TABLE IF NOT EXISTS assessment_questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    skill_id INTEGER NOT NULL,
    question_text TEXT NOT NULL,
    options_json TEXT NOT NULL,

    correct_option INTEGER NOT NULL
      CHECK(correct_option BETWEEN 0 AND 3),

    explanation TEXT,

    difficulty TEXT NOT NULL DEFAULT 'Easy'
      CHECK(difficulty IN ('Easy', 'Medium', 'Hard')),

    tags_json TEXT DEFAULT '[]',
    is_active INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(skill_id) REFERENCES skills(id)
  );

  -- ========================================
  -- 8. PROGRAMMING PROBLEMS
  -- ========================================

  CREATE TABLE IF NOT EXISTS programming_problems (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    skill_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    problem_statement TEXT NOT NULL,

    difficulty TEXT NOT NULL
      CHECK(difficulty IN ('Easy', 'Medium', 'Hard')),

    input_format TEXT,
    output_format TEXT,
    constraints_text TEXT,
    sample_input TEXT,
    sample_output TEXT,
    starter_code TEXT,
    test_cases_json TEXT NOT NULL DEFAULT '[]',
    solution_code TEXT,
    explanation TEXT,
    is_active INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(skill_id) REFERENCES skills(id)
  );

  -- ========================================
  -- 9. STUDY DOCUMENTS
  -- ========================================

  CREATE TABLE IF NOT EXISTS study_documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    user_id INTEGER NOT NULL,
    file_name TEXT NOT NULL,
    file_path TEXT NOT NULL,
    file_type TEXT NOT NULL DEFAULT 'pdf',
    file_size INTEGER NOT NULL DEFAULT 0,

    extracted_text TEXT,

    status TEXT NOT NULL DEFAULT 'uploaded'
      CHECK(status IN ('uploaded', 'processing', 'processed', 'failed')),

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(user_id) REFERENCES users(id)
      ON DELETE CASCADE
  );

  -- ========================================
  -- 10. DOCUMENT CHUNKS
  -- ========================================

  CREATE TABLE IF NOT EXISTS document_chunks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    document_id INTEGER NOT NULL,
    chunk_index INTEGER NOT NULL,
    chunk_text TEXT NOT NULL,
    page_number INTEGER,

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(document_id) REFERENCES study_documents(id)
      ON DELETE CASCADE,

    UNIQUE(document_id, chunk_index)
  );

  -- ========================================
  -- 11. INDEXES
  -- ========================================

  CREATE INDEX IF NOT EXISTS idx_questions_skill
  ON assessment_questions(skill_id);

  CREATE INDEX IF NOT EXISTS idx_questions_difficulty
  ON assessment_questions(difficulty);

  CREATE INDEX IF NOT EXISTS idx_attempts_user
  ON attempts(user_id);

  CREATE INDEX IF NOT EXISTS idx_attempts_skill
  ON attempts(skill_id);

  CREATE INDEX IF NOT EXISTS idx_programming_problems_skill
  ON programming_problems(skill_id);

  CREATE INDEX IF NOT EXISTS idx_programming_problems_difficulty
  ON programming_problems(difficulty);

  CREATE INDEX IF NOT EXISTS idx_study_documents_user
  ON study_documents(user_id);

  CREATE INDEX IF NOT EXISTS idx_document_chunks_document
  ON document_chunks(document_id);

`);

export default db;
