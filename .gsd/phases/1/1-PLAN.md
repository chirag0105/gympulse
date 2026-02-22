---
phase: 1
plan: 1
wave: 1
---

# Plan 1.1: Project Scaffolding & Monorepo

## Objective
Set up the complete monorepo structure with a React + Vite frontend and Express.js backend. Both apps should build and run independently during development and as a single unit for production deployment.

## Context
- .gsd/SPEC.md (Architecture section — monorepo structure)
- .gsd/DECISIONS.md (ADR-005 — monorepo with single deployment)

## Tasks

<task type="auto">
  <name>Initialize React + Vite frontend</name>
  <files>
    client/package.json
    client/vite.config.js
    client/index.html
    client/src/main.jsx
    client/src/App.jsx
    client/src/App.css
    client/.env.example
  </files>
  <action>
    1. Run `npx -y create-vite@latest client -- --template react` from project root
    2. Configure vite.config.js with:
       - API proxy: `/api` → `http://localhost:5000` (dev server proxy to Express)
       - Build output: `../server/public` (so Express can serve it in production)
    3. Clean up default Vite boilerplate (remove default styles, logo references)
    4. Create .env.example with `VITE_API_URL=http://localhost:5000/api`
    5. Install React Router: `npm install react-router-dom`
    - Do NOT add any components yet (Plan 1.4 handles that)
    - Do NOT add any pages yet (Plan 1.5 handles that)
  </action>
  <verify>cd client && npm run build — should complete without errors</verify>
  <done>client/ directory exists with React + Vite, builds successfully, proxy configured</done>
</task>

<task type="auto">
  <name>Initialize Express.js backend</name>
  <files>
    server/package.json
    server/src/index.js
    server/src/config/database.js
    server/src/config/env.js
    server/src/middleware/errorHandler.js
    server/src/middleware/notFound.js
    server/.env.example
  </files>
  <action>
    1. Create server/ directory and initialize with `npm init -y`
    2. Install dependencies:
       - express, cors, helmet, morgan, dotenv
       - sequelize, mysql2
       - bcryptjs, jsonwebtoken
       - express-validator
    3. Create server/src/index.js:
       - Express app with JSON body parser, CORS, Helmet, Morgan logging
       - API routes mounted at `/api`
       - In production: serve static files from `server/public/` (React build output)
       - Health check endpoint: GET /api/health → { status: 'ok', timestamp }
       - Error handling middleware (errorHandler, notFound)
       - Listen on PORT from env (default 5000)
    4. Create server/src/config/env.js:
       - Load dotenv, export all env vars with defaults
       - DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD
       - JWT_SECRET, JWT_EXPIRES_IN (default '7d')
       - PORT (default 5000), NODE_ENV (default 'development')
    5. Create server/src/config/database.js:
       - Sequelize instance configured from env vars
       - Connection test function
    6. Create .env.example with all required env vars documented
    - Do NOT create models yet (Plan 1.2 handles that)
    - Do NOT create auth routes yet (Plan 1.3 handles that)
  </action>
  <verify>cd server && node -e "require('./src/index.js')" — should start without crash (or use npm start)</verify>
  <done>server/ directory exists with Express app, health endpoint works, Sequelize configured</done>
</task>

<task type="auto">
  <name>Create root monorepo scripts</name>
  <files>
    package.json
    .gitignore
    .env.example
    README.md
  </files>
  <action>
    1. Create root package.json with scripts:
       - "dev:client": "cd client && npm run dev"
       - "dev:server": "cd server && npm run dev"
       - "dev": "concurrently \"npm run dev:client\" \"npm run dev:server\""
       - "build": "cd client && npm run build"
       - "start": "cd server && node src/index.js"
       - "install:all": "cd client && npm install && cd ../server && npm install"
    2. Install concurrently at root: `npm install -D concurrently`
    3. Add nodemon to server: `cd server && npm install -D nodemon`
    4. Add server dev script: "dev": "nodemon src/index.js"
    5. Create comprehensive .gitignore:
       - node_modules/, .env, dist/, server/public/ (build output)
       - OS files (.DS_Store, Thumbs.db)
    6. Create README.md with:
       - Project name (GymPulse), brief description
       - Setup instructions (npm run install:all, configure .env, npm run dev)
       - Tech stack summary
    - Do NOT include deployment docs yet (Phase 5)
  </action>
  <verify>npm run install:all — should install both client and server deps</verify>
  <done>Root package.json exists, both apps can be started with `npm run dev`, .gitignore covers all needed patterns</done>
</task>

## Success Criteria
- [ ] `client/` directory with React + Vite, builds without errors
- [ ] `server/` directory with Express, starts and responds to GET /api/health
- [ ] Vite dev proxy forwards /api requests to Express
- [ ] `npm run dev` starts both client and server concurrently
- [ ] .gitignore covers node_modules, .env, build output
