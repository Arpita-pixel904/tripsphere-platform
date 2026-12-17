# Assessment 10 — Admin Analytics Dashboard & Frontend–Backend Wiring

## Objective
Add a dedicated Admin Operations & Revenue Analytics dashboard to the Next.js frontend wired to `/api/metrics` and `/api/pricing/analytics` with graceful offline fallback.

## Added Modules
- `frontend/src/lib/api.ts` — Typed API client connecting to the Express backend gateway.
- `frontend/src/app/admin/page.tsx` — Live telemetry cards and interactive ADR/RevPAR/Occupancy calculator.
- `frontend/src/__tests__/adminDashboard.test.tsx` — Jest unit test verifying KPI calculation and fallback behavior.

## Run & Test Commands
```bash
cd frontend
npm test