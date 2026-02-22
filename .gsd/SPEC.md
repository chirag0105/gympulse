# SPEC.md — Project Specification

> **Status**: `FINALIZED`
> **Project**: GymPulse
> **Created**: 2026-02-22

## Vision

GymPulse is a gym-focused web application that empowers personal trainers (PTs) to manage their clients, create and assign custom workout programs, and track client progress — all from a single, motivating dashboard. Inspired by EveryFit but laser-focused on the gym environment, GymPulse bridges the gap between PT and client with an intuitive weekly calendar, real-time workout tracking, and visual progress insights. Designed as an API-first web app with a future mobile app in mind.

## Goals

1. **PT Empowerment** — Give personal trainers a professional dashboard to manage clients, build workouts from a rich exercise library, and assign them to specific days
2. **Client Engagement** — Provide clients with a motivating interface to view their schedules, execute workouts with a timer, track progress, and see their transformation over time
3. **Progress Visibility** — Enable both PTs and clients to track workout performance, body measurements, and progress photos with intuitive visualizations
4. **Platform Foundation** — Build an API-first architecture that supports a future mobile app while deploying as a single web app on Hostinger via GitHub

## Non-Goals (Out of Scope)

- Mobile native app (future — architecture will support it)
- Nutrition/meal plan management
- In-app messaging/chat between PT and client
- Habit coaching or task assignments
- Payment/subscription integration
- Automated onboarding workflows
- Integration with wearables (Apple Health, Fitbit, Garmin, etc.)
- Custom exercise creation by PTs (pre-populated library only for v1)
- Progress photo uploads (deferred — UI will show "Coming Soon")
- Email or push notifications (in-app only)

## Users

### 1. Super Admin (App Owner)
- Full control over the platform
- Can view, edit, and delete all PTs and clients
- Manages the exercise library
- Adjusts system settings (e.g., client limits)
- Single user (the app creator)

### 2. Personal Trainer (PT)
- Registers via Google SSO
- Manages up to 5 clients (initial limit)
- Creates custom workouts using the exercise library
- Assigns workouts to specific days on client calendars
- Views client progress data (workout logs, body measurements, progress photos)

### 3. Client
- Invited by their PT, logs in via Google SSO
- Views weekly workout calendar (navigate past/future weeks)
- Executes workouts: starts timer, marks exercises done, logs actual weight/reps
- Sees post-workout summary with fun facts (total weight lifted, session duration)
- Tracks body measurements (Weight, Chest, Waist, Hips, Arms, Thighs) — optional but recommended
- Uploads progress photos
- Views progress over time via charts/graphs

## Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Frontend** | React + Vite | Fast dev experience, Hostinger supported |
| **Backend** | Express.js | Hostinger supported, lightweight, API-first |
| **ORM** | Sequelize | Full ORM with migrations, model associations |
| **Database** | MySQL | Hostinger managed hosting, relational data model |
| **Auth (Phase 1)** | bcrypt + JWT | Email/password registration & login |
| **Auth (Phase 5)** | Passport.js + Google OAuth 2.0 | Google SSO added later |
| **Image Storage** | Cloudinary (deferred) | Progress photos — "Coming Soon" in v1 |
| **Deployment** | GitHub → Hostinger auto-deploy | Single repo, push-to-deploy |

## Architecture

```
gympulse/
├── client/              ← React + Vite (frontend)
│   ├── src/
│   │   ├── components/  ← Reusable UI components
│   │   ├── pages/       ← Route-based pages
│   │   ├── hooks/       ← Custom React hooks
│   │   ├── context/     ← Auth & app state
│   │   ├── services/    ← API client functions
│   │   └── assets/      ← Static assets
│   └── index.html
├── server/              ← Express.js (backend API)
│   ├── routes/          ← API route handlers
│   ├── models/          ← MySQL models (Sequelize/Knex)
│   ├── middleware/       ← Auth, validation, error handling
│   ├── config/          ← DB, OAuth, Cloudinary config
│   ├── seeds/           ← Exercise library seed data
│   └── index.js         ← Server entry point
├── package.json         ← Root scripts
└── .github/             ← CI/CD config
```

**Deployment model**: Express serves the built React static files + API routes. Single process, single Hostinger Node.js app.

## Constraints

- **Hosting**: Hostinger shared Node.js hosting (MySQL only, no PostgreSQL)
- **Progress Photos**: Deferred — UI placeholder only ("Coming Soon")
- **Database**: MySQL — included with Hostinger plan
- **Client Limit**: Max 5 clients per PT (initially, adjustable by Super Admin)
- **Image Storage**: Cloudinary free tier (25GB, 25K transformations/month)
- **Auth (v1)**: Email/password registration & login (JWT). Google SSO added in Phase 5
- **Deployment**: GitHub repo → Hostinger auto-deploy
- **Browser**: Modern browsers (Chrome, Firefox, Safari, Edge)
- **Future-proofing**: API-first design to support a future mobile app
- **ORM**: Sequelize with migrations for schema management

## Design Direction

- **Color Palette**: Calm blue/green tones — professional yet energizing
- **Dashboard**: Feature-rich, motivating — clients should feel inspired to work out
- **Typography**: Modern, clean (Inter or similar)
- **Style**: Glassmorphism accents, smooth animations, dark mode consideration
- **Responsive**: Mobile-friendly web design (preparation for future native app)

## Success Criteria

- [ ] PTs can register via Google SSO and access their dashboard
- [ ] PTs can add up to 5 clients
- [ ] PTs can create custom workouts from the exercise library (sets, reps, weight, RPE)
- [ ] PTs can assign workouts to specific days on a client's calendar
- [ ] PTs can view client progress (workout logs, body measurements, photos)
- [ ] Clients can view their weekly workout calendar and navigate between weeks
- [ ] Clients can start a workout, track time, mark exercises done, and log actual performance
- [ ] Clients see a post-workout summary with fun facts (total weight lifted, duration)
- [ ] Clients can log body measurements (Weight, Chest, Waist, Hips, Arms, Thighs)
- [ ] Clients can upload and view progress photos over time
- [ ] Progress data is visualized with charts/graphs showing trends
- [ ] In-app notifications (bell icon) for workout reminders and updates
- [ ] Super admin can view/manage all PTs, clients, and system settings
- [ ] App deploys from GitHub to Hostinger with a single push
- [ ] Exercise library pre-populated with 100+ gym exercises with YouTube embeds
