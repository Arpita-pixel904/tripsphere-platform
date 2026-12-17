import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import app from "../app.js";
import { resetStore } from "../store/memoryStore.js";

beforeEach(() => {
  resetStore();
});

test("POST /api/notifications/send dispatches notification and records audit log", async () => {
  const sendRes = await request(app).post("/api/notifications/send").send({
    channel: "EMAIL",
    recipient: "arpita@example.com",
    subject: "Booking Confirmed",
    message: "Your stay at Azure Bay Beachfront Resort is confirmed.",
    bookingReference: "TRP-200001",
  });

  assert.equal(sendRes.status, 201);
  assert.equal(sendRes.body.notification.status, "SENT");

  const auditRes = await request(app).get(
    "/api/audit?action=NOTIFICATION_SENT"
  );
  assert.equal(auditRes.status, 200);
  assert.equal(auditRes.body.count, 1);
  assert.equal(
    auditRes.body.logs[0].metadata.bookingReference,
    "TRP-200001"
  );
});

test("POST /api/audit creates and retrieves structured audit events", async () => {
  const createRes = await request(app).post("/api/audit").send({
    actor: "arpita@example.com",
    action: "BOOKING_CREATED",
    resource: "ord-123",
    metadata: { propertyId: "prop-goa-01" },
  });

  assert.equal(createRes.status, 201);
  assert.equal(createRes.body.entry.action, "BOOKING_CREATED");

  const listRes = await request(app).get("/api/audit?actor=arpita");
  assert.equal(listRes.status, 200);
  assert.equal(listRes.body.count, 1);
});