import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/**
 * Social preview images (Open Graph / X), rendered at build time with the
 * brand's own serif. Each page gets its business colour as a full field, the
 * folder tab from the home page with the business name, and its offer in two
 * lines, so a shared link says what the page is before anyone clicks.
 */

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// Read once at module load (before prerendering), as the Next docs show, so the
// image stays static: a read inside the render counts as uncached data.
const youngSerif = await readFile(join(process.cwd(), "src/assets/fonts/YoungSerif-Regular.ttf"));

type Og = {
  bg: string;
  ink: string;
  tab: string;
  lines: [string, string?];
  line: string;
};

export async function ogImage({ bg, ink, tab, lines, line }: Og) {
  // Young Serif at 28px averages about 15px a character; 88px of padding and slope.
  const tabWidth = Math.round(tab.length * 15.5 + 88);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#26251e", padding: "56px 0 0" }}>
        <div style={{ display: "flex", padding: "0 64px", color: "#f1efe9", fontSize: 34, letterSpacing: "-0.01em" }}>Larkhaven</div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 56, flex: 1 }}>
          <div style={{ display: "flex", padding: "0 64px" }}>
            {/* The folder tab: a trapezoid drawn in SVG (the renderer has no calc() in clip-path) */}
            <div style={{ display: "flex", position: "relative", width: tabWidth, height: 58 }}>
              <svg width={tabWidth} height={58} viewBox={`0 0 ${tabWidth} 58`} style={{ position: "absolute", top: 0, left: 0 }}>
                <polygon points={`20,0 ${tabWidth - 20},0 ${tabWidth},58 0,58`} fill={bg} />
              </svg>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", color: ink, fontSize: 28 }}>{tab}</div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              flex: 1,
              background: bg,
              color: ink,
              padding: "44px 64px 52px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1, letterSpacing: "-0.03em" }}>
              <span>{lines[0]}</span>
              {lines[1] ? <span>{lines[1]}</span> : null}
            </div>
            <div style={{ display: "flex", fontSize: 30, lineHeight: 1.3, maxWidth: 980 }}>{line}</div>
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Young Serif", data: youngSerif, style: "normal", weight: 400 }] },
  );
}
