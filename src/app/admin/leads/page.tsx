import { headers } from "next/headers";
import { Suspense } from "react";
import type { Metadata } from "next";
import { isAdmin } from "@/lib/admin-auth";
import type { LeadRow } from "@/lib/db";
import { SERVICES, listLeads, parseService, type ServiceFilter } from "@/lib/leads/admin";
import { DIVISIONS } from "@/lib/site";
import styles from "./admin.module.css";

export const metadata: Metadata = {
  title: "Leads | Larkhaven admin",
  robots: { index: false, follow: false, nocache: true },
};

const LABEL: Record<ServiceFilter, string> = {
  all: "All",
  dental: DIVISIONS.dental.short,
  restoration: DIVISIONS.restoration.short,
  air: DIVISIONS.air.short,
  digital: DIVISIONS.digital.short,
  tax: DIVISIONS.tax.short,
  group: "General",
};

const when = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Chicago" });

export default function LeadsPage({ searchParams }: PageProps<"/admin/leads">) {
  return (
    <main className={styles.shell}>
      <Suspense fallback={<p className={styles.empty}>Loading leads…</p>}>
        <Leads searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Leads({ searchParams }: { searchParams: PageProps<"/admin/leads">["searchParams"] }) {
  // Second lock: the proxy already checked, but the page never trusts that alone.
  if (!isAdmin((await headers()).get("authorization"))) {
    return <p className={styles.empty}>Not authorised.</p>;
  }
  const sp = await searchParams;
  const service = parseService(typeof sp.service === "string" ? sp.service : undefined);
  const rows = await listLeads(service);

  return (
    <>
      <header className={styles.top}>
        <h1 className={styles.title}>Leads</h1>
        <a className={styles.export} href={`/admin/leads/export?service=${service}`}>
          Export CSV
        </a>
      </header>
      <nav className={styles.filters} aria-label="Filter by business">
        {(["all", ...SERVICES] as ServiceFilter[]).map((s) => (
          <a key={s} href={s === "all" ? "/admin/leads" : `/admin/leads?service=${s}`} aria-current={s === service ? "page" : undefined}>
            {LABEL[s]}
          </a>
        ))}
      </nav>
      {rows === null ? (
        <p className={styles.empty}>No database is connected. Set DATABASE_URL (the Vercel–Neon integration does this) and leads will appear here.</p>
      ) : rows.length === 0 ? (
        <p className={styles.empty}>No leads yet{service === "all" ? "" : ` for ${LABEL[service]}`}.</p>
      ) : (
        <>
          <p className={styles.count}>
            {rows.length} {rows.length === 1 ? "lead" : "leads"}, newest first. Times are Carrollton time.
          </p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Received</th>
                  <th scope="col">Business</th>
                  <th scope="col">Name</th>
                  <th scope="col">Contact</th>
                  <th scope="col">Request</th>
                  <th scope="col">Source</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <Row key={r.id} r={r} />
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}

function Row({ r }: { r: LeadRow }) {
  const details = Object.entries(r.details ?? {}).filter(([, v]) => v !== "" && v !== false);
  const a = r.attribution ?? {};
  const source = a.gclid ? "Google Ads" : a.utm_source ? [a.utm_source, a.utm_medium].filter(Boolean).join(" / ") : a.referrer ? new URL(a.referrer, "https://x.invalid").hostname : "Direct";
  return (
    <tr>
      <td className="tabular">{when.format(new Date(r.created_at))}</td>
      <td>{LABEL[parseService(r.service)]}</td>
      <td>{r.name}</td>
      <td>
        {r.email ? <a href={`mailto:${r.email}`}>{r.email}</a> : null}
        {r.phone ? (
          <>
            <br />
            <a href={`tel:${r.phone.replace(/[^\d+]/g, "")}`}>{r.phone}</a>
          </>
        ) : null}
      </td>
      <td>
        {details.length ? (
          <ul className={styles.details}>
            {details.map(([k, v]) => (
              <li key={k}>
                <span>{k}</span> {String(v)}
              </li>
            ))}
          </ul>
        ) : null}
        {r.message ? <p className={styles.message}>{r.message}</p> : null}
      </td>
      <td>
        {source}
        {r.page ? (
          <>
            <br />
            <span className={styles.page}>{r.page}</span>
          </>
        ) : null}
      </td>
    </tr>
  );
}
