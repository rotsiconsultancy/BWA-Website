"use client";

import { useEffect, useState } from "react";
import Money from "@/components/commerce/Money";
import StoreImage from "@/components/commerce/StoreImage";
import StoneShopLink from "@/components/commerce/StoneShopLink";
import type { Prices } from "@/lib/commerce/money";

/**
 * Phones and tablets: whenever the hero Shop button is off screen, a thin bar
 * keeps the bracelet one tap away while people read the story. It steps
 * aside when the bracelet grid is on screen, since that already shows it.
 */
export default function StoneShopBar({
  stone,
  slug,
  name,
  image,
  prices,
  heroId,
  gridId,
}: {
  stone: string;
  slug: string;
  name: string;
  image: string;
  prices: Prices;
  heroId: string;
  gridId: string;
}) {
  const [heroInView, setHeroInView] = useState(true);
  const [gridShown, setGridShown] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(heroId);
    const grid = document.getElementById(gridId);
    if (!hero || typeof IntersectionObserver === "undefined") return;
    // On phones the hero button often sits just below the first screen, so
    // the bar shows whenever that button is off screen, from arrival on.
    // The bottom margin counts a button hidden behind the cookie line or the
    // bar itself as off screen.
    const heroWatch = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { rootMargin: "0px 0px -140px 0px", threshold: 0.6 },
    );
    heroWatch.observe(hero);
    const gridWatch = grid
      ? new IntersectionObserver(([entry]) => setGridShown(entry.isIntersecting))
      : null;
    if (grid) gridWatch!.observe(grid);
    return () => {
      heroWatch.disconnect();
      gridWatch?.disconnect();
    };
  }, [heroId, gridId]);

  const shown = !heroInView && !gridShown;
  return (
    <div
      className="stone-shop-bar"
      data-shown={shown ? "true" : "false"}
      aria-hidden={!shown}
    >
      <StoreImage src={image} alt={name} sizes="44px" width={88} height={88} />
      <span className="stone-shop-bar-copy">
        <strong>{name}</strong>
        <small>
          <Money prices={prices} />
        </small>
      </span>
      <StoneShopLink
        href={`/product/${slug}`}
        placement="stone_page_bar"
        stone={stone}
        product={slug}
        className="btn btn-primary"
      >
        See it
      </StoneShopLink>
    </div>
  );
}
