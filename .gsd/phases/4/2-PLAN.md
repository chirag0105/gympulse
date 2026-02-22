---
phase: 4
plan: 2
wave: 1
---

# Plan 4.2: Exercise Log History API

## Objective
Provide an endpoint that returns a client's historical performance on specific exercises to track progression.

## Context
- server/src/routes/workoutLogs.js
- server/src/models/ExerciseLog.js
- server/src/models/WorkoutLog.js

## Tasks

<task type="auto">
  <name>Exercise History Endpoint</name>
  <files>server/src/routes/workoutLogs.js</files>
  <action>
    - Ensure `WorkoutLog` and `ExerciseLog` models are joined correctly.
    - Add `GET /api/logs/history/exercise/:exerciseId`.
    - It should query all `ExerciseLog` instances for the specified `exerciseId` tied to completed `WorkoutLog`s for the requesting client.
    - Include PT access using `?clientId=` query parameter (validating pt-client link).
    - Return an array of logs including `repsCompleted`, `weightUsed`, and the `WorkoutLog.completedAt` date, ordered chronologically.
  </action>
  <verify>node server/src/index.js</verify>
  <done>API successfully serves historical exercise performance data.</done>
</task>

<task type="auto">
  <name>API Service Binding</name>
  <files>client/src/services/api.js</files>
  <action>
    - Export `getMeasurements(clientId?)`, `addMeasurement(payload)`, and `deleteMeasurement(id)` API wrappers.
    - Export `getExerciseHistory(exerciseId, clientId?)` API wrapper.
  </action>
  <verify>npm run build --prefix client</verify>
  <done>Frontend API services are updated to expose the new measurements and history endpoints.</done>
</task>

## Success Criteria
- [ ] Real-time historical exercise data can be pulled by exercise ID.
- [ ] Frontend API bindings accurately map to the new routes.
