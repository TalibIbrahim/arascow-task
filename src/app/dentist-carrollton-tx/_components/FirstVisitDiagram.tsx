import styles from "../dental.module.css";

/*
 * "Many into one": loose worries on the left, pulled into one conversation in
 * the middle, leaving as an ordered plan on the right. Every mark is the page's
 * tooth motif. Positions come from a seeded generator, so the drawing is the
 * same on every build (and needs no JavaScript in the browser).
 */

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Mark = { x: number; y: number; tone: 0 | 1 | 2 };

function marks(): Mark[] {
  const rand = mulberry32(20141);
  const out: Mark[] = [];
  // Left third: scattered, two pale tones
  for (let i = 0; i < 46; i++) out.push({ x: 8 + rand() * 270, y: 10 + rand() * 170, tone: (i % 2) as 0 | 1 });
  // Middle third: a tight ribbon three high
  for (let c = 0; c < 16; c++) for (let r = 0; r < 3; r++) out.push({ x: 310 + c * 17.5, y: 78 + r * 16, tone: c < 8 ? ((c + r) % 2 as 0 | 1) : 2 });
  // Right third: neat rows in the accent
  for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) out.push({ x: 620 + c * 30, y: 28 + r * 34, tone: 2 });
  return out;
}

const MARKS = marks();
const TOOTH = "M0 0h11v7.5q0 5.5-5.5 5.5T0 7.5z";

export function FirstVisitDiagram() {
  return (
    <div className={styles.diagram} aria-hidden="true">
      <svg viewBox="0 0 900 200" className={styles.diagramWide} role="presentation">
        {MARKS.map((m, i) => (
          <path key={i} d={TOOTH} transform={`translate(${m.x.toFixed(1)} ${m.y.toFixed(1)})`} className={styles[`tone${m.tone}`]} />
        ))}
      </svg>
      <svg viewBox="0 0 200 900" className={styles.diagramTall} role="presentation">
        {MARKS.map((m, i) => (
          <path key={i} d={TOOTH} transform={`translate(${m.y.toFixed(1)} ${m.x.toFixed(1)})`} className={styles[`tone${m.tone}`]} />
        ))}
      </svg>
    </div>
  );
}
