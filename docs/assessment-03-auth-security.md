# Assessment 03 — Authentication, RBAC & Security Hardening

## Objective
Add JWT authentication, scrypt password hashing, role-based access control (`traveler`, `manager`, `admin`), security headers, and basic rate limiting to the TripSphere backend.

## Endpoints
- `POST /api/auth/register` — Register a user with salted scrypt password hash and issue a JWT.
- `POST /api/auth/login` — Authenticate credentials and issue a JWT.
- `GET /api/auth/me` — Protected endpoint returning the current authenticated user profile.
- `GET /api/auth/manager-check` — Role-protected endpoint restricted to `manager` and `admin`.

## Run & Test Commands
```bash
cd backend
npm install
npm test