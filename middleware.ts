import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    const refreshToken = request.cookies.get("refreshToken");
    const { pathname } = request.nextUrl;

    // [로그인 상태인데 로그인/회원가입 페이지 접근 차단]
    if (
        refreshToken && (
            pathname.startsWith("/login") ||
            pathname.startsWith("/join")
        )
    ) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    // [비로그인 상태인데 글쓰기 페이지 접근 차단]
    if (!refreshToken && pathname.includes("/write")) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/login", "/join", "/community/:path*/write"],
};