import type { Brand, Product, Tier } from "./types";

export const starterProducts: Product[] = [
  {
    id: 1,
    name: "Oudex Royal Oud",
    tier: "Premium",
    type: "Attar",
    image:
      "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=900&q=80",
    notes: "Cambodian oud, amber resin, saffron",
    description: "A deep attar built for evenings, formal wear, and strong projection.",
    price: 9500,
  },
  {
    id: 2,
    name: "Blue Sultan",
    tier: "High Tier",
    type: "Perfume",
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=80",
    notes: "Marine accord, bergamot, smoked woods",
    description: "Fresh blue opening with a bold woody dry-down for daily confidence.",
    price: 6200,
  },
  {
    id: 3,
    name: "Golden Musk",
    tier: "Mid Tier",
    type: "Attar",
    image:
      "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=900&q=80",
    notes: "White musk, honey, vanilla",
    description: "Soft, clean, and slightly sweet. A safe signature scent for close wear.",
    price: 2600,
  },
  {
    id: 4,
    name: "Post Red Amber",
    tier: "High Tier",
    type: "Fragrance Oil",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=80",
    notes: "Red berries, amber, cinnamon bark",
    description: "Warm and magnetic with a noticeable spicy trail.",
    price: 4800,
  },
  {
    id: 5,
    name: "Everyday Noir",
    tier: "Low Tier",
    type: "Perfume",
    image:
      "https://images.unsplash.com/photo-1619994403073-2cec844b8e63?auto=format&fit=crop&w=900&q=80",
    notes: "Lavender, tonka, cedar",
    description: "Affordable, modern, and easy to wear from office to evening.",
    price: 1600,
  },
  {
    id: 6,
    name: "Imperial Rose",
    tier: "Premium",
    type: "Perfume",
    image:
      "https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=900&q=80",
    notes: "Taif rose, oud chips, golden amber",
    description: "A luxurious floral-oud blend with ceremonial richness.",
    price: 11000,
  },
];

export const defaultBrand: Brand = {
  brandName: "Oudex",
  logoText: "AX",
};

export const tierStyles: Record<Tier, string> = {
  "Low Tier": "border-white/[0.15] bg-white/[0.08] text-white",
  "Mid Tier": "border-amber-300/40 bg-amber-300/[0.12] text-amber-100",
  "High Tier": "border-red-300/40 bg-red-400/[0.12] text-red-100",
  Premium: "border-yellow-300/60 bg-yellow-300/[0.18] text-yellow-100",
};
