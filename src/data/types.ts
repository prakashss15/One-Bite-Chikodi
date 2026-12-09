export type Diet = "veg" | "non-veg";
export interface MenuItem {
  name: string;
  prices: (number | null)[];
  diet?: Diet;
  note?: string;
  priceLabel?: string;
  subcategory?: string;
}
export interface Category {
  name: string;
  source: number;
  sizes?: string[];
  note?: string;
  items: MenuItem[];
}
