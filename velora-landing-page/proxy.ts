import { type NextRequest, NextResponse } from "next/server";

// <salon>.veloraappy.com (and <salon>.localhost while developing) shows that salon's website.
const SALON_HOST = /^([a-z0-9-]{3,63})\.(?:veloraappy\.com|localhost)(?::\d+)?$/;

export default function proxy(request: NextRequest) {
  const salon = SALON_HOST.exec(request.headers.get("host") ?? "")?.[1];
  if (!salon || salon === "www") return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = `/s/${salon}${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = { matcher: ["/((?!api/|_next/|.*\\..*).*)"] };
