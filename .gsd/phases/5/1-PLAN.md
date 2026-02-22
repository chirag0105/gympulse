---
phase: 5
plan: 1
wave: 1
---

# Plan 5.1: Super Admin API & Dashboard

## Objective
Provide the Super Admin with a dedicated dashboard to view, manage, and toggle status for PTs, Clients, and Exercises in the system.

## Context
- server/src/routes/admin.js (to create)
- client/src/pages/AdminDashboard.jsx (to create)
- server/src/index.js
- client/src/App.jsx

## Tasks

<task type="auto">
  <name>Admin APIs</name>
  <files>server/src/routes/admin.js, server/src/index.js</files>
  <action>
    - Create `GET /api/admin/users`: Returns all users (PTs and Clients) with stats (linked clients/programs) behind `roleGuard(['super_admin'])`.
    - Create `PUT /api/admin/users/:id/toggle-status`: Toggles `isActive` mapping.
    - Mount `/api/admin` onto the express `app` securely.
  </action>
  <verify>node server/src/index.js</verify>
  <done>Express securely surfaces all relevant users exclusively to super_admin requests.</done>
</task>

<task type="auto">
  <name>Admin UI Panel</name>
  <files>client/src/pages/AdminDashboard.jsx</files>
  <action>
    - Build a tabular dashboard summarizing user lists fetched against the `/api/admin/users` endpoints.
    - Offer actions inside the table to toggle user activity directly updating state.
    - Use `Card` and standard Layout components to organize cleanly into a dedicated view.
  </action>
  <verify>npm run build --prefix client</verify>
  <done>Super Admins can access and control the ecosystem accurately via UI bindings.</done>
</task>

## Success Criteria
- [ ] Super Admins can fetch all registered Users (preventing lockouts).
- [ ] Users can be toggled inactive and prevented from executing normal flows.
