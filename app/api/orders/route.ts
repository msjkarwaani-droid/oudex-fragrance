import { NextResponse } from "next/server";
import { addOrder, getOrders } from "../../../lib/oudex-repository";
import type { Order } from "../../../lib/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const phone = searchParams.get("phone") || "";
  const orders = await getOrders(phone);

  return NextResponse.json({ orders });
}

export async function POST(request: Request) {
  const order = (await request.json()) as Order;
  const result = await addOrder(order);
  return NextResponse.json(result);
}
