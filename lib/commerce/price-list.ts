import type { FaqItem } from "@/lib/commerce/faq";
import { stoneMeanings, stoneMeaningPath } from "@/lib/commerce/stone-meanings";
import { isProductSlug } from "@/lib/commerce/product-redirects";
import type { CommerceProduct } from "@/lib/commerce/types";

// "Stone Bracelet Prices in Kenya (<Month Year>)": a buyer's price list built
// from the live catalogue, so prices never go stale. The month in the title is
// the current month in Nairobi, so the page reads as fresh every month.

export const PRICE_LIST_PATH = "/stone-bracelet-prices-kenya";

/** Not natural stone: never listed under "stone" wording. */
const NOT_STONE = new Set(["maziwa-glow", "nyota-night"]);

export function priceListMonth(now = new Date()): string {
  return new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "Africa/Nairobi",
  }).format(now);
}

export type PriceRow = {
  stone: string;
  stonePath: string;
  products: CommerceProduct[];
  from: number;
  to: number;
};

export function buildPriceList(catalogue: CommerceProduct[]): {
  stones: PriceRow[];
  moreStones: CommerceProduct[];
  other: CommerceProduct[];
} {
  const placed = new Set<string>();
  const stones: PriceRow[] = [];
  for (const stone of stoneMeanings) {
    if (NOT_STONE.has(stone.id)) continue;
    const products = stone.products.flatMap((slug) => {
      const product = catalogue.find(
        (item) => isProductSlug(item.slug, slug) && !placed.has(item.id),
      );
      return product ? [product] : [];
    });
    if (products.length === 0) continue;
    products.forEach((product) => placed.add(product.id));
    const prices = products.map((product) => product.prices.KES);
    stones.push({
      stone: stone.name,
      stonePath: stoneMeaningPath(stone.id),
      products: [...products].sort((a, b) => a.prices.KES - b.prices.KES),
      from: Math.min(...prices),
      to: Math.max(...prices),
    });
  }
  stones.sort((a, b) => a.from - b.from || a.stone.localeCompare(b.stone));
  const rest = catalogue
    .filter((product) => !placed.has(product.id))
    .sort((a, b) => a.prices.KES - b.prices.KES);
  // Stone pieces without a stone-meaning page yet (e.g. quartz) still count as stone.
  const isStone = (product: CommerceProduct) => / Stone( Chip)? Bracelet$/.test(product.title);
  return {
    stones,
    moreStones: rest.filter(isStone),
    other: rest.filter((product) => !isStone(product)),
  };
}

export const kes = (amount: number) => `KES ${amount.toLocaleString("en-KE")}`;

export const priceListFaqs: FaqItem[] = [
  {
    question: "How much is a stone bracelet in Kenya?",
    answer:
      "At BWA, natural stone chip bracelets are KES 300, black lava starts at KES 800, and most round natural stone bracelets are KES 1,500. Lapis lazuli is KES 1,800. Every bracelet is handmade in Kenya and comes in a gift bag with a card.",
  },
  {
    question: "Why do some stone bracelets cost more than others?",
    answer:
      "Bead type and stone. Chip bracelets use small rough pieces, so they cost less than polished round beads. Black lava comes in a smaller and a larger bead. Lapis lazuli costs more than our other stones.",
  },
  {
    question: "Is delivery included in the price?",
    answer:
      "No. Delivery is confirmed with you on WhatsApp when you order. In Nairobi it costs about the same as an Uber or Bolt ride to you.",
  },
  {
    question: "Does a custom bracelet cost more?",
    answer:
      "A design of your own is the listed price of the stone plus KES 100 to 500, depending on the design. We confirm the final price on WhatsApp.",
    link: { href: "/design-your-own", label: "Design your own" },
  },
  {
    question: "Do you give prices for corporate orders?",
    answer:
      "Yes. Team and client gift packs are quoted per order. See our corporate gifts page or email us for a quote.",
    link: { href: "/corporate-gifts", label: "Corporate gifts" },
  },
];
