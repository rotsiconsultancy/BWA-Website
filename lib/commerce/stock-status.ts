// Stock status (owner, 2026-12-04): set by hand per bracelet in admin.
// The site never shows a stock number. A sold-out bracelet collects
// "I want this one" requests so the owner sees which stones to source.

import type { StockStatus } from "./types";

/** Database value (products.availability) for each status. */
export const STOCK_STATUS_DB: Record<StockStatus, string> = {
  available: "in_stock",
  low: "low_stock",
  sold_out: "unavailable",
};

export const STOCK_STATUS_OPTIONS: { value: string; label: string }[] = [
  { value: "in_stock", label: "Available" },
  { value: "low_stock", label: "Running low (shows “Only a few left”)" },
  { value: "unavailable", label: "Sold out for now (collects requests)" },
];

export const isStockStatusDb = (value: unknown): value is string =>
  STOCK_STATUS_OPTIONS.some((option) => option.value === value);

export function toStockStatus(value: string | null | undefined): StockStatus {
  if (value === "unavailable") return "sold_out";
  if (value === "low_stock") return "low";
  return "available";
}

export const LOW_STOCK_LABEL = "Only a few left";
export const SOLD_OUT_LABEL = "Sold out for now";

/** Stored with every yes, so we know exactly what the customer agreed to. */
export const INTEREST_CONSENT_TEXT =
  "Tell me about new stones and collections too. You can unsubscribe any time.";

/** The WhatsApp message the owner sends when a bracelet is back. */
export const backInStockMessage = (
  firstName: string,
  title: string,
  url: string,
) =>
  `Hi ${firstName}, good news from BWA: ${title} is back. You asked us to tell you. Here it is: ${url}`;
