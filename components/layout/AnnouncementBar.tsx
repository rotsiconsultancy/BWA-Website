"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WORLDWIDE_SHIPPING_PATH } from "@/lib/commerce/shipping";
import { trackGa4Event } from "@/lib/marketing/ga4";

/**
 * The slim line above the menu: tells every visitor BWA ships abroad, without
 * putting the 3-bracelet minimum in front of local shoppers (owner,
 * 2026-11-23). The details live on the worldwide shipping page.
 */
export default function AnnouncementBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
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
      <span>We&apos;re shipping internationally.</span>{" "}
      <span className="announce-more">Click to learn more →</span>
    </Link>
  );
}
