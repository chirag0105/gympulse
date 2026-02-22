---
phase: 4
plan: 1
wave: 1
---

# Plan 4.1: Body Measurements API

## Objective
Establish the backend API to record, retrieve, and delete body measurements (weight, chest, waist, etc.).

## Context
- server/src/models/BodyMeasurement.js
- server/src/routes/measurements.js (to create)
- server/src/index.js

## Tasks

<task type="auto">
  <name>Measurements Endpoints</name>
  <files>server/src/routes/measurements.js, server/src/index.js</files>
  <action>
    - Create `POST /api/measurements` allowing a client to log their measurements along with a `measuredAt` date.
    - Create `GET /api/measurements` allowing a client to view their history, or a PT to view their linked client's history (expecting a `?clientId=` query parameter). Order by `measuredAt` DESC.
    - Create `DELETE /api/measurements/:id` allowing a client to delete their own record.
    - Mount `/api/measurements` to the Express server in `index.js`.
  </action>
  <verify>node server/src/index.js</verify>
  <done>Measurements CRUD operations are secured and functional.</done>
</task>

## Success Criteria
- [ ] Clients can upload new measurements for specific dates.
- [ ] PTs can securely fetch measurements for their active clients.
