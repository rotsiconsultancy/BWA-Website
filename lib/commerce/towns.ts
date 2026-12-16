import type { FaqItem } from "@/lib/commerce/faq";

/*
 * Delivery town pages: /delivery and /delivery/<town>.
 *
 * Plan: ../Strategy/2026-12-14-towns-and-diaspora-seo-plan.md (owner approved
 * wave 1 on 2026-12-16). Each town page must carry facts true only for that
 * town (how delivery reaches it, the BWA stones named after places nearby,
 * later a stockist or an order story), so it is never a copy with the name
 * swapped. A new town = one entry in `towns`; the hub, sitemap and llms.txt
 * follow.
 *
 * Delivery facts (owner, 2026-12-16): outside Nairobi, a parcel courier such
 * as Easy Coach; small orders usually about KES 350 and usually about a day;
 * the courier tells the client when the parcel leaves and when it arrives.
 * Do not name a courier per town, promise a day, or say where the parcel is
 * collected: none of that is confirmed.
 */

export const DELIVERY_PATH = "/delivery";

export const COURIER_COST = "about KES 350";

export const ORDER_WHATSAPP = "254745474586";

export type TownPhoto = { src: string; alt: string };

export type LocalStone = {
  /** Live product slug; a missing one drops out of the page. */
  slug: string;
  /** The place the bracelet is named after, and why it belongs on this page. */
  place: string;
  line: string;
};

export type Town = {
  slug: string;
  name: string;
  /** County or region, for the address line in structured data. */
  region: string;
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  answer: string;
  intro: string[];
  hero: TownPhoto;
  /** Heading over the place-named stones. */
  localHeading: string;
  localIntro: string;
  localStones: LocalStone[];
  faqs: FaqItem[];
  updated: string;
};

/** KES 1,500 stone bracelets that photograph well, shown under the local ones. */
export const POPULAR_PICKS = [
  "simba-gold-tigers-eye-stone-bracelet",
  "chyulu-black-lava-stone-bracelet",
  "taita-spark-bloodstone-bracelet",
  "watamu-deep-lapis-lazuli-stone-bracelet",
  "njorowa-ember-mahogany-obsidian-stone-bracelet",
  "kirinyaga-cloud-white-howlite-stone-bracelet",
  "rose-murram-rhodonite-stone-bracelet",
  "malindi-sunset-carnelian-agate-stone-bracelet",
];

export const townOrderUrl = (town: { name: string }) =>
  `https://wa.me/${ORDER_WHATSAPP}?text=${encodeURIComponent(`Hello BWA, I'd like to order a bracelet for delivery to ${town.name}.`)}`;

export const townPath = (town: { slug: string }) => `${DELIVERY_PATH}/${town.slug}`;

// Stones named after the Rift Valley, which the road from Nairobi to Nakuru,
// Eldoret and Kisumu runs through (Longonot above the Naivasha road, Ol
// Njorowa gorge at Hell's Gate, Menengai above Nakuru). Lines follow the
// lava story and Our Story.
const LONGONOT: LocalStone = {
  slug: "longonot-black-lava-stone-bracelet",
  place: "Mount Longonot",
  line: "Mount Longonot rises above the road to Naivasha. Our everyday black lava bracelet carries its name.",
};
const NJOROWA: LocalStone = {
  slug: "njorowa-ember-mahogany-obsidian-stone-bracelet",
  place: "Ol Njorowa gorge, Hell's Gate",
  line: "Named after the Ol Njorowa gorge in Hell's Gate, near Naivasha: mahogany obsidian, volcanic glass in black and red-brown.",
};
const MENENGAI: LocalStone = {
  slug: "menengai-rust-red-lava-stone-bracelet",
  place: "Menengai Crater",
  line: "Menengai sits above Nakuru: a collapsed volcano whose crater is about 12 kilometres across. The Menengai Rust is a muted red lava bracelet.",
};

const courierFaq = (name: string): FaqItem => ({
  question: `How much is delivery to ${name}, and how long does it take?`,
  answer: `We send orders to ${name} by a parcel courier such as Easy Coach. Small orders usually cost ${COURIER_COST} and usually arrive in about a day. We confirm the exact cost with you on WhatsApp before you pay, and the courier tells you when your parcel leaves Nairobi and when it arrives.`,
});

