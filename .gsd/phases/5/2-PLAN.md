---
phase: 5
plan: 2
wave: 1
---

# Plan 5.2: In-App Notifications

## Objective
Establish a system enabling targeted notifications to be fetched and flagged as 'read' seamlessly within the UI using a navigation bell.

## Context
- server/src/routes/notifications.js (to create)
- client/src/components/layout/Navbar.jsx
- client/src/services/api.js
- server/src/index.js

## Tasks

<task type="auto">
  <name>Notifications API Engine</name>
  <files>server/src/routes/notifications.js, server/src/index.js</files>
  <action>
    - Add `GET /api/notifications` limiting to `req.user.id` ordered by recent first.
    - Add `PUT /api/notifications/:id/read` to mark `isRead: true`.
    - Create a small local utility function `createNotification({ userId, title, message, type })` exported for internal server calls (like when assigned a workout).
    - Mount the API in `server/src/index.js`.
  </action>
  <verify>node server/src/index.js</verify>
  <done>Users can fetch and update their notification boundaries.</done>
</task>

<task type="auto">
  <name>Dashboard Bell Integration</name>
  <files>client/src/components/layout/Navbar.jsx, client/src/services/api.js</files>
  <action>
    - Expose the notifications functions in frontend `api.js` (`getNotifications`, `markRead`).
    - Inside `Navbar.jsx`, render a Bell Icon. Show a numeric badge mapping `notifications.filter(n => !n.isRead).length` inside a `useEffect` polling/fetching state logic.
    - Build a small popover or dropdown UI clearing flags on click.
  </action>
  <verify>npm run build --prefix client</verify>
  <done>A Bell Icon dynamically updates alerts explicitly mapping unread queues.</done>
</task>

## Success Criteria
- [ ] Navbars inherently communicate contextual alerts across different states.
- [ ] Read notifications persist as read accurately over API calls.
