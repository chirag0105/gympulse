---
phase: 5
plan: 3
wave: 2
---

# Plan 5.3: Google SSO Integration

## Objective
Add Google SSO support as an alternative auth method replacing strict `password` requirements leveraging `passport-google-oauth20`.

## Context
- server/package.json
- server/src/config/passport.js (to create)
- server/src/routes/auth.js
- server/src/models/User.js

## Tasks

<task type="auto">
  <name>Passport Setup & Schema Modification</name>
  <files>server/package.json, server/src/models/User.js</files>
  <action>
    - Run `npm install passport passport-google-oauth20 --save` in server.
    - Inside `User.js`, change `password` configuration setting `allowNull: true` to bypass strict local strategies for social logins.
    - Add an optional `googleId` string field to mapping.
  </action>
  <verify>npm list --prefix server</verify>
  <done>Schema inherently permits flexible login paths bypassing static passwords.</done>
</task>

<task type="auto">
  <name>SSO Endpoints</name>
  <files>server/src/routes/auth.js, server/src/config/passport.js, server/src/index.js</files>
  <action>
    - Configure `passport` directly mapping Google Strategy inside `config/passport.js`.
    - Bind existing `/api/auth/google` triggering Google OAuth flow.
    - Intercept the callback `/api/auth/google/callback` fetching user profile, matching or dynamically generating an account (`CLIENT` default role) resolving a valid JWT.
    - Upon finishing login mapping, redirect returning users back to standard dashboard containing JWT (e.g. cookie injection or URL hash query parsing).
  </action>
  <verify>node server/src/index.js</verify>
  <done>Google Accounts authenticate, map seamlessly returning valid internal tokens securely.</done>
</task>

<task type="auto">
  <name>Login UI Buttons</name>
  <files>client/src/pages/Login.jsx, client/src/pages/Register.jsx, client/src/App.jsx</files>
  <action>
    - Present "Continue with Google" buttons in both authentication forms navigating purely onto `window.location.href = '{backend}/api/auth/google'`.
    - In `App.jsx` or specialized `<OAuthCallback>` view, parse URI fragments grabbing JWT token saving states directly into `localStorage`.
  </action>
  <verify>npm run build --prefix client</verify>
  <done>Frontend visibly incorporates SSO links directly absorbing dynamic states mapping logins perfectly.</done>
</task>

## Success Criteria
- [ ] Google users securely bind into database ecosystem without providing passwords natively generating JWT tokens reliably.
