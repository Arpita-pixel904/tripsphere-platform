# Assessment 13 — Promo Codes, Discounts & Loyalty Points Engine

## Objective
Implement promo code validation/discount calculation (percent with cap and flat discounts) and a traveler loyalty points engine with tier calculation (`BRONZE`, `SILVER`, `GOLD`, `PLATINUM`).

## Endpoints
- `GET /api/promos` — List active promotional codes.
- `POST /api/promos/apply` — Validate promo code and compute discounted total.
- `GET /api/loyalty/:email` — Check loyalty points balance and tier.
- `POST /api/loyalty/earn` — Award points on booking spend (1 pt per ₹100).
- `POST /api/loyalty/redeem` — Redeem points for booking credits (1 pt = ₹1).

## Verification
```bash
cd backend
npm test