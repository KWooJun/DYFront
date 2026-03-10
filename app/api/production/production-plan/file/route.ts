import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
    const formData = await request.formData();
    return proxy(request, {
        method: "POST",
        endpoint: "/productionPlanFile/upload",
        body: formData,
        isFormData: true,
    });
}

export async function DELETE(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get("id");
    return proxy(request, {
        method: "DELETE",
        endpoint: `/productionPlanFile/delete/${id}`,
    });
}