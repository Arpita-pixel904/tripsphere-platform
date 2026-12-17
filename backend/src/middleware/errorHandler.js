export function notFoundHandler(req, res) {
  res.status(404).json({
    error: `Route not found: ${req.method} ${req.originalUrl}`,
    requestId: req.requestId || null,
  });
}

export function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || err.status || 500;
  const isProd = process.env.NODE_ENV === "production";

  res.status(statusCode).json({
    error: statusCode >= 500 && isProd ? "Internal server error" : err.message || "Unexpected error",
    requestId: req.requestId || null,
    ...(isProd ? {} : { stack: err.stack }),
  });
}