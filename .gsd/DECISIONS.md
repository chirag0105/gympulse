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

## ADR-003: Phased Authentication Strategy

**Date**: 2026-02-22
**Status**: Accepted (supersedes original Google SSO-only approach)
**Context**: Google OAuth requires a Google Cloud project + credentials setup. Adds friction to getting started.
**Decision**: Phase 1 uses email/password auth (bcrypt + JWT). Google SSO added in Phase 5 via Passport.js.
**Rationale**: Faster initial development, no external dependency for auth. Google SSO is additive, not blocking.
**Consequences**: Must implement password hashing, JWT token management, and registration flow. Google SSO becomes a Phase 5 enhancement.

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

## ADR-006: Sequelize ORM

**Date**: 2026-02-22
**Status**: Accepted
**Context**: Need a MySQL integration layer for Express.js. Options: Sequelize (full ORM), Knex (query builder), mysql2 (raw SQL).
**Decision**: Sequelize — full ORM with migrations, model definitions, and associations.
**Rationale**: Relational model (users ↔ clients ↔ workouts ↔ exercises) benefits from associations. Migrations make schema changes safe.
**Consequences**: Heavier dependency, but worth it for the relational complexity.

## ADR-007: Full Database Schema Upfront

**Date**: 2026-02-22
**Status**: Accepted
**Context**: Could design schema per-phase or all at once in Phase 1.
**Decision**: Design the complete MySQL schema in Phase 1 (all tables), even those used in later phases.
**Rationale**: Avoids painful mid-project migrations. All entities are known from the SPEC.
**Consequences**: Phase 1 is larger but all subsequent phases benefit from stable schema.

## ADR-008: Client Onboarding via Email Invite

**Date**: 2026-02-22
**Status**: Accepted
**Context**: PTs need a way to add clients. Options: email invite, share link, or manual creation.
**Decision**: PT enters client's email address. Client receives an invite (visible on first login). System matches by email.
**Rationale**: Simplest for PT, clean UX, no link management.
**Consequences**: Requires email matching logic on client registration.

## ADR-009: Full Component Library in Phase 1

**Date**: 2026-02-22
**Status**: Accepted
**Context**: Could build minimal UI or full component library in Phase 1.
**Decision**: Build full base component library (buttons, cards, inputs, modals, tables, nav, sidebar) in Phase 1.
**Rationale**: Pays off in every subsequent phase. Consistent UI from the start.
**Consequences**: Phase 1 takes longer but all subsequent phases are faster.

## ADR-010: Landing Page with Value Prop

**Date**: 2026-02-22
**Status**: Accepted
**Context**: Need to decide what unauthenticated users see.
**Decision**: Simple landing page with GymPulse value proposition + login/register CTA.
**Rationale**: Professional first impression without over-engineering marketing pages.
**Consequences**: Minimal extra work, good for PT recruitment.
