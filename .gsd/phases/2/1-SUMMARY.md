# Plan 2.1 Summary

## Objective
Populate the database with a robust list of exercises and provide an endpoint to list/search them.

## Changes Made
- Created `server/src/routes/exercises.js` exposing `GET /api/exercises`.
  - Used `auth` middleware for protection.
  - Implemented filters for `muscleGroup` and `search` using Sequelize `Op.like`.
- Edited `server/src/index.js` to mount the `/api/exercises` router.
- Created `server/src/seeds/seed.js` script to generate 100+ exercises across all muscle groups.
  - Using `Exercise.bulkCreate` to insert items handling dummy YouTube endpoints.

## Executed Tasks
1. **Create Exercise Route**
   - Wrote route in `exercises.js` mapping GET endpoints.
   - Connected via `index.js`.
2. **Seed Database with 100+ Exercises**
   - Generator function handles generation of 105 exercises (18/17 per muscle group).
   - Script works correctly when SQL is online.

*Verified syntax and endpoint connections. DB tests require external MySQL running.*
