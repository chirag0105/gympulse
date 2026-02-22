---
phase: 2
plan: 3
wave: 3
---

# Plan 2.3: Workout API Builder

## Objective
Empower PTs to create and save multi-exercise workouts in the database.

## Context
- server/src/models/Workout.js
- server/src/models/WorkoutExercise.js
- server/src/routes/workouts.js (to create)

## Tasks

<task type="auto">
  <name>Workout API CRUD Endpoints</name>
  <files>server/src/routes/workouts.js, server/src/index.js</files>
  <action>
    - Implement `POST /api/workouts` expecting `{ name, description, exercises: [...] }`.
    - Validate that `req.user.role === 'pt'` or `super_admin`.
    - Use `sequelize.transaction` to create the `Workout` and bulk-create the `WorkoutExercise` children based on order index.
    - Implement `GET /api/workouts` (list for a PT) and `GET /api/workouts/:id` (details with joined exercises).
    - Mount `/api/workouts` in `index.js`.
  </action>
  <verify>node server/src/index.js</verify>
  <done>The endpoints correctly validate auth and persist complex Workout structures into MySQL.</done>
</task>

<task type="auto">
  <name>Workout API Edit/Delete Endpoints</name>
  <files>server/src/routes/workouts.js</files>
  <action>
    - Implement `PUT /api/workouts/:id` and `DELETE /api/workouts/:id`.
    - PUT should handle updating name/description, deleting old `workout_exercises`, and inserting the new list inside a transaction.
    - Restrict access to the PT who created the workout (check `ptId`).
  </action>
  <verify>node server/src/index.js</verify>
  <done>PTs can update and delete their own workouts.</done>
</task>

## Success Criteria
- [ ] PT can create a workout with ordered exercises.
- [ ] Workouts and related WorkoutExercises are fully transactional avoiding partial data.
