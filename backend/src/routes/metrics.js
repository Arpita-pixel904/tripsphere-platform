import { Router } from "express";
import { store } from "../store/memoryStore.js";

const router = Router();
const startedAt = Date.now();
let requestCount = 0;

export function trackRequest(req, res, next) {
  requestCount += 1;
  next();
}

router.get("/", (req, res) => {
  const uptimeSeconds = Math.floor((Date.now() - startedAt) / 1000);
  res.json({
    service: "tripsphere-backend",
    uptimeSeconds,
    totalRequests: requestCount,
    counts: {
      sellers: store.sellers.length,
      properties: store.properties.length,
      orders: store.orders.length,
      users: store.users.length,
    },
    memoryMb: Number((process.memoryUsage().rss / (1024 * 1024)).toFixed(2)),
    timestamp: new Date().toISOString(),
  });
});

export default router;