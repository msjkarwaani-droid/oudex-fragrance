import { NextResponse } from "next/server";
import { getSupabaseConfig, hasSupabaseConfig } from "../../../lib/supabase-server";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!hasSupabaseConfig()) {
    return NextResponse.json({ error: "Supabase is not configured." }, { status: 503 });
  }

  const formData = await request.formData();
  const password = String(formData.get("password") || "");
  const file = formData.get("file");

  if (password !== (process.env.OUDEX_ADMIN_PASSWORD || "Oudex@2026")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing image file." }, { status: 400 });
  }

  const { serviceRoleKey, supabaseUrl } = getSupabaseConfig();
  const extension = file.name.split(".").pop() || "webp";
  const path = `products/${Date.now()}-${crypto.randomUUID()}.${extension}`;
  const response = await fetch(`${supabaseUrl}/storage/v1/object/product-images/${path}`, {
    method: "POST",
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      "Content-Type": file.type,
      "x-upsert": "false",
    },
    body: file,
  });

  if (!response.ok) {
    return NextResponse.json({ error: await response.text() }, { status: 400 });
  }

  return NextResponse.json({
    path,
    publicUrl: `${supabaseUrl}/storage/v1/object/public/product-images/${path}`,
  });
}
