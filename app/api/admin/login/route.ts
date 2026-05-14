import { NextResponse } from "next/server";

const adminPassword = process.env.OUDEX_ADMIN_PASSWORD || "Oudex@2026";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = (await request.json()) as { password?: string };
  const ok = body.password === adminPassword;

  return NextResponse.json({ ok }, { status: ok ? 200 : 401 });
}
