import { isProductSlug } from "./product-redirects";
import type { CommerceProduct } from "@/lib/commerce/types";

// Order stories at /order-stories: real BWA orders, told short, with the
// client's own words where they said yes.
// Plan and rules: ../Website-data/order-stories-2026-12-10/plan.md
//
// Rules every entry must keep (a test checks the first three):
// - A story with client words needs `consentDate` (the day they said yes)
//   and the words typed out in `message.lines`.
// - First names are fine; never a full name, in text or in a screenshot.
// - Never edit words inside a message. Swahili stays, with `translation`.
// - Real photos only. Only stone bracelets are called stone.
// - No prices here; the bracelet links show live prices.

export const ORDER_STORIES_PATH = "/order-stories";

export type StoryPhoto = {
  /** Path under /public, without the -w480 suffix (both sizes exist). */
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type StoryLine = { text: string; translation?: string };

export type StoryBracelet = {
  label: string;
  /** Live product slug; linked only when the product is listed. */
  productSlug?: string;
  /** Stone page id (/stone-meanings/<id>) when there is no product link. */
  stoneId?: string;
};

export type OrderStory = {
  /** Anchor on the page: /order-stories#<slug>. */
  slug: string;
  /** Day the order was packed (YYYY-MM-DD). */
  date: string;
  /** "client" has the client's words; "packed" shows our own photos only. */
  kind: "client" | "packed";
  headline: string;
  /** Plain English translation of a Swahili headline. */
  headlineTranslation?: string;
  /** Short facts: occasion, where it went. */
  context: string[];
  body: string[];
  bracelets: StoryBracelet[];
  photos: StoryPhoto[];
  /** First name only, if the client chose to show it. */
  firstName?: string;
  town?: string;
  message?: {
    via: "WhatsApp" | "Instagram";
    screenshot: StoryPhoto;
    lines: StoryLine[];
  };
  /** YYYY-MM-DD the client agreed to be shown. Required with a message. */
  consentDate?: string;
  /** True if the client had received a THANKS- code before writing. */
  thankYouCode?: boolean;
};

export const orderStories: OrderStory[] = [
  {
    slug: "secret-santa-sorted",
    date: "2026-12-09",
    kind: "client",
    headline: "Thank you, they are great!",
    context: ["A Secret Santa gift", "Delivered to Gigiri"],
    body: [
      "A Secret Santa, and she didn't know their wrist size. So we worked it out together over WhatsApp, then made four bracelets to fit.",
      "Two are natural stone, the Longonot Black lava stone bracelet and the Lenana Crackle howlite stone bracelet, with Midnight Rhythm and Brown Tribal. All four went into one gold box with a little souvenir, and we handled the delivery to Gigiri.",
    ],
    bracelets: [
      {
        label: "Longonot Black Lava Stone Bracelet",
        productSlug: "longonot-black-lava-stone-bracelet",
      },
      {
        label: "Lenana Crackle Howlite Stone Bracelet",
        productSlug: "lenana-crackle-howlite-stone-bracelet",
      },
      { label: "Midnight Rhythm", productSlug: "midnight-rhythm-bracelet" },
      { label: "Brown Tribal", productSlug: "brown-tribal-bracelet" },
    ],
    photos: [
      {
        src: "/images/stories/2026-12-09-secret-santa/midnight-rhythm-longonot-black-lava-lenana-crackle-howlite-brown-tribal-gold-box.webp",
        alt: "Four bracelets in a gold gift box: Midnight Rhythm, the Longonot Black lava stone bracelet, the Lenana Crackle howlite stone bracelet and Brown Tribal",
        width: 1080,
        height: 1440,
      },
      {
        src: "/images/stories/2026-12-09-secret-santa/secret-santa-gift-box-brown-ribbon.webp",
        alt: "The Secret Santa gift box closed and tied with a brown satin ribbon, ready for delivery",
        width: 1080,
        height: 1440,
      },
    ],
    message: {
      via: "WhatsApp",
      screenshot: {
        src: "/images/stories/2026-12-09-secret-santa/client-whatsapp-message-thank-you-they-are-great.webp",
        alt: "The client's WhatsApp reply to BWA's message about the added souvenir: Thank you, they are great!",
        width: 1080,
        height: 465,
      },
      lines: [{ text: "Thank you, they are great!" }],
    },
    consentDate: "2026-12-13",
  },
  {
    slug: "hatawahi-toa",
    date: "2026-12-08",
    kind: "client",
    headline: "Amesema hatawahi toa.",
    headlineTranslation: "They said they'll never take it off.",
    context: ["A gift", "Packed in Nairobi"],
    body: [
      "A pair for someone special: the Longonot Black lava stone bracelet and Spotted Contrast, boxed with a BWA card.",
      "Then the message came in on WhatsApp. The person it was for had given their verdict, and it was passed on word for word.",
    ],
    bracelets: [
      {
        label: "Longonot Black Lava Stone Bracelet",
        productSlug: "longonot-black-lava-stone-bracelet",
      },
      { label: "Spotted Contrast", productSlug: "spotted-contrast-bracelet" },
    ],
    photos: [
      {
        src: "/images/stories/2026-12-08-hatawahi-toa/spotted-contrast-longonot-black-lava-bracelets-gift-box.webp",
        alt: "A Longonot Black lava stone bracelet and a Spotted Contrast bracelet in a blue gift box on the BWA thank-you card",
        width: 900,
        height: 1600,
      },
      {
        src: "/images/stories/2026-12-08-hatawahi-toa/longonot-black-lava-and-spotted-contrast-bracelets.webp",
        alt: "The Longonot Black lava stone bracelet and the Spotted Contrast bracelet together on a desk",
        width: 900,
        height: 1600,
      },
    ],
    message: {
      via: "WhatsApp",
      screenshot: {
        src: "/images/stories/2026-12-08-hatawahi-toa/client-whatsapp-message-hatawahi-toa.webp",
        alt: "The client's WhatsApp messages to BWA: Amesema hatawahi toa. Thank you so much Alvin, I'll definitely order and refer you. The quality is also so good.",
        width: 1080,
        height: 537,
      },
      lines: [
        {
          text: "Amesema hatawahi toa",
          translation: "They said they'll never take it off",
        },
        { text: "Thank you so much Alvin" },
        { text: "I'll definitely order and refer you 💯" },
        { text: "The quality is also so good 😍" },
      ],
    },
    consentDate: "2026-12-11",
  },
  {
    slug: "lapis-lazuli-tigers-eye",
    date: "2026-11-27",
    kind: "packed",
    headline: "Lapis lazuli and tiger's eye.",
    context: ["Packed in Nairobi"],
    body: [
      "Deep blue lapis lazuli next to warm, banded tiger's eye. Strung by hand, laid on the card and slipped into the gift bag.",
    ],
    bracelets: [
      { label: "Lapis lazuli", stoneId: "lapis-lazuli" },
      { label: "Tiger's eye", stoneId: "tigers-eye" },
    ],
    photos: [
      {
        src: "/images/stories/2026-11-27-lapis-lazuli-tigers-eye/lapis-lazuli-tigers-eye-bracelets-bwa-card.webp",
        alt: "A lapis lazuli bracelet and a tiger's eye bracelet on the BWA card and a black organza gift bag",
        width: 960,
        height: 1280,
      },
      {
        src: "/images/stories/2026-11-27-lapis-lazuli-tigers-eye/lapis-lazuli-tigers-eye-bracelets-gift-bag.webp",
        alt: "The lapis lazuli and tiger's eye bracelets packed in a BWA gift bag",
        width: 960,
        height: 1280,
      },
    ],
  },
  {
    slug: "snowflake-obsidian-wood",
    date: "2026-11-27",
    kind: "packed",
    headline: "Snowflake obsidian and wood.",
    context: ["Packed in Nairobi"],
    body: [
      "Black snowflake obsidian chips, flecked with grey, paired with a warm wooden bead bracelet. Into the pouch, with the card on top.",
    ],
    bracelets: [
      { label: "Snowflake obsidian chips", stoneId: "obsidian" },
      { label: "Wood beads" },
    ],
    photos: [
      {
        src: "/images/stories/2026-11-27-snowflake-obsidian-wood/snowflake-obsidian-chip-and-wood-bracelets-bwa-card.webp",
        alt: "A snowflake obsidian chip bracelet and a wooden bead bracelet on the BWA card over a black pouch",
        width: 960,
        height: 1280,
      },
      {
        src: "/images/stories/2026-11-27-snowflake-obsidian-wood/snowflake-obsidian-chip-and-wood-bracelets.webp",
        alt: "The snowflake obsidian chip bracelet and the wooden bead bracelet together",
        width: 960,
        height: 1280,
      },
    ],
  },
  {
    slug: "bloodstone-obsidian-lava",
    date: "2026-11-17",
    kind: "client",
    headline: "Dope.",
    context: ["Packed in Nairobi"],
    body: [
      "Green bloodstone with its flecks of red, mahogany obsidian and black lava stone, laid out together. Then the Taita Spark bloodstone bracelet with two Usiku black obsidian chip bracelets, into a black pouch with a BWA card.",
      "We sent a photo of it packed. The review came back in one word.",
    ],
    bracelets: [
      {
        label: "Taita Spark Bloodstone Bracelet",
        productSlug: "taita-spark-bloodstone-bracelet",
      },
      {
        label: "Njorowa Ember Mahogany Obsidian Stone Bracelet",
        productSlug: "njorowa-ember-mahogany-obsidian-stone-bracelet",
      },
      {
        label: "Usiku Black Obsidian Stone Chip Bracelet",
        productSlug: "usiku-black-obsidian-stone-chip-bracelet",
      },
      { label: "Black lava stone", stoneId: "lava-stone" },
    ],
    photos: [
      {
        src: "/images/stories/2026-11-17-bloodstone-obsidian-lava/bloodstone-mahogany-obsidian-black-lava-bracelets.webp",
        alt: "A bloodstone bracelet, a mahogany obsidian bracelet and a black lava stone bracelet laid out on white",
        width: 1080,
        height: 1440,
      },
      {
        src: "/images/stories/2026-11-17-bloodstone-obsidian-lava/bloodstone-and-obsidian-chip-bracelets-in-gift-pouch.webp",
        alt: "A bloodstone bracelet and a black obsidian chip bracelet inside a black organza gift pouch",
        width: 900,
        height: 1600,
      },
      {
        src: "/images/stories/2026-11-17-bloodstone-obsidian-lava/black-obsidian-chip-bracelets-and-bloodstone-bracelet.webp",
        alt: "Two Usiku black obsidian stone chip bracelets and a Taita Spark bloodstone bracelet laid out on lined paper",
        width: 900,
        height: 1599,
      },
    ],
    message: {
      via: "WhatsApp",
      screenshot: {
        src: "/images/stories/2026-11-17-bloodstone-obsidian-lava/client-whatsapp-message-dope.webp",
        alt: "BWA's WhatsApp photo of the order packed in a black pouch with the thank-you card, and the client's reply: Dope",
        width: 1080,
        height: 1140,
      },
      lines: [{ text: "Dope" }],
    },
    // Owner confirmed the client's yes on 2026-12-15 (no name shown).
    consentDate: "2026-12-15",
  },
];

/** Newest first. */
export function sortedOrderStories(stories: OrderStory[] = orderStories) {
  return [...stories].sort((a, b) => b.date.localeCompare(a.date));
}

export function orderStoryHref(story: OrderStory) {
  return `${ORDER_STORIES_PATH}#${story.slug}`;
}

/** Stories that name a listed product (old slugs still match). */
export function storiesForProduct(productSlug: string) {
  return sortedOrderStories().filter((story) =>
    story.bracelets.some(
      (bracelet) =>
        bracelet.productSlug &&
        isProductSlug(productSlug, bracelet.productSlug),
    ),
  );
}

/** The product a bracelet links to, if it is listed. */
export function storyBraceletProduct(
  bracelet: StoryBracelet,
  catalogue: CommerceProduct[],
) {
  if (!bracelet.productSlug) return undefined;
  return catalogue.find((product) =>
    isProductSlug(product.slug, bracelet.productSlug!),
  );
}

/** Latest date any story was added, for the sitemap. */
export function orderStoriesUpdated() {
  return sortedOrderStories()[0]?.date ?? "2026-12-11";
}

export function formatStoryDate(date: string) {
  return new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Nairobi",
  }).format(new Date(`${date}T12:00:00+03:00`));
}
