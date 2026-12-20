#!/usr/bin/env node
/**
 * Screen QA for the marketing site.
 *
 * Usage:
 *   node scripts/qa/screens.mjs [baseUrl] [--only=screens,links,forms,nojs,lighthouse]
 *
 *   baseUrl  defaults to http://localhost:3100 (a running production build).
 *   --only   comma list of steps to run. Default: all of them.
 *   --strict exit 1 on any blocking issue (overflow, clipped text, axe, console
 *            errors, broken images or links, failed forms). Used by CI.
 *            screens     every route x width: overflow, tap targets, small text,
 *                        broken images, failed requests, console errors, scroll
 *                        reveal, phone action bar, mobile menu (390) and axe
 *                        (1440 + 390)
 *            links       crawl internal hrefs found on the routes, check status
 *                        and #fragment targets
 *            forms       /contact empty + valid submit, accounting tax-consult
 *                        submit (3 submits)
 *            nojs        /contact with JavaScript off: renders + one submit
 *            lighthouse  mobile Lighthouse for three pages (needs network for npx)
 *
 * Nothing on the site is changed. Outputs go to test-results/qa/:
 *   report.json        every finding, machine readable
 *   screens/*.png      full-page screenshots per route and width
 *   lh-*.json          Lighthouse reports
 *
 * Browser: the locally installed Chrome (playwright-core ships no browsers).
 * Override with CHROME_PATH.
 */
import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUT = path.join(ROOT, "test-results", "qa");
const SHOTS = path.join(OUT, "screens");
const AXE_PATH = path.join(ROOT, "node_modules", "axe-core", "axe.min.js");
const CHROME =
  process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";

const args = process.argv.slice(2);
const BASE = (args.find((a) => !a.startsWith("--")) ?? "http://localhost:3100").replace(/\/$/, "");
const onlyArg = args.find((a) => a.startsWith("--only="));
const STEPS = new Set(
  onlyArg ? onlyArg.slice(7).split(",") : ["screens", "links", "forms", "nojs", "lighthouse"],
);

const ROUTES = [
  "/",
  "/about",
  "/contact",
  "/dentist-carrollton-tx",
  "/water-damage-restoration-carrollton-tx",
  "/business-class-flights",
  "/google-ads-agency-london",
  "/accounting-services-carrollton-tx",
  "/privacy-policy",
  "/thank-you?form=dental-booking",
  "/this-page-does-not-exist",
];
const NOT_FOUND_ROUTE = "/this-page-does-not-exist";

/** width -> viewport + device flags */
const WIDTHS = [
  { width: 320, height: 640, touch: true },
  { width: 360, height: 800, touch: true },
  { width: 390, height: 844, touch: true },
  { width: 768, height: 1024, touch: true },
  { width: 1024, height: 900, touch: false },
  { width: 1440, height: 900, touch: false },
  { width: 1920, height: 1080, touch: false },
];
const PHONE_WIDTHS = new Set([360, 390]);
const AXE_WIDTHS = new Set([390, 1440]);
const MENU_WIDTH = 390;
const CONCURRENCY = 3;

const report = {
  base: BASE,
  startedAt: new Date().toISOString(),
  screens: [],
  links: null,
  forms: null,
  nojs: null,
  lighthouse: null,
};

const slug = (route) =>
  route === "/" ? "home" : route.replace(/^\//, "").replace(/[^a-z0-9]+/gi, "-").replace(/-$/, "");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Go to a URL, retrying briefly if the server is restarting. */
async function gotoWithRetry(page, url, opts = {}) {
  let lastErr;
  for (let i = 0; i < 5; i++) {
    try {
      return await page.goto(url, { waitUntil: "load", timeout: 45000, ...opts });
    } catch (err) {
      lastErr = err;
      if (!/ERR_CONNECTION_REFUSED|ERR_EMPTY_RESPONSE|ECONNRESET/.test(String(err))) throw err;
      await sleep(3000);
    }
  }
  throw lastErr;
}

async function fetchWithRetry(url, opts = {}) {
  let lastErr;
  for (let i = 0; i < 5; i++) {
    try {
      return await fetch(url, { redirect: "follow", ...opts });
    } catch (err) {
      lastErr = err;
      await sleep(3000);
    }
  }
  throw lastErr;
}

/* ------------------------------------------------------------------------ */
/* In-page helpers. Injected once per page; everything below runs in the    */
/* browser.                                                                 */
/* ------------------------------------------------------------------------ */
const PAGE_HELPERS = () => {
  /** Short, readable CSS path for an element (max 4 levels). */
  window.__qaSel = (el) => {
    const parts = [];
    let node = el;
    while (node && node.nodeType === 1 && parts.length < 4) {
      let part = node.tagName.toLowerCase();
      if (node.id) {
        parts.unshift(`${part}#${CSS.escape(node.id)}`);
        break;
      }
      const cls = [...node.classList].slice(0, 2).map((c) => `.${CSS.escape(c)}`).join("");
      part += cls;
      const parent = node.parentElement;
      if (parent) {
        const same = [...parent.children].filter((c) => c.tagName === node.tagName);
        if (same.length > 1) part += `:nth-of-type(${same.indexOf(node) + 1})`;
      }
      parts.unshift(part);
      node = node.parentElement;
    }
    return parts.join(" > ");
  };

  /** Is the element rendered and not visually hidden? */
  window.__qaVisible = (el) => {
    if (!el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    // sr-only style clipping
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.clipPath === "inset(50%)" || (cs.clip && cs.clip !== "auto" && cs.position === "absolute")) {
        const nr = n.getBoundingClientRect();
        if (nr.width <= 2 || nr.height <= 2) return false;
      }
    }
    return true;
  };

  window.__qaText = (el) => (el.innerText || el.getAttribute("aria-label") || el.value || "").trim().replace(/\s+/g, " ").slice(0, 60);
};

