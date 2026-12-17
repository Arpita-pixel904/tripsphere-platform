import { Router } from "express";
import { z } from "zod";
import { store } from "../store/memoryStore.js";

const router = Router();

const earnSchema = z.object({
  userEmail: z.string().email(),
  bookingAmount: z.number().positive(),
  bookingReference: z.string().min(2).default("MANUAL"),
});

const redeemSchema = z.object({
  userEmail: z.string().email(),
  pointsToRedeem: z.number().int().positive(),
});

function computeTier(points) {
  if (points >= 5000) return "PLATINUM";
  if (points >= 2500) return "GOLD";
  if (points >= 1000) return "SILVER";
  return "BRONZE";
}

function getOrCreateAccount(email) {
  const normalized = email.toLowerCase();
  if (!store.loyaltyAccounts[normalized]) {
    store.loyaltyAccounts[normalized] = {
      userEmail: normalized,
      points: 0,
      tier: "BRONZE",
      history: [],
    };
  }
  return store.loyaltyAccounts[normalized];
}

router.get("/:email", (req, res) => {
  const account = getOrCreateAccount(req.params.email);
  return res.json({ account });
});

router.post("/earn", (req, res) => {
  const parsed = earnSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const { userEmail, bookingAmount, bookingReference } = parsed.data;
  const account = getOrCreateAccount(userEmail);

  // Earn 1 point per ₹100 spent
  const pointsEarned = Math.floor(bookingAmount / 100);
  account.points += pointsEarned;
  account.tier = computeTier(account.points);
  account.history.unshift({
    type: "EARN",
    points: pointsEarned,
    bookingReference,
    timestamp: new Date().toISOString(),
  });

  return res.status(201).json({ pointsEarned, account });
});

router.post("/redeem", (req, res) => {
  const parsed = redeemSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const { userEmail, pointsToRedeem } = parsed.data;
  const account = getOrCreateAccount(userEmail);

  if (pointsToRedeem > account.points) {
    return res.status(400).json({
      error: `Insufficient points. Available: ${account.points}`,
    });
  }

  // 1 point = ₹1 credit
  account.points -= pointsToRedeem;
  account.tier = computeTier(account.points);
  account.history.unshift({
    type: "REDEEM",
    points: -pointsToRedeem,
    creditValue: pointsToRedeem,
    timestamp: new Date().toISOString(),
  });

  return res.json({
    pointsRedeemed: pointsToRedeem,
    creditValue: pointsToRedeem,
    account,
  });
});

export default router;