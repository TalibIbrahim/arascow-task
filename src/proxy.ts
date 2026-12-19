import { NextResponse, type NextRequest } from "next/server";
import { AUTH_CHALLENGE, adminConfigured, isAdmin } from "@/lib/admin-auth";

/**
 * Gate for the lead admin. The admin page and its CSV export check the same
 * credentials again themselves, so this is the first lock, not the only one.
 */
export function proxy(request: NextRequest) {
  if (!adminConfigured()) {
    return new NextResponse("Not found", { status: 404, headers: { "X-Robots-Tag": "noindex" } });
  }
  if (!isAdmin(request.headers.get("authorization"))) {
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
