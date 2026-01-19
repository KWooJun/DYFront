import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 인증이 필요 없는 경로
  const publicPaths = [
    "/login",
    "/api/auth/login",
    "/api/auth/logout",
    "/api/auth/refresh",
    "/api/health",
  ];

  if (publicPaths.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // Cookie에서 JWT 토큰 확인
  const token = request.cookies.get("token")?.value;

  // API 경로 인증 체크
  if (pathname.startsWith("/api")) {
    if (!token) {
      return NextResponse.json(
        { error: "인증이 필요합니다." },
        { status: 401 }
      );
    }

    // JWT 토큰 검증
    const jwtSecret = process.env.JWT_SECRET;
    if (jwtSecret) {
      try {
        const secret = new TextEncoder().encode(jwtSecret);
        const { payload } = await jwtVerify(token, secret);

        // 사용자 정보를 헤더에 추가 (API Route에서 사용 가능)
        const requestHeaders = new Headers(request.headers);
        requestHeaders.set("x-user-id", String(payload.sub || ""));
        if (payload.username) {
          requestHeaders.set("x-username", String(payload.username));
        }

        return NextResponse.next({
          request: {
            headers: requestHeaders,
          },
        });
      } catch {
        // 토큰이 만료되었거나 유효하지 않음
        // 클라이언트에서 refresh 엔드포인트로 재요청하도록 401 반환
        return NextResponse.json(
          { error: "유효하지 않은 토큰입니다.", code: "TOKEN_EXPIRED" },
          { status: 401 }
        );
      }
    }

    return NextResponse.next();
  }

  if (!token) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

// middleware가 적용될 경로 설정
export const config = {
  matcher: [
    "/api/:path*",
    "/(main)/:path*",
    "/",
  ],
};
