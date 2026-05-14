import { promises as fs } from "fs";
import path from "path";
import { defaultBrand, starterProducts } from "./data";
import type { Brand, Order, Product } from "./types";

export type OudexDatabase = {
  brand: Brand;
  products: Product[];
  orders: Order[];
};

const databasePath = path.join(process.cwd(), "data", "oudex-db.json");

const defaultDatabase: OudexDatabase = {
  brand: defaultBrand,
  products: starterProducts,
  orders: [],
};

export async function readDatabase(): Promise<OudexDatabase> {
  try {
    const file = await fs.readFile(databasePath, "utf-8");
    return JSON.parse(file) as OudexDatabase;
  } catch {
    await writeDatabase(defaultDatabase);
    return defaultDatabase;
  }
}

export async function writeDatabase(database: OudexDatabase) {
  await fs.mkdir(path.dirname(databasePath), { recursive: true });
  await fs.writeFile(databasePath, JSON.stringify(database, null, 2));
}

export async function updateDatabase(updater: (database: OudexDatabase) => OudexDatabase) {
  const database = await readDatabase();
  const nextDatabase = updater(database);
  await writeDatabase(nextDatabase);
  return nextDatabase;
}