/** Check 1: horizontal overflow and the elements that cause it. */
const CHECK_OVERFLOW = () => {
  const vw = document.documentElement.clientWidth;
  const sw = document.documentElement.scrollWidth;
  const clips = (el) => {
    const cs = getComputedStyle(el);
    return ["auto", "scroll", "hidden", "clip"].includes(cs.overflowX);
  };
  const offenders = [];
  for (const el of document.body.querySelectorAll("*")) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if (r.right <= vw + 1) continue;
    // Clipped by (or inside) an ancestor scroller/clipper other than html/body
    let clipped = false;
    for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
      if (clips(p)) {
        clipped = true;
        break;
      }
    }
    if (clipped) continue;
    const cs = getComputedStyle(el);
    if (cs.position === "fixed" && cs.visibility === "hidden") continue;
    if (!el.checkVisibility({ checkVisibilityCSS: true })) continue;
    offenders.push({ el, right: Math.round(r.right), width: Math.round(r.width) });
  }
  // Report the outermost offenders (their parent is not itself an offender)
  const set = new Set(offenders.map((o) => o.el));
  const outer = offenders.filter((o) => !set.has(o.el.parentElement));
  const bodyCs = getComputedStyle(document.body);
  const htmlCs = getComputedStyle(document.documentElement);
  return {
    viewport: vw,
    scrollWidth: sw,
    overflows: sw > vw,
    // html/body clip the overflow, so scrollWidth hides it
    masked: ["hidden", "clip"].includes(bodyCs.overflowX) || ["hidden", "clip"].includes(htmlCs.overflowX),
    offenders: outer.slice(0, 12).map((o) => ({
      selector: window.__qaSel(o.el),
      right: o.right,
      width: o.width,
      text: window.__qaText(o.el).slice(0, 40),
    })),
    offenderCount: offenders.length,
  };
};

