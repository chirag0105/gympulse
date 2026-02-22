---
phase: 2
plan: 1
wave: 1
---

# Plan 2.1: Exercise Seeder & API

## Objective
Populate the database with a robust list of exercises and provide an endpoint to list/search them.

## Context
- .gsd/SPEC.md
- server/src/models/Exercise.js
- server/src/seeds/seed.js (needs update)
- server/src/routes/exercises.js (to create)

## Tasks

<task type="auto">
  <name>Create Exercise Route</name>
  <files>server/src/routes/exercises.js, server/src/index.js</files>
  <action>
    - Ensure `server/src/routes/exercises.js` exposes a `GET /` endpoint using Sequelize to fetch multiple exercises.
    - Support query parameters: `muscleGroup` (exact match) and `search` (fuzzy match on name or description).
    - Protect this endpoint with auth middleware.
    - Mount it at `/api/exercises` in `server/src/index.js`.
  </action>
  <verify>curl or similar command to test /api/exercises after seeding</verify>
  <done>Endpoint returns 200 JSON array of exercises with matching filters.</done>
</task>

<task type="auto">
  <name>Seed Database with 100+ Exercises</name>
  <files>server/src/seeds/exercises.json, server/src/seeds/seed.js</files>
  <action>
    - Create a JSON file or generator script with at least 100 exercises spanning all valid `muscleGroup` enums.
    - Must include mock or real YouTube URLs, descriptions, and equipment.
    - Update the main seed script (`server/src/seeds/seed.js`) to `bulkCreate` these exercises on initialization.
  </action>
  <verify>node server/src/seeds/seed.js or npm run seed</verify>
  <done>100+ records successfully inserted into the `exercises` table.</done>
</task>

## Success Criteria
- [ ] Database contains at least 100 exercises.
- [ ] Backend endpoint can filter exercises by muscleGroup and search.
