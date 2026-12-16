import type { Metadata } from "next";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import FaqSection from "@/components/commerce/FaqSection";
import SeoProductGrid from "@/components/commerce/SeoProductGrid";
import StoreImage from "@/components/commerce/StoreImage";
import { getStorefrontCatalogue } from "@/lib/commerce/catalogue-server";
import type { FaqItem } from "@/lib/commerce/faq";
import { isProductSlug } from "@/lib/commerce/product-redirects";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildOgImages,
  fromPriceKes,
  SITE_NAME,
  SITE_URL,
} from "@/lib/commerce/seo";
import {
  getStockistPage,
  partnerPath,
  STOCKIST_ENQUIRY_URL,
  stockistAddress,
  stockistMapLink,
  stockistPath,
  stockists,
  STOCKISTS_PATH,
} from "@/lib/commerce/stockists";

export const revalidate = 3600;

const title = "Where to Buy Stone & Beaded Bracelets in Nairobi and Kitengela";
const description =
  "Shops where you can try on Beads World Africa bracelets: ManCave in Westlands (Mwanzi Market, NSK) and Kitengela (Danka Plaza). Or order online.";
const hero = {
  src: "/gifts/graduation/hero.webp",
  alt: "Hands holding a stack of natural stone and wood bead bracelets over a stone floor",
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: STOCKISTS_PATH },
  openGraph: {
    title,
    description,
    url: absoluteUrl(STOCKISTS_PATH),
    siteName: SITE_NAME,
    type: "website",
    images: buildOgImages(hero.src, hero.alt),
  },
};

const faqs: FaqItem[] = [
  {
    question: "Where can I buy stone bracelets in Nairobi?",
    answer:
      "Try them on at the Beads World Africa displays at ManCave in Westlands: Mwanzi Market (1st floor, Mwanzi Road) and Nairobi Street Kitchen (NSK, Mpaka Road). Or order online and have it delivered.",
    link: { href: "/stockists/mancave/mwanzi-market", label: "ManCave Mwanzi Market" },
  },
  {
    question: "Where can I buy bracelets in Kitengela?",
    answer:
      "At the Beads World Africa display at ManCave, Danka Plaza, 2nd floor, Kitengela, open since 12 December 2026.",
    link: { href: "/stockists/mancave/kitengela", label: "ManCave Kitengela" },
  },
  {
    question: "I'm not near a shop. Can I still buy a BWA bracelet?",
    answer:
      "Yes. Order online and we confirm delivery with you on WhatsApp. Within Nairobi and nearby towns it costs the same as a Bolt or Uber ride to your door; elsewhere in Kenya we send it by parcel courier, usually about KES 350 for a small order. We also ship worldwide on request.",
    link: { href: "/delivery", label: "Delivery across Kenya" },
  },
  {
    question: "What are the bracelets in the shops made of?",
    answer:
      "The displays mix natural stone bracelets, such as tiger's eye, lava and hematite, with beaded designs. Every bracelet online names its beads on its product page.",
    link: { href: "/stone-meanings", label: "Stone meanings" },
  },
  {
    question: "How can my shop stock Beads World Africa?",
    answer:
      "We partner with shops whose customers care about how they look and what they wear: salons, barbers, boutiques, concept and gift stores. Message us on WhatsApp and tell us about your shop.",
  },
];

const HUB_PICKS = [
  "simba-gold-tigers-eye-stone-bracelet",
  "chyulu-black-lava-stone-bracelet",
  "taita-spark-bloodstone-bracelet",
  "watamu-deep-lapis-lazuli-stone-bracelet",
];

