---
phase: 1
plan: 3
wave: 2
---

# Plan 1.3: Authentication System

## Objective
Implement email/password registration and login with JWT tokens and role-based access control middleware. This is the security backbone — every API route in subsequent phases depends on this.

## Context
- .gsd/SPEC.md (Users section — 3 roles)
- .gsd/DECISIONS.md (ADR-003 Phased Auth, ADR-008 Email Invite)
- server/src/models/User.js (from Plan 1.2)
- server/src/config/env.js (from Plan 1.1)

## Tasks

<task type="auto">
  <name>Implement auth routes and JWT logic</name>
  <files>
    server/src/routes/auth.js
    server/src/controllers/authController.js
    server/src/services/authService.js
    server/src/utils/jwt.js
  </files>
  <action>
    1. Create server/src/utils/jwt.js:
       - generateToken(user) → JWT with { id, email, role }, expires in JWT_EXPIRES_IN
       - verifyToken(token) → decoded payload or throws
       - Use jsonwebtoken library

    2. Create server/src/services/authService.js:
       - register({ email, password, firstName, lastName, role }):
         - Validate email is unique
         - Hash password with bcryptjs (salt rounds: 12)
         - If role is 'client', check PtClient table for matching invite by email
           - If invite found: set PtClient.clientId = new user's id, status = 'active', joinedAt = now
         - Create User record
         - Return user (without password) + JWT token
       - login({ email, password }):
         - Find user by email
         - Compare password with bcrypt
         - Update lastLoginAt
         - Return user (without password) + JWT token
       - Validation: role must be 'pt' or 'client' on registration
         - 'super_admin' cannot self-register (created via seed/direct DB)

    3. Create server/src/controllers/authController.js:
       - POST /register — validate input (express-validator), call authService.register
       - POST /login — validate input, call authService.login
       - GET /me — return current authenticated user profile
       - Response format: { success: true, data: { user, token } }
       - Error format: { success: false, error: { message, details } }

    4. Create server/src/routes/auth.js:
       - POST /api/auth/register
       - POST /api/auth/login
       - GET /api/auth/me (protected — requires auth middleware)

    5. Mount auth routes in server/src/index.js

    - Do NOT create a super admin seed yet — document that super admin is created manually or via a one-time script
    - Do NOT implement password reset (future enhancement)
  </action>
  <verify>
    Start server, then:
    curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d '{"email":"test@test.com","password":"Test123!","firstName":"Test","lastName":"User","role":"pt"}'
    — should return 201 with user + token
  </verify>
  <done>Register, login, and /me endpoints work. Passwords hashed. JWT tokens generated. Client invite matching works on registration.</done>
</task>

<task type="auto">
  <name>Implement auth middleware and role guards</name>
  <files>
    server/src/middleware/auth.js
    server/src/middleware/roleGuard.js
    server/src/middleware/validate.js
  </files>
  <action>
    1. Create server/src/middleware/auth.js:
       - Extract JWT from Authorization header (Bearer token)
       - Verify token using jwt.verifyToken()
       - Attach user object to req.user (fetch full user from DB by id)
       - If no token or invalid: return 401 { success: false, error: 'Unauthorized' }

    2. Create server/src/middleware/roleGuard.js:
       - roleGuard(...allowedRoles) → middleware function
       - Check req.user.role against allowedRoles
       - If not allowed: return 403 { success: false, error: 'Forbidden' }
       - Usage: roleGuard('super_admin', 'pt') — allows super_admin and PT only

    3. Create server/src/middleware/validate.js:
       - Wrapper for express-validator validation chains
       - Collects validation errors and returns 400 with formatted error messages
       - Reusable across all future routes

    4. Create a super admin seed script at server/src/seeders/create-super-admin.js:
       - Reads SUPER_ADMIN_EMAIL and SUPER_ADMIN_PASSWORD from env
       - Creates or updates super_admin user
       - Can be run manually: `node src/seeders/create-super-admin.js`

    - Role hierarchy: super_admin > pt > client
    - super_admin can access ALL routes
    - pt can access PT routes + shared routes
    - client can access client routes + shared routes
  </action>
  <verify>
    GET /api/auth/me with valid JWT → 200 with user data
    GET /api/auth/me without token → 401
  </verify>
  <done>Auth middleware extracts and validates JWT. Role guard restricts routes by role. Validation middleware formats errors. Super admin seed script exists.</done>
</task>

<task type="auto">
  <name>Implement frontend auth context and forms</name>
  <files>
    client/src/context/AuthContext.jsx
    client/src/services/api.js
    client/src/services/authService.js
    client/src/hooks/useAuth.js
    client/src/pages/Login.jsx
    client/src/pages/Register.jsx
  </files>
  <action>
    1. Create client/src/services/api.js:
       - Axios instance (install axios) with base URL from env
       - Request interceptor: attach JWT from localStorage
       - Response interceptor: handle 401 (clear token, redirect to login)

    2. Create client/src/services/authService.js:
       - register(data) → POST /api/auth/register
       - login(data) → POST /api/auth/login
       - getMe() → GET /api/auth/me
       - Store/retrieve token from localStorage

    3. Create client/src/context/AuthContext.jsx:
       - AuthProvider wrapping the app
       - State: user, token, isLoading, isAuthenticated
       - On mount: check localStorage for token, call getMe() to validate
       - login(), register(), logout() functions
       - Export useAuth() hook

    4. Create client/src/pages/Login.jsx:
       - Clean login form: email + password
       - "Sign In" button
       - Link to Register page
       - Error display for invalid credentials
       - Redirect to dashboard on success (based on role)
       - Use design system classes (Plan 1.4) — for now use basic clean styling

    5. Create client/src/pages/Register.jsx:
       - Registration form: first name, last name, email, password, confirm password, role selector (PT or Client)
       - Client-side validation (matching passwords, email format)
       - Error display
       - Redirect to dashboard on success
       - Link to Login page

    - Do NOT build dashboard pages yet (Plan 1.5)
    - Style forms with clean, minimal CSS for now — design system applies in Plan 1.4
  </action>
  <verify>npm run dev — navigate to /login and /register, forms render without errors</verify>
  <done>AuthContext manages auth state. Login and Register forms work end-to-end with API. Token persisted in localStorage. Role available in context.</done>
</task>

## Success Criteria
- [ ] User can register as PT or Client with email/password
- [ ] User can login and receive a JWT token
- [ ] JWT token is stored in localStorage and sent with API requests
- [ ] Protected routes return 401 without token
- [ ] Role guard returns 403 for unauthorized roles
- [ ] Client registration matches pending PT invites by email
- [ ] Super admin can be created via seed script
- [ ] Frontend auth state persists across page refreshes
