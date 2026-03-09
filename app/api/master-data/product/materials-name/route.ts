// app/api/master-data/product/material-name/route.ts
import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  return proxy(request, {
    endpoint: "/products/materialsName",
  });
}