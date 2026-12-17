import express from "express";
import cors from "cors";
import { securityHeaders, createRateLimiter } from "./middleware/security.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";
import authRouter from "./routes/auth.js";
import sellersRouter from "./routes/sellers.js";
import catalogRouter from "./routes/catalog.js";
import ordersRouter from "./routes/orders.js";
import aiRouter from "./routes/ai.js";
import pricingRouter from "./routes/pricing.js";
import metricsRouter, { trackRequest } from "./routes/metrics.js";
import docsRouter from "./routes/docs.js";
import reviewsRouter from "./routes/reviews.js";
import wishlistRouter from "./routes/wishlist.js";
import promosRouter from "./routes/promos.js";
import loyaltyRouter from "./routes/loyalty.js";
import auditRouter from "./routes/audit.js";
import notificationsRouter from "./routes/notifications.js";

const app = express();

app.use(securityHeaders);
app.use(requestLogger);
app.use(trackRequest);
app.use(createRateLimiter({ windowMs: 60_000, max: 120 }));
app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "tripsphere-backend",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/auth", authRouter);
app.use("/api/sellers", sellersRouter);
app.use("/api/catalog", catalogRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/ai", aiRouter);
app.use("/api/pricing", pricingRouter);
app.use("/api/metrics", metricsRouter);
app.use("/api/docs", docsRouter);
app.use("/api/reviews", reviewsRouter);
app.use("/api/wishlist", wishlistRouter);
app.use("/api/promos", promosRouter);
app.use("/api/loyalty", loyaltyRouter);
app.use("/api/audit", auditRouter);
app.use("/api/notifications", notificationsRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;