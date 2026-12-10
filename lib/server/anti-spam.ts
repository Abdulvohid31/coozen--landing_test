import { HONEYPOT_FIELD, STARTED_AT_FIELD } from "@/lib/schemas/guard.schema";

export const MIN_FILL_TIME_MS = 3000;
export const RATE_LIMIT_MAX_SUBMISSIONS = 5;
export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

const MAX_TRACKED_KEYS = 5000;

export type SpamVerdict = "ok" | "honeypot" | "too-fast" | "rate-limited";

// Per-process memory: resets on restart and is not shared between replicas.
// It blunts naive floods; it is not a substitute for a limit at the proxy.
const submissions = new Map<string, number[]>();

function pruneExpired(now: number) {
  for (const [key, times] of submissions) {
    if (times.every((time) => now - time >= RATE_LIMIT_WINDOW_MS)) {
      submissions.delete(key);
    }
  }
}

export function isRateLimited(key: string, now = Date.now()): boolean {
  if (submissions.size > MAX_TRACKED_KEYS) pruneExpired(now);

  const recent = (submissions.get(key) ?? []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS,
  );
  if (recent.length >= RATE_LIMIT_MAX_SUBMISSIONS) {
    submissions.set(key, recent);
    return true;
  }
  submissions.set(key, [...recent, now]);
  return false;
}

interface GuardInput {
  values: Record<string, unknown>;
  rateLimitKey: string | null;
  now?: number;
}

export function checkSpam({
  values,
  rateLimitKey,
  now = Date.now(),
}: GuardInput): SpamVerdict {
  const honeypot = values[HONEYPOT_FIELD];
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return "honeypot";
  }

  const startedAt = values[STARTED_AT_FIELD];
  if (typeof startedAt === "number" && now - startedAt < MIN_FILL_TIME_MS) {
    return "too-fast";
  }

  if (rateLimitKey && isRateLimited(rateLimitKey, now)) return "rate-limited";
  return "ok";
}
