import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(req: NextRequest) {
    const session = req.cookies.get("admin_session");
    const isAdminPath = req.nextUrl.pathname.startsWith("/admin");
    const isLoginPage = req.nextUrl.pathname === "/admin/login";

    if (isAdminPath && !isLoginPage && !session) {
        return NextResponse.redirect(new URL("/admin/login", req.url));
    }

    // If already logged in and hits login page, redirect to dashboard
    if (isLoginPage && session) {
        return NextResponse.redirect(new URL("/admin/dashboard", req.url));
    }
}

export const config = {
    matcher: ["/admin/:path*"],
};
