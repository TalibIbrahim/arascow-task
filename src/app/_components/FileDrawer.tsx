"use client";

import { useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import styles from "../home.module.css";

export type DrawerFile = {
  key: string;
  short: string;
  tagline: string;
  path: string;
  /** The business's own colours and display face */
  style: CSSProperties;
  title: string;
  offer: string;
  cta: { label: string; href: string; tel?: boolean };
  photo: ReactNode;
};

/**
 * The filing drawer: one folder per business. Open a folder (tap, click or
 * keyboard; not hover, since opening one moves the folders under the
 * pointer) and its file slides out: a page
 * from that business in its own typeface and colours, with its offer and its
 * main action, so a visitor can act without leaving the home page.
 * Every file and link is in the HTML; without JavaScript all files are open.
 */
export function FileDrawer({ files, front }: { files: DrawerFile[]; front: ReactNode }) {
  const id = useId();
  const [open, setOpen] = useState(0);
  const folders = useRef<(HTMLDivElement | null)[]>([]);

  const choose = (i: number) => {
    // One file is always out: the open folder's button does nothing more
    if (open === i) return;
    setOpen(i);
    // Once the file has slid out, bring the whole folder into view if it
    // ended up partly off screen (the folder above it may have closed)
    const el = folders.current[i];
    const file = el?.querySelector<HTMLElement>("[role='region']");
    if (!el || !file) return;
    let done = false;
    const settle = () => {
      if (done) return;
      done = true;
      file.removeEventListener("transitionend", onEnd);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
    };
    // Only the file's own growth counts, not the sheet or photo inside it
    const onEnd = (e: TransitionEvent) => {
      if (e.target === file) settle();
    };
    file.addEventListener("transitionend", onEnd);
    window.setTimeout(settle, 520);
  };

  return (
    <nav className={styles.drawer} aria-label="Our businesses">
      {files.map((f, i) => {
        const isOpen = open === i;
        return (
          <div
            key={f.key}
            ref={(el) => {
              folders.current[i] = el;
            }}
            className={`${styles.folder} ${isOpen ? styles.folderOpen : ""}`}
            style={f.style}
          >
            <h2 className={styles.folderHead}>
              <button
                type="button"
                id={`${id}-h${i}`}
                className={styles.folderButton}
                aria-expanded={isOpen}
                aria-disabled={isOpen || undefined}
                aria-controls={`${id}-f${i}`}
                onClick={() => choose(i)}
              >
                <span className={styles.tab}>{f.short}</span>
                <span className={styles.folderLine}>
                  <span>{f.tagline}</span>
                  <ChevronDown aria-hidden size={18} className={styles.chevron} />
                </span>
              </button>
            </h2>
            <div id={`${id}-f${i}`} role="region" aria-labelledby={`${id}-h${i}`} className={styles.file} data-open={isOpen || undefined}>
              <div className={styles.fileClip}>
                <div className={styles.fileSheet} inert={!isOpen}>
                  <div className={styles.filePhoto}>{f.photo}</div>
                  <div className={styles.fileText}>
                    <p className={styles.fileTitle}>{f.title}</p>
                    <p className={styles.fileOffer}>{f.offer}</p>
                    <div className={styles.fileActions}>
                      <a href={f.cta.href} className={`btn ${styles.fileCta}`} data-track={f.cta.tel ? "call" : undefined}>
                        {f.cta.label}
                      </a>
                      <Link href={f.path} className={styles.fileMore}>
                        See the page <ArrowRight aria-hidden size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
      {front}
    </nav>
  );
}
