# Assessment 07 — Service Integration & Dynamic Pricing Proxy

## Objective
Integrate the Node.js `backend` API gateway with the Python FastAPI `pricing-service` using a resilient HTTP client with timeout protection and deterministic fallback.

## Endpoints
- `POST /api/pricing/quote` — Proxies dynamic nightly quote requests to `pricing-service` (with automatic fallback if unavailable).
- `POST /api/pricing/analytics` — Proxies property KPI analytics (Occupancy Rate, ADR, RevPAR, Demand Signal).

## Run & Test Commands
```bash
cd backend
npm test