const sharedFaqs = (name: string): FaqItem[] => [
  {
    question: `How do I order a bracelet to ${name}?`,
    answer: `Choose your bracelet and wrist size on the website and place your order, or message us on WhatsApp. Tell us you are in ${name}; we confirm the delivery cost, you pay by M-Pesa or bank transfer, and we send it.`,
  },
  {
    question: "What if I am not sure of my wrist size?",
    answer:
      "Every bracelet can be made to your wrist, from about 14 to 22 cm. Wrap a string snugly around your wrist and measure it, or message us and we will help. An unworn piece can be exchanged for size within 7 days of delivery.",
    link: { href: "/returns", label: "Exchange policy" },
  },
  {
    question: "Are these real stones?",
    answer:
      "Every bracelet page names its beads. Our stone bracelets are genuine natural stone, handmade in Kenya: tiger's eye, lava, bloodstone, lapis lazuli and more.",
    link: { href: "/stone-meanings", label: "What each stone means" },
  },
];

export const towns: Town[] = [
  {
    slug: "mombasa",
    name: "Mombasa",
    region: "Mombasa",
    title: "Stone Bracelets in Mombasa: Delivered from Nairobi | BWA",
    description:
      "Handmade natural stone bracelets delivered to Mombasa by parcel courier, about KES 350. Plus the bracelets named after the coast: Watamu, Diani, Malindi.",
    eyebrow: "Delivery · Mombasa",
    heading: "Stone bracelets for Mombasa, named after the coast.",
    answer:
      "Order online or on WhatsApp. We send it to Mombasa by parcel courier, usually in about a day.",
    intro: [
      "Many of our bracelets carry the names of the Kenyan coast: the reef at Watamu, Diani's white sand, the sunset over Malindi. If you are in Mombasa, they are the ones closest to home.",
      "Every bracelet is handmade in Kenya and made to your wrist. Order it online or on WhatsApp and we send it down to Mombasa by parcel courier. Small orders usually cost about KES 350, and the courier lets you know when it leaves Nairobi and when it arrives.",
    ],
    hero: {
      src: "/gifts/evil-eye-bracelet/hero.webp",
      alt: "Three strands of tiger's eye beads held in an open hand, the gold bands catching the light",
    },
    localHeading: "Named after the coast.",
    localIntro:
      "Six bracelets named after places from the coast to the Taita Hills, along the road down to Mombasa.",
    localStones: [
      {
        slug: "watamu-deep-lapis-lazuli-stone-bracelet",
        place: "The reef at Watamu",
        line: "Deep blue lapis lazuli, named after the reef at Watamu.",
      },
      {
        slug: "diani-denim-sodalite-stone-bracelet",
        place: "Diani's white sand",
        line: "Blue and white sodalite, like denim on Diani's white sand.",
      },
      {
        slug: "malindi-sunset-carnelian-agate-stone-bracelet",
        place: "Sunset over Malindi",
        line: "Warm red-orange carnelian agate, the colour of the sun going down over Malindi.",
      },
      {
        slug: "pwani-sand-unakite-stone-bracelet",
        place: "Pwani, the coast",
        line: "Pwani is Swahili for the coast. Unakite in sand-pink and soft green.",
      },
      {
        slug: "tsavo-clay-red-jasper-stone-bracelet",
        place: "Tsavo's red earth",
        line: "Red jasper in the colour of Tsavo's earth, which the Mombasa road crosses on the way to the coast.",
      },
      {
        slug: "taita-spark-bloodstone-bracelet",
        place: "The Taita Hills",
        line: "Green bloodstone with red flecks, named after the Taita Hills above Voi.",
      },
    ],
    faqs: [
      courierFaq("Mombasa"),
      {
        question: "Which bracelets are named after the coast?",
        answer:
          "Watamu Deep (lapis lazuli), Diani Denim (sodalite), Malindi Sunset (carnelian agate) and Pwani Sand (unakite), plus Tsavo Clay (red jasper) and Taita Spark (bloodstone) from the road down to Mombasa.",
      },
      ...sharedFaqs("Mombasa"),
    ],
    updated: "2026-12-16",
  },
  {
    slug: "nakuru",
    name: "Nakuru",
    region: "Nakuru",
    title: "Stone Bracelets in Nakuru: Lava from Menengai and the Rift | BWA",
    description:
      "Handmade natural stone bracelets delivered to Nakuru by parcel courier, about KES 350. Plus lava bracelets named after Menengai, Longonot and Suswa.",
    eyebrow: "Delivery · Nakuru",
    heading: "Stone bracelets for Nakuru, named after the Rift.",
    answer:
      "Order online or on WhatsApp. We send it to Nakuru by parcel courier, usually in about a day.",
    intro: [
      "Our lava bracelets are named after the volcanoes of the Rift Valley, and Menengai, the great crater above Nakuru, is one of them. Longonot, Suswa and the Ol Njorowa gorge at Hell's Gate are all on the way from Nairobi.",
      "Every bracelet is handmade in Kenya and made to your wrist. Order it online or on WhatsApp and we send it to Nakuru by parcel courier. Small orders usually cost about KES 350, and the courier lets you know when it leaves Nairobi and when it arrives.",
    ],
    hero: {
      src: "/gifts/fathers-day/hero.webp",
      alt: "A man's wrist with a black lava and green stone bracelet beside a laptop keyboard",
    },
    localHeading: "Named after the Rift around Nakuru.",
    localIntro:
      "The names honour the volcanoes and lakes of the Rift; they are not where the beads come from.",
    localStones: [
      MENENGAI,
      {
        slug: "bogoria-blush-pink-opal-stone-bracelet",
        place: "Lake Bogoria",
        line: "Soft pink opal, like the flamingos of Lake Bogoria, north of Nakuru.",
      },
      LONGONOT,
      {
        slug: "suswa-rust-red-lava-stone-bracelet",
        place: "Mount Suswa",
        line: "Mount Suswa, between the Narok road and the Rift Valley floor, hides lava tubes under its slopes. The Suswa Rust is a red lava bracelet.",
      },
      NJOROWA,
    ],
    faqs: [
      courierFaq("Nakuru"),
      {
        question: "Is the Menengai Rust bracelet from Menengai Crater?",
        answer:
          "It is named in honour of Menengai, the crater above Nakuru; the name is a tribute, not where the beads come from. It is a muted red lava stone bracelet, handmade in Kenya.",
        link: {
          href: "/journal/lava-stone-the-volcano-on-your-wrist",
          label: "The story of our lava bracelets",
        },
      },
      ...sharedFaqs("Nakuru"),
    ],
    updated: "2026-12-16",
  },
  {
    slug: "eldoret",
    name: "Eldoret",
    region: "Uasin Gishu",
    title: "Stone Bracelets in Eldoret: Delivered from Nairobi | BWA",
    description:
      "Handmade natural stone bracelets delivered to Eldoret by parcel courier, about KES 350. Plus Kerio Earth, named after the Kerio Valley, and the Rift lavas.",
    eyebrow: "Delivery · Eldoret",
    heading: "Stone bracelets for Eldoret, from the Kerio Valley to the Rift.",
    answer:
      "Order online or on WhatsApp. We send it to Eldoret by parcel courier, usually in about a day.",
    intro: [
      "The Kerio Valley lies just east of Eldoret, below the Elgeyo escarpment, and our Kerio Earth bracelet carries its warm earth tones. The road from Nairobi to Eldoret runs up the Rift past Longonot, Hell's Gate and Menengai, and we have a bracelet named after each.",
      "Every bracelet is handmade in Kenya and made to your wrist. Order it online or on WhatsApp and we send it to Eldoret by parcel courier. Small orders usually cost about KES 350, and the courier lets you know when it leaves Nairobi and when it arrives.",
    ],
    hero: {
      src: "/gifts/graduation/hero.webp",
      alt: "Two hands passing bead bracelets above a sunlit courtyard",
    },
    localHeading: "Named after the valley and the road up.",
    localIntro:
      "The names honour the places; they are not where the beads come from.",
    localStones: [
      {
        slug: "kerio-earth-fancy-jasper-stone-bracelet",
        place: "The Kerio Valley",
        line: "Fancy jasper in the warm earth tones of the Kerio Valley, east of Eldoret.",
      },
      MENENGAI,
      NJOROWA,
      LONGONOT,
    ],
    faqs: [
      courierFaq("Eldoret"),
      {
        question: "Which bracelet is named after the Kerio Valley?",
        answer:
          "Kerio Earth, a fancy jasper bracelet in warm earth tones, handmade in Kenya.",
        link: {
          href: "/product/kerio-earth-fancy-jasper-stone-bracelet",
          label: "Kerio Earth",
        },
      },
      ...sharedFaqs("Eldoret"),
    ],
    updated: "2026-12-16",
  },
  {
    slug: "kisumu",
    name: "Kisumu",
    region: "Kisumu",
    title: "Stone Bracelets in Kisumu: Delivered from Nairobi | BWA",
    description:
      "Handmade natural stone bracelets delivered to Kisumu by parcel courier, about KES 350. Tiger's eye, lava, bloodstone and more, made to your wrist.",
    eyebrow: "Delivery · Kisumu",
    heading: "Stone bracelets for Kisumu, made to your wrist.",
    answer:
      "Order online or on WhatsApp. We send it to Kisumu by parcel courier, usually in about a day.",
    intro: [
      "No shop in Kisumu carries BWA yet, so we bring the bracelets to you. Choose online, tell us your wrist size, and we make it to fit and send it west by parcel courier.",
      "Small orders usually cost about KES 350 to send. The courier lets you know when your parcel leaves Nairobi and when it arrives. On the way it travels up the Rift, past the volcanoes our lava bracelets are named after.",
    ],
    hero: {
      src: "/gifts/womens-day/hero.webp",
      alt: "A woman's hand holding a stack of bead bracelets in the sun",
    },
    localHeading: "Named after the road west.",
    localIntro:
      "The road from Nairobi to Kisumu climbs through the Rift Valley. These bracelets are named after places along it.",
    localStones: [LONGONOT, NJOROWA, MENENGAI],
    faqs: [
      courierFaq("Kisumu"),
      {
        question: "Is there a shop in Kisumu where I can try BWA bracelets on?",
        answer:
          "Not yet. Our displays are in Westlands and Kitengela. If you run a shop, salon or spa in Kisumu and would like to stock BWA, message us on WhatsApp.",
        link: { href: "/stockists", label: "Where to buy" },
      },
      ...sharedFaqs("Kisumu"),
    ],
    updated: "2026-12-16",
  },
];

