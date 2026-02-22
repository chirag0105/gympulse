---
phase: 2
plan: 4
wave: 4
---

# Plan 2.4: Workout Builder Frontend

## Objective
Build the graphical interface for PTs to assemble workouts using drag-and-drop or ordering tools.

## Context
- client/src/services/api.js
- client/src/pages/WorkoutBuilder.jsx (to create)
- client/src/App.jsx

## Tasks

<task type="auto">
  <name>Workout API Methods in Client</name>
  <files>client/src/services/api.js</files>
  <action>
    - Add `createWorkout`, `updateWorkout`, `deleteWorkout`, `getWorkouts`, `getWorkoutById` methods to `api.js`.
  </action>
  <verify>npm run build --prefix client</verify>
  <done>Client API bindings match the backend endpoints.</done>
</task>

<task type="auto">
  <name>Workout Builder UI</name>
  <files>client/src/pages/WorkoutBuilder.jsx, client/src/App.jsx</files>
  <action>
    - Create a complex stateful form `WorkoutBuilder` to define workout properties.
    - Implement an "Add Exercise" modal or selector inside this page using a compact version of the exercise list.
    - Provide fields per exercise for Sets, Reps, Weight, RPE, RestSeconds, and Notes.
    - Display current exercises in an ordered list with "Remove" and "Move Up/Down" buttons.
    - Add route `/pt/workouts/new` and `/pt/workouts/:id/edit`.
  </action>
  <verify>npm run build --prefix client</verify>
  <done>PT user can construct a full valid workout payload and route functions properly.</done>
</task>

## Success Criteria
- [ ] UI allows searching the exercise library and adding selected exercises to a workout.
- [ ] Exercise parameters (reps, sets) can be dynamically adjusted.
- [ ] Save triggers the backend endpoint successfully.
