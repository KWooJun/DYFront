import { NextRequest } from "next/server";
import { proxy } from "@/libs/apiProxy";

export async function GET(request: NextRequest) {
    return proxy(request, {
        endpoint: "/stockManagement/getStockManageList",
    });
}

export async function POST(request: NextRequest) {
    const body = await request.json();
    return proxy(request, {
        method: "POST",
        endpoint: "/stockManagement/upsert",
        body,
    });
}
