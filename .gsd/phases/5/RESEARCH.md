# Phase 5 Research: Google SSO & Notifications

## Context
Phase 5 introduces Google SSO (OAuth 2.0) and an in-app Notification system, alongside the Super Admin dashboard and final polish.

## Google SSO Integration
**Goal:** Allow users to sign in or sign up using their Google accounts, returning our native JWT token upon success.

1. **Authentication Flow:**
   - User clicks "Continue with Google" on the login page.
   - Frontend redirects the user to the backend OAuth trigger (`GET /api/auth/google`).
   - Backend (using `passport-google-oauth20`) redirects the user to Google.
   - User authenticates and grants permission.
   - Google redirects the user back to the backend callback url (`GET /api/auth/google/callback`).
   - Backend receives profile information, finds or creates the user in the database (matching via `email` or a newly added `googleId` column).
   - Backend generates a standard JWT (like our local email/password login).
   - Backend redirects the user back to the frontend dashboard, passing the JWT (e.g., via a secure cookie or a URL fragment like `/auth/success?token=xyz`).
   - Frontend captures the token and stores it.

2. **Dependencies:**
   - `passport` and `passport-google-oauth20` needed on the server.
   
3. **Database Constraints:** 
   - `User` model may need an optional `googleId` field. Since our `password` is currently `allowNull: false`, we need to alter it to `allowNull: true` to support Google SSO users who don't have a password. 

## Notifications System
**Goal:** Track in-app events (like a PT assigning a workout) and notify the client.

1. **Model:**
   - We already have a `Notification` model: `id`, `userId`, `title`, `message`, `type`, `isRead`.
2. **Implementation:**
   - Simple REST API: `GET /api/notifications`, `PUT /api/notifications/:id/read`.
   - UI: Bell icon in the navbar fetching notifications on mount/interval.

## Decision
- We will implement Google SSO using `passport-google-oauth20` bypassing sessions (`session: false`) directly issuing JWTs.
- `User` model migration will modify `password` to be nullable and add `googleId` if missing (or we can just generate a random password if schema is locked).
- Notifications will use polling or a simple mount fetch to avoid adding WebSocket overhead for MVP.