/** Check 2: tap targets under 44x44 (touch widths only). */
const CHECK_TAP_TARGETS = (root) => {
  const scope = root ? document.querySelector(root) : document;
  const els = scope.querySelectorAll(
    'a[href], button, input:not([type="hidden"]), select, textarea, summary, [role="button"]',
  );
  const out = [];
  for (const el of els) {
    if (el.closest('[aria-hidden="true"], [inert]')) continue;
    if (el.tabIndex < 0 && el.matches('input[name="fax_number"]')) continue; // honeypot
    // Inline links inside running text are exempt (WCAG 2.5.8 inline exception)
    if (el.tagName === "A") {
      const parent = el.parentElement;
      if (parent && /^(P|LI)$/.test(parent.tagName)) {
        const own = (el.textContent || "").trim().length;
        const all = (parent.textContent || "").trim().length;
        if (all > own + 2) continue;
      }
    }
    // An input inside (or tied to) a label is hit through the label
    let target = el;
    if (el.tagName === "INPUT" || el.tagName === "SELECT" || el.tagName === "TEXTAREA") {
      const label = el.closest("label") || (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`));
      if (label && window.__qaVisible(label)) {
        const lr = label.getBoundingClientRect();
        const er = el.getBoundingClientRect();
        if (lr.width * lr.height > er.width * er.height) target = label;
      }
    }
    if (!window.__qaVisible(target)) continue;
    const r = target.getBoundingClientRect();
    if (r.width >= 44 && r.height >= 44) continue;
    out.push({
      selector: window.__qaSel(el),
      via: target === el ? undefined : "label",
      text: window.__qaText(el) || window.__qaText(target),
      size: `${Math.round(r.width)}x${Math.round(r.height)}`,
    });
  }
  return out;
};

/** Check 3: visible text under 12px. */
const CHECK_SMALL_TEXT = () => {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Map();
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (!n.nodeValue.trim()) continue;
    const el = n.parentElement;
    if (!el || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(el.tagName)) continue;
    const size = parseFloat(getComputedStyle(el).fontSize);
    if (size >= 12) continue;
    if (!window.__qaVisible(el)) continue;
    const sel = window.__qaSel(el);
    const key = `${sel}|${size}`;
    if (!seen.has(key)) seen.set(key, { selector: sel, fontSize: size, text: n.nodeValue.trim().slice(0, 50), count: 0 });
    seen.get(key).count++;
  }
  return [...seen.values()];
};

/** Extra check: email addresses that wrap mid-address onto two lines. */
const CHECK_SPLIT_EMAILS = () => {
  const out = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const match = n.nodeValue.match(/[^\s@]+@[^\s@]+\.[a-z]{2,}/i);
    if (!match || !window.__qaVisible(n.parentElement)) continue;
    const range = document.createRange();
    const start = n.nodeValue.indexOf(match[0]);
    range.setStart(n, start);
    range.setEnd(n, start + match[0].length);
    const tops = new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top)));
    if (tops.size > 1) out.push({ selector: window.__qaSel(n.parentElement), text: match[0], lines: tops.size });
  }
  return out;
};

/** Check 4a: broken images. */
const CHECK_IMAGES = () =>
  [...document.images]
    .filter((img) => img.complete && img.naturalWidth === 0)
    .map((img) => ({ selector: window.__qaSel(img), src: img.currentSrc || img.src, alt: img.alt }));

/**
 * Check 7: reveal elements left invisible after a full scroll. Each one gets a
 * reason: inside a horizontal scroller (reveals on swipe, expected), clipped
 * by an overflow:hidden ancestor (never intersects, so never reveals), or
 * unknown.
 */
const CHECK_REVEAL = () =>
  [...document.querySelectorAll("[data-reveal]")]
    // Elements not rendered at this width (display: none) are not hidden content
    .filter((el) => el.getClientRects().length > 0 && parseFloat(getComputedStyle(el).opacity) === 0)
    .map((el) => {
      let reason = "unknown";
      const r = el.getBoundingClientRect();
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const cs = getComputedStyle(p);
        const pr = p.getBoundingClientRect();
        if (["auto", "scroll"].includes(cs.overflowX) && p.scrollWidth > p.clientWidth) {
          reason = "in horizontal scroller (reveals on swipe)";
          break;
        }
        if ([cs.overflowX, cs.overflowY].some((v) => v === "hidden" || v === "clip")) {
          if (r.top >= pr.bottom - 1 || r.bottom <= pr.top + 1 || r.left >= pr.right - 1 || r.right <= pr.left + 1) {
            reason = `clipped out of ${window.__qaSel(p)}`;
            break;
          }
        }
      }
      return { selector: window.__qaSel(el), text: window.__qaText(el).slice(0, 40), reason };
    });

/**
 * Extra check: text cut off by an overflow:hidden/clip ancestor (content taller
 * or wider than its box). Horizontal scrollers and visually hidden text are
 * skipped.
 */
const CHECK_CLIPPED_TEXT = () => {
  const out = [];
  const seen = new Set();
  const blocks = document.body.querySelectorAll("p, h1, h2, h3, h4, h5, h6, li, dt, dd, blockquote, figcaption, label, a, button, td, th");
  for (const el of blocks) {
    if (!el.innerText || !el.innerText.trim()) continue;
    if (el.closest('[aria-hidden="true"]')) continue;
    if (!window.__qaVisible(el)) continue;
    const r = el.getBoundingClientRect();
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const cs = getComputedStyle(p);
      if (["auto", "scroll"].includes(cs.overflowX) || ["auto", "scroll"].includes(cs.overflowY)) break;
      const clipY = cs.overflowY === "hidden" || cs.overflowY === "clip";
      const clipX = cs.overflowX === "hidden" || cs.overflowX === "clip";
      if (!clipX && !clipY) continue;
      const pr = p.getBoundingClientRect();
      if (pr.width <= 2 || pr.height <= 2) break; // sr-only wrapper
      const cutY = clipY ? Math.max(0, r.bottom - pr.bottom, pr.top - r.top) : 0;
      const cutX = clipX ? Math.max(0, r.right - pr.right, pr.left - r.left) : 0;
      if (cutY > 2 || cutX > 2) {
        const key = window.__qaSel(el);
        if (!seen.has(key)) {
          seen.add(key);
          out.push({ selector: key, text: el.innerText.trim().replace(/\s+/g, " ").slice(0, 50), clippedBy: window.__qaSel(p), cutPx: Math.round(Math.max(cutX, cutY)), axis: cutY > cutX ? "y" : "x" });
        }
      }
      break;
    }
  }
  return out;
};

/**
 * Check 7b: a visible box (background or border) whose text runs out past its
 * bottom edge, onto whatever comes next. Usually a fixed height or aspect
 * ratio on a card at an in-between width.
 */
const CHECK_SPILL = () => {
  const out = [];
  for (const el of document.body.querySelectorAll("div, li, article, section, aside, figure, a")) {
    if (!window.__qaVisible(el) || el.closest('[aria-hidden="true"]')) continue;
    const cs = getComputedStyle(el);
    if (cs.overflowY !== "visible" || cs.position === "fixed" || cs.display === "inline" || cs.display === "contents") continue;
    const boxed = cs.backgroundColor !== "rgba(0, 0, 0, 0)" || parseFloat(cs.borderBottomWidth) > 0 || cs.backgroundImage !== "none";
    if (!boxed) continue;
    const r = el.getBoundingClientRect();
    if (r.height < 40 || r.width < 40) continue;
    // Lowest in-flow text inside the box
    let lowest = r.bottom;
    let what = "";
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!n.textContent.trim()) continue;
      const host = n.parentElement;
      if (!host || !window.__qaVisible(host) || host.closest('[aria-hidden="true"]')) continue;
      let abs = false;
      for (let p = host; p && p !== el; p = p.parentElement) {
        const pcs = getComputedStyle(p);
        if (pcs.position === "absolute" || pcs.position === "fixed" || pcs.overflowY !== "visible") { abs = true; break; }
      }
      if (abs) continue;
      const range = document.createRange();
      range.selectNodeContents(n);
      const b = range.getBoundingClientRect().bottom;
      if (b > lowest) { lowest = b; what = n.textContent.trim().slice(0, 40); }
    }
    const spill = lowest - r.bottom;
    if (spill > 4) out.push({ selector: window.__qaSel(el), text: what, spillPx: Math.round(spill) });
  }
  // Report the innermost box only
  return out.filter((o, i) => !out.some((p, j) => j > i && p.text === o.text));
};

/** Check 8 helper: what is on top of the centre of an element right now. */
const COVER_STATE = (sel) => {
  const el = document.querySelector(sel);
  const bar = document.getElementById("action-bar");
  if (!el) return null;
  const r = el.getBoundingClientRect();
  const barCs = bar ? getComputedStyle(bar) : null;
  const br = bar ? bar.getBoundingClientRect() : null;
  const barOnScreen =
    !!bar &&
    bar.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) &&
    br.top < window.innerHeight &&
    br.bottom > 0 &&
    barCs.pointerEvents !== "none";
  // Centre and two inner points (corners are skipped: rounded corners hit the parent)
  const points = [
    [r.left + r.width / 2, r.top + r.height / 2],
    [r.left + r.width * 0.2, r.top + r.height / 2],
    [r.right - r.width * 0.2, r.top + r.height / 2],
  ];
  const coveredBy = [];
  let consentOver = false;
  for (const [x, y] of points) {
    if (y < 0 || y > window.innerHeight) continue;
    const top = document.elementFromPoint(x, y);
    if (!top || top === el || el.contains(top)) continue;
    // The cookie banner (analytics builds only) sits over the foot of the
    // screen until the visitor chooses; it is reported apart from the bar
    if (top.closest('[role="dialog"]')) consentOver = true;
    else coveredBy.push(window.__qaSel(top));
  }
  const overlap =
    barOnScreen && br.top < r.bottom && br.bottom > r.top && br.left < r.right && br.right > r.left;
  return {
    button: { top: Math.round(r.top), bottom: Math.round(r.bottom), height: Math.round(r.height) },
    bar: br ? { top: Math.round(br.top), bottom: Math.round(br.bottom), away: bar.hasAttribute("data-away"), onScreen: barOnScreen } : null,
    overlapsBar: !!overlap,
    coveredBy: [...new Set(coveredBy)],
    consentOver,
  };
};

/** Scroll the full page slowly so scroll reveals fire, then back to the top. */
async function slowScroll(page) {
  const vh = page.viewportSize().height;
  let y = 0;
  for (let guard = 0; guard < 400; guard++) {
    const max = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
    if (y >= max) break;
    y = Math.min(y + Math.round(vh * 0.45), max);
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
    await sleep(140);
  }
  await sleep(900); // let the last transitions finish
}

/* ------------------------------------------------------------------------ */
/* Step: screens                                                            */
/* ------------------------------------------------------------------------ */
async function testScreen(browser, route, vp, axeSource, linkSink) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    isMobile: vp.touch,
    hasTouch: vp.touch,
    deviceScaleFactor: 1,
    reducedMotion: "no-preference",
  });
  const page = await ctx.newPage();
  const url = BASE + route;
  const result = { route, width: vp.width, issues: {} };
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    // The deliberate 404 route logs its own document 404; that is expected
    if (route === NOT_FOUND_ROUTE && /404/.test(text) && /Failed to load resource/.test(text)) return;
    consoleErrors.push(text.slice(0, 300));
  });
  page.on("pageerror", (err) => pageErrors.push(String(err).slice(0, 300)));
  page.on("response", (res) => {
    if (res.status() < 400) return;
    if (route === NOT_FOUND_ROUTE && res.request().isNavigationRequest()) return;
    failedRequests.push({ url: res.url(), status: res.status() });
  });
  page.on("requestfailed", (req) => {
    const failure = req.failure()?.errorText ?? "failed";
    // Prefetches cancelled by navigation/scroll are normal noise
    if (failure === "net::ERR_ABORTED") return;
    failedRequests.push({ url: req.url(), status: failure });
  });

  try {
    const res = await gotoWithRetry(page, url);
    result.status = res?.status();
    await page.evaluate(PAGE_HELPERS);
    await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});

    // 7. reveal: scroll slowly to the bottom, then check
    await slowScroll(page);
    result.issues.revealHidden = await page.evaluate(CHECK_REVEAL);

    // 1. overflow (measured while scrolled; overflow is position independent)
    result.issues.overflow = await page.evaluate(CHECK_OVERFLOW);

    // 4. broken images (lazy ones have loaded by now)
    result.issues.brokenImages = await page.evaluate(CHECK_IMAGES);

    // 3. small text
    result.issues.smallText = await page.evaluate(CHECK_SMALL_TEXT);

    // extra: text cut off by its container
    result.issues.clippedText = await page.evaluate(CHECK_CLIPPED_TEXT);
    result.issues.spill = await page.evaluate(CHECK_SPILL);
    result.issues.splitEmails = await page.evaluate(CHECK_SPLIT_EMAILS);

    // 2. tap targets
    if (vp.touch) result.issues.tapTargets = await page.evaluate(CHECK_TAP_TARGETS, null);

    // 8. action bar vs. form submit buttons (phones)
    if (PHONE_WIDTHS.has(vp.width)) {
      const hasBar = await page.$("#action-bar");
      if (hasBar) {
        const buttons = await page.$$eval("form button[type=submit]", (els) =>
          els.map((el, i) => {
            el.setAttribute("data-qa-submit", String(i));
            return `[data-qa-submit="${i}"]`;
          }),
        );
        const checks = [];
        for (const sel of buttons) {
          for (const block of ["center", "end"]) {
            await page.$eval(sel, (el, b) => el.scrollIntoView({ block: b, behavior: "instant" }), block);
            await sleep(500); // IntersectionObserver + bar transition
            const state = await page.evaluate(COVER_STATE, sel);
            checks.push({ button: sel, position: block, ...state });
          }
        }
        // At the very bottom of the page: does the bar cover footer links?
        await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
        await sleep(500);
        const footerCovered = await page.evaluate(() => {
          const bar = document.getElementById("action-bar");
          if (!bar || bar.hasAttribute("data-away")) return [];
          const out = [];
          for (const a of document.querySelectorAll("footer a, footer button")) {
            const r = a.getBoundingClientRect();
            if (r.bottom < 0 || r.top > innerHeight || r.width === 0) continue;
            const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
            if (top && bar.contains(top)) out.push(window.__qaSel(a));
          }
          return out;
        });
        result.actionBar = { present: true, checks, footerCovered };
      } else {
        result.actionBar = { present: false };
      }
    }

    // 6. mobile menu
    if (vp.width === MENU_WIDTH) result.menu = await testMenu(page);

    // collect links once per route (desktop width)
    if (vp.width === 1440 && linkSink) {
      const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")));
      linkSink.set(route, hrefs);
    }

    // axe at 1440 and 390, after reveals so nothing is mid-fade
    if (AXE_WIDTHS.has(vp.width)) {
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await page.addScriptTag({ content: axeSource });
      result.axe = await page.evaluate(async () => {
        const r = await window.axe.run(document, { resultTypes: ["violations"] });
        return r.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          help: v.help,
          nodes: v.nodes.map((n) => ({ target: n.target.join(" "), summary: (n.failureSummary || "").slice(0, 200) })),
        }));
      });
    }

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await sleep(200);
    result.screenshot = path.join(SHOTS, `${slug(route)}-${vp.width}.png`);
    await page.screenshot({ path: result.screenshot, fullPage: true });
  } catch (err) {
    result.error = String(err).slice(0, 500);
  }
  await sleep(300);
  result.issues.consoleErrors = consoleErrors;
  result.issues.pageErrors = pageErrors;
  result.issues.failedRequests = failedRequests;
  await ctx.close();
  return result;
}

/** Check 6: open the mobile menu, Escape, focus return. */
async function testMenu(page) {
  const out = { found: false };
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await sleep(300);
  const btn = page.locator('header button[aria-label="Open menu"]').first();
  if (!(await btn.count()) || !(await btn.isVisible())) {
    // fall back to any visible header button with aria-controls/popovertarget
    out.note = 'No visible header button[aria-label="Open menu"]';
    return out;
  }
  out.found = true;
  const box = await btn.boundingBox();
  out.buttonSize = box ? `${Math.round(box.width)}x${Math.round(box.height)}` : null;
  const menuId = (await btn.getAttribute("popovertarget")) ?? (await btn.getAttribute("aria-controls"));
  out.menuId = menuId;
  const menu = page.locator(`#${menuId}`);

  await btn.tap();
  await sleep(450);
  out.openVisible = await menu.isVisible();
  out.openState = await menu.evaluate((m) => (m.matches(":popover-open") ? "popover-open" : "not popover-open"));
  out.focusAfterOpen = await page.evaluate(() => window.__qaSel(document.activeElement));
  out.expandedAfterOpen = await btn.evaluate((b) => b.ariaExpanded ?? b.getAttribute("aria-expanded"));
  // tap targets inside the open menu
  out.menuTapTargets = await page.evaluate(CHECK_TAP_TARGETS, `#${menuId}`);
  // screenshot the open menu (viewport)
  out.screenshot = path.join(SHOTS, `menu-${slug(page.url().replace(BASE, "") || "/")}-390.png`);
  await page.screenshot({ path: out.screenshot });
  // the page behind should not scroll / be reachable? record whether body scroll is locked
  out.bodyOverflow = await page.evaluate(() => getComputedStyle(document.documentElement).overflow + "/" + getComputedStyle(document.body).overflow);

  await page.keyboard.press("Escape");
  await sleep(450);
  out.closedAfterEscape = !(await menu.isVisible());
  out.focusReturned = await btn.evaluate((b) => document.activeElement === b);
  out.focusAfterEscape = await page.evaluate(() => window.__qaSel(document.activeElement));

  // Keyboard path too: focus the button, Enter opens, Escape closes
  await btn.focus();
  await page.keyboard.press("Enter");
  await sleep(450);
  out.keyboardOpens = await menu.isVisible();
  // Tab through every control twice over: focus must never leave the open menu
  const stops = await menu.evaluate((m) => m.querySelectorAll("a[href], button").length);
  out.focusEscaped = null;
  for (let t = 0; t < stops * 2 + 2; t++) {
    await page.keyboard.press("Tab");
    const where = await page.evaluate((id) => {
      const a = document.activeElement;
      if (!a || a === document.body) return null; // focus went to the browser's own controls
      return document.getElementById(id).contains(a) ? null : window.__qaSel(a);
    }, menuId);
    if (where) { out.focusEscaped = where; break; }
  }
  await page.keyboard.press("Escape");
  await sleep(450);
  out.keyboardClosed = !(await menu.isVisible());
  out.keyboardFocusReturned = await btn.evaluate((b) => document.activeElement === b);

  out.ok = out.openVisible && out.closedAfterEscape && out.focusReturned && out.keyboardOpens && !out.focusEscaped && out.keyboardClosed && out.keyboardFocusReturned;
  return out;
}

async function stepScreens(browser) {
  await mkdir(SHOTS, { recursive: true });
  const axeSource = await readFile(AXE_PATH, "utf8");
  const linkSink = new Map();
  const jobs = [];
  for (const route of ROUTES) for (const vp of WIDTHS) jobs.push({ route, vp });
  let i = 0;
  const worker = async () => {
    while (i < jobs.length) {
      const job = jobs[i++];
      const r = await testScreen(browser, job.route, job.vp, axeSource, linkSink);
      report.screens.push(r);
      process.stdout.write(`  ${job.route} @${job.vp.width} ${r.error ? "ERROR" : "done"}\n`);
    }
  };
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  report.screens.sort((a, b) => ROUTES.indexOf(a.route) - ROUTES.indexOf(b.route) || a.width - b.width);
  return linkSink;
}

/* ------------------------------------------------------------------------ */
/* Step: links                                                              */
/* ------------------------------------------------------------------------ */
async function stepLinks(linkSink) {
  const pages = new Map(); // path -> { status, finalUrl, html }
  const fragments = []; // { from, href, path, hash }
  const internal = new Set();
  for (const [from, hrefs] of linkSink) {
    for (const href of hrefs) {
      if (!href || /^(mailto:|tel:|sms:|javascript:)/i.test(href)) continue;
      const u = new URL(href, BASE + from);
      // Same-page fragment (#main etc.): only the target id needs checking
      if (href.startsWith("#")) {
        if (href.length > 1) fragments.push({ from, href, path: from, hash: decodeURIComponent(href.slice(1)) });
        continue;
      }
      if (u.origin !== new URL(BASE).origin) continue;
      const key = u.pathname + u.search;
      internal.add(key);
      if (u.hash && u.hash.length > 1) fragments.push({ from, href, path: key, hash: decodeURIComponent(u.hash.slice(1)) });
    }
  }
  for (const key of internal) {
    const res = await fetchWithRetry(BASE + key);
    pages.set(key, { status: res.status, finalUrl: res.url.replace(BASE, ""), html: await res.text() });
  }
  const bad = [...pages].filter(([, v]) => v.status !== 200).map(([k, v]) => ({ path: k, status: v.status, finalUrl: v.finalUrl }));
  // Which routes link to the bad paths
  for (const b of bad) {
    b.linkedFrom = [...linkSink]
      .filter(([from, hrefs]) => hrefs.some((h) => h && new URL(h, BASE + from).pathname + new URL(h, BASE + from).search === b.path))
      .map(([from]) => from);
  }
  const badFragments = [];
  const seenFrag = new Set();
  const htmlCache = new Map(); // source pages fetched only for same-page fragments
  for (const f of fragments) {
    const k = `${f.from}|${f.href}`;
    if (seenFrag.has(k)) continue;
    seenFrag.add(k);
    if (!pages.has(f.path) && !htmlCache.has(f.path)) htmlCache.set(f.path, await (await fetchWithRetry(BASE + f.path)).text());
    const html = pages.get(f.path)?.html ?? htmlCache.get(f.path) ?? "";
    const esc = f.hash.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const found = new RegExp(`\\s(id|name)=["']${esc}["']`).test(html);
    if (!found) badFragments.push(f);
  }
  report.links = {
    checkedPaths: pages.size,
    paths: [...pages].map(([k, v]) => ({ path: k, status: v.status, finalUrl: v.finalUrl })),
    bad,
    fragmentsChecked: seenFrag.size,
    badFragments,
  };
}

/* ------------------------------------------------------------------------ */
/* Step: forms (3 submits)                                                  */
/* ------------------------------------------------------------------------ */
async function stepForms(browser) {
  const out = { submits: 0 };
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

  // --- /contact, empty submit -------------------------------------------
  await gotoWithRetry(page, BASE + "/contact");
  await page.evaluate(PAGE_HELPERS);
  await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
  await sleep(3000);
  const form = page.locator('form:has(input[name="form_id"][value="contact-general"])');
  const submit = form.locator('button[type="submit"]');
  // a) native constraint validation (no request is sent)
  await submit.scrollIntoViewIfNeeded();
  await submit.click();
  await sleep(500);
  out.emptyNative = await form.evaluate((f) => ({
    noValidate: f.noValidate,
    stillOnPage: location.pathname,
    invalidFields: [...f.elements]
      .filter((el) => el.willValidate && !el.checkValidity())
      .map((el) => ({ name: el.name, message: el.validationMessage })),
    focused: document.activeElement?.name ?? document.activeElement?.tagName,
    ariaInvalid: [...f.querySelectorAll('[aria-invalid="true"]')].map((el) => el.name),
  }));
  // b) server-side validation: bypass the browser check, submit empty (submit #1)
  await form.evaluate((f) => (f.noValidate = true));
  await submit.click();
  out.submits++;
  await page.waitForFunction(
    () => document.querySelector('[aria-invalid="true"], [role="alert"]:not(:empty)'),
    null,
    { timeout: 10000 },
  ).catch(() => {});
  await sleep(500);
  out.emptyServer = await form.evaluate((f) => {
    const invalid = [...f.querySelectorAll('[aria-invalid="true"]')];
    return {
      url: location.pathname + location.search,
      ariaInvalid: invalid.map((el) => ({
        name: el.getAttribute("name") || el.tagName,
        describedBy: el.getAttribute("aria-describedby"),
        errorText: (el.getAttribute("aria-describedby") || "")
          .split(/\s+/)
          .map((id) => document.getElementById(id))
          .filter((n) => n && n.checkVisibility())
          .map((n) => n.textContent.trim())
          .join(" | "),
      })),
      alert: [...document.querySelectorAll('[role="alert"]')].map((n) => n.textContent.trim()).filter(Boolean),
      focused: window.__qaSel(document.activeElement),
    };
  });
  await page.screenshot({ path: path.join(SHOTS, "form-contact-errors-390.png"), fullPage: false });

  // --- /contact, valid submit (submit #2) --------------------------------
  await gotoWithRetry(page, BASE + "/contact");
  await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
  await sleep(3200);
  await form.locator('[name="name"]').fill("QA Screen Test");
  await form.locator('[name="email"]').fill("qa@screen-test.example");
  const topic = await form.locator('select[name="topic"] option').evaluateAll((os) => os.map((o) => o.value).filter(Boolean));
  await form.locator('select[name="topic"]').selectOption(topic[0]);
  await form.locator('[name="message"]').fill("Automated QA check of the contact form. Please ignore.");
  await form.locator('button[type="submit"]').click();
  out.submits++;
  await page.waitForURL(/\/thank-you/, { timeout: 15000 }).catch(() => {});
  out.contactValid = { landedOn: page.url().replace(BASE, ""), expected: "/thank-you?form=contact-general" };
  out.contactValid.ok = out.contactValid.landedOn.startsWith(out.contactValid.expected + "&ref=");
  if (!out.contactValid.ok) {
    out.contactValid.alert = await page.evaluate(() => [...document.querySelectorAll('[role="alert"]')].map((n) => n.textContent.trim()));
    await page.screenshot({ path: path.join(SHOTS, "form-contact-valid-fail.png") });
  }

  // --- accounting tax-consult (submit #3) --------------------------------
  await gotoWithRetry(page, BASE + "/accounting-services-carrollton-tx");
  await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
  await sleep(3200);
  const tax = page.locator('form:has(input[name="form_id"][value="tax-consult"])');
  await tax.locator('[name="name"]').fill("QA Screen Test");
  await tax.locator('[name="email"]').fill("qa@screen-test.example");
  await tax.locator('[name="phone"]').fill("(972) 555-0123");
  await tax.locator('input[name="client"]').first().check({ force: true });
  const help = await tax.locator('select[name="help"] option').evaluateAll((os) => os.map((o) => o.value).filter(Boolean));
  await tax.locator('select[name="help"]').selectOption(help[0]);
  await tax.locator('[name="message"]').fill("Automated QA check of the tax consult form. Please ignore.");
  const taxSubmit = tax.locator('button[type="submit"]');
  await taxSubmit.scrollIntoViewIfNeeded();
  await taxSubmit.click();
  out.submits++;
  await page.waitForURL(/\/thank-you/, { timeout: 15000 }).catch(() => {});
  out.taxValid = { landedOn: page.url().replace(BASE, ""), expected: "/thank-you?form=tax-consult" };
  out.taxValid.ok = out.taxValid.landedOn.startsWith(out.taxValid.expected + "&ref=");
  if (!out.taxValid.ok) {
    out.taxValid.alert = await page.evaluate(() => [...document.querySelectorAll('[role="alert"]')].map((n) => n.textContent.trim()));
    await page.screenshot({ path: path.join(SHOTS, "form-tax-valid-fail.png") });
  }
  out.consoleErrors = errors;
  report.forms = out;
  await ctx.close();
}

/* ------------------------------------------------------------------------ */
/* Step: no-JS (1 submit)                                                   */
/* ------------------------------------------------------------------------ */
async function stepNoJs(browser) {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await gotoWithRetry(page, BASE + "/contact");
  const form = page.locator('form:has(input[name="form_id"][value="contact-general"])');
  const out = { formPresent: (await form.count()) > 0 };
  if (out.formPresent) {
    out.attrs = await form.evaluate((f) => ({
      method: f.getAttribute("method"),
      action: f.getAttribute("action"),
      enctype: f.getAttribute("enctype"),
      fields: [...f.elements].filter((e) => e.type !== "hidden").map((e) => e.name || e.type),
      submitVisible: !!f.querySelector('button[type="submit"]')?.checkVisibility(),
    }));
    out.revealHiddenWithoutJs = await page.evaluate(
      () => [...document.querySelectorAll("[data-reveal]")].filter((el) => getComputedStyle(el).opacity === "0").length,
    );
    await page.screenshot({ path: path.join(SHOTS, "nojs-contact-390.png"), fullPage: true });
    await form.locator('[name="name"]').fill("QA NoJS Test");
    await form.locator('[name="email"]').fill("qa-nojs@screen-test.example");
    const topic = await form.locator('select[name="topic"] option').evaluateAll((os) => os.map((o) => o.value).filter(Boolean));
    await form.locator('select[name="topic"]').selectOption(topic[0]);
    await form.locator('[name="message"]').fill("Automated no-JavaScript QA check. Please ignore.");
    await sleep(3200);
    const nav = page.waitForNavigation({ timeout: 15000 }).catch(() => null);
    await form.locator('button[type="submit"]').click();
    const res = await nav;
    await sleep(500);
    out.submit = {
      status: res?.status() ?? null,
      landedOn: page.url().replace(BASE, ""),
      alert: await page.evaluate(() => [...document.querySelectorAll('[role="alert"]')].map((n) => n.textContent.trim()).filter(Boolean)),
    };
    await page.screenshot({ path: path.join(SHOTS, "nojs-contact-after-submit-390.png") });
  }
  report.nojs = out;
  await ctx.close();
}

/* ------------------------------------------------------------------------ */
/* Step: Lighthouse                                                         */
/* ------------------------------------------------------------------------ */
function run(cmd, cmdArgs, env) {
  return new Promise((resolve) => {
    const child = spawn(cmd, cmdArgs, { cwd: ROOT, env: { ...process.env, ...env }, shell: true });
    let stderr = "";
    child.stderr.on("data", (d) => (stderr += d));
    child.stdout.on("data", () => {});
    child.on("close", (code) => resolve({ code, stderr: stderr.slice(-2000) }));
  });
}

/**
 * Fallback when Lighthouse cannot run: load the page in Chrome with
 * Lighthouse-like mobile throttling (Moto G-ish viewport, 4x CPU slowdown,
 * 150 ms RTT / 1.6 Mbps) and read FCP, LCP, CLS and an approximate TBT
 * (long-task time over 50 ms between FCP and 5 s after load) from the
 * browser's own performance entries. Indicative only: not a Lighthouse score.
 */
async function labMetrics(route, runs = 3) {
  const browser = await chromium.launch({ executablePath: CHROME, headless: true });
  const samples = [];
  try {
    for (let i = 0; i < runs; i++) {
      const ctx = await browser.newContext({ viewport: { width: 412, height: 823 }, deviceScaleFactor: 1.75, isMobile: true, hasTouch: true });
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      await cdp.send("Network.enable");
      await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
      await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 });
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      await page.addInitScript(() => {
        window.__lab = { lcp: 0, cls: 0, long: [] };
        new PerformanceObserver((l) => l.getEntries().forEach((e) => (window.__lab.lcp = e.startTime))).observe({ type: "largest-contentful-paint", buffered: true });
        new PerformanceObserver((l) => l.getEntries().forEach((e) => !e.hadRecentInput && (window.__lab.cls += e.value))).observe({ type: "layout-shift", buffered: true });
        new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__lab.long.push([e.startTime, e.duration]))).observe({ type: "longtask", buffered: true });
      });
      await gotoWithRetry(page, BASE + route, { timeout: 90000 });
      await sleep(5000);
      const m = await page.evaluate(() => {
        const fcp = performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0;
        const tbt = window.__lab.long.filter(([s]) => s >= fcp).reduce((sum, [, d]) => sum + Math.max(0, d - 50), 0);
        const lcpEl = performance.getEntriesByType("largest-contentful-paint").at(-1)?.element;
        return { fcp: Math.round(fcp), lcp: Math.round(window.__lab.lcp), cls: +window.__lab.cls.toFixed(3), tbt: Math.round(tbt), lcpElement: lcpEl ? lcpEl.outerHTML.slice(0, 120) : null };
      });
      samples.push(m);
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
  const median = (k) => samples.map((s) => s[k]).sort((a, b) => a - b)[Math.floor(samples.length / 2)];
  return { method: "Playwright + CDP throttling (approximate, not Lighthouse)", runs, fcpMs: median("fcp"), lcpMs: median("lcp"), cls: median("cls"), tbtMs: median("tbt"), lcpElement: samples.at(-1)?.lcpElement, samples };
}

async function stepLighthouse() {
  const targets = [
    ["home", "/"],
    ["dentist", "/dentist-carrollton-tx"],
    ["flights", "/business-class-flights"],
  ];
  // Lighthouse 12 cannot trace recent Chrome builds (NO_NAVSTART), so fall
  // back to the latest release when a run reports a runtime error.
  // Override with LH_VERSIONS=12,13 etc.
  const versions = (process.env.LH_VERSIONS ?? "12,latest").split(",");
  const out = [];
  for (const [name, route] of targets) {
    const file = path.join(OUT, `lh-${name}.json`);
    let lh = null;
    let lastError = null;
    let used = null;
    for (const version of versions) {
      // The perf preset limits categories; run all four by naming them
      const r = await run(
        "npx",
        [
          "--yes",
          `lighthouse@${version}`,
          BASE + route,
          "--form-factor=mobile",
          "--screenEmulation.mobile",
          "--only-categories=performance,accessibility,best-practices,seo",
          "--quiet",
          '--chrome-flags="--headless=new"',
          "--output=json",
          `--output-path="${file}"`,
        ],
        { CHROME_PATH: CHROME },
      );
      if (!existsSync(file)) {
        lastError = `lighthouse@${version} exit ${r.code}: ${r.stderr.trim().split("\n").slice(-5).join(" / ")}`;
        continue;
      }
      const parsed = JSON.parse(await readFile(file, "utf8"));
      if (parsed.runtimeError) {
        lastError = `lighthouse@${version} (${parsed.lighthouseVersion}): ${parsed.runtimeError.code}`;
        continue;
      }
      lh = parsed;
      used = `${version} (${parsed.lighthouseVersion})`;
      break;
    }
    if (!lh) {
      out.push({ name, route, error: lastError, fallback: await labMetrics(route) });
      continue;
    }
    const cat = (k) => (lh.categories[k]?.score == null ? null : Math.round(lh.categories[k].score * 100));
    out.push({
      name,
      route,
      lighthouse: used,
      fellBackFrom: used?.startsWith(versions[0]) ? undefined : lastError,
      performance: cat("performance"),
      accessibility: cat("accessibility"),
      bestPractices: cat("best-practices"),
      seo: cat("seo"),
      lcp: lh.audits["largest-contentful-paint"]?.displayValue,
      cls: lh.audits["cumulative-layout-shift"]?.displayValue,
      tbt: lh.audits["total-blocking-time"]?.displayValue,
      fcp: lh.audits["first-contentful-paint"]?.displayValue,
      lcpElement: lh.audits["largest-contentful-paint-element"]?.details?.items?.[0]?.items?.[0]?.node?.snippet?.slice(0, 160),
      failedAudits: Object.values(lh.audits)
        .filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== "informative" && a.scoreDisplayMode !== "notApplicable")
        .map((a) => `${a.id} (${a.displayValue ?? a.score})`)
        .slice(0, 15),
      runWarnings: lh.runWarnings,
    });
  }
  report.lighthouse = out;
}

