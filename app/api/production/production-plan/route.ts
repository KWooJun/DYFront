import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    return proxy(request, {
        endpoint: "/productionPlan",
    });
}

export async function POST(request: NextRequest) {
    const body = await request.json();
    return proxy(request, {
        method: "POST",
        endpoint: "/productionPlan",
        body,
    });
}

export async function DELETE(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get("id");
    return proxy(request, {
        method: "DELETE",
        endpoint: `/productionPlan/${id}`,
    });
}