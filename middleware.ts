import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Existing training dashboard (challenge demos)
  if (pathname.startsWith("/dashboard")) {
    const authed = request.cookies.get("demo_auth")?.value === "1";
    if (authed) return NextResponse.next();

    const url = request.nextUrl.clone();
    url.pathname = "/challenges/26/demo";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  // Mini LMS protection
  if (pathname.startsWith("/lms/dashboard") || pathname.startsWith("/lms/admin")) {
    const authed = request.cookies.get("lms_auth")?.value === "1";
    if (!authed) {
      const url = request.nextUrl.clone();
      url.pathname = "/lms/login";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }

    if (pathname.startsWith("/lms/admin")) {
      const role = request.cookies.get("lms_role")?.value ?? "student";
      if (role !== "admin") {
        const url = request.nextUrl.clone();
        url.pathname = "/lms/dashboard";
        return NextResponse.redirect(url);
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/lms/:path*"]
};

