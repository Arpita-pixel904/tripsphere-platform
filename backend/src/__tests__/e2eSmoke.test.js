import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import app from "../app.js";
import { resetStore } from "../store/memoryStore.js";

beforeEach(() => {
  resetStore();
});

test("E2E TripSphere traveler journey completes cleanly across all modules", async () => {
  // 1. Register traveler
  const regRes = await request(app).post("/api/auth/register").send({
    name: "Arpita Gupta",
    email: "arpita@example.com",
    password: "password123",
    role: "traveler",
  });
  assert.equal(regRes.status, 201);
  assert.ok(regRes.body.token);

  // 2. Search catalog
  const catalogRes = await request(app).get("/api/catalog?city=Goa");
  assert.equal(catalogRes.status, 200);
  const property = catalogRes.body.properties[0];
  const room = property.rooms[0];

  // 3. Get dynamic pricing quote (live or fallback)
  const quoteRes = await request(app).post("/api/pricing/quote").send({
    propertyId: property.id,
    roomId: room.id,
    checkIn: "2026-12-20",
    checkOut: "2026-12-23",
    occupancyRate: 0.8,
    season: "PEAK",
  });
  assert.equal(quoteRes.status, 200);
  assert.ok(quoteRes.body.breakdown.total_amount > 0);

  // 4. Apply promo code
  const promoRes = await request(app).post("/api/promos/apply").send({
    code: "WELCOME10",
    bookingAmount: quoteRes.body.breakdown.total_amount,
  });
  assert.equal(promoRes.status, 200);
  assert.ok(promoRes.body.discountAmount > 0);

  // 5. Create reservation
  const orderRes = await request(app).post("/api/orders").send({
    propertyId: property.id,
    roomId: room.id,
    guestName: "Arpita Gupta",
    guestEmail: "arpita@example.com",
    checkIn: "2026-12-20",
    checkOut: "2026-12-23",
    guests: 2,
  });
  assert.equal(orderRes.status, 201);
  assert.equal(orderRes.body.order.status, "CONFIRMED");

  // 6. Earn loyalty points
  const loyaltyRes = await request(app).post("/api/loyalty/earn").send({
    userEmail: "arpita@example.com",
    bookingAmount: orderRes.body.order.totalAmount,
    bookingReference: orderRes.body.order.bookingReference,
  });
  assert.equal(loyaltyRes.status, 201);
  assert.ok(loyaltyRes.body.pointsEarned > 0);

  // 7. Submit review
  const reviewRes = await request(app).post("/api/reviews").send({
    propertyId: property.id,
    guestName: "Arpita Gupta",
    rating: 5,
    comment: "Smooth booking and fantastic stay!",
  });
  assert.equal(reviewRes.status, 201);

  // 8. Dispatch booking confirmation notification (also logs audit event)
  const notifyRes = await request(app).post("/api/notifications/send").send({
    channel: "EMAIL",
    recipient: "arpita@example.com",
    subject: "Booking Confirmed",
    message: `Reference ${orderRes.body.order.bookingReference} confirmed.`,
    bookingReference: orderRes.body.order.bookingReference,
  });
  assert.equal(notifyRes.status, 201);

  // 9. Verify audit trail & metrics
  const auditRes = await request(app).get("/api/audit?action=NOTIFICATION_SENT");
  assert.equal(auditRes.status, 200);
  assert.equal(auditRes.body.count, 1);

  const metricsRes = await request(app).get("/api/metrics");
  assert.equal(metricsRes.status, 200);
  assert.equal(metricsRes.body.counts.orders, 1);
});