import type { ReactNode } from "react";
import Link from "next/link";
import { Phone } from "lucide-react";
import { telHref, type Phone as PhoneT } from "@/lib/site";
import { RevealObserver } from "@/components/RevealObserver";
import { AttributionCapture } from "@/components/forms/AttributionCapture";
import { ActionBarWatcher } from "./ActionBarWatcher";
import { Footer, type Credit } from "./Footer";
import { Header, type HeaderAction } from "./Header";
import styles from "./shell.module.css";

export type Theme = "group" | "dental" | "restoration" | "air" | "digital" | "tax";

type Props = {
  theme: Theme;
  /** next/font variable classes this page needs */
  fontClassName?: string;
  /** Path of the current page, for aria-current in the navigation */
  current: string;
  action: HeaderAction;
  phone?: PhoneT;
  division?: string;
  /** Show the thumb-reach call + action bar on phones */
  actionBar?: { callLabel: string; actionLabel: string; actionHref: string };
  credits?: Credit[];
  lang?: string;
  children: ReactNode;
};

/**
 * Wraps every page: theme tokens, skip link, the shared header and footer,
 * the reveal observer and the attribution capture for the lead forms.
 */
export function SiteShell({
  theme,
  fontClassName = "",
  current,
  action,
  phone,
  division,
  actionBar,
  credits,
  lang = "en-US",
  children,
}: Props) {
  return (
    <div
      className={`theme-${theme} ${fontClassName} ${actionBar ? styles.shellWithBar : ""} min-h-dvh bg-bg text-ink`}
      lang={lang}
      data-theme={theme}
    >
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>
      <Header current={current} action={action} phone={phone} division={division} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer credits={credits} />
      {actionBar && phone ? (
        <div id="action-bar" className={styles.actionBar} role="region" aria-label="Quick actions">
          <a href={telHref(phone)} className="btn btn-ink" data-track="call">
            <Phone aria-hidden size={18} /> {actionBar.callLabel}
          </a>
          <Link href={actionBar.actionHref} className="btn">
            {actionBar.actionLabel}
          </Link>
        </div>
      ) : null}
      {actionBar && phone ? <ActionBarWatcher targetId="action-bar" /> : null}
      <RevealObserver />
      <AttributionCapture />
    </div>
  );
}
