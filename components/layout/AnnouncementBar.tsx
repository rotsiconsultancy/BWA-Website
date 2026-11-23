"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  WORLDWIDE_MIN_BRACELETS,
  WORLDWIDE_SHIPPING_PATH,
} from "@/lib/commerce/shipping";
import { trackGa4Event } from "@/lib/marketing/ga4";

const ITEMS = [
  "Now shipping worldwide",
  `Orders of ${WORLDWIDE_MIN_BRACELETS} bracelets or more`,
  "Ask for a shipping quote on WhatsApp",
  "Handmade in Kenya",
];

/**
 * The slim scrolling line above the menu. One copy is read by screen readers;
 * the repeat that makes the loop seamless is hidden from them. Visitors who
 * ask for reduced motion get a still line.
 */
export default function AnnouncementBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  const line = (hidden: boolean) => (
    <span className="announce-track-copy" aria-hidden={hidden || undefined}>
      {ITEMS.map((item) => (
        <span key={item} className="announce-item">
          {item}
          <b aria-hidden="true">✦</b>
        </span>
      ))}
    </span>
  );
  return (
    <Link
      href={WORLDWIDE_SHIPPING_PATH}
      className="announce-bar"
      onClick={() =>
        trackGa4Event("announcement_click", {
          message: "worldwide_shipping",
          page: pathname,
        })
      }
    >
      <span className="announce-track">
        {line(false)}
        {line(true)}
      </span>
    </Link>
  );
}
