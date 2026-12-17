import { Router } from "express";
import { z } from "zod";
import { store } from "../store/memoryStore.js";

const router = Router();

const applyPromoSchema = z.object({
  code: z.string().min(2, "Promo code is required"),
  bookingAmount: z.number().positive("bookingAmount must be greater than 0"),
});

router.get("/", (req, res) => {
  const activePromos = store.promos.filter((p) => p.active);
  res.json({ count: activePromos.length, promos: activePromos });
});

router.post("/apply", (req, res) => {
  const parsed = applyPromoSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const normalizedCode = parsed.data.code.trim().toUpperCase();
  const { bookingAmount } = parsed.data;

  const promo = store.promos.find((p) => p.code === normalizedCode && p.active);
  if (!promo) {
    return res.status(404).json({ error: `Promo code '${normalizedCode}' not found or inactive` });
  }

  if (bookingAmount < promo.minBookingAmount) {
    return res.status(400).json({
      error: `Minimum booking amount of ₹${promo.minBookingAmount} required for ${normalizedCode}`,
    });
  }

  let discount = 0;
  if (promo.type === "PERCENT") {
    discount = Math.min(
      Math.round((bookingAmount * promo.value) / 100),
      promo.maxDiscount
    );
  } else {
    discount = Math.min(promo.value, bookingAmount);
  }

  const finalAmount = Math.max(0, Number((bookingAmount - discount).toFixed(2)));

  return res.json({
    code: promo.code,
    originalAmount: bookingAmount,
    discountAmount: discount,
    finalAmount,
    description: promo.description,
  });
});

export default router;