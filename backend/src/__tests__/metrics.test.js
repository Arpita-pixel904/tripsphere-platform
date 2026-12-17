import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import app from "../app.js";

test("GET /api/metrics returns uptime, request count, and store counts", async () => {
  const res = await request(app).get("/api/metrics");
  assert.equal(res.status, 200);
  assert.equal(res.body.service, "tripsphere-backend");
  assert.ok(typeof res.body.uptimeSeconds === "number");
  assert.ok(res.body.totalRequests >= 1);
  assert.ok(res.body.counts.properties >= 2);
});