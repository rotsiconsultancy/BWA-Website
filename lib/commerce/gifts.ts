import type { FaqItem } from "@/lib/commerce/faq";
import { isProductSlug } from "@/lib/commerce/product-redirects";
import type { CommerceProduct } from "@/lib/commerce/types";

// Occasion gift pages at /gifts/<occasion> (plan: ../Strategy/2026-12-01-gifting-seo-plan.md).
// The address never carries a year: only `year` changes, so the page keeps its ranking.
// Stone meanings stay "traditionally associated with" or "said to", never stated as fact.
// Prices in copy must match the live catalogue; the grid shows live prices itself.

export type GiftPick = {
  /** Live product slug; a pick whose product is missing is dropped. */
  productSlug: string;
  bestFor: string;
  tradition: string;
};

export type GiftSection = {
  eyebrow: string;
  title: string;
  body: string;
  link?: { href: string; label: string };
};

export type GiftPhoto = { src: string; alt: string; caption: string };

export type GiftOccasion = {
  slug: string;
  /** Shown in the title; bump each year. Leave out for always-on pages. */
  year?: number;
  name: string;
  /** Breadcrumb, FAQ and guides label; defaults to "<name> gifts". */
  label?: string;
  title: string;
  description: string;
  heading: string;
  answer: string;
  intro: string[];
  hero: { src: string; alt: string };
  picks: GiftPick[];
  sections: GiftSection[];
  photos: GiftPhoto[];
  guides: string[];
  faqs: FaqItem[];
  /** When the page was last meaningfully updated, for the sitemap. */
  updated: string;
};

export const giftPath = (slug: string) => `/gifts/${slug}`;

const HOW_IT_ARRIVES =
  "Every order comes in a complimentary gift bag with a card. Every bracelet can be made to their wrist (about 14 to 22 cm). If the fit is wrong, an unworn piece can be exchanged within 7 days of delivery.";

