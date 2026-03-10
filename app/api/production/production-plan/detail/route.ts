import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const productionPlanId = searchParams.get("productionPlanId");
    return proxy(request, {
        endpoint: `/productionPlanDetail?productionPlanId=${productionPlanId}`,
    });
}

export async function POST(request: NextRequest) {
    const body = await request.json();
    return proxy(request, {
        method: "POST",
        endpoint: "/productionPlanDetail",
        body,
    });
}

export async function DELETE(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get("id");
    return proxy(request, {
        method: "DELETE",
        endpoint: `/productionPlanDetail/${id}`,
    });
}