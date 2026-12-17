import { Router } from "express";
import { z } from "zod";
import { store } from "../store/memoryStore.js";

const router = Router();

const wishlistSchema = z.object({
  userEmail: z.string().email("Valid userEmail is required"),
  propertyId: z.string().min(1),
});

router.get("/", (req, res) => {
  const userEmail = String(req.query.userEmail || "").toLowerCase();
  if (!userEmail) {
    return res.status(400).json({ error: "userEmail query parameter is required" });
  }

  const savedIds = store.wishlist
    .filter((w) => w.userEmail === userEmail)
    .map((w) => w.propertyId);

  const properties = store.properties.filter((p) => savedIds.includes(p.id));
  return res.json({ userEmail, count: properties.length, properties });
});

router.post("/", (req, res) => {
  const parsed = wishlistSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const userEmail = parsed.data.userEmail.toLowerCase();
  const { propertyId } = parsed.data;

  const property = store.properties.find((p) => p.id === propertyId);
  if (!property) {
    return res.status(404).json({ error: "Property not found" });
  }

  const exists = store.wishlist.some(
    (w) => w.userEmail === userEmail && w.propertyId === propertyId
  );
  if (!exists) {
    store.wishlist.push({
      userEmail,
      propertyId,
      savedAt: new Date().toISOString(),
    });
  }

  return res.status(201).json({ ok: true, userEmail, propertyId });
});

router.delete("/", (req, res) => {
  const parsed = wishlistSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const userEmail = parsed.data.userEmail.toLowerCase();
  const { propertyId } = parsed.data;

  store.wishlist = store.wishlist.filter(
    (w) => !(w.userEmail === userEmail && w.propertyId === propertyId)
  );

  return res.json({ ok: true, removed: propertyId });
});

export default router;