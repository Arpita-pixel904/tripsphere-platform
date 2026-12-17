import { Router } from "express";

const router = Router();

const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "TripSphere Backend API",
    version: "1.0.0",
    description:
      "REST API gateway for TripSphere travel search, hotel inventory, reservations, auth/RBAC, AI concierge, dynamic pricing proxy, and observability.",
  },
  servers: [{ url: "http://localhost:5000", description: "Local Development" }],
  paths: {
    "/health": {
      get: { summary: "Service health check", responses: { 200: { description: "OK" } } },
    },
    "/api/auth/register": {
      post: { summary: "Register traveler, manager, or admin", responses: { 201: { description: "Created" } } },
    },
    "/api/auth/login": {
      post: { summary: "Authenticate and receive JWT", responses: { 200: { description: "OK" } } },
    },
    "/api/auth/me": {
      get: { summary: "Current authenticated user profile", responses: { 200: { description: "OK" } } },
    },
    "/api/sellers": {
      get: { summary: "List property managers / sellers", responses: { 200: { description: "OK" } } },
      post: { summary: "Register a property manager / seller", responses: { 201: { description: "Created" } } },
    },
    "/api/catalog": {
      get: { summary: "Search and filter properties", responses: { 200: { description: "OK" } } },
      post: { summary: "Create a new property listing", responses: { 201: { description: "Created" } } },
    },
    "/api/catalog/{id}": {
      get: { summary: "Get property details by ID", responses: { 200: { description: "OK" }, 404: { description: "Not found" } } },
    },
    "/api/orders": {
      get: { summary: "List reservations", responses: { 200: { description: "OK" } } },
      post: { summary: "Create booking and decrement room inventory", responses: { 201: { description: "Created" } } },
    },
    "/api/orders/{id}/cancel": {
      patch: { summary: "Cancel reservation and restore inventory", responses: { 200: { description: "OK" } } },
    },
    "/api/ai/recommend": {
      post: { summary: "AI travel concierge recommendations", responses: { 200: { description: "OK" } } },
    },
    "/api/pricing/quote": {
      post: { summary: "Dynamic pricing quote (proxies FastAPI pricing-service)", responses: { 200: { description: "OK" } } },
    },
    "/api/pricing/analytics": {
      post: { summary: "Property KPI analytics (ADR, RevPAR, Occupancy)", responses: { 200: { description: "OK" } } },
    },
    "/api/metrics": {
      get: { summary: "Runtime uptime, request count, and store counts", responses: { 200: { description: "OK" } } },
    },
    "/api/docs/openapi.json": {
      get: { summary: "OpenAPI 3.0 specification JSON", responses: { 200: { description: "OK" } } },
    },
  },
};

router.get("/openapi.json", (req, res) => {
  res.json(openApiSpec);
});

export default router;