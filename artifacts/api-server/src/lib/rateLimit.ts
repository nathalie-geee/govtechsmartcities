// Simple in-memory per-IP rate limiter for public, unauthenticated endpoints.
// Bounds low-cost automated abuse (spam submissions, bucket-filling) without
// requiring external infrastructure. State is per-process and resets on restart.

interface RateLimiter {
  isRateLimited(ip: string): boolean;
}

export function createRateLimiter(windowMs: number, max: number): RateLimiter {
  const hitsByIp = new Map<string, number[]>();

  return {
    isRateLimited(ip: string): boolean {
      const now = Date.now();
      const hits = (hitsByIp.get(ip) ?? []).filter((t) => now - t < windowMs);
      hits.push(now);
      hitsByIp.set(ip, hits);
      if (hitsByIp.size > 5000) {
        // Bound memory: drop entries whose most recent hit is outside the window.
        for (const [key, times] of hitsByIp) {
          if (times.every((t) => now - t >= windowMs)) hitsByIp.delete(key);
        }
      }
      return hits.length > max;
    },
  };
}
