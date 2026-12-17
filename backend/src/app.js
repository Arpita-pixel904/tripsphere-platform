import express from "express";
import cors from "cors";
import sellersRouter from "./routes/sellers.js";
import catalogRouter from "./routes/catalog.js";
import ordersRouter from "./routes/orders.js";
import aiRouter from "./routes/ai.js";

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "tripsphere-backend",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/sellers", sellersRouter);
app.use("/api/catalog", catalogRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/ai", aiRouter);

app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

export default app;