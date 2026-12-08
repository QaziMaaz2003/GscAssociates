import { NextResponse, type NextRequest } from "next/server";
import { counties } from "@/lib/records";

const staticSegments = new Set(["license"]);
const countySlugs = new Set(counties.map((c) => c.slug));

/**
 * With Cache Components, a page streams its shell before `notFound()` runs, so the HTTP status
 * would stay 200. Unknown county URLs (including counties removed from the catalogue) are
 * rewritten here, before rendering starts, so they return a real 404.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (!slug || staticSegments.has(slug) || countySlugs.has(slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/_county-not-found", request.url));
}

export const config = {
  matcher: "/historical-records/:county",
};
