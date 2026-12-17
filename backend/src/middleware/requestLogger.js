import crypto from "node:crypto";

export function requestLogger(req, res, next) {
  const requestId = req.headers["x-request-id"] || crypto.randomUUID();
  const startedAt = Date.now();

  req.requestId = String(requestId);
  res.setHeader("X-Request-Id", req.requestId);

  res.on("finish", () => {
    const durationMs = Date.now() - startedAt;
    if (process.env.NODE_ENV !== "test") {
      console.log(
        JSON.stringify({
          level: "info",
          requestId: req.requestId,
          method: req.method,
          path: req.originalUrl,
          statusCode: res.statusCode,
          durationMs,
          timestamp: new Date().toISOString(),
        })
      );
    }
  });

  next();
}