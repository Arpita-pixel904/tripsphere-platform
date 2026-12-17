import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import app from "../app.js";

test("POST /api/pricing/quote returns dynamic pricing breakdown (live or fallback)", async () => {
  const res = await request(app).post("/api/pricing/quote").send({
    propertyId: "prop-goa-01",
    roomId: "room-goa-deluxe",
    checkIn: "2026-12-20",
    checkOut: "2026-12-23",
    occupancyRate: 0.85,
    season: "PEAK",
  });

  assert.equal(res.status, 200);
  assert.ok(res.body.source === "pricing-service" || res.body.source === "fallback");
  assert.equal(res.body.breakdown.nights, 3);
  assert.ok(res.body.breakdown.total_amount > res.body.breakdown.dynamic_subtotal);
});

test("POST /api/pricing/quote rejects invalid dates", async () => {
  const res = await request(app).post("/api/pricing/quote").send({
    propertyId: "prop-goa-01",
    roomId: "room-goa-deluxe",
    checkIn: "2026-12-25",
    checkOut: "2026-12-22",
  });

  assert.equal(res.status, 400);
});

test("POST /api/pricing/analytics returns ADR, RevPAR, and demand signal", async () => {
  const res = await request(app).post("/api/pricing/analytics").send({
    propertyId: "prop-goa-01",
    totalRoomsAvailable: 20,
    roomsSold: 16,
    grossRoomRevenue: 120000,
  });

  assert.equal(res.status, 200);
  assert.equal(res.body.occupancy_rate_pct, 80);
  assert.equal(res.body.adr, 7500);
  assert.equal(res.body.revpar, 6000);
  assert.equal(res.body.demand_signal, "HIGH");
});