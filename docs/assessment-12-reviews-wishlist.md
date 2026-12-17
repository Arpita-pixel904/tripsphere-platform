# Assessment 12 — Traveler Reviews, Ratings & Wishlist API

## Objective
Add REST APIs for verified traveler reviews with live average rating recalculation and a user-scoped property wishlist.

## Endpoints
- `GET /api/reviews/:propertyId` — Fetch property reviews and computed average rating.
- `POST /api/reviews` — Submit a review (1–5 rating + comment) and update property rating.
- `GET /api/wishlist?userEmail=...` — List saved favorite properties.
- `POST /api/wishlist` — Save a property to wishlist.
- `DELETE /api/wishlist` — Remove a property from wishlist.

## Verification
```bash
cd backend
npm test