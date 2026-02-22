# DECISIONS.md — GymPulse

> Architecture Decision Records (ADR)

## ADR-001: All-on-Hostinger Architecture

**Date**: 2026-02-22
**Status**: Accepted
**Context**: Needed to choose between hosting everything on Hostinger (Option A) vs hybrid with Supabase backend (Option B).
**Decision**: Option A — All on Hostinger. Express.js + MySQL + React, deployed as single Node.js app via GitHub.
**Rationale**: Simpler deployment, single bill, MySQL is sufficient for the relational data model. Avoids managing two services.
**Consequences**: Must use MySQL (no PostgreSQL). Auth is self-managed via Passport.js instead of Supabase's built-in auth.

## ADR-002: Cloudinary for Image Storage

**Date**: 2026-02-22
**Status**: Accepted
**Context**: Progress photos need cloud storage. Hostinger shared hosting has limited disk space.
**Decision**: Use Cloudinary free tier (25GB storage, 25K transformations/month).
**Rationale**: Purpose-built for image hosting, generous free tier, simple API, keeps server lean.
**Consequences**: External dependency. Free tier limits may need monitoring as user base grows.

## ADR-003: Google SSO Only (No Email/Password)

**Date**: 2026-02-22
**Status**: Accepted
**Context**: Need authentication for 3 user roles.
**Decision**: Google SSO only via Passport.js + Google OAuth 2.0.
**Rationale**: Simpler onboarding, no password management overhead, most users have Google accounts.
**Consequences**: Users without Google accounts cannot use the app. May need to add email/password auth later.

## ADR-004: In-App Notifications Only

**Date**: 2026-02-22
**Status**: Accepted
**Context**: Clients need reminders about workouts.
**Decision**: In-app notification bell icon only. No email or browser push notifications.
**Rationale**: Simpler implementation, no third-party email service needed. Can add email/push later.
**Consequences**: Users only see notifications when they open the app.

## ADR-005: Monorepo with Single Deployment

**Date**: 2026-02-22
**Status**: Accepted
**Context**: Need to deploy frontend and backend to Hostinger's Node.js hosting.
**Decision**: Single repo with client/ and server/ directories. Express serves built React static files + API routes.
**Rationale**: Single Hostinger app, single GitHub deploy, simpler DevOps.
**Consequences**: Must build React before deploying. Server handles both static file serving and API.
