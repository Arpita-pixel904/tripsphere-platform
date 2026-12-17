# TripSphere — Travel Search, Hotel Inventory & Reservation Platform

Full-stack travel booking and hospitality inventory platform built with Next.js (TypeScript, Tailwind CSS), Node.js/Express (ES Modules), Zod validation, JWT/RBAC security, and automated testing.

## Architecture Overview
- `frontend/` — Next.js App Router traveler search, checkout, itinerary management, and property manager portal.
- `backend/` — Node.js/Express REST APIs for auth/RBAC, sellers, catalog, reservations, and AI concierge orchestration.
- `docs/` — Per-assessment design and verification notes.

## Completed Assessments
- [x] **Assessment 01 — Travel Frontend**: Search & filters, property details, room selection, date validation, booking checkout, traveler account, property manager portal, and Jest unit tests (`docs/assessment-01-travel-frontend.md`).
- [x] **Assessment 02 — Booking Backend APIs**: Sellers, catalog, orders/bookings with inventory decrement & cancellation restoration, AI concierge endpoint, Zod validation, and automated Supertest API tests (`docs/assessment-02-backend-apis.md`).
- [x] **Assessment 03 — Auth, RBAC & Security**: Salted scrypt hashing, JWT login/register, role-based access control, security headers, rate limiting, and automated auth tests (`docs/assessment-03-auth-security.md`).

## Local Setup & Verification
```bash
# Frontend
cd frontend
npm install && npm test

# Backend
cd ../backend
npm install && npm test