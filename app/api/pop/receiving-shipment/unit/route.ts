import { NextRequest } from "next/server";
import { proxy } from "@/libs/apiProxy";

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const itemName = searchParams.get("itemName");
    return proxy(request, {
        method: "GET",
        endpoint: `/inout/getSpec?itemName=${encodeURIComponent(itemName ?? "")}`,
    });
}