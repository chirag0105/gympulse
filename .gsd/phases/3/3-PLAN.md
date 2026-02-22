---
phase: 3
plan: 3
wave: 2
---

# Plan 3.3: Weekly Calendar View

## Objective
Implement a shared UI for visualizing an interactive weekly calendar with scheduled workouts.

## Context
- client/src/services/api.js
- client/src/components/calendar/WeeklyCalendar.jsx (to create)
- client/src/pages/ClientDashboard.jsx (to update)
- client/src/pages/PtDashboard.jsx (to update)

## Tasks

<task type="auto">
  <name>Schedules API Binding</name>
  <files>client/src/services/api.js</files>
  <action>
    - Add `getSchedules({ startDate, endDate, clientId })`, `scheduleWorkout(payload)`, and `deleteSchedule(id)`.
  </action>
  <verify>npm run build --prefix client</verify>
  <done>Bindings for scheduling are integrated into the React app.</done>
</task>

<task type="auto">
  <name>Weekly Calendar Component</name>
  <files>client/src/components/calendar/WeeklyCalendar.jsx, client/src/pages/ClientDashboard.jsx, client/src/pages/PtDashboard.jsx</files>
  <action>
    - Create an interactive `<WeeklyCalendar>` component to display 7 days (e.g. Mon-Sun).
    - It should maintain its own week-offset state allowing scrolling to past/future weeks.
    - Display scheduled workouts mapped to their respective dates inside the week view.
    - If `role === 'pt'`, allow clicking an empty slot to open a "Schedule Workout" modal.
    - Inject `<WeeklyCalendar>` into `ClientDashboard.jsx`.
    - For `PtDashboard.jsx`, place it inside the Client details view (when a specific client is selected).
  </action>
  <verify>npm run build --prefix client</verify>
  <done>User can navigate a reliable 7-day view and see scheduled workout blocks.</done>
</task>

## Success Criteria
- [ ] Dynamic weekly calendar accurately maps Date objects to grid slots.
- [ ] Previous/Next buttons allow limitless navigation through weeks.
- [ ] PT can assign a Workout directly onto a Client's calendar slot.
