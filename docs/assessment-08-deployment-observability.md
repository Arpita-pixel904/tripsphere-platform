# Assessment 08 — Production Deployment & Observability

## Objective
Prepare TripSphere for cloud deployment on Render (backend, pricing-service, PostgreSQL) and Vercel (Next.js frontend), and add runtime observability via `/api/metrics`.

## Deployment Artifacts
- `render.yaml` — Blueprint defining `tripsphere-pricing-service`, `tripsphere-backend`, and `tripsphere-db`.
- `frontend/vercel.json` — Vercel configuration for the Next.js App Router frontend.
- `GET /api/metrics` — Returns uptime, request counter, entity counts, and RSS memory usage.

## Deployment Steps
1. **Render**: Connect `Arpita-pixel904/tripsphere-platform` as a Blueprint to provision `tripsphere-pricing-service`, `tripsphere-backend`, and `tripsphere-db`.
2. Set `PRICING_SERVICE_URL` on `tripsphere-backend` to the live Render URL of `tripsphere-pricing-service`.
3. **Vercel**: Import the repo with Root Directory set to `frontend`, add `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_PRICING_URL`, and deploy.
4. Copy the live Vercel URL into `CORS_ORIGIN` on `tripsphere-backend`.