/* ------------------------------------------------------------------------ */
/* Summary printed to the console                                           */
/* ------------------------------------------------------------------------ */
function summarise() {
  const lines = [];
  for (const s of report.screens) {
    const i = s.issues;
    const tag = `${s.route} @${s.width}`;
    if (s.error) lines.push(`ERROR ${tag}: ${s.error}`);
    if (i.overflow?.overflows) lines.push(`OVERFLOW ${tag}: scrollWidth ${i.overflow.scrollWidth} > ${i.overflow.viewport} ${JSON.stringify(i.overflow.offenders.slice(0, 3))}`);
    else if (i.overflow?.offenders?.length) lines.push(`MASKED-OVERFLOW ${tag}: ${JSON.stringify(i.overflow.offenders.slice(0, 3))}`);
    if (i.tapTargets?.length) lines.push(`TAP ${tag}: ${i.tapTargets.length} -> ${i.tapTargets.slice(0, 4).map((t) => `${t.text || t.selector} ${t.size}`).join("; ")}`);
    if (i.smallText?.length) lines.push(`SMALLTEXT ${tag}: ${i.smallText.map((t) => `${t.fontSize}px "${t.text}"`).slice(0, 4).join("; ")}`);
    if (i.brokenImages?.length) lines.push(`IMG ${tag}: ${JSON.stringify(i.brokenImages)}`);
    if (i.failedRequests?.length) lines.push(`REQ ${tag}: ${JSON.stringify(i.failedRequests)}`);
    if (i.consoleErrors?.length) lines.push(`CONSOLE ${tag}: ${i.consoleErrors.join(" | ")}`);
    if (i.pageErrors?.length) lines.push(`PAGEERR ${tag}: ${i.pageErrors.join(" | ")}`);
    const realHidden = (i.revealHidden ?? []).filter((h) => !h.reason.startsWith("in horizontal scroller"));
    if (realHidden.length) lines.push(`REVEAL ${tag}: ${realHidden.map((h) => `"${h.text}" (${h.reason})`).join("; ")}`);
    if (i.splitEmails?.length) lines.push(`SPLIT-EMAIL ${tag}: ${i.splitEmails.map((e) => e.text).join(", ")}`);
    if (i.spill?.length) lines.push(`SPILL ${tag}: ${i.spill.map((c) => `"${c.text}" +${c.spillPx}px out of ${c.selector}`).slice(0, 3).join("; ")}`);
    if (i.clippedText?.length) lines.push(`CLIPPED ${tag}: ${i.clippedText.map((c) => `"${c.text}" cut ${c.cutPx}px`).slice(0, 4).join("; ")}`);
    if (s.menu && !s.menu.ok) lines.push(`MENU ${tag}: ${JSON.stringify(s.menu)}`);
    if (s.actionBar?.checks?.some((c) => c.overlapsBar || c.coveredBy?.length)) lines.push(`ACTIONBAR ${tag}: covers a submit button`);
    if (s.actionBar?.checks?.some((c) => c.consentOver)) lines.push(`CONSENT-OVER ${tag}: the open cookie banner sits over a submit button at the foot of the screen (until a choice is made)`);
    if (s.actionBar?.footerCovered?.length) lines.push(`ACTIONBAR ${tag}: covers footer ${s.actionBar.footerCovered.join(", ")}`);
    if (s.axe?.length) lines.push(`AXE ${tag}: ${s.axe.map((v) => `${v.id}(${v.impact})x${v.nodes.length}`).join(", ")}`);
  }
  if (report.links) lines.push(`LINKS: ${report.links.checkedPaths} paths, bad ${JSON.stringify(report.links.bad)}, bad fragments ${JSON.stringify(report.links.badFragments)}`);
  if (report.forms) lines.push(`FORMS: ${JSON.stringify({ contact: report.forms.contactValid, tax: report.forms.taxValid })}`);
  if (report.nojs) lines.push(`NOJS: ${JSON.stringify(report.nojs.submit ?? report.nojs)}`);
  if (report.lighthouse)
    for (const l of report.lighthouse) {
      if (l.error) {
        const f = l.fallback;
        lines.push(`LH ${l.route}: ${l.error}${f ? ` | fallback median of ${f.runs}: FCP ${f.fcpMs}ms LCP ${f.lcpMs}ms CLS ${f.cls} TBT~${f.tbtMs}ms` : ""}`);
      } else lines.push(`LH ${l.route}: P${l.performance} A${l.accessibility} BP${l.bestPractices} SEO${l.seo} LCP ${l.lcp} CLS ${l.cls} TBT ${l.tbt}`);
    }
  return lines;
}

