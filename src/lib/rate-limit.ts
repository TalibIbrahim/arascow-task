import "server-only";
import { db, ensureSchema } from "./db";

/**
 * Fixed-window rate limit per key (hashed IP + form).
 *
 * With a database the counter is shared by every serverless instance, so the
 * limit really holds. Without one it falls back to memory, which only limits a
 * single instance: fine for local development, documented as such.
 */
const WINDOW_SECONDS = 10 * 60;
export const LIMIT = 5;

const memory = new Map<string, { count: number; start: number }>();

export async function hit(key: string): Promise<{ allowed: boolean; remaining: number }> {
  const sql = db();
  if (sql) {
    try {
      await ensureSchema();
      const rows = (await sql`
        insert into rate_limits (key, count, window_start)
        values (${key}, 1, now())
        on conflict (key) do update set
          count = case when rate_limits.window_start < now() - make_interval(secs => ${WINDOW_SECONDS})
                       then 1 else rate_limits.count + 1 end,
          window_start = case when rate_limits.window_start < now() - make_interval(secs => ${WINDOW_SECONDS})
                       then now() else rate_limits.window_start end
        returning count`) as Array<{ count: number }>;
      const count = rows[0]?.count ?? 1;
      // Now and then, drop windows that ended a day ago, so the table stays small
      if (Math.random() < 0.02) {
        sql`delete from rate_limits where window_start < now() - interval '1 day'`.catch(() => {});
      }
      return { allowed: count <= LIMIT, remaining: Math.max(0, LIMIT - count) };
    } catch (err) {
      console.error("[rate-limit] database unavailable, falling back to memory", err);
    }
  }

  const now = Date.now();
  const entry = memory.get(key);
  if (!entry || now - entry.start > WINDOW_SECONDS * 1000) {
    memory.set(key, { count: 1, start: now });
    if (memory.size > 5000) memory.clear(); // bound memory use
    return { allowed: true, remaining: LIMIT - 1 };
  }
  entry.count += 1;
  return { allowed: entry.count <= LIMIT, remaining: Math.max(0, LIMIT - entry.count) };
}

/** Whether a key is over its limit, without counting a new hit. */
export async function isLimited(key: string): Promise<boolean> {
  const sql = db();
  if (sql) {
    try {
      await ensureSchema();
      const rows = (await sql`
        select count from rate_limits
        where key = ${key} and window_start >= now() - make_interval(secs => ${WINDOW_SECONDS})`) as Array<{ count: number }>;
      return (rows[0]?.count ?? 0) >= LIMIT;
    } catch (err) {
      console.error("[rate-limit] database unavailable, falling back to memory", err);
    }
  }
  const entry = memory.get(key);
  return Boolean(entry && Date.now() - entry.start <= WINDOW_SECONDS * 1000 && entry.count >= LIMIT);
}
