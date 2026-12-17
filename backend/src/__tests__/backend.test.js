import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import app from "../app.js";
import { resetStore } from "../store/memoryStore.js";

beforeEach(() => {
  resetStore();
});

test("GET /health returns ok status", async () => {
  const res = await request(app).get("/health");
  assert.equal(res.status, 200);
  assert.equal(res.body.status, "ok");
  assert.equal(res.body.service, "tripsphere-backend");
});

test("POST /api/sellers validates input and registers a new property manager", async () => {
  const badRes = await request(app).post("/api/sellers").send({ companyName: "A" });
  assert.equal(badRes.status, 400);

  const okRes = await request(app).post("/api/sellers").send({
    companyName: "Mist Valley Resorts",
    contactEmail: "hello@mistvalley.in",
    city: "Munnar",
  });
  assert.equal(okRes.status, 201);
  assert.equal(okRes.body.seller.companyName, "Mist Valley Resorts");
});

test("GET /api/catalog filters properties by city", async () => {
  const res = await request(app).get("/api/catalog?city=Jaipur");
  assert.equal(res.status, 200);
  assert.equal(res.body.count, 1);
  assert.equal(res.body.properties[0].city, "Jaipur");
});

test("POST /api/orders creates booking, decrements inventory, and cancellation restores it", async () => {
  const orderRes = await request(app).post("/api/orders").send({
    propertyId: "prop-goa-01",
    roomId: "room-goa-deluxe",
    guestName: "Arpita Gupta",
    guestEmail: "arpita@example.com",
    checkIn: "2026-12-20",
    checkOut: "2026-12-23",
    guests: 2,
  });

  assert.equal(orderRes.status, 201);
  assert.equal(orderRes.body.order.nights, 3);
  assert.equal(orderRes.body.order.status, "CONFIRMED");

  const catalogAfterOrder = await request(app).get("/api/catalog/prop-goa-01");
  assert.equal(catalogAfterOrder.body.property.rooms[0].availableRooms, 5);

  const cancelRes = await request(app).patch(
    `/api/orders/${orderRes.body.order.id}/cancel`
  );
  assert.equal(cancelRes.status, 200);
  assert.equal(cancelRes.body.order.status, "CANCELLED");

  const catalogAfterCancel = await request(app).get("/api/catalog/prop-goa-01");
  assert.equal(catalogAfterCancel.body.property.rooms[0].availableRooms, 6);
});

test("POST /api/ai/recommend returns matched stay suggestions", async () => {
  const res = await request(app).post("/api/ai/recommend").send({
    query: "Looking for a beachfront resort in Goa",
    maxBudget: 10000,
    guests: 2,
  });
  assert.equal(res.status, 200);
  assert.ok(res.body.suggestions.length >= 1);
  assert.equal(res.body.suggestions[0].city, "Goa");
});