async function main() {
  await mkdir(SHOTS, { recursive: true });
  console.log(`QA against ${BASE} (steps: ${[...STEPS].join(", ")})`);
  const browser = await chromium.launch({ executablePath: CHROME, headless: true });
  try {
    let linkSink = new Map();
    if (STEPS.has("screens")) {
      console.log("screens…");
      linkSink = await stepScreens(browser);
    }
    if (STEPS.has("links")) {
      console.log("links…");
      if (!linkSink.size) {
        // collect hrefs without the full screen pass
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await ctx.newPage();
        for (const route of ROUTES) {
          await gotoWithRetry(page, BASE + route);
          linkSink.set(route, await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href"))));
        }
        await ctx.close();
      }
      await stepLinks(linkSink);
    }
    if (STEPS.has("forms")) {
      console.log("forms…");
      await stepForms(browser);
    }
    if (STEPS.has("nojs")) {
      console.log("no-js…");
      await stepNoJs(browser);
    }
  } finally {
    await browser.close();
  }
  if (STEPS.has("lighthouse")) {
    console.log("lighthouse…");
    await stepLighthouse();
  }
  report.finishedAt = new Date().toISOString();
  // A partial run (--only) gets its own file so it does not overwrite a full report
  const reportFile = path.join(OUT, onlyArg ? `report-${[...STEPS].join("-")}.json` : "report.json");
  await writeFile(reportFile, JSON.stringify(report, null, 2));
  const lines = summarise();
  console.log("\n" + lines.join("\n"));
  console.log(`\nReport: ${reportFile}`);

  // --strict (CI): fail on anything a visitor would hit. Tap-target and small-text
  // notes stay advisory; they are reviewed by eye.
  if (args.includes("--strict")) {
    const blocking = lines.filter((l) => /^(ERROR|OVERFLOW|IMG|CONSOLE|PAGEERR|REVEAL|CLIPPED|SPILL|MENU|ACTIONBAR|AXE) /.test(l));
    if (report.links && (report.links.bad.length || report.links.badFragments.length)) blocking.push("LINKS: broken links");
    for (const f of [report.forms?.contactValid, report.forms?.taxValid]) if (f && !f.ok) blocking.push(`FORM: landed on ${f.landedOn}`);
    if (report.nojs?.submit && !/\/thank-you\?/.test(report.nojs.submit.landedOn)) blocking.push(`NOJS: landed on ${report.nojs.submit.landedOn}`);
    if (blocking.length) {
      console.error(`\n${blocking.length} blocking issue(s):\n` + blocking.join("\n"));
      process.exit(1);
    }
    console.log("\nstrict: no blocking issues");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
