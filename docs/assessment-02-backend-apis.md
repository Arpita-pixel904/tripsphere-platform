# Assessment 02 — Booking Backend APIs (TripSphere)

## Objective
Implement modular Express.js (ES Modules) REST APIs for property managers (sellers), travel catalog search, room reservation checkout with inventory updates, cancellation restoration, and AI stay recommendations.

## Endpoints
- `GET /health` — Service health check.
- `GET /api/sellers`, `POST /api/sellers` — Property manager registration & listing.
- `GET /api/catalog`, `GET /api/catalog/:id`, `POST /api/catalog` — Travel catalog search, filtering, and property creation.
- `GET /api/orders`, `POST /api/orders`, `PATCH /api/orders/:id/cancel` — Booking creation, GST calculation, inventory decrement, and cancellation restoration.
- `POST /api/ai/recommend` — AI travel concierge recommendation endpoint.

## Run & Test Commands
```bash
cd backend
npm install
npm test
npm run dev