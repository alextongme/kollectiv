// A demo sign-in runs bcrypt twice and copies an artist and their posts, and its
// credentials are public. So each address gets a few sign-in attempts per
// window, counted before any database work.
//
// The counts live in this server instance's memory: they reset when it restarts
// and are not shared between instances, so this slows one visitor down rather
// than stopping a determined one. The hard bound is MAX_SANDBOXES in
// lib/sandbox.ts, which is counted in the database.

export const ATTEMPTS_PER_WINDOW = 10;
export const WINDOW_MS = 10 * 60 * 1000;

// What authorize throws, and the login dialog reads (this file has no server
// imports, so the dialog may import these):
/** The address has used up its attempts for this window. */
export const TOO_MANY_ATTEMPTS = "TooManyAttempts";
/** A seed sign-in found MAX_SANDBOXES still in use. */
export const DEMO_FULL = "DemoFull";

const attempts = new Map<string, { count: number; start: number }>();

/** The visitor's address as the host's proxy reports it, or "unknown". */
export function clientAddress(headers: Record<string, unknown> | undefined): string {
  const real = headers?.["x-real-ip"];
  if (typeof real === "string" && real.trim()) return real.trim();
  const forwarded = headers?.["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) return forwarded.split(",")[0].trim();
  return "unknown";
}

/** Counts one attempt from `address`. False once the address has used up its window. */
export function takeAttempt(address: string, now = Date.now()): boolean {
  const entry = attempts.get(address);
  if (!entry || now - entry.start >= WINDOW_MS) {
    // Forget finished windows now and then, so the map only holds recent addresses.
    if (attempts.size >= 10_000) {
      for (const [key, value] of attempts) {
        if (now - value.start >= WINDOW_MS) attempts.delete(key);
      }
    }
    attempts.set(address, { count: 1, start: now });
    return true;
  }
  entry.count += 1;
  return entry.count <= ATTEMPTS_PER_WINDOW;
}

/** Forgets every count. For tests. */
export function resetAttempts() {
  attempts.clear();
}
