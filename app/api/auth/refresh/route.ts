import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_API_BACKEND_URL;

export async function POST(request: NextRequest) {
  try {
    const refreshToken = request.cookies.get("refreshToken")?.value;

    if (!refreshToken) {
      return NextResponse.json(
        { error: "리프레시 토큰이 없습니다." },
        { status: 401 },
      );
    }

    // 새 액세스 토큰 요청
    const response = await fetch(`${BACKEND_URL}/api/auth/refresh-token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refreshToken }),
    });

    if (!response.ok) {
      // 리프레시 토큰도 만료된 경우
      const res = NextResponse.json(
        { error: "토큰 갱신에 실패했습니다." },
        { status: 401 },
      );
      res.cookies.delete("token");
      res.cookies.delete("refreshToken");
      return res;
    }

    const { accessToken, refreshToken: newRefreshToken } =
      await response.json();

    const res = NextResponse.json({ success: true });

    // 새 액세스 토큰 저장
    res.cookies.set("token", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 10,
      path: "/",
    });

    // 새 리프레시 토큰이 있으면 갱신
    if (newRefreshToken) {
      res.cookies.set("refreshToken", newRefreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7,
        path: "/",
      });
    }

    return res;
  } catch (error) {
    console.error("토큰 갱신 오류:", error);
    return NextResponse.json(
      { error: "토큰 갱신 중 오류가 발생했습니다." },
      { status: 500 },
    );
  }
}
