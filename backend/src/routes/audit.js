import { Router } from "express";
import { z } from "zod";
import { store } from "../store/memoryStore.js";
import { recordAuditEvent } from "../services/auditService.js";

const router = Router();

const createAuditSchema = z.object({
  actor: z.string().min(1).default("system"),
  action: z.string().min(2),
  resource: z.string().min(2),
  metadata: z.record(z.any()).optional(),
});

router.get("/", (req, res) => {
  const { action, actor } = req.query;
  const filtered = store.auditLogs.filter((entry) => {
    const matchAction = !action || entry.action === String(action);
    const matchActor =
      !actor || entry.actor.toLowerCase().includes(String(actor).toLowerCase());
    return matchAction && matchActor;
  });

  return res.json({ count: filtered.length, logs: filtered });
});

router.post("/", (req, res) => {
  const parsed = createAuditSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const entry = recordAuditEvent(parsed.data);
  return res.status(201).json({ entry });
});

export default router;