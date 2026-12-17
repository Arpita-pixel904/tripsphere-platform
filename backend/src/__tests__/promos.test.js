import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import app from "../app.js";
import { resetStore } from "../store/memoryStore.js";

beforeEach(() => {
  resetStore();
});

test("POST /api/promos/apply calculates capped percentage discount", async () => {
  const res = await request(app).post("/api/promos/apply").send({
    code: "welcome10",
    bookingAmount: 10000,
  });

  assert.equal(res.status, 200);
  assert.equal(res.body.discountAmount, 1000);
  assert.equal(res.body.finalAmount, 9000);
});

test("POST /api/promos/apply enforces minimum booking amount", async () => {
  const res = await request(app).post("/api/promos/apply").send({
    code: "FLAT1000",
    bookingAmount: 4000,
  });
  assert.equal(res.status, 400);
});

test("loyalty earn and redeem updates points balance and tier", async () => {
  const earnRes = await request(app).post("/api/loyalty/earn").send({
    userEmail: "arpita@example.com",
    bookingAmount: 15000,
    bookingReference: "TRP-100001",
  });
  assert.equal(earnRes.status, 201);
  assert.equal(earnRes.body.pointsEarned, 150);
  assert.equal(earnRes.body.account.points, 1350);

  const redeemRes = await request(app).post("/api/loyalty/redeem").send({
    userEmail: "arpita@example.com",
    pointsToRedeem: 350,
  });
  assert.equal(redeemRes.status, 200);
  assert.equal(redeemRes.body.creditValue, 350);
  assert.equal(redeemRes.body.account.points, 1000);
});