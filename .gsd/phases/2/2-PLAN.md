---
phase: 2
plan: 2
wave: 2
---

# Plan 2.2: Exercise Library Frontend

## Objective
Provide trainers and clients with a UI to browse, search, and view exercises with YouTube embeds.

## Context
- .gsd/SPEC.md
- client/src/services/api.js
- client/src/pages/PTDashboard.jsx
- client/src/components/exercises/ExerciseCard.jsx (to create)
- client/src/pages/ExerciseLibrary.jsx (to create)

## Tasks

<task type="auto">
  <name>Exercise API Client & UI Components</name>
  <files>client/src/services/api.js, client/src/components/exercises/ExerciseCard.jsx</files>
  <action>
    - Export `getExercises(filters)` function in `api.js`.
    - Build `ExerciseCard` component displaying exercise info, muscle group badge, and conditionally an iframe or thumbnail for `youtubeUrl`.
  </action>
  <verify>npm run build --prefix client</verify>
  <done>Re-usable ExerciseCard is created and functional.</done>
</task>

<task type="auto">
  <name>Exercise Library Page</name>
  <files>client/src/pages/ExerciseLibrary.jsx, client/src/App.jsx</files>
  <action>
    - Create `ExerciseLibrary.jsx` featuring search input, muscle group dropdown filters.
    - Fetch and render a grid of `ExerciseCard` items inside this page.
    - Add it as a route in `App.jsx` (e.g. `/exercises`), accessible to both PT and Client.
  </action>
  <verify>npm run build --prefix client</verify>
  <done>User can navigate to /exercises, filter/search and see results.</done>
</task>

## Success Criteria
- [ ] Exercises can be visually browsed in a responsive grid.
- [ ] Search and filter queries successfully update the displayed list.
- [ ] Embedded videos load successfully.
