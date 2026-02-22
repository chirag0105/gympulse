---
phase: 4
plan: 4
wave: 3
---

# Plan 4.4: Progress Dashboard (Charts)

## Objective
Visualize historical changes in physical metrics and exercise volume using line charts.

## Context
- client/package.json
- client/src/pages/ProgressTracking.jsx
- client/src/components/charts/LineChart.jsx (to create)
- client/src/pages/ClientDashboard.jsx 

## Tasks

<task type="auto">
  <name>Install Recharts</name>
  <files>client/package.json</files>
  <action>
    - Install `recharts` into the `client` directory (using `--prefix client` or navigating in).
  </action>
  <verify>npm run build --prefix client</verify>
  <done>`recharts` is safely registered and compiled.</done>
</task>

<task type="auto">
  <name>Charts Integration</name>
  <files>client/src/components/charts/LineChart.jsx, client/src/pages/ProgressTracking.jsx</files>
  <action>
    - Build a reusable `<ProgressChart>` wrapping `recharts` primitives (`LineChart`, `XAxis`, `YAxis`, `CartesianGrid`, `Tooltip`, `Legend`, `Line`) adapting to a generic `{ data, dataKeyX, dataKeyY, color }` prop structure with responsive containers.
    - Inside `ProgressTracking.jsx`, introduce a new "Charts" section alongside the list.
    - Create a chart mapping fetched `measurements` plotting `weight` vs `measuredAt`.
    - Fetch and plot the `WorkoutLog` total volume logic into a separate chart (or use the newly created `getExerciseHistory` to chart a specific routine like Squats or general aggregated volumes).
    - Expose this whole component inside the `PtDashboard` client detail view.
  </action>
  <verify>npm run build --prefix client</verify>
  <done>Clients and PTs can view visually appealing responsive trackers for weight and workout performances over time.</done>
</task>

## Success Criteria
- [ ] At least one `recharts` LineChart visually maps tabular metrics to a graph.
- [ ] Measurements list directly impacts the drawn charts.
