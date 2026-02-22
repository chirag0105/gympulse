# ROADMAP.md — GymPulse

> **Current Phase**: Not started
> **Milestone**: v1.0 — MVP Launch

## Must-Haves (from SPEC)

- [ ] Google SSO authentication with role-based access
- [ ] PT dashboard: manage clients, build & assign workouts
- [ ] Exercise library: 100+ gym exercises with YouTube embeds
- [ ] Client weekly calendar with workout execution & timer
- [ ] Progress tracking: workout logs, body measurements, progress photos
- [ ] Super admin control panel
- [ ] In-app notifications
- [ ] GitHub → Hostinger deployment

## Phases

### Phase 1: Project Foundation & Authentication
**Status**: ⬜ Not Started
**Objective**: Set up the monorepo, full database schema, Express API with Sequelize ORM, React app shell, email/password authentication with role-based access control, and base design system.
**Requirements**: REQ-01, REQ-02, REQ-19, REQ-20, REQ-22, REQ-23, REQ-24
**Deliverables**:
- Monorepo structure (client/ + server/)
- Full MySQL database schema (all tables — designed upfront)
- Express.js API with Sequelize ORM, middleware, migrations
- React + Vite app shell with routing
- Email/password registration & login (JWT sessions)
- Role-based access (Super Admin, PT, Client)
- Landing page with value proposition + login/register CTA
- Full base UI component library (buttons, cards, inputs, modals, tables, nav, sidebar)
- Design system: calm blue/green palette, Inter font, layout tokens

### Phase 2: Exercise Library & Workout Builder
**Status**: ⬜ Not Started
**Objective**: Build the exercise database with seed data, and the PT workout creation interface.
**Requirements**: REQ-04, REQ-05, REQ-06, REQ-07
**Deliverables**:
- Exercise database seed: 100+ exercises categorized by muscle group
- YouTube video embeds + exercise instructions
- Exercise browsing/search UI (filter by muscle group)
- PT workout builder: pick exercises, set reps/sets/weight/RPE
- Workout save & edit functionality

### Phase 3: Client Management & Scheduling
**Status**: ⬜ Not Started
**Objective**: Enable PTs to manage clients and assign workouts to specific days. Build the client-facing weekly calendar.
**Requirements**: REQ-03, REQ-08, REQ-09, REQ-10, REQ-11
**Deliverables**:
- PT client management (invite, add, remove — max 5 limit)
- Workout assignment to specific calendar days
- Client weekly calendar view (navigate past/future)
- Workout session execution (start timer, mark exercises done, log actual performance)
- Post-workout summary screen (duration, total weight fun fact)

### Phase 4: Progress Tracking & Body Measurements
**Status**: ⬜ Not Started
**Objective**: Implement all progress tracking features — workout logs, body measurements, progress photos, and data visualizations.
**Requirements**: REQ-12, REQ-13, REQ-14, REQ-15, REQ-16
**Deliverables**:
- Client exercise log history (actual weights/reps over time)
- Body measurement input form (Weight, Chest, Waist, Hips, Arms, Thighs)
- Progress photo section: "Coming Soon" UI placeholder (no upload yet)
- Progress dashboard with charts/graphs (trends over time)
- PT view of client progress data

### Phase 5: Super Admin, Notifications & Polish
**Status**: ⬜ Not Started
**Objective**: Build the super admin panel, in-app notification system, integrate Google SSO, and finalize UX polish, testing, and deployment documentation.
**Requirements**: REQ-01, REQ-17, REQ-18, REQ-21, REQ-24
**Deliverables**:
- Super admin dashboard (manage PTs, clients, exercises, settings)
- In-app notification system (bell icon with notification list)
- Google SSO integration (alongside existing email/password auth)
- UI polish: animations, responsive design, motivating visuals
- Deployment guide (GitHub → Hostinger)
- Google OAuth setup documentation
- MySQL setup documentation
- End-to-end testing & bug fixes
