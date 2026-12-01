export type ProductIcon =
  | "earbuds"
  | "tote"
  | "mug"
  | "lamp"
  | "notebook"
  | "bottle";

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  icon: ProductIcon;
}

export const PRODUCTS: Product[] = [
  { id: "earbuds-01", name: "Wireless Earbuds", category: "Audio", price: 59, icon: "earbuds" },
  { id: "tote-01", name: "Canvas Tote Bag", category: "Bags", price: 24, icon: "tote" },
  { id: "mug-01", name: "Ceramic Mug", category: "Home", price: 14, icon: "mug" },
  { id: "lamp-01", name: "Desk Lamp", category: "Home", price: 38, icon: "lamp" },
  { id: "notebook-01", name: "Notebook Set (3-pack)", category: "Stationery", price: 12, icon: "notebook" },
  { id: "bottle-01", name: "Insulated Water Bottle", category: "Outdoor", price: 19, icon: "bottle" },
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export const DEMO_ACCOUNT = {
  name: "Demo User",
  email: "demo@practice.local",
  password: "Demo@1234",
};
