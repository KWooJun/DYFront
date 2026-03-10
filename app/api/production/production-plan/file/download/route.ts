import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get("id");
    return proxy(request, {
        method: "GET",
        endpoint: `/productionPlanFile/download/${id}`,
    });
}