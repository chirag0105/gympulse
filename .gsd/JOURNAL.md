# JOURNAL.md — GymPulse

> Development journal. Captures learnings, observations, and context.

---

## 2026-02-22 — Project Initialization

**Session**: /new-project
**Duration**: ~30 min questioning phase

### What happened
- Deep questioning phase covering all aspects of the app
- Researched EveryFit as reference product
- Investigated Hostinger hosting constraints (MySQL only, no PostgreSQL)
- Chose "GymPulse" as app name from brainstormed options
- Decided on all-Hostinger architecture (Express + MySQL + React)
- Created SPEC, REQUIREMENTS, and ROADMAP

### Key insights
- The app is gym-focused only (not general fitness like EveryFit)
- PT-centric design: PTs are the power users, clients are consumers
- Progress tracking (photos, measurements, workout logs) is a core differentiator for client motivation
- Post-workout fun facts (total weight lifted) add a gamification element
- Future mobile app is planned — API-first architecture is critical
- Hostinger's MySQL-only constraint drove the architecture decision away from Supabase

### Risks identified
- Cloudinary free tier limits (25GB) could be hit if many clients upload photos
- Google SSO only — excludes users without Google accounts
- 5 client limit per PT may need to be adjustable (Super Admin can change)
