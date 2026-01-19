import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_API_BACKEND_URL;

interface ProxyOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: any;
  endpoint: string;
}

export async function proxy(
  request: NextRequest,
  options: ProxyOptions
): Promise<NextResponse> {
  try {
    const token = request.cookies.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "인증이 필요합니다." },
        { status: 401 }
      );
    }

    const fetchOptions: RequestInit = {
      method: options.method || "GET",
      headers: {
        ...(options.body && { "Content-Type": "application/json" }),
        Authorization: `Bearer ${token}`,
      },
      ...(options.body && { body: JSON.stringify(options.body) }),
    };

    const response = await fetch(
      `${BACKEND_URL}${options.endpoint}`,
      fetchOptions
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return NextResponse.json(
        { error: errorData.error || "요청에 실패했습니다." },
        { status: response.status }
      );
    }

    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      const data = await response.json();
      return NextResponse.json(data);
    } else {
      const text = await response.text();
      return NextResponse.json({ message: text });
    }
  } catch (error) {
    console.error("API 프록시 오류:", error);
    return NextResponse.json(
      { error: "요청 처리 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
