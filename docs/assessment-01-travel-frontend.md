# Assessment 01 — Travel Frontend (TripSphere)

## Objective
Build a typed, responsive Next.js App Router frontend supporting destination search, stay filters, property details, room selection, date validation, sandbox checkout, traveler itinerary management, and a property manager portal.

## Implemented Modules
- **Explore & Search (`src/app/page.tsx`, `src/components/SearchFilters.tsx`)**: Destination search, property type filtering, nightly budget slider, guest capacity filter, and date-order validation.
- **Property Details & Room Selection (`src/app/properties/[id]/page.tsx`)**: Room capacity checks, cancellation policies, and multi-night subtotal calculation.
- **Booking Checkout & Traveler Account (`src/app/checkout/page.tsx`, `src/app/account/page.tsx`)**: Guest input validation, GST calculation, booking reference generation, and stay cancellation.
- **Property Manager Portal (`src/app/manager/page.tsx`)**: Live room inventory allotment and base rate adjustments.

## Run & Test Commands
```bash
cd frontend
npm install
npm test
npm run dev