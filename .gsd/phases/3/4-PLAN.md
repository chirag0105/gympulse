---
phase: 3
plan: 4
wave: 3
---

# Plan 3.4: Workout Execution & Post-summary

## Objective
Allow clients to actively start, log performance, and complete a scheduled workout, culminating in a fun summary.

## Context
- server/src/routes/workoutLogs.js (to create)
- server/src/index.js
- client/src/pages/ActiveWorkout.jsx (to create)
- client/src/App.jsx

## Tasks

<task type="auto">
  <name>Workout Logs API</name>
  <files>server/src/routes/workoutLogs.js, server/src/index.js, client/src/services/api.js</files>
  <action>
    - Backend `POST /api/logs/start`: Expects `{ scheduledWorkoutId }`. Creates a `WorkoutLog`, populates default `ExerciseLog` children based on the `WorkoutExercise` blueprint, and marks `ScheduledWorkout.status` = `in_progress`.
    - Backend `PUT /api/logs/:logId/exercise/:exerciseLogId`: Update reps, weight, and `isCompleted` for a specific set.
    - Backend `PUT /api/logs/:logId/finish`: Mark `completedAt`, calculates `totalWeightLifted` and `durationSeconds`, marks `ScheduledWorkout.status` = `completed`, and returns the summary stats.
    - Bind routes to client in `api.js`.
  </action>
  <verify>node server/src/index.js</verify>
  <done>API efficiently logs active workout actions without breaking constraints.</done>
</task>

<task type="auto">
  <name>Active Workout Session UI</name>
  <files>client/src/pages/ActiveWorkout.jsx, client/src/App.jsx</files>
  <action>
    - Route `/workouts/:scheduledId/start` for client role.
    - Build a focused execution view: features a prominent active Timer (duration so far).
    - Lists exercises and sets sequentially with inline checkboxes and input overrides for Actual Weight/Reps.
    - "Finish Session" button POSTs completion.
    - Render a "Post-Workout Summary Modal" showing total duration mapped as a fun fact (e.g. "You lifted X kg total!").
  </action>
  <verify>npm run build --prefix client</verify>
  <done>Client can successfully execute and complete a workout in an immersive view.</done>
</task>

## Success Criteria
- [ ] Client can transition a scheduled workout into an active session.
- [ ] Individual sets can be ticked off with custom inputs mapped back to standard ExerciseLog records.
- [ ] Finalising produces a modal summary showcasing duration and sum(weight*reps).
