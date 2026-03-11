import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ stockCategory: string }> },
) {
    const { stockCategory } = await params;
    return proxy(request, {
        method: "GET",
        endpoint: `/stockManagement/getItemName/${stockCategory}`,
    });
}
