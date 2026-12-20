import Link from "next/link";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { BRAND, DIVISION_LIST, NAV_PRIMARY, telHref, type Phone as PhoneT } from "@/lib/site";
import { MenuFocusTrap } from "./MenuFocusTrap";
import styles from "./shell.module.css";

export type HeaderAction = { label: string; href: string };

type Props = {
  current: string;
  action: HeaderAction;
  phone?: PhoneT;
  /** Small division name shown after the wordmark on service pages */
  division?: string;
};

/**
 * The same bar on every page: wordmark, a services menu, two links, one action.
 * Menus use the native Popover API: no JavaScript needed, Escape and outside
 * click close them, focus returns to the trigger. While the full-screen phone
 * menu is open, MenuFocusTrap makes the page behind it inert.
 */
export function Header({ current, action, phone, division }: Props) {
  return (
    <header className={styles.header}>
      <div className={`frame ${styles.bar}`}>
        {/* The accessible name starts with the visible text (WCAG 2.5.3) */}
        <Link href="/" className={styles.wordmark}>
          <span>Larkhaven</span>
          {division ? <span className={styles.division}>{division}</span> : null}
          <span className="sr-only">{division ? `, ${BRAND.name} home` : " Group home"}</span>
        </Link>

        <nav aria-label="Main" className={styles.nav}>
          <button type="button" className={styles.navButton} popoverTarget="services-menu">
            Services
          </button>
          {NAV_PRIMARY.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.navLink}
              aria-current={current === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          {phone ? (
            <a href={telHref(phone)} className={styles.phone} data-track="call" aria-label={`Call ${phone.display}`}>
              <Phone aria-hidden size={18} strokeWidth={2} />
              <span className={styles.phoneText}>{phone.display}</span>
            </a>
          ) : null}
          <Link href={action.href} className={`btn ${styles.cta}`}>
            {action.label}
          </Link>
          <button type="button" className={styles.menuButton} popoverTarget="site-menu" aria-label="Open menu">
            <Menu aria-hidden size={24} />
          </button>
        </div>
      </div>

      {/* Desktop services panel */}
      <div id="services-menu" popover="auto" className={styles.servicesPanel}>
        <div className="frame">
          <p className={styles.panelTitle}>Five businesses, one standard</p>
          <ul className={styles.serviceList}>
            {DIVISION_LIST.map((d) => (
              <li key={d.key}>
                <Link
                  href={d.path}
                  className={styles.serviceLink}
                  aria-current={current === d.path ? "page" : undefined}
                >
                  <span className={styles.swatch} style={{ background: d.swatch.bg }} aria-hidden />
                  <span className={styles.serviceName}>{d.name}</span>
                  <span className={styles.serviceTag}>
                    {d.tagline} · {d.area}
                  </span>
                  <ArrowUpRight aria-hidden size={20} className={styles.serviceArrow} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile menu sheet */}
      <div id="site-menu" popover="auto" className={styles.sheet} aria-label="Site menu">
        <div className={styles.sheetTop}>
          <span className={styles.wordmark}>Larkhaven</span>
          <button type="button" popoverTarget="site-menu" popoverTargetAction="hide" className={styles.menuButton} aria-label="Close menu">
            <X aria-hidden size={26} />
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul className={styles.sheetList}>
            {DIVISION_LIST.map((d) => (
              <li key={d.key}>
                <Link href={d.path} className={styles.sheetLink} aria-current={current === d.path ? "page" : undefined}>
                  <span className={styles.swatch} style={{ background: d.swatch.bg }} aria-hidden />
                  <span>
                    {d.name}
                    <span className={styles.sheetTag}>{d.tagline}</span>
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/" className={styles.sheetLinkPlain} aria-current={current === "/" ? "page" : undefined}>
                Home
              </Link>
            </li>
            {NAV_PRIMARY.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.sheetLinkPlain} aria-current={current === item.href ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.sheetFoot}>
          {phone ? (
            <a href={telHref(phone)} className="btn btn-ink" data-track="call">
              <Phone aria-hidden size={18} /> Call {phone.display}
            </a>
          ) : null}
          <Link href={action.href} className="btn">
            {action.label}
          </Link>
        </div>
      </div>
      <MenuFocusTrap targetId="site-menu" />
    </header>
  );
}
