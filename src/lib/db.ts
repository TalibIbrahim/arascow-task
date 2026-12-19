import "server-only";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

/**
 * Neon Postgres over HTTP: no connection pool to exhaust on serverless.
 * The Vercel–Neon integration sets DATABASE_URL (POSTGRES_URL is accepted too).
 * Without a database the site still works: leads are validated, rate-limited
 * and emailed/logged, they just are not stored.
 */
const url = process.env.DATABASE_URL ?? process.env.POSTGRES_URL ?? "";

let client: NeonQueryFunction<false, false> | null = null;
export function db(): NeonQueryFunction<false, false> | null {
  if (!url) return null;
  client ??= neon(url);
  return client;
}

let ready: Promise<void> | null = null;

/** Creates the tables on first use. Idempotent, runs once per server instance. */
export function ensureSchema(): Promise<void> {
  const sql = db();
  if (!sql) return Promise.resolve();
  ready ??= (async () => {
    await sql`
      create table if not exists leads (
        id uuid primary key default gen_random_uuid(),
        created_at timestamptz not null default now(),
        form_id text not null,
        service text not null,
        name text not null,
        email text,
        phone text,
        message text,
        details jsonb not null default '{}'::jsonb,
        attribution jsonb not null default '{}'::jsonb,
        page text,
        ip_hash text,
        user_agent text,
        status text not null default 'new'
      )`;
    await sql`create index if not exists leads_created_at_idx on leads (created_at desc)`;
    await sql`
      create table if not exists rate_limits (
        key text primary key,
        count integer not null,
        window_start timestamptz not null
      )`;
  })().catch((err) => {
    ready = null; // let the next request retry
    throw err;
  });
  return ready;
}

export type LeadRow = {
  id: string;
  created_at: string;
  form_id: string;
  service: string;
  name: string;
  email: string | null;
  phone: string | null;
  message: string | null;
  details: Record<string, unknown>;
  attribution: Record<string, string>;
  page: string | null;
  status: string;
};
