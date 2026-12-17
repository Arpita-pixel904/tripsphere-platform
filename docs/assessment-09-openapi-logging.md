# Assessment 09 — OpenAPI 3.0 Spec, Request Logging & Global Error Handling

## Objective
Add structured request logging with correlation IDs (`X-Request-Id`), centralized error/404 handling, and a live OpenAPI 3.0 specification endpoint.

## Added Modules
- `backend/src/middleware/requestLogger.js` — Assigns `X-Request-Id` and logs structured JSON request telemetry.
- `backend/src/middleware/errorHandler.js` — Centralized `notFoundHandler` and production-safe `errorHandler`.
- `backend/src/routes/docs.js` — Serves OpenAPI 3.0 spec at `GET /api/docs/openapi.json`.

## Verification
```bash
cd backend
npm test