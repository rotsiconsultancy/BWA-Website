"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackShopTap, type ShopTapPlacement } from "@/lib/marketing/shop-taps";

/** A link from a stone story to a bracelet, counted in GA4 and Ahrefs. */
export default function StoneShopLink({
  href,
  placement,
  stone,
  product,
  className,
  children,
}: {
  href: string;
  placement: ShopTapPlacement;
  stone: string;
  product: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() => trackShopTap(placement, stone, product)}
    >
      {children}
    </Link>
  );
}
