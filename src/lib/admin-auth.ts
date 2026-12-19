import { createHash, timingSafeEqual } from "node:crypto";

/**
 * HTTP Basic Auth for the lead admin. Credentials come from ADMIN_USER and
 * ADMIN_PASSWORD; with either unset the admin is closed to everyone.
 * Both sides are hashed to a fixed length first, so timingSafeEqual never
 * throws on a length mismatch and the comparison time says nothing about
 * how close a guess was.
 */
const digest = (s: string) => createHash("sha256").update(s, "utf8").digest();

function safeEqual(a: string, b: string): boolean {
  return timingSafeEqual(digest(a), digest(b));
}

export function adminConfigured(): boolean {
  return Boolean(process.env.ADMIN_USER && process.env.ADMIN_PASSWORD);
}

export function isAdmin(authorization: string | null | undefined): boolean {
  const user = process.env.ADMIN_USER;
  const pass = process.env.ADMIN_PASSWORD;
  if (!user || !pass || !authorization?.startsWith("Basic ")) return false;
  let decoded = "";
  try {
    decoded = Buffer.from(authorization.slice(6).trim(), "base64").toString("utf8");
  } catch {
    return false;
  }
  const sep = decoded.indexOf(":");
  if (sep < 0) return false;
  // Evaluate both comparisons, so a wrong user name costs the same time as a wrong password.
  const userOk = safeEqual(decoded.slice(0, sep), user);
  const passOk = safeEqual(decoded.slice(sep + 1), pass);
  return userOk && passOk;
}

export const AUTH_CHALLENGE = { "WWW-Authenticate": 'Basic realm="Larkhaven leads", charset="UTF-8"' };
