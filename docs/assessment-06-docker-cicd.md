# Assessment 06 — Docker, Compose & GitHub Actions CI/CD

## Objective
Containerize all TripSphere services (`frontend`, `backend`, `pricing-service`, and PostgreSQL), orchestrate them with `docker-compose.yml`, and automate test verification with GitHub Actions.

## Key Artifacts
- `frontend/Dockerfile` — Multi-stage Next.js production build.
- `backend/Dockerfile` — Node.js/Express API container.
- `pricing-service/Dockerfile` — FastAPI Uvicorn container.
- `docker-compose.yml` — Local multi-service stack with auto-initialized PostgreSQL schema and seed data.
- `.github/workflows/ci.yml` — Automated CI pipeline running Jest, `node --test`, and `pytest`.

## Commands
```bash
# Build & start full stack with Docker Compose
docker compose up --build

# Stop containers
docker compose down