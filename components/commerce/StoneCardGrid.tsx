"use client";

import Link from "next/link";
import { useState } from "react";
import Money from "@/components/commerce/Money";
import StoreImage from "@/components/commerce/StoreImage";
import StoneShopLink from "@/components/commerce/StoneShopLink";
import type { Prices } from "@/lib/commerce/money";

export type StoneCardData = {
  id: string;
  title: string;
  material: string;
  headline: string;
  meaningPath: string;
  productSlug: string;
  productTitle: string;
  image: string;
  prices: Prices;
};

/**
 * The /stone-meanings grid: feeling chips filter the stones, and every card
 * gives two taps, the bracelet (photo, name, price) and its meaning.
 */
export default function StoneCardGrid({
  cards,
  feelings,
}: {
  cards: StoneCardData[];
  feelings: { title: string; stones: string[] }[];
}) {
  const [feeling, setFeeling] = useState<string | null>(null);
  const active = feelings.find((group) => group.title === feeling);
  const shown = active
    ? cards.filter((card) => active.stones.includes(card.id))
    : cards;

  return (
    <>
      <div className="stone-chips" role="group" aria-label="Filter by feeling">
        <button
          type="button"
          aria-pressed={!active}
          onClick={() => setFeeling(null)}
        >
          All stones
        </button>
        {feelings.map((group) => (
          <button
            key={group.title}
            type="button"
            aria-pressed={feeling === group.title}
            onClick={() => setFeeling(group.title)}
          >
            {group.title}
          </button>
        ))}
      </div>
      <div className="stone-cards stone-cards-shop">
        {shown.map((card) => {
          const href = `/product/${card.productSlug}`;
          return (
            <article key={card.id} id={card.id} className="stone-card">
              <StoneShopLink
                href={href}
                placement="stone_meanings_card"
                stone={card.id}
                product={card.productSlug}
                className="stone-card-media"
              >
                <StoreImage
                  src={card.image}
                  alt={`${card.productTitle}, a ${card.title.toLowerCase()} bracelet`}
                  sizes="(max-width: 900px) 50vw, 33vw"
                  width={800}
                  height={800}
                />
              </StoneShopLink>
              <div className="stone-card-copy">
                <small>{card.material}</small>
                <strong>{card.title}</strong>
                <span>{card.headline}</span>
                <p className="stone-card-price">
                  From <Money prices={card.prices} />
                </p>
                <div className="stone-card-links">
                  <StoneShopLink
                    href={href}
                    placement="stone_meanings_card"
                    stone={card.id}
                    product={card.productSlug}
                    className="stone-card-shop"
                  >
                    See the bracelet
                  </StoneShopLink>
                  <Link href={card.meaningPath}>Its meaning →</Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
