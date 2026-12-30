import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "ftn-platform",
      mode: "preview",
      capabilities: {
        authentication: false,
        payments: false,
        trading: false,
      },
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
