# Assessment 05 — Dynamic Pricing & Analytics Service (FastAPI)

## Objective
Build a standalone Python FastAPI microservice for dynamic hotel pricing quotes and hospitality revenue analytics (Occupancy Rate, ADR, RevPAR).

## Endpoints
- `GET /health` — Service health check.
- `POST /api/pricing/quote` — Calculates dynamic room rates using season multipliers, occupancy surge, weekend surcharge (Fri/Sat), length-of-stay discounts (3+/5+ nights), and 12% GST.
- `POST /api/analytics/summary` — Computes Occupancy Rate %, ADR, RevPAR, and demand signal (`LOW`, `MODERATE`, `HIGH`).

## Run & Test Commands
```bash
cd pricing-service
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
pytest -v
uvicorn app.main:app --reload --port 8000