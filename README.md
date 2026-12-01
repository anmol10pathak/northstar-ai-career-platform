# Northstar AI Career Learning Platform

A local-first starter project for an AI-powered career learning platform.

## Requirements
- Node.js 20+ and npm
- Python 3.10+ (reserved for the optional AI service)
- VS Code (recommended)

## Project structure
- `client/`: React + TypeScript + Vite frontend
- `server/`: Express + TypeScript backend
- `ai-engine/`: placeholder for future Python AI/RAG services
- `docs/`: project documentation

## 1. Install frontend dependencies
Open a terminal in the project root:

```powershell
cd client
npm install
```

## 2. Install backend dependencies
Open a second terminal in the project root:

```powershell
cd server
npm install
```

## 3. Configure environment
Copy `server/.env.example` to `server/.env`.
The defaults work for local development. Change `JWT_SECRET` to a long random value before adding authentication.

## 4. Start the backend
```powershell
cd server
npm run dev
```
Backend: http://localhost:5000  
Health check: http://localhost:5000/api/health

## 5. Start the frontend
In another terminal:
```powershell
cd client
npm run dev
```
Frontend: http://localhost:5173

## 6. Verify
- Open `http://localhost:5173` and confirm the Northstar landing page appears.
- Open `http://localhost:5000/api/health` and confirm `"database": "Connected"`.
- The SQLite database is created automatically at `server/database/northstar.db`.

## Useful checks
```powershell
# In server/
npm run typecheck

# In client/
npm run build
```

This ZIP intentionally excludes `node_modules`, local `.env` secrets, and generated database files. Install dependencies with `npm install` after extracting.
