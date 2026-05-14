import { NextResponse } from "next/server";
import { deleteProduct, updateProduct } from "../../../../lib/oudex-repository";
import type { Product } from "../../../../lib/types";

export const dynamic = "force-dynamic";

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const product = (await request.json()) as Product;
  const productId = Number(params.id);
  const products = await updateProduct(productId, product);
  return NextResponse.json({ products });
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  const productId = Number(params.id);
  const products = await deleteProduct(productId);
  return NextResponse.json({ products });
}
