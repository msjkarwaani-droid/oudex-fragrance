import { NextResponse } from "next/server";
import { getBrand, updateBrand } from "../../../lib/oudex-repository";
import type { Brand } from "../../../lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const brand = await getBrand();
  return NextResponse.json({ brand });
}

export async function PUT(request: Request) {
  const brand = (await request.json()) as Brand;
  const updatedBrand = await updateBrand(brand);
  return NextResponse.json({ brand: updatedBrand });
}
