import { NextRequest } from "next/server";
import { proxy } from "@/libs/apiProxy";

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const itemName = searchParams.get("itemName");
    const spec = searchParams.get("spec");
    return proxy(request, {
        method: "GET",
        endpoint: `/inout/findItem?itemName=${encodeURIComponent(itemName ?? "")}&spec=${encodeURIComponent(spec ?? "")}`,
    });
}
