import { Router } from "express";
import { store } from "../store/memoryStore.js";
import { createSellerSchema } from "../validators/schemas.js";

const router = Router();

router.get("/", (req, res) => {
  res.json({ sellers: store.sellers });
});

router.post("/", (req, res) => {
  const parsed = createSellerSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const newSeller = {
    id: `seller-${Date.now()}`,
    ...parsed.data,
    verified: true,
    createdAt: new Date().toISOString(),
  };

  store.sellers.push(newSeller);
  return res.status(201).json({ seller: newSeller });
});

export default router;