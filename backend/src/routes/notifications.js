import { Router } from "express";
import { z } from "zod";
import { store } from "../store/memoryStore.js";
import { recordAuditEvent } from "../services/auditService.js";

const router = Router();

const sendNotificationSchema = z.object({
  channel: z.enum(["EMAIL", "SMS", "WHATSAPP"]),
  recipient: z.string().min(3),
  subject: z.string().min(2).default("TripSphere Notification"),
  message: z.string().min(5),
  bookingReference: z.string().optional(),
});

router.get("/", (req, res) => {
  return res.json({
    count: store.notifications.length,
    notifications: store.notifications,
  });
});

router.post("/send", (req, res) => {
  const parsed = sendNotificationSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const notification = {
    id: `ntf-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    ...parsed.data,
    status: "SENT",
    dispatchedAt: new Date().toISOString(),
  };

  store.notifications.unshift(notification);
  recordAuditEvent({
    actor: "notification-service",
    action: "NOTIFICATION_SENT",
    resource: notification.id,
    metadata: {
      channel: notification.channel,
      recipient: notification.recipient,
      bookingReference: notification.bookingReference || null,
    },
  });

  return res.status(201).json({ notification });
});

export default router;