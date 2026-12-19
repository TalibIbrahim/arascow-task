import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { AUTH_CHALLENGE, adminConfigured, isAdmin } from "@/lib/admin-auth";
import { hit, isLimited } from "@/lib/rate-limit";

function clientKey(request: NextRequest): string {
  const ip = (request.headers.get("x-forwarded-for")?.split(",")[0] ?? request.headers.get("x-real-ip") ?? "unknown").trim();
  const salt = process.env.LEAD_IP_SALT ?? "larkhaven-rate-limit";
  return `admin:${createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32)}`;
}

/**
 * Gate for the lead admin. The admin page and its CSV export check the same
 * credentials again themselves, so this is the first lock, not the only one.
 * Wrong passwords are counted per address (see the brute-force guard).
 */
export async function proxy(request: NextRequest) {
  if (!adminConfigured()) {
    return new NextResponse("Not found", { status: 404, headers: { "X-Robots-Tag": "noindex" } });
  }
  // Brute-force guard: after 5 wrong passwords in 10 minutes from one address,
  // every attempt is refused, the right one included, so guessing learns nothing.
  const key = clientKey(request);
  if (await isLimited(key)) {
    return new NextResponse("Too many attempts. Try again in 10 minutes.", {
      status: 429,
      headers: { "Retry-After": "600", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
    });
  }
  const authorization = request.headers.get("authorization");
  if (!isAdmin(authorization)) {
    if (authorization) await hit(key);
    return new NextResponse("Authentication required", {
      status: 401,
      headers: { ...AUTH_CHALLENGE, "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
    });
  }
  const res = NextResponse.next();
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
