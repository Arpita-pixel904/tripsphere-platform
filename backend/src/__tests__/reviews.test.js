import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import app from "../app.js";
import { resetStore } from "../store/memoryStore.js";

beforeEach(() => {
  resetStore();
});

test("POST /api/reviews adds review and recalculates property rating", async () => {
  const res = await request(app).post("/api/reviews").send({
    propertyId: "prop-goa-01",
    guestName: "Arpita Gupta",
    rating: 3,
    comment: "Great beach access, check-in was slightly slow.",
  });

  assert.equal(res.status, 201);
  assert.equal(res.body.updatedPropertyRating, 4.0);

  const listRes = await request(app).get("/api/reviews/prop-goa-01");
  assert.equal(listRes.status, 200);
  assert.equal(listRes.body.count, 2);
  assert.equal(listRes.body.averageRating, 4.0);
});

test("POST/GET/DELETE /api/wishlist saves and removes favorite properties", async () => {
  const addRes = await request(app).post("/api/wishlist").send({
    userEmail: "arpita@example.com",
    propertyId: "prop-jaipur-02",
  });
  assert.equal(addRes.status, 201);

  const getRes = await request(app).get(
    "/api/wishlist?userEmail=arpita@example.com"
  );
  assert.equal(getRes.status, 200);
  assert.equal(getRes.body.count, 1);
  assert.equal(getRes.body.properties[0].id, "prop-jaipur-02");

  const delRes = await request(app).delete("/api/wishlist").send({
    userEmail: "arpita@example.com",
    propertyId: "prop-jaipur-02",
  });
  assert.equal(delRes.status, 200);

  const afterDel = await request(app).get(
    "/api/wishlist?userEmail=arpita@example.com"
  );
  assert.equal(afterDel.body.count, 0);
});