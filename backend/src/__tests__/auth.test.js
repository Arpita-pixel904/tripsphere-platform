import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import app from "../app.js";
import { resetStore } from "../store/memoryStore.js";

beforeEach(() => {
  resetStore();
});

test("POST /api/auth/register creates user and /me returns profile with valid JWT", async () => {
  const regRes = await request(app).post("/api/auth/register").send({
    name: "Arpita Gupta",
    email: "arpita@tripsphere.in",
    password: "password123",
    role: "traveler",
  });

  assert.equal(regRes.status, 201);
  assert.ok(regRes.body.token);
  assert.equal(regRes.body.user.role, "traveler");

  const meRes = await request(app)
    .get("/api/auth/me")
    .set("Authorization", `Bearer ${regRes.body.token}`);

  assert.equal(meRes.status, 200);
  assert.equal(meRes.body.user.email, "arpita@tripsphere.in");
});

test("RBAC blocks traveler from manager-only route and allows manager", async () => {
  const travelerRes = await request(app).post("/api/auth/register").send({
    name: "Guest User",
    email: "guest@tripsphere.in",
    password: "password123",
    role: "traveler",
  });

  const denied = await request(app)
    .get("/api/auth/manager-check")
    .set("Authorization", `Bearer ${travelerRes.body.token}`);
  assert.equal(denied.status, 403);

  const managerRes = await request(app).post("/api/auth/register").send({
    name: "Hotel Manager",
    email: "mgr@tripsphere.in",
    password: "password123",
    role: "manager",
  });

  const allowed = await request(app)
    .get("/api/auth/manager-check")
    .set("Authorization", `Bearer ${managerRes.body.token}`);
  assert.equal(allowed.status, 200);
  assert.equal(allowed.body.ok, true);
});