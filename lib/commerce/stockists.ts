import type { FaqItem } from "@/lib/commerce/faq";

export type Stockist = {
  partner: string;
  /** URL segment for the partner: /stockists/<partnerSlug>. */
  partnerSlug: string;
  branch: string;
  /** URL segment for the branch: /stockists/<partnerSlug>/<slug>. */
  slug: string;
  /** As the partner describes it, e.g. floor and building. */
  location: string;
  /** Neighbourhood or town people search for, e.g. "Westlands". */
  neighbourhood: string;
  area: string;
  /** Road, only when checked in a public source. */
  road?: string;
  /** BWA's display is here; other branches get pieces on request. */
  onDisplay: boolean;
  /** The day the BWA display went live, when known. */
  displaySince?: string;
};

// Confirmed by the owner on 2026-10-26: the BWA display is at Mwanzi Market,
// and customers can get BWA through every ManCave branch. A second display
// went live at Nairobi Street Kitchen on 2026-12-11 and a third at Kitengela
// (Danka Plaza) on 2026-12-12 (owner). Naming ManCave and sending customers
// there is welcome; only social collabs, tags and their logo need their
// written approval (so no shopfront photos with their sign). Hours, phone
// numbers and in-store prices are not confirmed, so no page states them.
// Roads come from public sources (2026-12-12): Mwanzi Market on Mwanzi Road,
// Westlands (Naivas' opening, 2024); NSK on Mpaka Road, Westlands. Danka
// Plaza's road was not found, so its page says Kitengela only.
export const stockists: Stockist[] = [
  {
    partner: "ManCave",
    partnerSlug: "mancave",
    branch: "Mwanzi Market",
    slug: "mwanzi-market",
    location: "Mwanzi Market, 1st floor",
    neighbourhood: "Westlands",
    area: "Nairobi",
    road: "Mwanzi Road",
    onDisplay: true,
    displaySince: "2026-10-26",
  },
  {
    partner: "ManCave",
    partnerSlug: "mancave",
    branch: "Nairobi Street Kitchen",
    slug: "nairobi-street-kitchen",
    location: "Nairobi Street Kitchen (NSK)",
    neighbourhood: "Westlands",
    area: "Nairobi",
    road: "Mpaka Road",
    onDisplay: true,
    displaySince: "2026-12-11",
  },
  {
    partner: "ManCave",
    partnerSlug: "mancave",
    branch: "Kitengela",
    slug: "kitengela",
    location: "Danka Plaza, 2nd floor",
    neighbourhood: "Kitengela",
    area: "Kajiado",
    onDisplay: true,
    displaySince: "2026-12-12",
  },
];

export const STOCKISTS_PATH = "/stockists";

export const stockistPath = (stockist: Stockist) =>
  `${STOCKISTS_PATH}/${stockist.partnerSlug}/${stockist.slug}`;

export const partnerPath = (partnerSlug: string) =>
  `${STOCKISTS_PATH}/${partnerSlug}`;

