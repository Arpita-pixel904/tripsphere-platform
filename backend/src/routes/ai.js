import { Router } from "express";
import { aiPromptSchema } from "../validators/schemas.js";
import { generateTravelRecommendation } from "../services/llmOrchestrator.js";

const router = Router();

router.post("/recommend", (req, res) => {
  const parsed = aiPromptSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const recommendation = generateTravelRecommendation(parsed.data);
  return res.json(recommendation);
});

export default router;