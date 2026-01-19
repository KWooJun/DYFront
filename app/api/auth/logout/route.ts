import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const response = NextResponse.json({ success: true });

  // Cookie 삭제
  response.cookies.delete("token");
  response.cookies.delete("refreshToken");

  return response;
}
