"use client";

import type { StoreCurrency } from "@/lib/commerce/money";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: (...args: unknown[]) => void;
  }
}

// Events fired before the Pixel is set up (a product page's ViewContent runs
// before MetaPixel's effect on a direct landing). MetaPixel sends them after
// init; if the visitor declined, they are dropped with the page.
const pending: unknown[][] = [];

export function flushPendingMetaEvents() {
  while (pending.length) window.fbq?.(...pending.shift()!);
}

export type MetaContent = {
  id: string;
  quantity?: number;
  item_price?: number;
};

export function trackMetaEvent(
  event: string,
  parameters?: {
    value?: number;
    currency?: StoreCurrency;
    content_ids?: string[];
    contents?: MetaContent[];
    // Must match the catalogue feed: each size option is an item (variant id),
    // grouped by bracelet (product id). "product_group" when sending product ids.
    content_type?: "product" | "product_group";
  },
) {
  if (window.fbq) window.fbq("track", event, parameters);
  else if (pending.length < 20) pending.push(["track", event, parameters]);
}
