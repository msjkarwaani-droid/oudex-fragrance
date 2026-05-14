import { NextResponse } from "next/server";
import { addProduct, getProducts } from "../../../lib/oudex-repository";
import type { Product } from "../../../lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const products = await getProducts();
  return NextResponse.json({ products });
}

export async function POST(request: Request) {
  const product = (await request.json()) as Product;
  const products = await addProduct(product);
  return NextResponse.json({ products });
}
