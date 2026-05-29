// Simple in-memory rate limiter for Next.js API Routes / App Router
// Note: In a serverless/Cloud Run environment, this state is per-instance and may reset.
// For a fully distributed rate limiter, you would use Redis (e.g. Upstash Ratelimit).

type RateLimitOptions = {
  windowMs: number;
  max: number;
};

const limits = new Map<string, { count: number; expiresAt: number }>();

export function checkRateLimit(ip: string, options: RateLimitOptions) {
  const now = Date.now();
  const windowMs = options.windowMs;
  const max = options.max;

  const currentLimit = limits.get(ip);

  if (!currentLimit || currentLimit.expiresAt < now) {
    // Reset or initialize
    limits.set(ip, {
      count: 1,
      expiresAt: now + windowMs,
    });
    return { success: true, remaining: max - 1 };
  }

  if (currentLimit.count >= max) {
    return { success: false, remaining: 0 };
  }

  currentLimit.count += 1;
  return { success: true, remaining: max - currentLimit.count };
}

// Memory cleanup interval (optional but recommended to prevent memory leaks)
setInterval(() => {
  const now = Date.now();
  for (const [ip, data] of limits.entries()) {
    if (data.expiresAt < now) {
      limits.delete(ip);
    }
  }
}, 60000); // Clean up every minute
