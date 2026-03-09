import { proxy } from "@/libs/apiProxy";
import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_API_BACKEND_URL;

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> },
) {
    const { id } = await params;
    const token = request.cookies.get("token")?.value;

    const response = await fetch(`${BACKEND_URL}/defectiveAnalysisFile/download/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
    });

    const buffer = await response.arrayBuffer();
    const contentDisposition = response.headers.get("content-disposition") || "";

    return new NextResponse(buffer, {
        status: response.status,
        headers: {
            "Content-Type": "application/octet-stream",
            "Content-Disposition": contentDisposition,
        },
    });
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> },
) {
    const { id } = await params;
    return proxy(request, {
        method: "DELETE",
        endpoint: `/defectiveAnalysisFile/delete/${id}`,
    });
}