"use client";

import { trackGa4Event } from "@/lib/marketing/ga4";

declare global {
  interface Window {
    AhrefsAnalytics?: {
      sendEvent?: (name: string, props?: Record<string, string>) => void;
    };
  }
}

export type ShopTapPlacement =
  | "stone_page_hero"
  | "stone_page_bar"
  | "stone_page_close"
  | "stone_meanings_card";

/**
 * A tap from a stone story to a bracelet. Goes to GA4 and Ahrefs Web
 * Analytics, so we can see how many readers take the step to a bracelet
 * (2026-11-21: 94% of /stone-meanings visitors left without it).
 */
export function trackShopTap(
  placement: ShopTapPlacement,
  stone: string,
  product: string,
) {
  trackGa4Event("stone_shop_click", { placement, stone, product });
  try {
    window.AhrefsAnalytics?.sendEvent?.("Stone shop click", {
      placement,
      stone,
      product,
    });
  } catch {}
}