export const getTown = (slug: string) => towns.find((t) => t.slug === slug);

/* Hub copy */

export const NEARBY_TOWNS = ["Ruiru", "Kiambu", "Kikuyu", "Rongai", "Ngong"];

export const deliveryHub = {
  title: "Stone Bracelet Delivery Across Kenya | Beads World Africa",
  description:
    "How BWA delivers handmade stone bracelets: Bolt or Uber in Nairobi and nearby towns, parcel courier to Mombasa, Nakuru, Eldoret, Kisumu and beyond.",
  hero: {
    src: "/images/hero-image-mountain-woman-wearing-beads-world-africa-bracelet.webp",
    alt: "A woman on a mountainside wearing a Beads World Africa stone bracelet",
  },
  updated: "2026-12-16",
};

export const deliveryHubFaqs: FaqItem[] = [
  {
    question: "Do you deliver outside Nairobi?",
    answer: `Yes, anywhere in Kenya. Outside Nairobi we send orders by a parcel courier such as Easy Coach. Small orders usually cost ${COURIER_COST} and usually arrive in about a day; the courier tells you when your parcel leaves and when it arrives. We confirm the exact cost on WhatsApp before you pay.`,
  },
  {
    question: "How much is delivery in Nairobi?",
    answer: `Doorstep delivery in Nairobi and nearby towns (${NEARBY_TOWNS.join(", ")}) costs the same as a Bolt or Uber ride to you, whichever is cheaper. You can also collect your order from BWA for free.`,
  },
  {
    question: "How do I pay?",
    answer:
      "By M-Pesa or bank transfer, confirmed with you on WhatsApp. Payment is made before your order is sent.",
  },
  {
    question: "Can I try a bracelet on before I order?",
    answer:
      "Yes, at the BWA displays at ManCave in Westlands (Mwanzi Market and NSK) and Kitengela (Danka Plaza). Elsewhere, every bracelet is made to your wrist and an unworn piece can be exchanged for size within 7 days.",
    link: { href: "/stockists", label: "Where to buy" },
  },
  {
    question: "Do you ship outside Kenya?",
    answer:
      "Yes, for orders of 3 bracelets or more, quoted per order by Posta EMS or DHL Express.",
    link: { href: "/worldwide-shipping", label: "Worldwide shipping" },
  },
];
