# Northstar architecture (Phase 1)

```text
Browser
  |
  v
React + TypeScript + Vite (localhost:5173)
  |
  | HTTP / JSON
  v
Express + TypeScript (localhost:5000)
  |
  v
SQLite (server/database/northstar.db)

Future:
Express API <-> Python AI service <-> RAG / ML models
```

Phase 1 provides the local project foundation, a landing page, a backend health endpoint, and initial SQLite tables. Authentication, career matching, adaptive learning, and AI tutoring are future development phases.
