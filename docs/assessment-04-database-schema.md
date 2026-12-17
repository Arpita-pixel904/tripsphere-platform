# Assessment 04 — PostgreSQL Schema, Migrations & Pool Layer

## Objective
Design a normalized PostgreSQL schema with foreign keys, check constraints, and search indexes for TripSphere, plus idempotent seed scripts and a reusable `pg.Pool` connection layer.

## Core Tables (`backend/src/db/schema.sql`)
- `users` — Registered travelers, managers, and admins with role constraints.
- `sellers` — Property management groups and verification status.
- `properties` — Hotels, resorts, villas, and boutique stays linked to sellers.
- `room_types` — Room inventory, max occupancy, pricing, and cancellation policies.
- `bookings` — Confirmed/cancelled reservations with date-order constraint (`check_out > check_in`).

## Migration & Test Commands
```bash
cd backend
npm install
npm test
# When DATABASE_URL is configured:
npm run db:migrate