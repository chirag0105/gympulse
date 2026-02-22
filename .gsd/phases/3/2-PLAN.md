---
phase: 3
plan: 2
wave: 1
---

# Plan 3.2: Workout Scheduling API

## Objective
Provide endpoints to schedule workouts for clients on specific calendar dates.

## Context
- server/src/models/ScheduledWorkout.js
- server/src/routes/schedules.js (to create)
- server/src/index.js

## Tasks

<task type="auto">
  <name>ScheduledWorkout API</name>
  <files>server/src/routes/schedules.js, server/src/index.js</files>
  <action>
    - Create `POST /api/schedules`: expects `{ clientId, workoutId, scheduledDate }`.
    - Validate PT owns the workout and is linked to the client (or super_admin).
    - `GET /api/schedules`: fetch schedules for a specific date range (`startDate`, `endDate`) and target `clientId` (if PT) or `req.user.id` (if Client).
    - Include full Workout and WorkoutExercise relationships so the client can display the payload.
    - Create `DELETE /api/schedules/:id` allowing a PT to un-assign a scheduled workout.
    - Mount `/api/schedules` in `index.js`.
  </action>
  <verify>node server/src/index.js</verify>
  <done>API successfully handles CRUD operations on the ScheduledWorkouts table, securely handling permissions.</done>
</task>

## Success Criteria
- [ ] PTs can schedule a workout for a specific client on a specific day.
- [ ] Both PT and Client can query scheduled workouts for a given week/date range.
