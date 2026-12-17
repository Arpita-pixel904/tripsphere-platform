import { Router } from "express";
import { z } from "zod";
import { store } from "../store/memoryStore.js";

const router = Router();

const createReviewSchema = z.object({
  propertyId: z.string().min(1),
  guestName: z.string().min(2, "Guest name is required"),
  rating: z.number().int().min(1).max(5),
  comment: z.string().min(5, "Comment must be at least 5 characters").max(500),
});

router.get("/:propertyId", (req, res) => {
  const { propertyId } = req.params;
  const property = store.properties.find((p) => p.id === propertyId);
  if (!property) {
    return res.status(404).json({ error: "Property not found" });
  }

  const items = store.reviews.filter((r) => r.propertyId === propertyId);
  const avgRating =
    items.length > 0
      ? Number((items.reduce((sum, r) => sum + r.rating, 0) / items.length).toFixed(1))
      : property.rating;

  return res.json({
    propertyId,
    count: items.length,
    averageRating: avgRating,
    reviews: items,
  });
});

router.post("/", (req, res) => {
  const parsed = createReviewSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const { propertyId, guestName, rating, comment } = parsed.data;
  const property = store.properties.find((p) => p.id === propertyId);
  if (!property) {
    return res.status(404).json({ error: "Property not found" });
  }

  const review = {
    id: `rev-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    propertyId,
    guestName: guestName.trim(),
    rating,
    comment: comment.trim(),
    createdAt: new Date().toISOString(),
  };

  store.reviews.unshift(review);

  const propReviews = store.reviews.filter((r) => r.propertyId === propertyId);
  property.rating = Number(
    (propReviews.reduce((sum, r) => sum + r.rating, 0) / propReviews.length).toFixed(1)
  );

  return res.status(201).json({ review, updatedPropertyRating: property.rating });
});

export default router;