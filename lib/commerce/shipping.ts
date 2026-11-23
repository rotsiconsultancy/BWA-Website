import type { FaqItem } from "@/lib/commerce/faq";

/**
 * Worldwide shipping, on request (owner decision 2026-11-23): orders of 3
 * bracelets or more, shipping quoted per order on WhatsApp by Posta EMS or
 * DHL Express. No delivery times are promised. Guide prices come from DHL's
 * MyDHL+ Kenya quote and Posta's EMS rate sheet, 2026-11-23
 * (`../Strategy/2026-11-23-global-shipping-quotes.md`). Update them there and
 * here together.
 */
export const WORLDWIDE_SHIPPING_PATH = "/worldwide-shipping";
export const WORLDWIDE_MIN_BRACELETS = 3;
export const WORLDWIDE_GUIDE = {
  checkedOn: "November 2026",
  parcel: "up to 0.5 kg, a gift box of 3 to 8 bracelets",
  emsFromKes: 4469,
  dhlFromKes: 7172,
};

export const WORLDWIDE_WHATSAPP_URL = `https://wa.me/254745474586?text=${encodeURIComponent(
  "Hello BWA, I'd like bracelets shipped outside Kenya. Country: \nBracelets (3 or more): ",
)}`;

export const worldwideFaqs: FaqItem[] = [
  {
    question: "Do you ship outside Kenya?",
    answer: `Yes, worldwide, for orders of ${WORLDWIDE_MIN_BRACELETS} bracelets or more. Message us on WhatsApp with the bracelets you'd like and your country, and we quote the shipping for your order before you pay.`,
    link: { href: WORLDWIDE_SHIPPING_PATH, label: "How worldwide shipping works" },
  },
  {
    question: "Why is there a minimum of 3 bracelets?",
    answer:
      "International couriers charge for at least half a kilo, and one bracelet weighs far less. Three to eight bracelets in one gift box cost about the same to send as one, so a set makes the shipping worth it.",
  },
  {
    question: "How much does international shipping cost?",
    answer: `It depends on the country and the courier, and we quote it for each order. As a guide (${WORLDWIDE_GUIDE.checkedOn}), a parcel ${WORLDWIDE_GUIDE.parcel} costs from about KES ${WORLDWIDE_GUIDE.emsFromKes.toLocaleString("en-KE")} by Posta EMS or KES ${WORLDWIDE_GUIDE.dhlFromKes.toLocaleString("en-KE")} by DHL Express to the UK, Europe or the USA.`,
  },
  {
    question: "Which courier do you use?",
    answer:
      "You choose: Posta EMS (Kenya's international express post) is the lower cost, and DHL Express is faster with door-to-door tracking. We send you the tracking number when your parcel leaves Nairobi.",
  },
  {
    question: "Will I pay import duties?",
    answer:
      "You might. Some countries charge import duty or tax when a parcel arrives, and the courier collects it from you. We can't pay it for you, so check your country's rules if you're unsure.",
  },
  {
    question: "How do I pay from abroad?",
    answer:
      "We quote your total, bracelets plus shipping, in USD or KES on WhatsApp and agree how you'll pay there. Your order leaves once payment is received.",
  },
];
