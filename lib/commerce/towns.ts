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
 * Online first (owner, 2026-12-16): these pages send buyers to the website,
 * never to the stockist displays (a display sale earns BWA the least).
 *
 * Delivery facts (owner, 2026-12-16): Ruiru, Kiambu, Kikuyu, Rongai and Ngong
 * go by Bolt or Uber, whichever is cheaper ("ride" towns). Further out, a parcel courier such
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
  /** courier: parcel courier from Nairobi; ride: Bolt or Uber like Nairobi. */
  delivery: "courier" | "ride";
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
  /** The sentimental gift angle for this town. */
  gift: { heading: string; line: string };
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
    answer: `On the website: open a bracelet, choose your wrist size, add it to your bag and place your order with your location in ${name}. We confirm the delivery cost on WhatsApp, you pay by M-Pesa or bank transfer, and we send it.`,
    link: { href: "/bracelets", label: "Shop stone bracelets" },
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

const rideFaq = (name: string): FaqItem => ({
  question: `How much is delivery to ${name}?`,
  answer: `The same as a Bolt or Uber ride from us to your door in ${name}, whichever is cheaper, just like delivery within Nairobi. We confirm the cost with you on WhatsApp before you pay. You can also collect your order from BWA for free.`,
});

// Thika Road runs from Nairobi past Kahawa and Ruiru on towards Mount Kenya,
// whose peaks and routes several bracelets are named after.
const KAHAWA: LocalStone = {
  slug: "kahawa-ember-mahogany-obsidian-stone-bracelet",
  place: "Kahawa",
  line: "Kahawa is Swahili for coffee, and the name of the neighbourhood on Thika Road just before Ruiru. Mahogany obsidian in coffee-dark brown and red.",
};
const KIRINYAGA: LocalStone = {
  slug: "kirinyaga-cloud-white-howlite-stone-bracelet",
  place: "Kirinyaga (Mount Kenya)",
  line: "Kirinyaga is the Kikuyu name for Mount Kenya. Soft white howlite with faint grey veins, like cloud on the peaks.",
};
const ABERDARE: LocalStone = {
  slug: "aberdare-pine-fancy-jasper-stone-bracelet",
  place: "The Aberdare highlands",
  line: "Fancy jasper in the deep forest green of the Aberdares, the range rising north of Kiambu.",
};
const KINANGOP: LocalStone = {
  slug: "kinangop-frost-snowflake-obsidian-stone-chip-bracelet",
  place: "The Kinangop plateau",
  line: "Kinangop is the cold high plateau at the foot of the Aberdares. Snowflake obsidian chips, black flecked with white like frost.",
};
const MAGADI: LocalStone = {
  slug: "magadi-dust-pink-zebra-jasper-stone-bracelet",
  place: "Lake Magadi",
  line: "Pink zebra jasper in the dusty pink and grey of the Lake Magadi soda flats, at the far end of Magadi Road.",
};
const SUSWA: LocalStone = {
  slug: "suswa-rust-red-lava-stone-bracelet",
  place: "Mount Suswa",
  line: "Mount Suswa stands on the Rift Valley floor below the Ngong Hills. The Suswa Rust is a red lava bracelet.",
};

