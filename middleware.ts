import { NextRequest, NextResponse } from "next/server";

const PROTECTED = ["/account", "/brain", "/modules", "/weekly-review"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isProtected = PROTECTED.some((p) => pathname.startsWith(p));
  if (!isProtected) return NextResponse.next();

  const email = req.cookies.get("hic_member_email")?.value;
  if (!email) {
    const url = req.nextUrl.clone();
    url.pathname = "/sign-in";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/account/:path*", "/brain/:path*", "/modules/:path*", "/weekly-review/:path*"],
};
