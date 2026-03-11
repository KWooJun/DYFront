import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    return proxy(request, { method: "GET", endpoint: "/productionReport" });
}

export async function PUT(request: NextRequest) {
    const body = await request.json();
    return proxy(request, { method: "PUT", endpoint: "/productionReport", body });
}

export async function DELETE(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    return proxy(request, { method: "DELETE", endpoint: `/productionReport/${id}` });
}