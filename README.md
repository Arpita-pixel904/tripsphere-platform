# TripSphere — Travel Search, Hotel Inventory & Reservation Platform

Full-stack travel booking and hospitality inventory platform built with Next.js (TypeScript, Tailwind CSS), Node.js/Express (ES Modules), Python FastAPI, PostgreSQL, Docker, and GitHub Actions CI/CD.

## Architecture Overview
- `frontend/` — Next.js App Router traveler search, checkout, itinerary management, and property manager portal (`vercel.json` ready).
- `backend/` — Node.js/Express API gateway for auth/RBAC, sellers, catalog, reservations, AI concierge orchestration, PostgreSQL schema/migrations, pricing-service proxy, and `/api/metrics`.
- `pricing-service/` — Python FastAPI microservice for dynamic pricing quotes and hospitality KPI analytics (ADR, RevPAR, Occupancy).
- `render.yaml` — Render Blueprint for backend, pricing-service, and managed PostgreSQL.
- `docker-compose.yml` — Full local multi-container orchestration.
- `.github/workflows/ci.yml` — Automated CI tests for all three services.
- `docs/` — Per-assessment design and verification notes.

## Completed Assessments
- [x] **Assessment 01 — Travel Frontend**: Search & filters, property details, room selection, date validation, booking checkout, traveler account, property manager portal, and Jest unit tests (`docs/assessment-01-travel-frontend.md`).
- [x] **Assessment 02 — Booking Backend APIs**: Sellers, catalog, orders/bookings with inventory decrement & cancellation restoration, AI concierge endpoint, Zod validation, and automated Supertest API tests (`docs/assessment-02-backend-apis.md`).
- [x] **Assessment 03 — Auth, RBAC & Security**: Salted scrypt hashing, JWT login/register, role-based access control, security headers, rate limiting, and automated auth tests (`docs/assessment-03-auth-security.md`).
- [x] **Assessment 04 — PostgreSQL Schema & Migrations**: Normalized SQL schema, indexes, idempotent seed script, `pg.Pool` helper, migration runner, and schema contract tests (`docs/assessment-04-database-schema.md`).
- [x] **Assessment 05 — Dynamic Pricing & Analytics Service**: FastAPI dynamic pricing engine, weekend/occupancy/season adjustments, ADR/RevPAR analytics, and pytest suite (`docs/assessment-05-pricing-service.md`).
- [x] **Assessment 06 — Docker & CI/CD Pipeline**: Multi-service Dockerfiles, `docker-compose.yml` with PostgreSQL auto-seeding, and GitHub Actions CI (`docs/assessment-06-docker-cicd.md`).
- [x] **Assessment 07 — Service Integration & Pricing Proxy**: Resilient Node-to-FastAPI proxy client with timeout and deterministic fallback, `/api/pricing/*` routes, and integration tests (`docs/assessment-07-service-integration.md`).
- [x] **Assessment 08 — Deployment & Observability**: Render Blueprint (`render.yaml`), Vercel config (`frontend/vercel.json`), `/api/metrics` endpoint, and metrics tests (`docs/assessment-08-deployment-observability.md`).
- [x] **Assessment 09 — OpenAPI 3.0, Request Logging & Error Handling**: Correlation ID middleware (`X-Request-Id`), structured JSON request logs, centralized 404/error handlers, `GET /api/docs/openapi.json`, and automated tests (`docs/assessment-09-openapi-logging.md`).
- [x] **Assessment 10 — Admin Analytics Dashboard & Wiring**: Typed frontend API client (`src/lib/api.ts`), `/admin` telemetry & ADR/RevPAR dashboard, and Jest test suite (`docs/assessment-10-admin-dashboard.md`).
- [x] **Assessment 11 — AI Travel Concierge UI**: Natural-language stay recommendation page wired to `/api/ai/recommend`, budget/guest filters, offline fallback, and Jest tests (`docs/assessment-11-ai-concierge-ui.md`).
- [x] **Assessment 12 — Reviews, Ratings & Wishlist API**: Traveler review submission with live rating recalculation, user-scoped wishlist CRUD, Zod validation, and Supertest tests (`docs/assessment-12-reviews-wishlist.md`).
- [x] **Assessment 13 — Promo Codes & Loyalty Engine**: Active promo validation (`WELCOME10`, `FLAT1000`), discount capping, loyalty earn/redeem with tiers, and Supertest tests (`docs/assessment-13-promos-loyalty.md`).
- [x] **Assessment 14 — Notifications & Audit Trail**: Multi-channel notification dispatcher (`EMAIL`/`SMS`/`WHATSAPP`), automatic audit logging, queryable `/api/audit` trail, and Supertest tests (`docs/assessment-14-notifications-audit.md`).
- [x] **Assessment 15 — Final E2E Verification & Release Readiness**: Full traveler journey smoke test (`e2eSmoke.test.js`) across all modules plus final Render + Vercel production deployment guide (`docs/assessment-15-final-release-deployment.md`).

## Local Setup & Verification
```bash
# Option A: Full stack via Docker Compose
docker compose up --build

# Option B: Individual service tests
cd frontend && npm install && npm test
cd ../backend && npm install && npm test
cd ../pricing-service && pip install -r requirements.txt && pytest -v