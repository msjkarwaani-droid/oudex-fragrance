import { readDatabase, updateDatabase } from "./server-store";
import { hasSupabaseConfig, supabaseRequest } from "./supabase-server";
import type { Brand, Order, Product } from "./types";

type ProductRow = {
  id: number;
  name: string;
  tier: Product["tier"];
  type: string;
  image: string;
  notes: string;
  description: string;
  price: number;
};

type OrderRow = {
  id: string;
  phone: string;
  name: string;
  email: string | null;
  address: string;
  total: number;
  status: string;
};

type BrandRow = {
  id: number;
  brand_name: string;
  logo_text: string;
};

function productFromRow(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    tier: row.tier,
    type: row.type,
    image: row.image,
    notes: row.notes,
    description: row.description,
    price: row.price,
  };
}

function orderFromRow(row: OrderRow): Order {
  return {
    id: row.id,
    phone: row.phone,
    name: row.name,
    email: row.email || "",
    address: row.address,
    total: row.total,
    status: row.status,
  };
}

function productPayload(product: Product) {
  return {
    name: product.name,
    tier: product.tier,
    type: product.type,
    image: product.image,
    notes: product.notes,
    description: product.description,
    price: product.price,
  };
}

export async function getProducts() {
  if (!hasSupabaseConfig()) {
    return (await readDatabase()).products;
  }

  const rows = await supabaseRequest<ProductRow[]>("/rest/v1/products?select=*&order=created_at.desc");
  return rows.map(productFromRow);
}

export async function addProduct(product: Product) {
  if (!hasSupabaseConfig()) {
    const database = await updateDatabase((current) => ({
      ...current,
      products: [{ ...product, id: product.id || Date.now() }, ...current.products],
    }));
    return database.products;
  }

  await supabaseRequest<ProductRow[]>("/rest/v1/products", {
    method: "POST",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify(productPayload(product)),
  });
  return getProducts();
}

export async function updateProduct(productId: number, product: Product) {
  if (!hasSupabaseConfig()) {
    const database = await updateDatabase((current) => ({
      ...current,
      products: current.products.map((item) => (item.id === productId ? { ...product, id: productId } : item)),
    }));
    return database.products;
  }

  await supabaseRequest<ProductRow[]>(`/rest/v1/products?id=eq.${productId}`, {
    method: "PATCH",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify(productPayload(product)),
  });
  return getProducts();
}

export async function deleteProduct(productId: number) {
  if (!hasSupabaseConfig()) {
    const database = await updateDatabase((current) => ({
      ...current,
      products: current.products.filter((item) => item.id !== productId),
    }));
    return database.products;
  }

  await supabaseRequest<null>(`/rest/v1/products?id=eq.${productId}`, { method: "DELETE" });
  return getProducts();
}

export async function getOrders(phone?: string) {
  if (!hasSupabaseConfig()) {
    const database = await readDatabase();
    const normalizedPhone = (phone || "").replace(/\D/g, "");
    return normalizedPhone
      ? database.orders.filter((order) => order.phone.replace(/\D/g, "") === normalizedPhone)
      : database.orders;
  }

  const filter = phone ? `&phone=eq.${encodeURIComponent(phone)}` : "";
  const rows = await supabaseRequest<OrderRow[]>(`/rest/v1/orders?select=*&order=created_at.desc${filter}`);
  return rows.map(orderFromRow);
}

export async function addOrder(order: Order) {
  const nextOrder: Order = {
    ...order,
    id: order.id || `ADX-${Date.now().toString().slice(-6)}`,
    status: order.status || "Received - COD confirmation pending",
  };

  if (!hasSupabaseConfig()) {
    const database = await updateDatabase((current) => ({
      ...current,
      orders: [nextOrder, ...current.orders],
    }));
    return { order: nextOrder, orders: database.orders };
  }

  await supabaseRequest<OrderRow[]>("/rest/v1/orders", {
    method: "POST",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify(nextOrder),
  });
  return { order: nextOrder, orders: await getOrders() };
}

export async function getBrand() {
  if (!hasSupabaseConfig()) {
    return (await readDatabase()).brand;
  }

  const rows = await supabaseRequest<BrandRow[]>("/rest/v1/brand_settings?select=*&id=eq.1&limit=1");
  const row = rows[0];
  return {
    brandName: row.brand_name,
    logoText: row.logo_text,
  };
}

export async function updateBrand(brand: Brand) {
  if (!hasSupabaseConfig()) {
    const database = await updateDatabase((current) => ({
      ...current,
      brand,
    }));
    return database.brand;
  }

  const rows = await supabaseRequest<BrandRow[]>("/rest/v1/brand_settings?on_conflict=id", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=representation" },
    body: JSON.stringify({ id: 1, brand_name: brand.brandName, logo_text: brand.logoText }),
  });
  const row = rows[0];
  return {
    brandName: row.brand_name,
    logoText: row.logo_text,
  };
}