export const towns: Town[] = [
  {
    slug: "mombasa",
    name: "Mombasa",
    region: "Mombasa",
    delivery: "courier",
    title: "Stone Bracelets in Mombasa: Delivered from Nairobi | BWA",
    description:
      "Handmade natural stone bracelets delivered to Mombasa by parcel courier, about KES 350. Plus the bracelets named after the coast: Watamu, Diani, Malindi.",
    eyebrow: "Delivery · Mombasa",
    heading: "Stone bracelets for Mombasa, named after the coast.",
    answer:
      "Order on the website. We send it to Mombasa by parcel courier, usually in about a day.",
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
    gift: {
      heading: "A piece of the coast, wherever they are.",
      line: "For someone from the coast who lives far from it now, Watamu Deep or Diani Denim is a bit of home they can wear every day. Or send one to someone in Mombasa: give us their location and it goes to them.",
    },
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
    delivery: "courier",
    title: "Stone Bracelets in Nakuru: Lava from Menengai and the Rift | BWA",
    description:
      "Handmade natural stone bracelets delivered to Nakuru by parcel courier, about KES 350. Plus lava bracelets named after Menengai, Longonot and Suswa.",
    eyebrow: "Delivery · Nakuru",
    heading: "Stone bracelets for Nakuru, named after the Rift.",
    answer:
      "Order on the website. We send it to Nakuru by parcel courier, usually in about a day.",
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
    gift: {
      heading: "A gift that carries Menengai.",
      line: "For someone who grew up under Menengai and moved away, the Menengai Rust or Bogoria Blush keeps Nakuru on their wrist. Or send one to someone in Nakuru: give us their location and it goes to them.",
    },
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
    delivery: "courier",
    title: "Stone Bracelets in Eldoret: Delivered from Nairobi | BWA",
    description:
      "Handmade natural stone bracelets delivered to Eldoret by parcel courier, about KES 350. Plus Kerio Earth, named after the Kerio Valley, and the Rift lavas.",
    eyebrow: "Delivery · Eldoret",
    heading: "Stone bracelets for Eldoret, from the Kerio Valley to the Rift.",
    answer:
      "Order on the website. We send it to Eldoret by parcel courier, usually in about a day.",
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
    gift: {
      heading: "The valley, on their wrist.",
      line: "For someone from the North Rift who now lives in Nairobi or abroad, Kerio Earth carries the valley with them. Or send one to someone in Eldoret: give us their location and it goes to them.",
    },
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
    delivery: "courier",
    title: "Stone Bracelets in Kisumu: Delivered from Nairobi | BWA",
    description:
      "Handmade natural stone bracelets delivered to Kisumu by parcel courier, about KES 350. Tiger's eye, lava, bloodstone and more, made to your wrist.",
    eyebrow: "Delivery · Kisumu",
    heading: "Stone bracelets for Kisumu, made to your wrist.",
    answer:
      "Order on the website. We send it to Kisumu by parcel courier, usually in about a day.",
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
    gift: {
      heading: "Send something that means something.",
      line: "Thinking of someone in Kisumu? Choose the stone that fits them, from protection to calm, and we send it to their door in a gift bag with a card.",
    },
    faqs: [
      courierFaq("Kisumu"),
      {
        question: "Can I see the bracelet before it arrives?",
        answer:
          "Every bracelet page shows real photos and names its beads. Order on the website, choose your wrist size, and we make it to fit; if the size is wrong, an unworn piece can be exchanged within 7 days.",
        link: { href: "/bracelets", label: "Shop stone bracelets" },
      },
      ...sharedFaqs("Kisumu"),
    ],
    updated: "2026-12-16",
  },
  {
    slug: "ruiru",
    name: "Ruiru",
    region: "Kiambu",
    delivery: "ride",
    title: "Stone Bracelets in Ruiru: Delivered by Bolt or Uber | BWA",
    description:
      "Handmade natural stone bracelets delivered to Ruiru for the price of a Bolt or Uber ride, like Nairobi. Plus bracelets named up Thika Road.",
    eyebrow: "Delivery · Ruiru",
    heading: "Stone bracelets for Ruiru, delivered like Nairobi.",
    answer:
      "Order on the website. We send it to Ruiru by Bolt or Uber, for the price of the ride.",
    intro: [
      "Ruiru gets the same delivery as Nairobi: a Bolt or Uber ride from us to your door, whichever is cheaper, and nothing more. No courier office, no extra fee.",
      "Thika Road runs from Nairobi past Kahawa and Ruiru on towards Mount Kenya, and some of our bracelets carry names from along it. Every one is handmade in Kenya and made to your wrist. Order on the website and it comes to you.",
    ],
    hero: {
      src: "/gifts/valentines/hero.webp",
      alt: "Two clasped hands, his and hers, each wearing a bead bracelet against a red wall",
    },
    localHeading: "Named up Thika Road.",
    localIntro:
      "From Kahawa to the peaks of Mount Kenya. The names honour the places; they are not where the beads come from.",
    localStones: [
      KAHAWA,
      KIRINYAGA,
      {
        slug: "batian-white-howlite-stone-bracelet",
        place: "Batian, Mount Kenya",
        line: "Batian is the highest peak of Mount Kenya. White howlite, clean and bright.",
      },
      {
        slug: "nelion-snow-snowflake-obsidian-stone-bracelet",
        place: "Nelion, Mount Kenya",
        line: "Nelion is Batian's twin peak. Snowflake obsidian, black with white flecks like snow on rock.",
      },
      {
        slug: "lenana-crackle-howlite-stone-bracelet",
        place: "Point Lenana",
        line: "Point Lenana is the Mount Kenya summit most climbers reach. Crackled howlite in white and grey.",
      },
    ],
    gift: {
      heading: "For the one who climbed it, or will.",
      line: "For someone who has stood on Point Lenana, or dreams of it, Batian, Nelion and Lenana make a gift with a story. Or send one to someone in Ruiru: give us their location and it goes to them.",
    },
    faqs: [
      rideFaq("Ruiru"),
      {
        question: "Can I see the bracelet before it arrives?",
        answer:
          "Every bracelet page shows real photos and names its beads. Order on the website, choose your wrist size, and we make it to fit; if the size is wrong, an unworn piece can be exchanged within 7 days.",
        link: { href: "/bracelets", label: "Shop stone bracelets" },
      },
      ...sharedFaqs("Ruiru"),
    ],
    updated: "2026-12-16",
  },
  {
    slug: "kiambu",
    name: "Kiambu",
    region: "Kiambu",
    delivery: "ride",
    title: "Stone Bracelets in Kiambu: Delivered by Bolt or Uber | BWA",
    description:
      "Handmade natural stone bracelets delivered to Kiambu for the price of a Bolt or Uber ride, like Nairobi. Plus Kahawa Ember, Aberdare Pine and Kinangop Frost.",
    eyebrow: "Delivery · Kiambu",
    heading: "Stone bracelets for Kiambu, delivered like Nairobi.",
    answer:
      "Order on the website. We send it to Kiambu by Bolt or Uber, for the price of the ride.",
    intro: [
      "Kiambu gets the same delivery as Nairobi: a Bolt or Uber ride from us to your door, whichever is cheaper. No courier office, no extra fee.",
      "Kiambu is coffee country, with the Aberdares rising to the north, and a few of our bracelets carry names from that way. Every one is handmade in Kenya and made to your wrist. Order on the website and it comes to your door.",
    ],
    hero: {
      src: "/gifts/mothers-day/hero.webp",
      alt: "Two hands resting together, each wearing bead bracelets",
    },
    localHeading: "Named from coffee country to the Aberdares.",
    localIntro:
      "The names honour the places; they are not where the beads come from.",
    localStones: [
      {
        ...KAHAWA,
        line: "Kahawa is Swahili for coffee, a name at home in Kiambu. Mahogany obsidian in coffee-dark brown and red.",
      },
      ABERDARE,
      KINANGOP,
      KIRINYAGA,
    ],
    gift: {
      heading: "For the coffee lover, or the one who left.",
      line: "Kahawa Ember is a gift for the coffee lover, or for someone from Kiambu now far from the farms and the Aberdares. Or send one to someone in Kiambu: give us their location and it goes to them.",
    },
    faqs: [
      rideFaq("Kiambu"),
      {
        question: "Which BWA bracelet is named after coffee?",
        answer:
          "Kahawa Ember. Kahawa is Swahili for coffee; the bracelet is mahogany obsidian, a natural volcanic glass in dark brown and red.",
        link: {
          href: "/product/kahawa-ember-mahogany-obsidian-stone-bracelet",
          label: "Kahawa Ember",
        },
      },
      ...sharedFaqs("Kiambu"),
    ],
    updated: "2026-12-16",
  },
  {
    slug: "kikuyu",
    name: "Kikuyu",
    region: "Kiambu",
    delivery: "ride",
    title: "Stone Bracelets in Kikuyu: Delivered by Bolt or Uber | BWA",
    description:
      "Handmade natural stone bracelets delivered to Kikuyu for the price of a Bolt or Uber ride. Plus bracelets named down the escarpment: Longonot, Hell's Gate.",
    eyebrow: "Delivery · Kikuyu",
    heading: "Stone bracelets for Kikuyu, delivered like Nairobi.",
    answer:
      "Order on the website. We send it to Kikuyu by Bolt or Uber, for the price of the ride.",
    intro: [
      "Kikuyu gets the same delivery as Nairobi: a Bolt or Uber ride from us to your door, whichever is cheaper. No courier office, no extra fee.",
      "From Kikuyu the road drops down the escarpment into the Rift, past Mount Longonot and Hell's Gate, and our lava and obsidian bracelets carry those names.",
    ],
    hero: {
      src: "/gifts/eid/hero.webp",
      alt: "One hand passing a bead bracelet to another against a warm red wall",
    },
    localHeading: "Named down the escarpment.",
    localIntro:
      "From the Aberdares to the Rift floor. The names honour the places; they are not where the beads come from.",
    localStones: [LONGONOT, NJOROWA, KINANGOP, ABERDARE],
    gift: {
      heading: "For the weekend road-tripper.",
      line: "For someone who knows the escarpment road to Naivasha by heart, Longonot Black or Njorowa Ember is the trip on their wrist. Or send one to someone in Kikuyu: give us their location and it goes to them.",
    },
    faqs: [
      rideFaq("Kikuyu"),
      {
        question: "Can I see the bracelet before it arrives?",
        answer:
          "Every bracelet page shows real photos and names its beads. Order on the website, choose your wrist size, and we make it to fit; if the size is wrong, an unworn piece can be exchanged within 7 days.",
        link: { href: "/bracelets", label: "Shop stone bracelets" },
      },
      ...sharedFaqs("Kikuyu"),
    ],
    updated: "2026-12-16",
  },
  {
    slug: "ngong",
    name: "Ngong",
    region: "Kajiado",
    delivery: "ride",
    title: "Stone Bracelets in Ngong: Delivered by Bolt or Uber | BWA",
    description:
      "Handmade natural stone bracelets delivered to Ngong for the price of a Bolt or Uber ride. Plus lava bracelets named after the Rift below the Ngong Hills.",
    eyebrow: "Delivery · Ngong",
    heading: "Stone bracelets for Ngong, named after the view.",
    answer:
      "Order on the website. We send it to Ngong by Bolt or Uber, for the price of the ride.",
    intro: [
      "From the Ngong Hills you look down into the Rift Valley, and on a clear day Mount Suswa and Mount Longonot stand out on the valley floor. Our lava bracelets carry both names.",
      "Ngong gets the same delivery as Nairobi: a Bolt or Uber ride from us to your door, whichever is cheaper. Every bracelet is handmade in Kenya and made to your wrist.",
    ],
    hero: {
      src: "/gifts/wedding/hero.webp",
      alt: "Two clasped hands, each wearing a black and white bead bracelet, against a red wall",
    },
    localHeading: "Named after the Rift below the hills.",
    localIntro:
      "The names honour the places; they are not where the beads come from.",
    localStones: [SUSWA, LONGONOT, MAGADI, NJOROWA],
    gift: {
      heading: "The view, kept.",
      line: "For someone who loves the view from the Ngong Hills, Suswa Rust and Longonot Black are the two volcanoes they look out on. Or send one to someone in Ngong: give us their location and it goes to them.",
    },
    faqs: [
      rideFaq("Ngong"),
      {
        question: "Which BWA bracelets are named after places you can see from the Ngong Hills?",
        answer:
          "Suswa Rust and Longonot Black, both lava stone bracelets, named after the two volcanoes on the Rift Valley floor below the hills.",
        link: {
          href: "/journal/lava-stone-the-volcano-on-your-wrist",
          label: "The story of our lava bracelets",
        },
      },
      ...sharedFaqs("Ngong"),
    ],
    updated: "2026-12-16",
  },
  {
    slug: "rongai",
    name: "Ongata Rongai",
    region: "Kajiado",
    delivery: "ride",
    title: "Stone Bracelets in Rongai: Delivered by Bolt or Uber | BWA",
    description:
      "Handmade natural stone bracelets delivered to Ongata Rongai for the price of a Bolt or Uber ride. Plus Magadi Dust, named for the end of Magadi Road.",
    eyebrow: "Delivery · Ongata Rongai",
    heading: "Stone bracelets for Rongai, delivered like Nairobi.",
    answer:
      "Order on the website. We send it to Rongai by Bolt or Uber, for the price of the ride.",
    intro: [
      "Rongai gets the same delivery as Nairobi: a Bolt or Uber ride from us to your door, whichever is cheaper. No courier office, no extra fee.",
      "Magadi Road runs through Rongai and on down into the Rift to Lake Magadi, and our Magadi Dust bracelet is named after its pink soda flats. Every bracelet is handmade in Kenya and made to your wrist.",
    ],
    hero: {
      src: "/gifts/graduation/hero.webp",
      alt: "Two hands passing bead bracelets above a sunlit courtyard",
    },
    localHeading: "Named down Magadi Road.",
    localIntro:
      "The names honour the places; they are not where the beads come from.",
    localStones: [MAGADI, SUSWA, LONGONOT],
    gift: {
      heading: "For the one who's made the Magadi trip.",
      line: "Magadi Dust is a gift for anyone who has driven Magadi Road down to the pink soda flats. Or send one to someone in Rongai: give us their location and it goes to them.",
    },
    faqs: [
      rideFaq("Rongai"),
      {
        question: "Is the Magadi Dust bracelet from Lake Magadi?",
        answer:
          "It is named in honour of the Lake Magadi soda flats, at the end of Magadi Road; the name is a tribute, not where the beads come from. It is pink zebra jasper, handmade in Kenya.",
        link: {
          href: "/product/magadi-dust-pink-zebra-jasper-stone-bracelet",
          label: "Magadi Dust",
        },
      },
      ...sharedFaqs("Rongai"),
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
    question: "What if the size isn't right?",
    answer:
      "Every bracelet is made to the wrist size you choose on the website. If it doesn't fit, an unworn piece can be exchanged within 7 days of delivery.",
    link: { href: "/returns", label: "Exchange policy" },
  },
  {
    question: "Do you ship outside Kenya?",
    answer:
      "Yes, for orders of 3 bracelets or more, quoted per order by Posta EMS or DHL Express.",
    link: { href: "/worldwide-shipping", label: "Worldwide shipping" },
  },
];
