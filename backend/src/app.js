import express from "express";
import cors from "cors";
import { securityHeaders, createRateLimiter } from "./middleware/security.js";
import authRouter from "./routes/auth.js";
import sellersRouter from "./routes/sellers.js";
import catalogRouter from "./routes/catalog.js";
import ordersRouter from "./routes/orders.js";
import aiRouter from "./routes/ai.js";
import pricingRouter from "./routes/pricing.js";
import metricsRouter, { trackRequest } from "./routes/metrics.js";

const app = express();

app.use(securityHeaders);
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

app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

export default app;