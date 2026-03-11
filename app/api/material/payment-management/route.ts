import { NextRequest } from "next/server";
import { proxy } from "@/libs/apiProxy";

export async function GET(request: NextRequest) {
    return proxy(request, {
        endpoint: "/paymentManagement/getPaymentManagementList",
    });
}

export async function POST(request: NextRequest) {
    const body = await request.json();
    return proxy(request, {
        method: "POST",
        endpoint: "/paymentManagement/update",
        body,
    });
}
