import {
  WORLDWIDE_MIN_BRACELETS,
  WORLDWIDE_SHIPPING_PATH,
} from "@/lib/commerce/shipping";

export type FaqItem = {
  question: string;
  answer: string;
  link?: { href: string; label: string };
};

// Answers stick to what the site already promises (checkout, terms, returns).
// Do not add delivery times, guarantees or material claims without the owner.
export const shoppingFaqs: FaqItem[] = [
  {
    question: "How do I order a bracelet?",
    answer:
      "Choose your bracelet and size, add it to your bag and place your order. WhatsApp then opens with your order already written: press Send, and we confirm payment and delivery with you there.",
  },
  {
    question: "How do I pay?",
    answer:
      "We confirm payment with you on WhatsApp, by M-Pesa or bank transfer. Payment is made before your order is dispatched.",
  },
  {
    question: "How much is delivery in Kenya?",
    answer:
      "Doorstep delivery within Nairobi and nearby towns like Ruiru, Kiambu, Kikuyu, Rongai and Ngong costs the same as an Uber or Bolt ride to your location. Outside Nairobi, we send your order by a parcel courier such as Easy Coach: small orders usually cost about KES 350 and usually arrive in about a day, and the courier tells you when it leaves and when it arrives. We confirm the exact cost with you on WhatsApp. You can also collect your order from BWA for free.",
    link: { href: "/delivery", label: "Delivery across Kenya" },
  },
  {
    question: "Do you ship outside Kenya?",
    answer: `Yes, worldwide, for orders of ${WORLDWIDE_MIN_BRACELETS} bracelets or more. Message us on WhatsApp with the bracelets you'd like and your country, and we quote the shipping (Posta EMS or DHL Express) before you pay. Import duties may apply in your country.`,
    link: { href: WORLDWIDE_SHIPPING_PATH, label: "How worldwide shipping works" },
  },
  {
    question: "Which size should I choose?",
    answer:
      "Every bracelet can be made to your wrist. Wrap a tape measure or a piece of string snugly around your wrist, then choose that wrist size on the bracelet's page and we make it to fit. Our standard size is Medium (18 cm). Not sure? Message us on WhatsApp and we will help.",
  },
  {
    question: "Can I return or exchange my bracelet?",
    answer:
      "We don't give money back, but if the size or fit isn't right you can switch an unworn piece for another bracelet within 7 days of delivery. Delivery for the exchange is paid by you.",
    link: { href: "/returns", label: "Read the exchange policy" },
  },
  {
    question: "Does my order come gift-ready?",
    answer:
      "Yes. Every order comes in a complimentary gift bag with a card.",
  },
  {
    question: "What if my bracelet cord breaks?",
    answer:
      "If it breaks within 7 days of delivery, we restring it for free. You cover the delivery cost.",
  },
  {
    question: "How do I care for my bracelet?",
    answer:
      "Take it off before swimming, showering or training, keep it away from perfume and lotions, and store it somewhere dry. A soft dry cloth is all it needs to clean.",
  },
  {
    question: "Can I buy BWA bracelets in a shop?",
    answer:
      "Yes. Our displays are at ManCave, Mwanzi Market (1st floor), ManCave, Nairobi Street Kitchen (NSK) and ManCave Kitengela (Danka Plaza, 2nd floor), where you can try the bracelets on.",
    link: { href: "/stockists", label: "Get directions" },
  },
  {
    question: "Can you make a custom bracelet?",
    answer:
      "Yes. Pick your stones, the design, letters or a charm and the bead size on our Design Your Own page, then send it to us on WhatsApp. We confirm the price and details with you there.",
    link: { href: "/design-your-own", label: "Design your own" },
  },
];