export const giftOccasions: GiftOccasion[] = [
  {
    slug: "valentines",
    year: 2027,
    name: "Valentine's Day",
    title: "Valentine's Gifts in Kenya: Stone Bracelets for Him and Her",
    description:
      "Valentine's gifts from Kenya they'll actually wear: handmade natural stone bracelets from KES 1,500, in a gift bag with a card. Matching pairs too.",
    heading: "Valentine's gifts they'll wear every day after the 14th.",
    answer:
      "A Valentine's gift that lasts past February: a handmade natural stone bracelet, from KES 1,500, made to their wrist and delivered in a gift bag with a card.",
    intro: [
      "Flowers last a week. Chocolate lasts a day. A bracelet goes where they go: to work on Monday, to the wedding in March, on the trip you take together in August.",
      "Every bracelet here is handmade in Kenya from natural stone, and every stone carries a story people have told for centuries. Pick one for him, one for her, or a pair you both wear.",
    ],
    hero: {
      src: "/gifts/valentines/hero.webp",
      alt: "Two clasped hands, his and hers, each wearing a bead bracelet against a red wall",
    },
    picks: [
      {
        productSlug: "simba-gold-tigers-eye-stone-bracelet",
        bestFor: "Him, if he wears a watch",
        tradition:
          "Tiger's eye: today said to be a stone of courage and focus.",
      },
      {
        productSlug: "chyulu-black-lava-stone-bracelet",
        bestFor: "Him, if he only wears black",
        tradition: "Lava stone: traditionally associated with grounding.",
      },
      {
        productSlug: "taita-spark-bloodstone-bracelet",
        bestFor: "Him, the ambitious one",
        tradition:
          "Bloodstone: carried into the First World War and carved into images of Christ; said to bring courage.",
      },
      {
        productSlug: "rose-murram-rhodonite-stone-bracelet",
        bestFor: "Her, soft and understated",
        tradition:
          "Rhodonite: named from the Greek for rose, today called a stone of compassion and love.",
      },
      {
        productSlug: "waridi-shadow-rhodonite-stone-bracelet",
        bestFor: "Her, pink with an edge",
        tradition: "Rhodonite, in a bolder pink and black.",
      },
      {
        productSlug: "bogoria-blush-pink-opal-stone-bracelet",
        bestFor: "Her, for every day",
        tradition: "Pink opal: today called a gentle stone.",
      },
      {
        productSlug: "watamu-deep-lapis-lazuli-stone-bracelet",
        bestFor: "Either of you, the one to show off",
        tradition: "Lapis lazuli: the royal blue of ancient Egypt.",
      },
    ],
    sections: [
      {
        eyebrow: "For him",
        title: "He says he wants nothing.",
        body: "Give him something that goes with his watch, his suit and his Saturday. Tiger's eye, lava or bloodstone: one bracelet, worn every day.",
        link: {
          href: "/journal/valentines-gifts-for-him-kenya",
          label: "Valentine's gifts for him",
        },
      },
      {
        eyebrow: "For both of you",
        title: "One for each wrist.",
        body: "Matching bracelets, or two stones that belong together. You spend the day apart; this is a small way of going together anyway.",
        link: {
          href: "/journal/matching-couple-bracelets-kenya",
          label: "Matching couple bracelets",
        },
      },
      {
        eyebrow: "On a budget",
        title: "Under KES 2,000.",
        body: "Natural stone chip bracelets start at KES 300, black lava at KES 800, and most of our round stone bracelets are KES 1,500. Every one comes in the same gift bag with a card.",
        link: {
          href: "/journal/valentines-gifts-under-2000-kenya",
          label: "Valentine's gifts under KES 2,000",
        },
      },
      {
        eyebrow: "What it means",
        title: "Love stones.",
        body: "Rhodonite, the rose stone. Bloodstone for the brave. Lapis, the royal blue. What each stone has meant to people, told as tradition.",
        link: {
          href: "/journal/valentines-stones-meanings",
          label: "What each stone says",
        },
      },
      {
        eyebrow: "For your girls",
        title: "Galentine's, the 13th.",
        body: "Matching friendship bracelets from KES 300, or one stone for each friend.",
        link: {
          href: "/journal/gifts-for-best-friend-kenya",
          label: "Gifts for your best friend",
        },
      },
      {
        eyebrow: "Make it yours",
        title: "Their initials on it.",
        body: "Choose the stones, add letter beads or a charm, and send the design to us on WhatsApp. We confirm the price and making time there.",
        link: { href: "/design-your-own", label: "Design your own" },
      },
      {
        eyebrow: "Far apart this year?",
        title: "Send it home, or abroad.",
        body: "Order online for delivery in Kenya from anywhere. Sending abroad? We ship worldwide on request, for orders of three bracelets or more.",
        link: {
          href: "/journal/long-distance-valentines-gift-kenya",
          label: "A long-distance Valentine's gift",
        },
      },
    ],
    photos: [
      {
        src: "/gifts/valentines/gift-bag.webp",
        alt: "A lapis lazuli and a tiger's eye bracelet in a BWA gift bag with a card",
        caption: "How it arrives: gift bag and card, every order.",
      },
      {
        src: "/gifts/valentines/small-gifts.webp",
        alt: "Two black obsidian chip bracelets above a bloodstone bracelet",
        caption: "Chip bracelets from KES 300, beside a bloodstone bracelet.",
      },
    ],
    guides: [
      "valentines-gifts-for-him-kenya",
      "matching-couple-bracelets-kenya",
      "valentines-gifts-under-2000-kenya",
      "valentines-stones-meanings",
      "long-distance-valentines-gift-kenya",
      "gifts-for-best-friend-kenya",
      "what-to-get-him-when-he-says-he-wants-nothing",
    ],
    faqs: [
      {
        question: "What is a good Valentine's gift for a man in Kenya?",
        answer:
          "A gift he will wear every day. A tiger's eye, black lava or bloodstone bracelet goes with a watch, a suit and weekend clothes. Our natural stone bracelets start at KES 1,200 for black lava.",
      },
      {
        question: "Do you have matching couple bracelets?",
        answer:
          "Yes. Choose any two bracelets, one for each wrist, or design a pair with your initials on our Design Your Own page.",
        link: { href: "/design-your-own", label: "Design your own" },
      },
      {
        question: "What if I don't know their wrist size?",
        answer:
          "Measure a watch strap they already wear, or loop a piece of string around their wrist, and choose that size on the bracelet's page. Not sure? Send us your best guess on WhatsApp and we will help.",
      },
      {
        question: "When should I order for 14 February?",
        answer:
          "Order early in February. Each bracelet is made to the wrist, and we confirm delivery timing with you on WhatsApp when you order.",
      },
      {
        question: "Does it come ready to give?",
        answer:
          "Yes. Every order comes in a complimentary gift bag with a card.",
      },
      {
        question: "Can I send a Valentine's bracelet outside Kenya?",
        answer:
          "Yes. We ship worldwide on request, for orders of three bracelets or more, quoted per order by Posta EMS or DHL Express.",
        link: { href: "/worldwide-shipping", label: "Worldwide shipping" },
      },
    ],
    updated: "2026-12-01",
  },
  {
    slug: "womens-day",
    year: 2027,
    name: "International Women's Day",
    label: "Women's Day gifts",
    title: "International Women's Day Gifts in Kenya: Stone Bracelets",
    description:
      "International Women's Day gifts in Kenya, 8 March: handmade natural stone bracelets for her, for friends and for your team, from KES 1,500, in a gift bag.",
    heading: "For the women who hold it all together.",
    answer:
      "A Women's Day gift she keeps: a handmade natural stone bracelet, from KES 1,500, made to her wrist and delivered in a gift bag with a card. For her, for your friends, or for the women on your team.",
    intro: [
      "International Women's Day is on 8 March. Some mark it with flowers, some with a lunch, some with a gift that is gone by evening.",
      "Give her something she wears every day after: a natural stone bracelet in a colour that suits her, with a few words on the card about what she means to you.",
    ],
    hero: {
      src: "/gifts/womens-day/hero.webp",
      alt: "A woman's hand holding a stack of bead bracelets in the sun",
    },
    picks: [
      {
        productSlug: "bogoria-blush-pink-opal-stone-bracelet",
        bestFor: "The one who holds everyone together",
        tradition: "Pink opal: today called a gentle stone.",
      },
      {
        productSlug: "rose-murram-rhodonite-stone-bracelet",
        bestFor: "The one who leads with care",
        tradition: "Rhodonite: the rose stone, today called a stone of compassion.",
      },
      {
        productSlug: "watamu-deep-lapis-lazuli-stone-bracelet",
        bestFor: "The one nobody forgets",
        tradition: "Lapis lazuli: the royal blue of ancient Egypt.",
      },
      {
        productSlug: "malindi-sunset-carnelian-agate-stone-bracelet",
        bestFor: "The one who brings the energy",
        tradition: "Carnelian agate: banded orange and white.",
      },
      {
        productSlug: "mau-evergreen-moss-agate-stone-bracelet",
        bestFor: "The one who keeps growing",
        tradition: "Moss agate: today called a stone of growth.",
      },
      {
        productSlug: "lenana-crackle-howlite-stone-bracelet",
        bestFor: "The one who loves neutrals",
        tradition: "Howlite: white with bold black veins; today called a calm stone.",
      },
    ],
    sections: [
      {
        eyebrow: "For your team",
        title: "Women's Day at work.",
        body: "A stone chosen for each woman on the team, with your card in every box.",
        link: {
          href: "/journal/international-womens-day-gifts-kenya",
          label: "Women's Day gifts for your team",
        },
      },
      {
        eyebrow: "For your friends",
        title: "Matching bracelets.",
        body: "Friendship bracelets from KES 300, or one stone each that suits her.",
        link: {
          href: "/journal/gifts-for-best-friend-kenya",
          label: "Gifts for your best friend",
        },
      },
      {
        eyebrow: "For her",
        title: "By her style.",
        body: "Soft colours, bright colours or neutrals: how to choose.",
        link: {
          href: "/journal/birthday-gift-for-her-kenya",
          label: "Gift ideas for her",
        },
      },
      {
        eyebrow: "Make it hers",
        title: "Her initial on it.",
        body: "Add letter beads on our design page and send the design to us on WhatsApp.",
        link: { href: "/design-your-own", label: "Design your own" },
      },
    ],
    photos: [
      {
        src: "/gifts/womens-day/stack.webp",
        alt: "A woman's hands, a bracelet on her wrist and a stack in her hand",
        caption: "One on the wrist, a stack in hand.",
      },
      {
        src: "/gifts/womens-day/gift-bag.webp",
        alt: "Two bracelets in a BWA gift bag with a card",
        caption: "Every order: a gift bag and a card.",
      },
    ],
    guides: [
      "international-womens-day-gifts-kenya",
      "gifts-for-best-friend-kenya",
      "birthday-gift-for-her-kenya",
      "valentines-stones-meanings",
    ],
    faqs: [
      {
        question: "When is International Women's Day?",
        answer: "International Women's Day is on 8 March every year.",
      },
      {
        question: "What is a good Women's Day gift in Kenya?",
        answer:
          "Something she keeps. A natural stone bracelet in a colour she loves, made to her wrist and delivered in a gift bag with a card. Most are KES 1,500.",
      },
      {
        question: "Can I order for all the women on my team?",
        answer:
          "Yes. Tell us the numbers and the date; we quote per order and put your card in every box. See our Women's Day gifts for teams.",
        link: {
          href: "/journal/international-womens-day-gifts-kenya",
          label: "Women's Day gifts for teams",
        },
      },
      {
        question: "Can I add a message?",
        answer:
          "Yes, for a small extra fee. Send it to us on WhatsApp when you order.",
      },
    ],
    updated: "2026-12-02",
  },
  {
    slug: "mothers-day",
    year: 2027,
    name: "Mother's Day",
    title: "Mother's Day Gifts in Kenya: Stone Bracelets for Mum",
    description:
      "Mother's Day gifts in Kenya for Mum, Cucu and new mums: handmade natural stone bracelets from KES 1,500, made to her wrist, in a gift bag with a card.",
    heading: "She carried you. Give her something she carries.",
    answer:
      "A Mother's Day gift she wears every day: a handmade natural stone bracelet, from KES 1,500, made to her wrist and delivered in a gift bag with a card.",
    intro: [
      "Mother's Day 2027 is Sunday 9 May. Every year she says \"don't waste your money\". Every year she keeps the card.",
      "Give her something she wears to the market, to church and to every family lunch, and every time she looks down, it is you.",
    ],
    hero: {
      src: "/gifts/mothers-day/hero.webp",
      alt: "Two hands resting together, each wearing bead bracelets",
    },
    picks: [
      {
        productSlug: "bogoria-blush-pink-opal-stone-bracelet",
        bestFor: "The mum who loves soft colours",
        tradition: "Pink opal: today called a gentle stone.",
      },
      {
        productSlug: "rose-murram-rhodonite-stone-bracelet",
        bestFor: "The mum in earth tones",
        tradition: "Rhodonite: the rose stone, today called a stone of love.",
      },
      {
        productSlug: "watamu-deep-lapis-lazuli-stone-bracelet",
        bestFor: "The mum who dresses up on Sundays",
        tradition: "Lapis lazuli: the royal blue of ancient Egypt.",
      },
      {
        productSlug: "mau-evergreen-moss-agate-stone-bracelet",
        bestFor: "The mum in the shamba",
        tradition: "Moss agate: once hung on trees for a good harvest.",
      },
      {
        productSlug: "malindi-sunset-carnelian-agate-stone-bracelet",
        bestFor: "The mum who loves colour",
        tradition: "Carnelian agate: banded orange and white.",
      },
      {
        productSlug: "kirinyaga-cloud-white-howlite-stone-bracelet",
        bestFor: "The mum with a quiet style",
        tradition: "White howlite: today called a calm stone.",
      },
    ],
    sections: [
      {
        eyebrow: "For Mum",
        title: "By kind of mum.",
        body: "The church mum, the businesswoman, the gardener, the one who says \"don't waste your money\".",
        link: {
          href: "/journal/mothers-day-gifts-for-mum-kenya",
          label: "Mother's Day gifts for Mum",
        },
      },
      {
        eyebrow: "From the whole family",
        title: "One bracelet per child.",
        body: "A stack she wears together, one stone from each of you.",
        link: {
          href: "/journal/mothers-day-gift-from-the-kids-kenya",
          label: "A gift from the kids",
        },
      },
      {
        eyebrow: "Her first Mother's Day",
        title: "For a new mum.",
        body: "Something for her, not for the baby.",
        link: { href: "/journal/gifts-for-new-mum-kenya", label: "Gifts for a new mum" },
      },
      {
        eyebrow: "Mum in Kenya, you abroad?",
        title: "Send it home.",
        body: "Order from anywhere for delivery in Kenya, with your message on the card.",
        link: { href: "/journal/send-gift-to-kenya", label: "Sending a gift to Kenya" },
      },
    ],
    photos: [
      {
        src: "/gifts/mothers-day/hand.webp",
        alt: "A hand holding a stack of bead bracelets",
        caption: "One from each of you: a stack she wears together.",
      },
      {
        src: "/gifts/mothers-day/gift-bag.webp",
        alt: "A BWA card on a gift bag beside two bracelets",
        caption: "Every order: a gift bag and a card.",
      },
    ],
    guides: [
      "mothers-day-gifts-for-mum-kenya",
      "mothers-day-gift-from-the-kids-kenya",
      "gifts-for-new-mum-kenya",
      "send-gift-to-kenya",
    ],
    faqs: [
      {
        question: "When is Mother's Day 2027 in Kenya?",
        answer: "Mother's Day 2027 is on Sunday 9 May.",
      },
      {
        question: "What is a good Mother's Day gift in Kenya?",
        answer:
          "Something she wears every day. A natural stone bracelet in a colour she loves, made to her wrist, in a gift bag with a card. Most are KES 1,500.",
      },
      {
        question: "What if I don't know Mum's wrist size?",
        answer:
          "Measure a bracelet or watch she already wears, or ask a sibling. Send us your best guess on WhatsApp and we will help.",
      },
      {
        question: "Can the card be from all of us?",
        answer:
          "Yes. We can add the family's message to the card for a small extra fee.",
      },
    ],
    updated: "2026-12-02",
  },
  {
    slug: "fathers-day",
    year: 2027,
    name: "Father's Day",
    title: "Father's Day Gifts in Kenya: Stone Bracelets for Dad",
    description:
      "Father's Day gifts from Kenya for the dad who says he needs nothing: handmade natural stone bracelets from KES 1,200 that go with his watch, in a gift bag.",
    heading: "For the dad who says he needs nothing.",
    answer:
      "A Father's Day gift he will actually wear: a handmade natural stone bracelet, from KES 1,200, that goes with his watch, made to his wrist and delivered in a gift bag with a card.",
    intro: [
      "He has said \"I don't need anything\" every June since you were six. He is right: he doesn't need anything. But he will wear this.",
      "Father's Day 2027 is Sunday 20 June. Every bracelet here is handmade in Kenya from natural stone, sits easily beside a watch, and carries a story he can tell his friends.",
    ],
    hero: {
      src: "/gifts/fathers-day/hero.webp",
      alt: "A man's wrist with a black lava and green stone bracelet beside a laptop keyboard",
    },
    picks: [
      {
        productSlug: "simba-gold-tigers-eye-stone-bracelet",
        bestFor: "The dad in a suit and a watch",
        tradition: "Tiger's eye: today said to be a stone of courage and focus.",
      },
      {
        productSlug: "chyulu-black-lava-stone-bracelet",
        bestFor: "The dad who keeps it simple",
        tradition: "Black lava: traditionally associated with grounding.",
      },
      {
        productSlug: "taita-spark-bloodstone-bracelet",
        bestFor: "The dad who likes a story",
        tradition: "Bloodstone: carried into the First World War; called a stone of courage.",
      },
      {
        productSlug: "chuma-link-hematite-stone-bracelet",
        bestFor: "The dad who likes steel and grey",
        tradition: "Hematite: metallic and heavy in the hand.",
      },
      {
        productSlug: "mvua-slate-picasso-jasper-stone-bracelet",
        bestFor: "The dad in grey and navy",
        tradition: "Picasso jasper: grey and cream, like brushstrokes.",
      },
      {
        productSlug: "samburu-map-picture-jasper-stone-bracelet",
        bestFor: "The dad who loves the outdoors",
        tradition: "Picture jasper: every bead holds a landscape.",
      },
    ],
    sections: [
      {
        eyebrow: "For the dad who wants nothing",
        title: "He will wear this.",
        body: "By kind of dad: the suit, the farmer, the golfer, the retired one.",
        link: {
          href: "/journal/fathers-day-gifts-dad-wants-nothing-kenya",
          label: "Father's Day gifts for the dad who wants nothing",
        },
      },
      {
        eyebrow: "Father and son",
        title: "The same stone, two wrists.",
        body: "Matching bracelets for a father and son, or a first bracelet for a teenage boy.",
        link: {
          href: "/journal/matching-dad-and-son-bracelets-kenya",
          label: "Matching dad and son bracelets",
        },
      },
      {
        eyebrow: "His first Father's Day",
        title: "For a new dad.",
        body: "A bracelet for his first Father's Day, from his partner or from the baby.",
        link: {
          href: "/journal/gifts-for-new-dad-kenya",
          label: "Gifts for a new dad",
        },
      },
      {
        eyebrow: "With his watch",
        title: "How to wear it.",
        body: "On the other wrist, or beside a slim watch. Our guide shows how.",
        link: {
          href: "/journal/how-to-wear-a-bracelet-with-a-watch",
          label: "How to wear a bracelet with a watch",
        },
      },
      {
        eyebrow: "Dad abroad?",
        title: "Send it overseas.",
        body: "We ship worldwide on request, for orders of three bracelets or more.",
        link: { href: "/worldwide-shipping", label: "Worldwide shipping" },
      },
    ],
    photos: [
      {
        src: "/gifts/fathers-day/stack.webp",
        alt: "A bloodstone, a mahogany obsidian and a black lava bracelet laid together",
        caption: "Bloodstone, mahogany obsidian and lava: a stack for Dad.",
      },
      {
        src: "/gifts/fathers-day/pair.webp",
        alt: "A tiger's eye bracelet beside a lapis lazuli bracelet",
        caption: "Tiger's eye and lapis lazuli, packed for a client.",
      },
    ],
    guides: [
      "fathers-day-gifts-dad-wants-nothing-kenya",
      "matching-dad-and-son-bracelets-kenya",
      "gifts-for-new-dad-kenya",
      "what-to-get-him-when-he-says-he-wants-nothing",
      "how-to-wear-a-bracelet-with-a-watch",
    ],
    faqs: [
      {
        question: "When is Father's Day 2027 in Kenya?",
        answer: "Father's Day 2027 is on Sunday 20 June.",
      },
      {
        question: "What is a good Father's Day gift in Kenya?",
        answer:
          "Something he will wear every day. A natural stone bracelet goes with a watch, a suit and weekend clothes. Black lava starts at KES 1,200; most stone bracelets are KES 1,500.",
      },
      {
        question: "Will Dad actually wear a bracelet?",
        answer:
          "Most men who wear a watch already like something on the wrist. A single dark or earthy stone, like black lava or tiger's eye, sits quietly beside it.",
      },
      {
        question: "How do I get his wrist size?",
        answer:
          "Measure his watch strap, or loop a piece of string around his wrist. Not sure? Send us your best guess on WhatsApp and we will help.",
      },
      {
        question: "Can I add a message from the family?",
        answer:
          "Yes, for a small extra fee. Send us your message on WhatsApp when you order and we confirm the price there.",
      },
    ],
    updated: "2026-12-01",
  },
  {
    slug: "eid",
    year: 2027,
    name: "Eid",
    title: "Eid Gifts in Kenya: Handmade Stone Bracelets",
    description:
      "Eid al-Fitr gifts from Kenya for family, friends and colleagues: handmade natural stone bracelets from KES 1,500, in a gift bag with a card.",
    heading: "An Eid gift they wear long after the celebrations.",
    answer:
      "An Eid gift that lasts past the day: a handmade natural stone bracelet, from KES 1,500, made to their wrist and delivered in a gift bag with a card.",
    intro: [
      "Eid al-Fitr closes a month of fasting with prayer, new clothes, family visits and gifts. In 2027 it is expected around 9 or 10 March, depending on the sighting of the moon.",
      "Sweets are shared and finished; money is spent. A bracelet stays on the wrist through the year, a reminder of the family who gave it. Here are the bracelets people choose for Eid.",
    ],
    hero: {
      src: "/gifts/eid/hero.webp",
      alt: "One hand passing a bead bracelet to another against a warm red wall",
    },
    picks: [
      {
        productSlug: "watamu-deep-lapis-lazuli-stone-bracelet",
        bestFor: "Him or her, the one for new clothes",
        tradition: "Lapis lazuli: the deep royal blue worn since ancient Egypt.",
      },
      {
        productSlug: "simba-gold-tigers-eye-stone-bracelet",
        bestFor: "Father, brother, husband",
        tradition: "Tiger's eye: golden, with a band of light that moves.",
      },
      {
        productSlug: "mau-evergreen-moss-agate-stone-bracelet",
        bestFor: "Anyone who loves green",
        tradition: "Moss agate: deep green, today called a stone of growth.",
      },
      {
        productSlug: "kirinyaga-cloud-white-howlite-stone-bracelet",
        bestFor: "Mother, sister, a quiet style",
        tradition: "White howlite with fine grey veins: today called a calm stone.",
      },
      {
        productSlug: "njorowa-ember-mahogany-obsidian-stone-bracelet",
        bestFor: "The one who likes darker colours",
        tradition: "Mahogany obsidian: volcanic glass in red-brown and black.",
      },
    ],
    sections: [
      {
        eyebrow: "For the family",
        title: "One for everyone.",
        body: "A bracelet for each person, each in their own size, or matching bracelets for the whole family.",
      },
      {
        eyebrow: "For the young ones",
        title: "Small gifts from KES 300.",
        body: "Natural stone chip bracelets start at KES 300, a gift beside the Eidi.",
        link: {
          href: "/stone-bracelet-prices-kenya",
          label: "See every price",
        },
      },
      {
        eyebrow: "For clients and staff",
        title: "Eid gifts for your company.",
        body: "Your card in every box, a stone chosen for each person, quoted to fit your gift policy.",
        link: {
          href: "/journal/ramadan-eid-corporate-gifts-kenya",
          label: "Ramadan and Eid corporate gifts",
        },
      },
      {
        eyebrow: "Make it yours",
        title: "Their initials on it.",
        body: "Choose the stones, add letter beads, and send the design to us on WhatsApp. We confirm the price and making time there.",
        link: { href: "/design-your-own", label: "Design your own" },
      },
      {
        eyebrow: "Family abroad?",
        title: "Send it overseas.",
        body: "We ship worldwide on request, for orders of three bracelets or more.",
        link: { href: "/worldwide-shipping", label: "Worldwide shipping" },
      },
    ],
    photos: [
      {
        src: "/gifts/eid/gift-bag.webp",
        alt: "A lapis lazuli and a tiger's eye bracelet in a BWA gift bag with a card",
        caption: "Every order: a gift bag and a card.",
      },
      {
        src: "/gifts/eid/pair.webp",
        alt: "A lapis lazuli bracelet beside a tiger's eye bracelet",
        caption: "Lapis lazuli and tiger's eye, a pair for two.",
      },
    ],
    guides: [
      "ramadan-eid-corporate-gifts-kenya",
      "matching-couple-bracelets-kenya",
      "long-distance-valentines-gift-kenya",
    ],
    faqs: [
      {
        question: "When is Eid al-Fitr in 2027?",
        answer:
          "Eid al-Fitr 2027 is expected around 9 or 10 March, depending on the sighting of the moon. Order early so the bracelet arrives in time.",
      },
      {
        question: "What is a good Eid gift in Kenya?",
        answer:
          "A gift that is kept. A handmade natural stone bracelet is worn all year and comes ready to give, in a gift bag with a card.",
      },
      {
        question: "Can I order bracelets for the whole family?",
        answer:
          "Yes. Add one bracelet per person to your bag, each in its own size. Every bracelet is made to the wrist.",
      },
      {
        question: "Can I add my own message on the card?",
        answer:
          "Yes, for a small extra fee. Send us your message on WhatsApp when you order and we confirm the price there.",
      },
      {
        question: "Do you deliver outside Nairobi?",
        answer:
          "Yes, across Kenya. We confirm the delivery cost with you on WhatsApp when you order.",
      },
    ],
    updated: "2026-12-01",
  },
  {
    slug: "wedding",
    name: "Wedding",
    label: "Wedding gifts",
    title: "Wedding Gifts in Kenya: Groomsmen, Bridesmaids and Couples",
    description:
      "Wedding gifts in Kenya: matching stone bracelets for groomsmen and bridesmaids, a pair for the couple. Handmade, made to each wrist, quoted on WhatsApp.",
    heading: "Matched on the day. Worn long after.",
    answer:
      "Wedding gifts that outlast the reception: matching natural stone bracelets for the groomsmen and bridesmaids, or a pair for the couple, handmade in Kenya and made to each wrist.",
    intro: [
      "The suits are matched, the dresses are matched, the colours are chosen down to the napkins. The bracelets can be too.",
      "Choose one stone for the whole party so every wrist matches in the photos, or a pair for the couple to wear from the day on. Tell us the numbers, stones, sizes and date on WhatsApp and we quote the set.",
    ],
    hero: {
      src: "/gifts/wedding/hero.webp",
      alt: "Two clasped hands, each wearing a black and white bead bracelet, against a red wall",
    },
    picks: [
      {
        productSlug: "chyulu-black-lava-stone-bracelet",
        bestFor: "Groomsmen in black or charcoal",
        tradition: "Black lava: traditionally associated with grounding.",
      },
      {
        productSlug: "simba-gold-tigers-eye-stone-bracelet",
        bestFor: "Groomsmen in navy",
        tradition: "Tiger's eye: golden, with a band of light that moves.",
      },
      {
        productSlug: "bogoria-blush-pink-opal-stone-bracelet",
        bestFor: "Bridesmaids in blush or pink",
        tradition: "Pink opal: today called a gentle stone.",
      },
      {
        productSlug: "rose-murram-rhodonite-stone-bracelet",
        bestFor: "Bridesmaids in dusty rose; the bride",
        tradition: "Rhodonite: the rose stone, today called a stone of love.",
      },
      {
        productSlug: "watamu-deep-lapis-lazuli-stone-bracelet",
        bestFor: "A royal-blue wedding party",
        tradition: "Lapis lazuli: the royal blue of ancient Egypt.",
      },
      {
        productSlug: "mau-evergreen-moss-agate-stone-bracelet",
        bestFor: "Emerald or sage colours",
        tradition: "Moss agate: today called a stone of growth.",
      },
    ],
    sections: [
      {
        eyebrow: "The groom's side",
        title: "Groomsmen gifts.",
        body: "One stone for every man, matched to the suits, and something extra for the groom.",
        link: { href: "/journal/groomsmen-gifts-kenya", label: "Groomsmen gifts" },
      },
      {
        eyebrow: "The bride's side",
        title: "Bridesmaid gifts.",
        body: "A stone matched to the dresses, with the maid of honour's initial added.",
        link: { href: "/journal/bridesmaid-gifts-kenya", label: "Bridesmaid gifts" },
      },
      {
        eyebrow: "For the couple",
        title: "A pair for two.",
        body: "The same stone on both wrists, or two that belong together, with your initials in letter beads.",
        link: {
          href: "/journal/matching-couple-bracelets-kenya",
          label: "Matching couple bracelets",
        },
      },
      {
        eyebrow: "A guest's gift",
        title: "For the couple from you.",
        body: "Instead of another kitchen appliance: a matching pair they wear every day after.",
        link: { href: "/journal/anniversary-gifts-kenya", label: "Anniversary gifts" },
      },
      {
        eyebrow: "Make it yours",
        title: "Initials on every bracelet.",
        body: "Design the set with letter beads and send it to us on WhatsApp. We confirm the price and making time there.",
        link: { href: "/design-your-own", label: "Design your own" },
      },
    ],
    photos: [
      {
        src: "/gifts/wedding/two-wrists.webp",
        alt: "Two wrists side by side, each wearing a bead bracelet",
        caption: "One for each wrist, each made to fit.",
      },
      {
        src: "/gifts/wedding/gift-bag.webp",
        alt: "Two bracelets in a BWA gift bag with a card",
        caption: "Every bracelet: a gift bag and a card.",
      },
    ],
    guides: [
      "groomsmen-gifts-kenya",
      "bridesmaid-gifts-kenya",
      "matching-couple-bracelets-kenya",
      "anniversary-gifts-kenya",
    ],
    faqs: [
      {
        question: "Can you make matching bracelets for a whole wedding party?",
        answer:
          "Yes. Tell us how many people, the stone, each wrist size and the wedding date on WhatsApp, and we quote the set and confirm timing.",
      },
      {
        question: "How early should we order for a wedding?",
        answer:
          "As early as you can, especially for a large party. Message us with your date and we confirm what we can make in time.",
      },
      {
        question: "Can each bracelet have a name or initial?",
        answer:
          "Yes. Add letter beads on our Design Your Own page and send the design to us on WhatsApp. We confirm the price there.",
      },
      {
        question: "Can you add a personal message to each one?",
        answer:
          "Every bracelet comes in a gift bag with a card, and we can add your own message for a small extra fee.",
      },
    ],
    updated: "2026-12-02",
  },
  {
    slug: "graduation",
    name: "Graduation",
    label: "Graduation gifts",
    title: "Graduation Gifts in Kenya: Stone Bracelets for the Graduate",
    description:
      "Graduation gifts in Kenya for him and her: a handmade natural stone bracelet worn long after the gown is returned. From KES 1,200, in a gift bag with a card.",
    heading: "Worn long after the gown is returned.",
    answer:
      "A graduation gift they keep: a handmade natural stone bracelet, from KES 1,200, worn to the first interview, the first job and every day after. Made to the wrist, in a gift bag with a card.",
    intro: [
      "The gown goes back. The photos go on the wall. The flowers last a week. A bracelet goes to the first interview, the first day at work, the first pay cheque.",
      "Many Kenyan universities and colleges hold graduations mid-year and again towards the end of the year. Here are the bracelets to give, for him and for her.",
    ],
    hero: {
      src: "/gifts/graduation/hero.webp",
      alt: "Two hands passing bead bracelets above a sunlit courtyard",
    },
    picks: [
      {
        productSlug: "simba-gold-tigers-eye-stone-bracelet",
        bestFor: "Him, heading into the first job",
        tradition: "Tiger's eye: today said to be a stone of courage and focus.",
      },
      {
        productSlug: "taita-spark-bloodstone-bracelet",
        bestFor: "The one who worked hardest for it",
        tradition: "Bloodstone: carried into the First World War; a stone of courage.",
      },
      {
        productSlug: "chyulu-black-lava-stone-bracelet",
        bestFor: "Anyone, any outfit",
        tradition: "Black lava: traditionally associated with grounding.",
      },
      {
        productSlug: "watamu-deep-lapis-lazuli-stone-bracelet",
        bestFor: "Her or him, the one who stands out",
        tradition: "Lapis lazuli: the royal blue of ancient Egypt.",
      },
      {
        productSlug: "malindi-sunset-carnelian-agate-stone-bracelet",
        bestFor: "Her, the bright one",
        tradition: "Carnelian agate: banded orange and white.",
      },
      {
        productSlug: "bogoria-blush-pink-opal-stone-bracelet",
        bestFor: "Her, soft and understated",
        tradition: "Pink opal: today called a gentle stone.",
      },
    ],
    sections: [
      {
        eyebrow: "For him",
        title: "A gift he will wear after the gown.",
        body: "Why a bracelet outlasts the gown, and how to choose one for him.",
        link: {
          href: "/journal/a-graduation-gift-he-will-wear-long-after-the-gown",
          label: "A graduation gift he will wear",
        },
      },
      {
        eyebrow: "For the first job",
        title: "Into the new role.",
        body: "The stone people wear against the envious look, for the graduate whose good news draws a few looks.",
        link: { href: "/journal/promotion-gift-kenya", label: "Promotion and new-job gifts" },
      },
      {
        eyebrow: "From family abroad",
        title: "Can't make the ceremony?",
        body: "Order from anywhere for delivery in Kenya, with your message on the card.",
        link: { href: "/journal/send-gift-to-kenya", label: "Sending a gift to Kenya" },
      },
      {
        eyebrow: "Make it theirs",
        title: "Their initials on it.",
        body: "Add letter beads on our design page and send the design to us on WhatsApp.",
        link: { href: "/design-your-own", label: "Design your own" },
      },
    ],
    photos: [
      {
        src: "/gifts/graduation/pair.webp",
        alt: "A tiger's eye bracelet beside a lapis lazuli bracelet",
        caption: "Tiger's eye and lapis lazuli, packed for a client.",
      },
      {
        src: "/gifts/graduation/gift-bag.webp",
        alt: "A BWA card on a gift bag beside two bracelets",
        caption: "Every order: a gift bag and a card.",
      },
    ],
    guides: [
      "a-graduation-gift-he-will-wear-long-after-the-gown",
      "promotion-gift-kenya",
      "send-gift-to-kenya",
    ],
    faqs: [
      {
        question: "What is a good graduation gift in Kenya?",
        answer:
          "Something they keep using after the day. A natural stone bracelet goes to interviews and the first job. Black lava starts at KES 1,200; most stone bracelets are KES 1,500.",
      },
      {
        question: "Can I add a message for the graduate?",
        answer:
          "Yes. Every order comes with a card, and we can add your own message for a small extra fee.",
      },
      {
        question: "Can I order before the ceremony date?",
        answer:
          "Yes. Order a few days ahead and tell us the date on WhatsApp; we confirm delivery timing with you there.",
      },
    ],
    updated: "2026-12-02",
  },
  {
    slug: "evil-eye-bracelet",
    name: "Evil eye",
    label: "Evil eye bracelets",
    title: "Evil Eye Bracelets in Kenya: Tiger's Eye and the Old Belief",
    description:
      "Evil eye bracelets from Kenya: natural tiger's eye, malachite and obsidian, the stones worn against the envious look. Handmade, from KES 1,500.",
    heading: "When things go well, not everyone claps.",
    answer:
      "For centuries people have answered the envious look with an eye of their own. Tiger's eye, with its moving band of light, is the stone many wear for it today. From KES 1,500, handmade in Kenya.",
    intro: [
      "The promotion. The new car. The house, the wedding, the baby. Good news draws a few looks, and not all of them are kind.",
      "Across the Mediterranean, the Middle East, South Asia and the coast of East Africa, people have long believed envy travels through a look, and they have worn an eye of their own to look back. These are the stones they chose. We share the belief as a belief: wear it for the story, or because the light on your wrist looks good.",
    ],
    hero: {
      src: "/gifts/evil-eye-bracelet/hero.webp",
      alt: "Three strands of tiger's eye beads held in an open hand, the gold bands catching the light",
    },
    picks: [
      {
        productSlug: "simba-gold-tigers-eye-stone-bracelet",
        bestFor: "The classic: gold tiger's eye",
        tradition:
          "Its band of light moves like an opening eye; many wear it today against envy.",
      },
      {
        productSlug: "mara-dusk-red-tigers-eye-stone-bracelet",
        bestFor: "A deeper, wine-brown eye",
        tradition: "Red tiger's eye: the same moving light, in a darker tone.",
      },
      {
        productSlug: "msitu-malachite-stone-bracelet",
        bestFor: "The old Italian charm",
        tradition:
          "In parts of Italy, eye-shaped malachite set in silver was worn against the evil eye.",
      },
      {
        productSlug: "usiku-black-obsidian-stone-chip-bracelet",
        bestFor: "A small, everyday shield",
        tradition: "Black obsidian: traditionally associated with protection.",
      },
      {
        productSlug: "njorowa-ember-mahogany-obsidian-stone-bracelet",
        bestFor: "Obsidian, red and black",
        tradition: "Mahogany obsidian: volcanic glass, traditionally associated with protection.",
      },
    ],
    sections: [
      {
        eyebrow: "The story",
        title: "The stone worn against the evil eye.",
        body: "Pliny's wolf's eye and goat's eye, Italy's malachite eyes, and how tiger's eye became the stone that watches back.",
        link: {
          href: "/journal/the-stone-worn-against-the-evil-eye",
          label: "Read the story",
        },
      },
      {
        eyebrow: "The stone",
        title: "What tiger's eye means.",
        body: "Where it comes from, what people have believed, and how to wear it.",
        link: { href: "/stone-meanings/tigers-eye", label: "Tiger's eye meaning" },
      },
      {
        eyebrow: "As a gift",
        title: "For their good news.",
        body: "A promotion, a new job, a new home, a wedding, a newborn: the gift for the person whose good news drew a few looks.",
      },
      {
        eyebrow: "Make it yours",
        title: "Tiger's eye, your way.",
        body: "Pair tiger's eye with lava or lapis, add letter beads or a charm, and send the design to us on WhatsApp.",
        link: { href: "/design-your-own", label: "Design your own" },
      },
    ],
    photos: [
      {
        src: "/gifts/evil-eye-bracelet/strands.webp",
        alt: "Tiger's eye strands held in a hand at the bead stall",
        caption: "Tiger's eye strands, chosen bead by bead.",
      },
      {
        src: "/gifts/evil-eye-bracelet/pair.webp",
        alt: "A tiger's eye bracelet beside a lapis lazuli bracelet",
        caption: "Tiger's eye with lapis lazuli, packed for a client.",
      },
    ],
    guides: [
      "the-stone-worn-against-the-evil-eye",
      "tigers-eye-the-stone-with-light-inside",
      "malachite-africas-copper-green",
    ],
    faqs: [
      {
        question: "What is an evil eye bracelet?",
        answer:
          "A bracelet worn against the evil eye, the old belief that envy or a jealous look can bring bad luck. Many are blue glass eye charms; ours are natural stones with an eye-like light of their own, such as tiger's eye.",
      },
      {
        question: "Does an evil eye bracelet really protect you?",
        answer:
          "We don't claim it does. The evil eye is a belief held across many cultures, and we share it as a belief. People wear these stones for the story, the meaning, or simply the look.",
      },
      {
        question: "Which stone is best against the evil eye?",
        answer:
          "Tiger's eye is the stone many people wear for it today, because its band of light moves like an opening eye. Malachite has an older history: in parts of Italy it was cut into eye shapes and set in silver.",
      },
      {
        question: "Which wrist should I wear it on?",
        answer:
          "There is no fixed rule. Wear it on whichever wrist you will see it, often the one without a watch.",
      },
      {
        question: "Is it a good gift?",
        answer:
          "Yes, especially for good news: a promotion, a new job, a new home, a wedding or a newborn. Every order comes in a gift bag with a card.",
      },
    ],
    updated: "2026-12-01",
  },
];

export const howItArrives = HOW_IT_ARRIVES;

export const giftLabel = (occasion: GiftOccasion) =>
  occasion.label ?? `${occasion.name} gifts`;

export const giftTitle = (occasion: GiftOccasion) =>
  occasion.year ? `${occasion.title} (${occasion.year})` : occasion.title;

export function getGiftOccasion(slug: string): GiftOccasion | undefined {
  return giftOccasions.find((occasion) => occasion.slug === slug);
}

export function giftPicks(
  occasion: GiftOccasion,
  catalogue: CommerceProduct[],
): { pick: GiftPick; product: CommerceProduct }[] {
  return occasion.picks.flatMap((pick) => {
    const product = catalogue.find((item) =>
      isProductSlug(item.slug, pick.productSlug),
    );
    return product ? [{ pick, product }] : [];
  });
}
