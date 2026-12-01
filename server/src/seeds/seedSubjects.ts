
import db from "../config/database.js";
import { subjects } from "./subjects.js";

const insertSubject = db.prepare(`
  INSERT INTO skills (skill_name, category)
  VALUES (?, ?)
  ON CONFLICT(skill_name) DO UPDATE SET
    category = excluded.category
`);

const seedSubjects = db.transaction(() => {
  for (const subject of subjects) {
    insertSubject.run(subject.name, subject.category);
  }
});

seedSubjects();

console.log(`Successfully seeded ${subjects.length} subjects.`);

const savedSubjects = db.prepare(`
  SELECT id, skill_name, category
  FROM skills
  ORDER BY id
`).all();

console.table(savedSubjects);