export default async function StockistsPage() {
  const catalogue = await getStorefrontCatalogue();
  const picks = HUB_PICKS.flatMap((slug) => {
    const product = catalogue.find((item) => isProductSlug(item.slug, slug));
    return product ? [product] : [];
  });
  const from = fromPriceKes(picks);
  const areas = [...new Set(stockists.map((s) => s.neighbourhood))];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: title,
      description,
      url: absoluteUrl(STOCKISTS_PATH),
      publisher: { "@id": `${SITE_URL}/#organization` },
      mainEntity: {
        "@type": "ItemList",
        name: "Beads World Africa stockists",
        itemListElement: stockists.map((stockist, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Store",
            "@id": `${absoluteUrl(stockistPath(stockist))}#store`,
            name: `${stockist.partner} ${stockist.branch}`,
            url: absoluteUrl(stockistPath(stockist)),
            address: {
              "@type": "PostalAddress",
              streetAddress: [stockist.location, stockist.road]
                .filter(Boolean)
                .join(", "),
              addressLocality: stockist.neighbourhood,
              addressRegion: stockist.area,
              addressCountry: "KE",
            },
            hasMap: stockistMapLink(stockist),
          },
        })),
      },
    },
    breadcrumbJsonLd([{ name: "Where to buy", path: STOCKISTS_PATH }]),
  ];

  return (
    <main className="seo-hub-page bracelet-hub-page stockists-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bracelet-hub-hero">
        <StoreImage
          src={hero.src}
          alt={hero.alt}
          sizes="100vw"
          width={1600}
          height={900}
          eager
        />
        <div className="bracelet-hub-hero-shade" aria-hidden="true" />
        <div className="bracelet-hub-hero-copy">
          <p>Where to buy · {areas.join(" · ")} · Online</p>
          <h1>Where to buy stone and beaded bracelets in Nairobi and Kitengela.</h1>
          <div>
            <span>
              Try BWA on at {stockists.length} shops, or order online and have
              it delivered anywhere in Kenya.
            </span>
            <Link href="#shops">
              Find a shop <b aria-hidden="true">↓</b>
            </Link>
          </div>
        </div>
      </section>

      <section className="container seo-hub-section stockist-about">
        <div>
          <p>
            Beads World Africa bracelets are handmade in Kenya, most of them
            from natural stone. A bracelet is easier to choose on your own wrist, so you can
            see them in person at BWA displays in Westlands, Nairobi and in
            Kitengela. Each shop below has its own page with directions and
            what to expect.
          </p>
        </div>
      </section>

      <section id="shops" className="container seo-hub-section">
        {areas.map((area) => (
          <div key={area} className="stockist-area">
            <div className="seo-hub-heading">
              <div>
                <p className="eyebrow">
                  {stockists.find((s) => s.neighbourhood === area)?.area}
                </p>
                <h2>Bracelets in {area}</h2>
              </div>
            </div>
            <div className="stockists-grid">
              {stockists
                .filter((s) => s.neighbourhood === area)
                .map((stockist) => (
                  <article key={stockist.slug} className="stockist-card">
                    <p className="eyebrow">
                      <Link href={partnerPath(stockist.partnerSlug)}>
                        {stockist.partner}
                      </Link>
                    </p>
                    <h3>
                      <Link href={stockistPath(stockist)}>{stockist.branch}</Link>
                    </h3>
                    <span
                      className={`stockist-badge${stockist.onDisplay ? " is-display" : ""}`}
                    >
                      {stockist.onDisplay
                        ? "BWA display · try them on"
                        : "Available on request · ask the team"}
                    </span>
                    <p>{stockistAddress(stockist)}</p>
                    <p className="stockist-card-note">
                      {getStockistPage(stockist)?.answer}
                    </p>
                    <div className="stockist-card-links">
                      <Link href={stockistPath(stockist)}>
                        {stockist.branch} details →
                      </Link>
                      <a
                        href={stockistMapLink(stockist)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Directions →
                      </a>
                    </div>
                  </article>
                ))}
            </div>
          </div>
        ))}
      </section>

      {picks.length > 0 && (
        <>
          <section className="container seo-hub-section">
            <div className="seo-hub-heading">
              <div>
                <p className="eyebrow">Online · delivered across Kenya</p>
                <h2>
                  Not near a shop? Order online{from ? `, from ${from}` : ""}.
                </h2>
              </div>
              <p>
                Made to your wrist and confirmed with you on WhatsApp. Pay by
                M-Pesa or bank transfer.
              </p>
            </div>
          </section>
          <section className="container catalogue-grid-section seo-hub-products bracelet-hub-products">
            <SeoProductGrid products={picks} />
          </section>
          <section className="container seo-hub-related">
            <div>
              <Link href="/bracelets">All stone bracelets</Link>
              <Link href="/stone-bracelet-prices-kenya">Price list</Link>
              <Link href="/stone-meanings">Stone meanings</Link>
              <Link href="/worldwide-shipping">Worldwide shipping</Link>
            </div>
          </section>
        </>
      )}

      <section className="container stockists-cta">
        <div>
          <h2>Want BWA in your shop?</h2>
          <p>
            We partner with shops whose customers care about how they look and
            what they wear. Tell us about yours.
          </p>
          <a
            href={STOCKIST_ENQUIRY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <FaWhatsapp size={16} /> Talk to us about stocking BWA
          </a>
        </div>
      </section>

      <FaqSection items={faqs} title="Where to buy, answered." />
    </main>
  );
}
