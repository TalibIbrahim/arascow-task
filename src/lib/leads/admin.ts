import "server-only";
import { db, ensureSchema, type LeadRow } from "@/lib/db";

export const SERVICES = ["dental", "restoration", "air", "digital", "tax", "group"] as const;
export type ServiceFilter = (typeof SERVICES)[number] | "all";

export function parseService(v: string | null | undefined): ServiceFilter {
  return (SERVICES as readonly string[]).includes(v ?? "") ? (v as ServiceFilter) : "all";
}

/** The latest leads, newest first. Returns null when no database is configured. */
export async function listLeads(service: ServiceFilter, limit = 500): Promise<LeadRow[] | null> {
  const sql = db();
  if (!sql) return null;
  await ensureSchema();
  const rows =
    service === "all"
      ? await sql`select id, created_at, form_id, service, name, email, phone, message, details, attribution, page, status
                  from leads order by created_at desc limit ${limit}`
      : await sql`select id, created_at, form_id, service, name, email, phone, message, details, attribution, page, status
                  from leads where service = ${service} order by created_at desc limit ${limit}`;
  return rows as LeadRow[];
}

/** A spreadsheet cell that can't run as a formula (CSV injection) and survives commas, quotes and newlines. */
export function csvCell(v: unknown): string {
  let s = v == null ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
