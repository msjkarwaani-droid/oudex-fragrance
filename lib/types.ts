import type { FormEvent } from "react";

export type Tier = "Low Tier" | "Mid Tier" | "High Tier" | "Premium";

export type Product = {
  id: number;
  name: string;
  tier: Tier;
  type: string;
  image: string;
  notes: string;
  description: string;
  price: number;
};

export type CartItem = Product & { quantity: number };

export type Order = {
  id: string;
  phone: string;
  name: string;
  email: string;
  address: string;
  total: number;
  status: string;
};

export type Brand = {
  brandName: string;
  logoText: string;
};

export type TierFilter = Tier | "All";

export type ProductFormHandler = (event: FormEvent<HTMLFormElement>) => void;
export type OrderFormHandler = (event: FormEvent<HTMLFormElement>) => void;
