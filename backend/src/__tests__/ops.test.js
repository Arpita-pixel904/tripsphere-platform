import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import app from "../app.js";

test("responses include X-Request-Id header from requestLogger", async () => {
  const res = await request(app).get("/health");
  assert.equal(res.status, 200);
  assert.ok(res.headers["x-request-id"]);
});

test("GET /api/docs/openapi.json returns valid OpenAPI 3.0 spec", async () => {
  const res = await request(app).get("/api/docs/openapi.json");
  assert.equal(res.status, 200);
  assert.equal(res.body.openapi, "3.0.3");
  assert.equal(res.body.info.title, "TripSphere Backend API");
  assert.ok(res.body.paths["/api/orders"]);
  assert.ok(res.body.paths["/api/pricing/quote"]);
});

test("unknown route returns structured 404 with requestId", async () => {
  const res = await request(app).get("/api/nonexistent-route");
  assert.equal(res.status, 404);
  assert.match(res.body.error, /Route not found/i);
  assert.ok(res.body.requestId);
});