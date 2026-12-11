import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { processContactRequest } from "@/lib/contactServer";

export async function POST(request: NextRequest) {
  const result = await processContactRequest(request);

  return NextResponse.json(result.body, {
    status: result.httpStatus,
    headers: {
      "Cache-Control": "no-store",
      ...(result.headers ?? {}),
    },
  });
}
