import { AUTH_CHALLENGE, isAdmin } from "@/lib/admin-auth";
import { csvCell, listLeads, parseService } from "@/lib/leads/admin";

/** CSV of the leads (all, or one service with ?service=), for a spreadsheet or a CRM import. */
export async function GET(request: Request) {
  if (!isAdmin(request.headers.get("authorization"))) {
    return new Response("Authentication required", { status: 401, headers: { ...AUTH_CHALLENGE, "Cache-Control": "no-store" } });
  }
  const service = parseService(new URL(request.url).searchParams.get("service"));
  const rows = (await listLeads(service, 10_000)) ?? [];

  const header = ["created_at", "service", "form_id", "name", "email", "phone", "message", "page", "utm_source", "utm_medium", "utm_campaign", "gclid", "referrer", "details", "status", "id"];
  const lines = rows.map((r) =>
    [
      new Date(r.created_at).toISOString(),
      r.service,
      r.form_id,
      r.name,
      r.email,
      r.phone,
      r.message,
      r.page,
      r.attribution?.utm_source,
      r.attribution?.utm_medium,
      r.attribution?.utm_campaign,
      r.attribution?.gclid,
      r.attribution?.referrer,
      r.details,
      r.status,
      r.id,
    ]
      .map(csvCell)
      .join(","),
  );
  const csv = "﻿" + [header.join(","), ...lines].join("\r\n") + "\r\n";
  const stamp = new Date().toISOString().slice(0, 10);
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="larkhaven-leads-${service}-${stamp}.csv"`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
