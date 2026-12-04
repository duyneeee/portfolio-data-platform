export const RATE_LIMIT_WINDOW_MS = 10_000;
export const RATE_LIMIT_MAX_KEYS = 2000;
export const DEFAULT_RATE_LIMIT_MAX = 40;

const ipBuckets = new Map<string, number[]>();

function getMaxRequests(): number {
  const raw = process.env.EVENT_RATE_LIMIT_MAX;
  if (!raw) return DEFAULT_RATE_LIMIT_MAX;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0
    ? parsed
    : DEFAULT_RATE_LIMIT_MAX;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export function checkRateLimit(
  key: string,
  now: number = Date.now(),
): RateLimitResult {
  const maxRequests = getMaxRequests();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  for (const [bucketKey, timestamps] of ipBuckets.entries()) {
    const valid = timestamps.filter((ts) => ts > cutoff);
    if (valid.length === 0) {
      ipBuckets.delete(bucketKey);
    } else if (valid.length !== timestamps.length) {
      ipBuckets.set(bucketKey, valid);
    }
  }

  const existing = ipBuckets.get(key) ?? [];

  if (existing.length >= maxRequests) {
    const oldestValid = existing[0] ?? now;
    const retryMs = Math.max(1000, oldestValid + RATE_LIMIT_WINDOW_MS - now);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil(retryMs / 1000),
    };
  }

  if (!ipBuckets.has(key) && ipBuckets.size >= RATE_LIMIT_MAX_KEYS) {
    const oldestKey = ipBuckets.keys().next().value;
    if (oldestKey !== undefined) {
      ipBuckets.delete(oldestKey);
    }
  }

  const next = [...existing, now];
  ipBuckets.delete(key);
  ipBuckets.set(key, next);

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - next.length),
    retryAfterSeconds: Math.ceil(RATE_LIMIT_WINDOW_MS / 1000),
  };
}
