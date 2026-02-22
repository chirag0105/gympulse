---
phase: 4
plan: 3
wave: 2
---

# Plan 4.3: Body Measurements UI & Photos Placeholder

## Objective
Provide the client-facing UI to log and visualize body metrics over time, alongside the "Coming Soon" progress photos placeholder.

## Context
- client/src/pages/ProgressTracking.jsx (to create)
- client/src/App.jsx
- client/src/components/ui/index.js

## Tasks

<task type="auto">
  <name>Progress Tracking Page Frame</name>
  <files>client/src/pages/ProgressTracking.jsx, client/src/App.jsx</files>
  <action>
    - Build `ProgressTracking.jsx` leveraging internal tabs or sections for "Measurements" and "Photos".
    - Under "Photos", render a stylized "Coming Soon" placeholder card containing aesthetic locking/camera graphics.
    - Add route `/progress` in `App.jsx` available to `['client', 'pt']`.
  </action>
  <verify>npm run build --prefix client</verify>
  <done>The Progress route dynamically splits into structural segments including the photos lock.</done>
</task>

<task type="auto">
  <name>Measurements Form and Table</name>
  <files>client/src/pages/ProgressTracking.jsx</files>
  <action>
    - Build an input form to POST physical measurements (`measuredAt`, `weight`, `chest`, `waist`, `arms`, `thighs`, etc.).
    - Render a simple Table listing historical measurement records fetched via `getMeasurements`.
    - Provide a delete button for entries.
    - If `role === 'pt'`, make the form read-only (or hide it) and exclusively show the table linked to the `clientId`.
  </action>
  <verify>npm run build --prefix client</verify>
  <done>Clients can input and track tabular physical measurements.</done>
</task>

## Success Criteria
- [ ] An active interface tracks data securely relying on existing model paradigms.
- [ ] Placeholder satisfies specific constraint requirements from the roadmap.
