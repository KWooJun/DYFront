import { NextResponse } from "next/server";
import "@/libs/date";

export async function GET() {
  const date = new Date();
  return NextResponse.json({
    status: "ok",
    timestamp: date.toISOString(),
  });
}