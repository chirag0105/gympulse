---
phase: 1
plan: 5
wave: 3
---

# Plan 1.5: Landing Page, App Shell & Routing

## Objective
Build the public landing page, protected route system, and the authenticated app shell (sidebar + topbar layout) with role-based dashboard placeholders. After this plan, users can register, login, and see their role-appropriate dashboard.

## Context
- .gsd/SPEC.md (Users section — 3 roles, Design Direction)
- .gsd/DECISIONS.md (ADR-010 Landing Page with Value Prop)
- client/src/context/AuthContext.jsx (from Plan 1.3)
- client/src/components/ui/ (from Plan 1.4)

## Tasks

<task type="auto">
  <name>Build the public landing page</name>
  <files>
    client/src/pages/Landing.jsx
    client/src/pages/Landing.css
    client/src/components/layout/Header.jsx
    client/src/components/layout/Header.css
    client/src/components/layout/Footer.jsx
    client/src/components/layout/Footer.css
  </files>
  <action>
    1. Create the Landing page with these sections:
       **Header/Nav:**
       - GymPulse logo (text-based with icon/emoji: 💪 or 🏋️)
       - Nav links: Features, About (scroll anchors)
       - "Sign In" and "Get Started" buttons (link to /login and /register)

       **Hero Section:**
       - Headline: "Train Smarter. Track Progress. Transform Lives."
       - Subheadline: "The all-in-one platform for personal trainers and their clients"
       - Two CTAs: "Get Started Free" (primary), "Learn More" (secondary)
       - Animated gradient background or subtle mesh gradient
       - Floating gym-related decorative elements (subtle CSS shapes)

       **Features Section (3-4 cards):**
       - "Custom Workouts" — Build personalized workout plans with exercises, sets, reps, and RPE
       - "Weekly Calendar" — Clients see their schedule at a glance, track completion
       - "Progress Tracking" — Monitor body measurements and workout performance over time
       - "Real-time Insights" — Fun stats like total weight lifted per session

       **How It Works (3 steps):**
       - Step 1: "Sign up as a Personal Trainer"
       - Step 2: "Add your clients and build workout plans"
       - Step 3: "Clients train, track, and transform"

       **CTA Banner:**
       - "Ready to transform your training?" + "Get Started" button

       **Footer:**
       - GymPulse branding, copyright
       - Simple links (placeholder)

    2. Styling:
       - Use glassmorphism for feature cards
       - Smooth scroll for anchor links
       - Fade-in animations on scroll (Intersection Observer)
       - Responsive: looks great on mobile, tablet, desktop
       - Premium feel — this is the first impression

    - Do NOT use placeholder images — use CSS-only decorative elements, gradients, and icons
    - The landing page should WOW someone visiting for the first time
  </action>
  <verify>npm run dev — navigate to / — landing page renders with all sections, animations work, CTAs link to /login and /register</verify>
  <done>Professional landing page with hero, features, how-it-works, and CTA sections. Responsive, animated, premium feel.</done>
</task>

<task type="auto">
  <name>Build app shell with sidebar and role-based routing</name>
  <files>
    client/src/App.jsx
    client/src/App.css
    client/src/components/layout/Sidebar.jsx
    client/src/components/layout/Sidebar.css
    client/src/components/layout/Topbar.jsx
    client/src/components/layout/Topbar.css
    client/src/components/layout/AppLayout.jsx
    client/src/components/layout/AppLayout.css
    client/src/components/routing/ProtectedRoute.jsx
    client/src/components/routing/RoleRoute.jsx
    client/src/pages/dashboard/PTDashboard.jsx
    client/src/pages/dashboard/ClientDashboard.jsx
    client/src/pages/dashboard/AdminDashboard.jsx
    client/src/pages/NotFound.jsx
  </files>
  <action>
    1. Create ProtectedRoute component:
       - Checks AuthContext for authenticated user
       - If not authenticated: redirect to /login
       - If authenticated: render children
       - Show loading spinner while auth state initializes

    2. Create RoleRoute component:
       - Takes allowedRoles prop
       - If user's role not in allowedRoles: redirect to their default dashboard
       - Default routes by role:
         - super_admin → /admin
         - pt → /pt/dashboard
         - client → /dashboard

    3. Create Sidebar component:
       - Collapsible sidebar (expanded/collapsed toggle)
       - GymPulse logo at top
       - Navigation items differ by role:
         **PT:** Dashboard, My Clients, Workouts, Exercise Library
         **Client:** Dashboard, My Workouts, Progress, Measurements
         **Admin:** Dashboard, Personal Trainers, Clients, Exercises, Settings
       - Active state highlighting
       - User info at bottom (avatar + name)
       - Smooth collapse/expand animation
       - Mobile: slide-out drawer with overlay

    4. Create Topbar component:
       - Page title (dynamic based on route)
       - Search bar (placeholder — functional in later phases)
       - Notification bell icon with unread count badge (placeholder — Phase 5)
       - User avatar dropdown: Profile, Settings, Logout
       - Mobile: hamburger menu toggle for sidebar

    5. Create AppLayout component:
       - Sidebar + Topbar + main content area
       - Responsive: sidebar collapses on mobile
       - Main content has proper padding and max-width

    6. Create placeholder dashboard pages:
       **PTDashboard:** Welcome message, "You have X clients" placeholder card, quick action cards (Add Client, Create Workout)
       **ClientDashboard:** Welcome message, "Today's Workout" placeholder card, progress snapshot placeholder
       **AdminDashboard:** Welcome message, stats cards (Total PTs, Total Clients, Total Exercises) placeholder

    7. Create NotFound (404) page with link back to dashboard

    8. Update App.jsx with full routing:
       - / → Landing (public)
       - /login → Login (public, redirect if authenticated)
       - /register → Register (public, redirect if authenticated)
       - /pt/dashboard → PTDashboard (PT only)
       - /dashboard → ClientDashboard (Client only)
       - /admin → AdminDashboard (Super Admin only)
       - /* → NotFound

    - Sidebar navigation items should have icons (use Unicode/emoji for now, can upgrade to icon library later)
    - All transitions smooth (sidebar, page transitions)
    - Dashboard pages are PLACEHOLDERS — just cards with titles. Real content comes in Phase 2-5
  </action>
  <verify>
    npm run dev:
    1. Visit / — see landing page
    2. Register as PT — redirected to /pt/dashboard with sidebar
    3. Register as Client — redirected to /dashboard with sidebar
    4. Sidebar navigation works, logout works
    5. Visiting /admin without super_admin role → redirected
  </verify>
  <done>Full routing with protected routes, role-based redirects, collapsible sidebar, topbar with user menu, and placeholder dashboards for all 3 roles.</done>
</task>

## Success Criteria
- [ ] Landing page is visually stunning with hero, features, and CTA sections
- [ ] Landing page is responsive (mobile, tablet, desktop)
- [ ] Protected routes redirect unauthenticated users to /login
- [ ] Role-based routing prevents unauthorized access
- [ ] Sidebar shows different nav items per role
- [ ] Sidebar collapses/expands with animation
- [ ] Topbar shows page title, notification placeholder, and user menu
- [ ] Logout clears auth state and redirects to landing
- [ ] Three placeholder dashboards render for each role
- [ ] 404 page works for unknown routes
