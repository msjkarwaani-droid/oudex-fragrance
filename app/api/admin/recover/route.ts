import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST() {
  return NextResponse.json({
    message: `Recovery code for this prototype: ${process.env.OUDEX_RECOVERY_CODE || "OUDEX-RESET"}. Use it after database auth is added.`,
  });
}
