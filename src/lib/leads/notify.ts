import "server-only";

export type LeadForNotify = {
  id: string;
  formId: string;
  service: string;
  name: string;
  email?: string;
  phone?: string;
  message?: string;
  details: Record<string, string | boolean>;
  attribution: Record<string, string>;
  page?: string;
};

const TIMEOUT_MS = 4000;

function withTimeout(input: string, init: RequestInit) {
  return fetch(input, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) });
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/**
 * Sends the lead to the team. Each channel is optional and switched on by its
 * environment variable, and none of them can fail the submission: the lead is
 * already stored by the time this runs.
 *
 * - RESEND_API_KEY + LEAD_NOTIFY_TO (+ LEAD_NOTIFY_FROM): email via Resend's REST API
 * - LEAD_WEBHOOK_URL: JSON POST, e.g. a Zapier/Make hook or a HubSpot workflow
 */
export async function notifyLead(lead: LeadForNotify): Promise<void> {
  const jobs: Array<Promise<unknown>> = [];

  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFY_TO;
  if (key && to) {
    const fields: Record<string, string | boolean | undefined> = {
      Name: lead.name,
      Email: lead.email,
      Phone: lead.phone,
      ...lead.details,
      Message: lead.message,
      Page: lead.page,
    };
    const rows = Object.entries(fields)
      .filter(([, v]) => v !== undefined && v !== "" && v !== false)
      .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${escapeHtml(k)}</td><td style="white-space:pre-wrap">${escapeHtml(String(v))}</td></tr>`)
      .join("");
    const source = Object.entries(lead.attribution)
      .map(([k, v]) => `${escapeHtml(k)}=${escapeHtml(v)}`)
      .join(" · ");
    jobs.push(
      withTimeout("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.LEAD_NOTIFY_FROM ?? "Larkhaven Leads <onboarding@resend.dev>",
          to: to.split(",").map((s) => s.trim()),
          reply_to: lead.email || undefined,
          subject: `New ${lead.service} lead: ${lead.name}`,
          html: `<h2 style="font-family:Georgia,serif">New enquiry (${escapeHtml(lead.formId)})</h2><table>${rows}</table><p style="color:#666;font-size:13px">Source: ${source || "direct"}<br>Lead ID ${escapeHtml(lead.id)}</p>`,
        }),
      }).then((r) => {
        if (!r.ok) throw new Error(`Resend ${r.status}`);
      }),
    );
  }

  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    jobs.push(
      withTimeout(hook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: "lead.created", lead }),
      }).then((r) => {
        if (!r.ok) throw new Error(`Webhook ${r.status}`);
      }),
    );
  }

  const results = await Promise.allSettled(jobs);
  for (const r of results) if (r.status === "rejected") console.error("[lead] notification failed:", r.reason);
}
