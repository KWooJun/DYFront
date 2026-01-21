import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } },
) {
  const { id } = params;
  return proxy(request, {
    method: "DELETE",
    endpoint: `/commonCode/tree/${id}`,
  });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } },
) {
  const { id } = params;
  return proxy(request, {
    method: "DELETE",
    endpoint: `/commonCode/tree/${id}`,
  });
}
