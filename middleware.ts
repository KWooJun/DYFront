import { NextRequest, NextResponse } from "next/server";
// import { verifyToken } from "./libs/jwt";

export async function middleware(request: NextRequest) {
  if (
    request.nextUrl.pathname === "/api/login" ||
    request.nextUrl.pathname === "/api/health"
  ) {
    return NextResponse.next();
  }

  // Authorization 헤더에서 토큰 추출
  // const authHeader = request.headers.get("authorization");
  // const token = authHeader?.replace("Bearer ", "");

  // if (!token) {
  //   return NextResponse.json(
  //     { error: "인증 토큰이 필요합니다." },
  //     { status: 401 }
  //   );
  // }

  // 토큰 검증
  // const payload = await verifyToken(token);

  // if (!payload) {
  //   return NextResponse.json(
  //     { error: "유효하지 않거나 만료된 토큰입니다." },
  //     { status: 401 }
  //   );
  // }

  // 검증된 사용자 정보를 헤더에 추가 (API 라우트에서 사용 가능)
  // const requestHeaders = new Headers(request.headers);
  // requestHeaders.set("x-user-id", payload.userId);
  // requestHeaders.set("x-username", payload.username);

  return NextResponse.next({
    // request: {
    //   headers: requestHeaders,
    // },
  });
}

// middleware가 적용될 경로 설정
export const config = {
  matcher: [], // "/api/:path*"
};
