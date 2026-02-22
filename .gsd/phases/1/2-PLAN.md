---
phase: 1
plan: 2
wave: 1
---

# Plan 1.2: Database Schema & Sequelize Models

## Objective
Design and implement the complete MySQL database schema using Sequelize models and migrations. This covers ALL tables needed across all phases (designed upfront per ADR-007), even though some won't be used until later phases.

## Context
- .gsd/SPEC.md (Users, Features, Architecture sections)
- .gsd/DECISIONS.md (ADR-006 Sequelize, ADR-007 Full Schema Upfront, ADR-008 Email Invite)
- server/src/config/database.js (from Plan 1.1)

## Tasks

<task type="auto">
  <name>Create Sequelize models for all entities</name>
  <files>
    server/src/models/index.js
    server/src/models/User.js
    server/src/models/PtClient.js
    server/src/models/Exercise.js
    server/src/models/Workout.js
    server/src/models/WorkoutExercise.js
    server/src/models/ScheduledWorkout.js
    server/src/models/WorkoutLog.js
    server/src/models/ExerciseLog.js
    server/src/models/BodyMeasurement.js
    server/src/models/Notification.js
  </files>
  <action>
    Create Sequelize models with these schemas:

    **User** (all roles in one table):
    - id: UUID, primary key
    - email: string, unique, not null
    - password: string, not null (hashed)
    - firstName: string, not null
    - lastName: string, not null
    - role: ENUM('super_admin', 'pt', 'client'), not null
    - profileImage: string, nullable
    - isActive: boolean, default true
    - lastLoginAt: datetime, nullable
    - createdAt, updatedAt (Sequelize timestamps)

    **PtClient** (relationship table):
    - id: UUID, primary key
    - ptId: UUID, FK → User(id), not null
    - clientId: UUID, FK → User(id), nullable (null = invited but not registered)
    - clientEmail: string, not null (for invite matching)
    - status: ENUM('invited', 'active', 'inactive'), default 'invited'
    - invitedAt: datetime, default now
    - joinedAt: datetime, nullable
    - createdAt, updatedAt

    **Exercise** (pre-populated library):
    - id: UUID, primary key
    - name: string, not null
    - muscleGroup: ENUM('chest', 'back', 'shoulders', 'legs', 'arms', 'core'), not null
    - description: text, not null (how-to instructions)
    - youtubeUrl: string, nullable
    - equipment: string, nullable (e.g., 'Barbell', 'Dumbbell', 'Cable')
    - difficulty: ENUM('beginner', 'intermediate', 'advanced'), default 'intermediate'
    - imageUrl: string, nullable
    - createdAt, updatedAt

    **Workout** (PT-created workout templates):
    - id: UUID, primary key
    - ptId: UUID, FK → User(id), not null
    - name: string, not null (e.g., "Push Day A")
    - description: text, nullable
    - createdAt, updatedAt

    **WorkoutExercise** (exercises within a workout):
    - id: UUID, primary key
    - workoutId: UUID, FK → Workout(id), not null
    - exerciseId: UUID, FK → Exercise(id), not null
    - orderIndex: integer, not null (display order)
    - sets: integer, not null
    - reps: integer, not null
    - weight: decimal(6,2), nullable (prescribed weight in kg)
    - rpe: integer, nullable (1-10 scale)
    - restSeconds: integer, nullable (rest between sets)
    - notes: text, nullable
    - createdAt, updatedAt

    **ScheduledWorkout** (workout assigned to client on a date):
    - id: UUID, primary key
    - workoutId: UUID, FK → Workout(id), not null
    - clientId: UUID, FK → User(id), not null
    - ptId: UUID, FK → User(id), not null
    - scheduledDate: dateonly, not null
    - status: ENUM('scheduled', 'in_progress', 'completed', 'skipped'), default 'scheduled'
    - createdAt, updatedAt
    - Unique constraint: (clientId, workoutId, scheduledDate)

    **WorkoutLog** (client's completed workout session):
    - id: UUID, primary key
    - scheduledWorkoutId: UUID, FK → ScheduledWorkout(id), not null
    - clientId: UUID, FK → User(id), not null
    - startedAt: datetime, not null
    - completedAt: datetime, nullable
    - durationSeconds: integer, nullable
    - totalWeightLifted: decimal(10,2), nullable (calculated)
    - notes: text, nullable
    - createdAt, updatedAt

    **ExerciseLog** (per-exercise performance within a session):
    - id: UUID, primary key
    - workoutLogId: UUID, FK → WorkoutLog(id), not null
    - workoutExerciseId: UUID, FK → WorkoutExercise(id), not null
    - exerciseId: UUID, FK → Exercise(id), not null
    - setNumber: integer, not null
    - repsCompleted: integer, nullable
    - weightUsed: decimal(6,2), nullable
    - rpe: integer, nullable
    - isCompleted: boolean, default false
    - notes: text, nullable
    - createdAt, updatedAt

    **BodyMeasurement** (client body metrics over time):
    - id: UUID, primary key
    - clientId: UUID, FK → User(id), not null
    - measuredAt: dateonly, not null
    - weight: decimal(5,2), nullable (kg)
    - chest: decimal(5,2), nullable (cm)
    - waist: decimal(5,2), nullable (cm)
    - hips: decimal(5,2), nullable (cm)
    - arms: decimal(5,2), nullable (cm)
    - thighs: decimal(5,2), nullable (cm)
    - notes: text, nullable
    - createdAt, updatedAt

    **Notification**:
    - id: UUID, primary key
    - userId: UUID, FK → User(id), not null
    - type: ENUM('workout_assigned', 'workout_reminder', 'client_joined', 'measurement_reminder', 'system'), not null
    - title: string, not null
    - message: text, not null
    - isRead: boolean, default false
    - metadata: JSON, nullable (additional data like workoutId, clientId)
    - createdAt, updatedAt

    **models/index.js** — Central model registry:
    - Import all models
    - Define ALL associations:
      - User hasMany PtClient (as PT)
      - User hasMany PtClient (as Client)
      - User hasMany Workout (as creator/PT)
      - User hasMany ScheduledWorkout (as client)
      - User hasMany WorkoutLog
      - User hasMany BodyMeasurement
      - User hasMany Notification
      - Workout belongsTo User (PT)
      - Workout hasMany WorkoutExercise
      - WorkoutExercise belongsTo Exercise
      - ScheduledWorkout belongsTo Workout
      - ScheduledWorkout hasOne WorkoutLog
      - WorkoutLog hasMany ExerciseLog
      - ExerciseLog belongsTo Exercise
    - Export sequelize instance + all models
    - Do NOT use models.sequelize.sync() in production — use migrations
  </action>
  <verify>node -e "const db = require('./src/models'); console.log(Object.keys(db).filter(k => k !== 'sequelize' && k !== 'Sequelize'))" — should list all model names</verify>
  <done>All 10 Sequelize models created with proper fields, data types, and associations defined in index.js</done>
</task>

<task type="auto">
  <name>Create Sequelize migrations</name>
  <files>
    server/.sequelizerc
    server/src/config/sequelize-cli.js
    server/src/migrations/ (one migration file per table)
  </files>
  <action>
    1. Install sequelize-cli: `npm install -D sequelize-cli`
    2. Create server/.sequelizerc pointing to:
       - config: src/config/sequelize-cli.js
       - models-path: src/models
       - migrations-path: src/migrations
       - seeders-path: src/seeders
    3. Create server/src/config/sequelize-cli.js:
       - Export config for development, test, production environments
       - Use env vars for DB connection (same as database.js)
    4. Create migration files (ordered by dependency):
       - 001-create-users.js
       - 002-create-exercises.js
       - 003-create-pt-clients.js
       - 004-create-workouts.js
       - 005-create-workout-exercises.js
       - 006-create-scheduled-workouts.js
       - 007-create-workout-logs.js
       - 008-create-exercise-logs.js
       - 009-create-body-measurements.js
       - 010-create-notifications.js
    5. Each migration should have proper up() and down() functions
    6. Include all indexes:
       - User: unique on email, index on role
       - PtClient: unique on (ptId, clientEmail), index on clientId
       - Exercise: index on muscleGroup
       - ScheduledWorkout: unique on (clientId, workoutId, scheduledDate), index on scheduledDate
       - WorkoutLog: index on clientId
       - BodyMeasurement: index on (clientId, measuredAt)
       - Notification: index on (userId, isRead)
    - Do NOT run migrations yet (no DB available in dev until user sets up MySQL)
    - Do NOT create seed files yet (Plan 1.2 is schema only — exercise seeds are Phase 2)
  </action>
  <verify>cd server && npx sequelize-cli db:migrate:status 2>&1 | Select-String -Pattern "migration" — should list migration files (even if DB not connected)</verify>
  <done>10 migration files created with proper up/down, indexes, and foreign keys. .sequelizerc configured.</done>
</task>

## Success Criteria
- [ ] 10 Sequelize models with correct fields, types, and validations
- [ ] All model associations defined in models/index.js
- [ ] 10 migration files with proper up/down functions
- [ ] Indexes on frequently queried columns
- [ ] Foreign key constraints with proper ON DELETE behavior
- [ ] .sequelizerc configured for CLI usage