export function stockistMapLink(stockist: Stockist) {
  const place = [
    `${stockist.partner} ${stockist.location}`,
    stockist.road,
    stockist.neighbourhood,
    stockist.area,
    "Kenya",
  ]
    .filter(Boolean)
    .join(" ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
}

/** One line address, e.g. "Mwanzi Market, 1st floor, Mwanzi Road, Westlands, Nairobi". */
export function stockistAddress(stockist: Stockist) {
  return [
    stockist.location,
    stockist.road,
    stockist.neighbourhood === stockist.area ? null : stockist.neighbourhood,
    stockist.area,
  ]
    .filter(Boolean)
    .join(", ");
}

// Inbound stockist enquiries are the first brand metric, so every
// "stock BWA" button opens the same prefilled WhatsApp message.
export const STOCKIST_ENQUIRY_URL = `https://wa.me/254745474586?text=${encodeURIComponent("Hello BWA, I would like to stock your bracelets in my shop.")}`;

// WhatsApp line for "is this bracelet on the display?" questions.
export const stockistCheckUrl = (stockist: Stockist) =>
  `https://wa.me/254745474586?text=${encodeURIComponent(`Hello BWA, is a bracelet I like on the display at ${stockist.partner} ${stockist.branch}?`)}`;

/* ------------------------------------------------------------------ */
/* Page copy. Every page targets its own searches; nothing invented.   */
/* ------------------------------------------------------------------ */

export type StockistPhoto = { src: string; alt: string; caption?: string };

export type StockistPage = {
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  answer: string;
  intro: string[];
  hero: StockistPhoto;
  /** A real photo of this display, when we have one. */
  displayPhoto?: StockistPhoto;
  /** Live product slugs to show; missing ones drop out. */
  picks: string[];
  /** Short facts in the "Good to know" strip. */
  facts: { label: string; value: string }[];
  faqs: FaqItem[];
  updated: string;
};

// Stone bracelets at KES 1,500 that are in stock and photograph well.
const CORE_PICKS = [
  "simba-gold-tigers-eye-stone-bracelet",
  "chyulu-black-lava-stone-bracelet",
  "taita-spark-bloodstone-bracelet",
  "watamu-deep-lapis-lazuli-stone-bracelet",
  "njorowa-ember-mahogany-obsidian-stone-bracelet",
  "kirinyaga-cloud-white-howlite-stone-bracelet",
  "rose-murram-rhodonite-stone-bracelet",
  "malindi-sunset-carnelian-agate-stone-bracelet",
];

const DELIVERY_NAIROBI =
  "Within Nairobi, doorstep delivery costs the same as an Uber or Bolt ride to you.";
const DELIVERY_OUTSIDE =
  "Outside Nairobi, the delivery cost is confirmed on WhatsApp after you order, based on your location.";

const sharedFaqs = (stockist: Stockist): FaqItem[] => [
  {
    question: `Can I try BWA bracelets on at ${stockist.partner} ${stockist.branch}?`,
    answer: `Yes. There is a BWA display at ${stockist.partner}, ${stockist.location}, ${stockist.neighbourhood}. Pick a bracelet up, try it on your wrist and see the stone up close before you buy.`,
  },
  {
    question: "How do I pay in the shop?",
    answer: `You buy in-store bracelets from ${stockist.partner} and pay the team there. Online orders are paid to BWA by M-Pesa or bank transfer.`,
  },
  {
    question: "Is every BWA bracelet on the display?",
    answer:
      "The display carries a selection, not the whole collection. If you have a bracelet in mind, message us on WhatsApp before you go and we will tell you, or order it online.",
    link: { href: "/bracelets", label: "See every bracelet" },
  },
  {
    question: "What if it does not fit my wrist?",
    answer:
      "Every BWA bracelet can be made to your wrist, from about 14 to 22 cm, when you order online. An unworn piece can be exchanged for size within 7 days of delivery.",
    link: { href: "/returns", label: "Exchange policy" },
  },
];

export const stockistPages: Record<string, StockistPage> = {
  "mancave/mwanzi-market": {
    title: "Stone Bracelets in Westlands: BWA at ManCave Mwanzi Market",
    description:
      "Try on natural stone bracelets in Westlands at the Beads World Africa display at ManCave, Mwanzi Market, 1st floor, Mwanzi Road. Tiger's eye, lava and more.",
    eyebrow: "ManCave · Mwanzi Market · Westlands",
    heading: "Stone bracelets in Westlands. Try them on first.",
    answer:
      "BWA's first display: ManCave, Mwanzi Market, 1st floor, on Mwanzi Road in Westlands.",
    intro: [
      "Looking for a bracelet in Westlands? Our first display has been at ManCave in Mwanzi Market since October 2026. You can pick each piece up, try it on, and see how tiger's eye catches the light or how lava stone feels on the wrist before you decide.",
      "Every bracelet is handmade in Kenya from natural stone. If the one you want is not on the display that day, the team at ManCave can tell you, or you can order it online and have it made to your wrist.",
    ],
    hero: {
      src: "/gifts/fathers-day/hero.webp",
      alt: "A man at a laptop wearing two dark natural stone bracelets",
    },
    displayPhoto: {
      src: "/images/stockists/bwa-stone-bracelet-display-mancave-mwanzi-market-westlands.webp",
      alt: "Beads World Africa display of lava, tiger's eye, hematite and white bead bracelets on a wooden stand at ManCave Mwanzi Market, Westlands",
      caption: "The BWA display at ManCave, Mwanzi Market (October 2026).",
    },
    picks: CORE_PICKS,
    facts: [
      { label: "Where", value: "Mwanzi Market, 1st floor, Mwanzi Road, Westlands" },
      { label: "Display since", value: "October 2026" },
      { label: "Pay", value: "In the shop, to ManCave" },
      { label: "Delivery instead", value: DELIVERY_NAIROBI },
    ],
    faqs: [
      {
        question: "Where can I buy stone bracelets in Westlands?",
        answer:
          "At the Beads World Africa display at ManCave, Mwanzi Market, 1st floor, on Mwanzi Road in Westlands. There is a second display nearby at ManCave, Nairobi Street Kitchen (NSK) on Mpaka Road.",
        link: { href: "/stockists/mancave/nairobi-street-kitchen", label: "ManCave NSK" },
      },
      ...sharedFaqs(stockists[0]),
    ],
    updated: "2026-12-12",
  },
  "mancave/nairobi-street-kitchen": {
    title: "Bracelets at Nairobi Street Kitchen (NSK), Westlands | BWA",
    description:
      "Try on handmade natural stone bracelets at ManCave, Nairobi Street Kitchen (NSK) on Mpaka Road, Westlands: a Beads World Africa display since December 2026.",
    eyebrow: "ManCave · Nairobi Street Kitchen · Westlands",
    heading: "Stone bracelets at NSK. Try one on while you're there.",
    answer:
      "A BWA display at ManCave, Nairobi Street Kitchen (NSK), on Mpaka Road in Westlands, since 11 December 2026.",
    intro: [
      "Out at Nairobi Street Kitchen? ManCave's NSK branch has carried a Beads World Africa display since 11 December 2026. Try a bracelet on, compare stones side by side and take one home the same day.",
      "Each bracelet is handmade in Kenya from natural stone. If you would rather not carry it, order online and we deliver it to your door, made to your wrist.",
    ],
    hero: {
      src: "/gifts/valentines/hero.webp",
      alt: "Two wrists wearing black lava and white bead stone bracelets against a red wall",
    },
    picks: CORE_PICKS,
    facts: [
      { label: "Where", value: "ManCave, Nairobi Street Kitchen (NSK), Mpaka Road, Westlands" },
      { label: "Display since", value: "11 December 2026" },
      { label: "Pay", value: "In the shop, to ManCave" },
      { label: "Delivery instead", value: DELIVERY_NAIROBI },
    ],
    faqs: [
      {
        question: "Does Nairobi Street Kitchen sell bracelets?",
        answer:
          "Yes, at ManCave's NSK branch, which has a Beads World Africa display of handmade natural stone bracelets. NSK is on Mpaka Road in Westlands.",
      },
      ...sharedFaqs(stockists[1]),
    ],
    updated: "2026-12-12",
  },
  "mancave/kitengela": {
    title: "Bracelets in Kitengela: Stone Bracelets at ManCave Danka Plaza",
    description:
      "Buy handmade natural stone bracelets in Kitengela: try them on at the Beads World Africa display at ManCave, Danka Plaza, 2nd floor. Open since 12 Dec 2026.",
    eyebrow: "ManCave · Danka Plaza · Kitengela",
    heading: "Stone bracelets in Kitengela. No trip to Nairobi needed.",
    answer:
      "A BWA display at ManCave, Danka Plaza, 2nd floor, Kitengela, since 12 December 2026.",
    intro: [
      "Kitengela now has its own Beads World Africa display. Since 12 December 2026, ManCave at Danka Plaza (2nd floor) has carried our handmade natural stone bracelets, so you can try one on close to home instead of ordering blind or travelling into Nairobi.",
      "Every bracelet is handmade in Kenya. See the stones in person, find your fit, and if the one you want is not on the display, order it online and we deliver it to Kitengela.",
    ],
    hero: {
      src: "/gifts/mothers-day/hero.webp",
      alt: "Hands wearing hematite, wood and stone bracelets on a warm stone floor",
    },
    picks: CORE_PICKS,
    facts: [
      { label: "Where", value: "ManCave, Danka Plaza, 2nd floor, Kitengela" },
      { label: "Display since", value: "12 December 2026" },
      { label: "Pay", value: "In the shop, to ManCave" },
      { label: "Delivery instead", value: DELIVERY_OUTSIDE },
    ],
    faqs: [
      {
        question: "Where can I buy bracelets in Kitengela?",
        answer:
          "At the Beads World Africa display at ManCave, Danka Plaza, 2nd floor, Kitengela. You can try handmade natural stone bracelets on there, or order online for delivery to Kitengela.",
      },
      {
        question: "Do you deliver to Kitengela?",
        answer: `Yes. ${DELIVERY_OUTSIDE}`,
      },
      ...sharedFaqs(stockists[2]),
    ],
    updated: "2026-12-12",
  },
};

export const getStockist = (partnerSlug: string, slug: string) =>
  stockists.find((s) => s.partnerSlug === partnerSlug && s.slug === slug);

export const getStockistPage = (stockist: Stockist) =>
  stockistPages[`${stockist.partnerSlug}/${stockist.slug}`];

export type Partner = {
  slug: string;
  name: string;
  title: string;
  description: string;
  heading: string;
  intro: string[];
  hero: StockistPhoto;
  faqs: FaqItem[];
  updated: string;
};

export const partners: Partner[] = [
  {
    slug: "mancave",
    name: "ManCave",
    title: "Beads World Africa at ManCave: Stone Bracelets at 3 Branches",
    description:
      "Try on Beads World Africa stone bracelets at ManCave in Westlands (Mwanzi Market and Nairobi Street Kitchen) and Kitengela (Danka Plaza), with directions.",
    heading: "BWA at ManCave: three places to try them on.",
    intro: [
      "ManCave is a men's grooming and lifestyle shop, and it was the first shop to stock Beads World Africa. Every ManCave branch now has a BWA display of handmade natural stone bracelets.",
      "Two branches are in Westlands, Nairobi: Mwanzi Market and Nairobi Street Kitchen (NSK). The third is in Kitengela, at Danka Plaza. Pick the one nearest you below for directions.",
    ],
    hero: {
      src: "/gifts/eid/hero.webp",
      alt: "Two wrists stacked with stone and wood bead bracelets against a terracotta wall",
    },
    faqs: [
      {
        question: "Which ManCave branches stock Beads World Africa?",
        answer:
          "All three have a BWA display: Mwanzi Market (1st floor) and Nairobi Street Kitchen (NSK) in Westlands, Nairobi, and Danka Plaza (2nd floor) in Kitengela.",
      },
      {
        question: "Who do I pay in a ManCave shop?",
        answer:
          "In-store bracelets are sold and paid for at ManCave. Online orders are paid to BWA by M-Pesa or bank transfer.",
      },
      {
        question: "Can ManCave get a bracelet that is not on the display?",
        answer:
          "Ask the team, or message us on WhatsApp. Any bracelet in the collection can also be ordered online and made to your wrist.",
        link: { href: "/bracelets", label: "See every bracelet" },
      },
    ],
    updated: "2026-12-12",
  },
];

export const getPartner = (slug: string) => partners.find((p) => p.slug === slug);

export const stockistsFor = (partnerSlug: string) =>
  stockists.filter((s) => s.partnerSlug === partnerSlug);
