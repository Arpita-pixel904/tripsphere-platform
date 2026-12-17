# Assessment 11 — AI Travel Concierge UI

## Objective
Add a conversational AI Travel Concierge page to the Next.js frontend wired to `POST /api/ai/recommend` with budget/guest controls and graceful offline fallback.

## Added Modules
- `frontend/src/lib/api.ts` — Added `fetchAiRecommendations()` helper.
- `frontend/src/app/concierge/page.tsx` — Natural-language trip search UI with direct links to property rooms.
- `frontend/src/__tests__/concierge.test.tsx` — Jest unit tests covering validation and recommendation rendering.

## Run & Test Commands
```bash
cd frontend
npm test