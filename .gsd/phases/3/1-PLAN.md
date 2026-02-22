---
phase: 3
plan: 1
wave: 1
---

# Plan 3.1: PT Client Management API & UI

## Objective
Enable Personal Trainers to invite, list, and remove clients, up to a maximum of 5.

## Context
- .gsd/SPEC.md
- server/src/models/PtClient.js
- server/src/models/User.js
- server/src/routes/ptClients.js (to create)
- client/src/pages/PtDashboard.jsx (to update)

## Tasks

<task type="auto">
  <name>Client Management API</name>
  <files>server/src/routes/ptClients.js, server/src/index.js</files>
  <action>
    - Create `POST /api/pt-clients/invite` validating PT role.
    - Validate that PT does not exceed 5 clients (active + invited).
    - Insert into `PtClient` with `clientEmail` and `status: 'invited'`.
    - Create `GET /api/pt-clients` to list a PT's clients (including joined User details if status is active).
    - Create `DELETE /api/pt-clients/:id` to remove a client link.
    - Mount `/api/pt-clients` in `index.js`.
  </action>
  <verify>node server/src/index.js</verify>
  <done>Endpoints exist to invite, list, and remove clients with the 5-client limit enforced.</done>
</task>

<task type="auto">
  <name>Client Management UI</name>
  <files>client/src/pages/PtDashboard.jsx, client/src/services/api.js</files>
  <action>
    - Export `getClients()`, `inviteClient(email)`, `removeClient(id)` from `api.js`.
    - In `PtDashboard.jsx`, implement a tab or section for "My Clients".
    - Display current clients in a list/table format, showing status (invited/active).
    - Provide an input field + button to invite a new client by email.
    - Enforce the 5-client limit purely in UI as well (disable invite button if count >= 5).
  </action>
  <verify>npm run build --prefix client</verify>
  <done>PT can see their clients and invite new ones via the UI.</done>
</task>

## Success Criteria
- [ ] PT can invite a client using their email address.
- [ ] Attempting to invite a 6th client results in an error.
- [ ] PT can view a list of invited and active clients and remove them.
