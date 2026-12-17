export function securityHeaders(req, res, next) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-XSS-Protection", "0");
  next();
}

const requestBuckets = new Map();

export function createRateLimiter({ windowMs = 60_000, max = 120 } = {}) {
  return (req, res, next) => {
    const key = req.ip || "local";
    const now = Date.now();
    const bucket = requestBuckets.get(key) || { count: 0, start: now };

    if (now - bucket.start > windowMs) {
      bucket.count = 1;
      bucket.start = now;
    } else {
      bucket.count += 1;
    }

    requestBuckets.set(key, bucket);

    if (bucket.count > max) {
      return res.status(429).json({
        error: "Too many requests. Please try again later.",
      });
    }

    next();
  };
}