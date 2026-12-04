export type ProductTaxonomy = {
  energy_vibe: string[];
  intention: string[];
  stone_type: string[];
  color_palette: string[];
  style_tags: string[];
  wrist_fits: string[];
  occasion?: string[];
  recipient?: string[];
};

/** Set by hand in admin (owner, 2026-12-04); the site shows no stock numbers. */
export type StockStatus = "available" | "low" | "sold_out";

export type CommerceVariant = {
  id: string;
  name: string;
  sku: string;
  priceAdjustments: import("@/lib/commerce/money").Prices;
  /** Kept from the database but never shown or used to decide what sells. */
  stock: number;
  available: boolean;
};

export type CommerceProduct = ProductTaxonomy & {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  descriptor: string;
  /** Search-engine title from the catalogue; the page builds one when empty. */
  seoTitle?: string | null;
  /** Google/Bing snippet; falls back to the descriptor. */
  seoDescription?: string | null;
  prices: import("@/lib/commerce/money").Prices;
  category: string;
  collection: string;
  story: string;
  details: string[];
  images: string[];
  featured: boolean;
  trending: boolean;
  active: boolean;
  /** Missing on the built-in fallback catalogue: treated as available. */
  stockStatus?: StockStatus;
  variants: CommerceVariant[];
};

export type CartLine = {
  productId: string;
  variantId: string;
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  unitPrices: import("@/lib/commerce/money").Prices;
  variantName: string;
  /** Wrist size in cm when the customer asked for a made-to-fit bracelet. */
  wristCm?: number;
  quantity: number;
};
