import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_API_BACKEND_URL;

interface ProxyOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: any;
  endpoint: string;
  isFormData?: boolean; // 추가
}

export async function proxy(
  request: NextRequest,
  options: ProxyOptions,
): Promise<NextResponse> {
  try {
    const token = request.cookies.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "인증이 필요합니다." },
        { status: 401 },
      );
    }

    const fetchOptions: RequestInit = {
      method: options.method || "GET",
      headers: {
        ...(options.body && !options.isFormData && { "Content-Type": "application/json" }),
        Authorization: `Bearer ${token}`,
      },
      ...(options.body && {
        body: options.isFormData ? options.body : JSON.stringify(options.body),
      }),
    };

    const url = `${BACKEND_URL}${options.endpoint}`;

    // 요청 로깅
    console.log("API 요청:", {
      url,
      method: options.method || "GET",
      headers: {
        ...fetchOptions.headers,
      },
      body: options.body,
    });

    const response = await fetch(url, fetchOptions);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.log("API 응답 (실패):", {
        url,
        status: response.status,
        statusText: response.statusText,
        error: errorData,
      });
      return NextResponse.json(
        { error: errorData.error || "요청에 실패했습니다." },
        { status: response.status },
      );
    }

    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      const data = await response.json();
      return NextResponse.json(data);
    } else if (
        contentType && (
            contentType.includes("application/octet-stream") ||
            contentType.includes("image/") ||
            contentType.includes("application/pdf") ||
            contentType.includes("application/zip")
        )
    ) {
      // 바이너리 파일은 그대로 전달
      const buffer = await response.arrayBuffer();
      return new NextResponse(buffer, {
        status: 200,
        headers: {
          "Content-Type": contentType,
          "Content-Disposition": response.headers.get("Content-Disposition") || "",
        },
      });
    } else {
      const text = await response.text();
      return NextResponse.json({ message: text });
    }
  } catch (error) {
    console.error("API 프록시 오류:", {
      url: `${BACKEND_URL}${options.endpoint}`,
      method: options.method || "GET",
      error,
    });
    return NextResponse.json(
      { error: "요청 처리 중 오류가 발생했습니다." },
      { status: 500 },
    );
  }
}
