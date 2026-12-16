import type { Metadata } from "next";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import FaqSection from "@/components/commerce/FaqSection";
import StoreImage from "@/components/commerce/StoreImage";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildOgImages,
  SITE_NAME,
  SITE_URL,
} from "@/lib/commerce/seo";
import {
  stockistAddress,
  stockistPath,
  stockists,
  STOCKISTS_PATH,
} from "@/lib/commerce/stockists";
import {
  COURIER_COST,
  DELIVERY_PATH,
  deliveryHub,
  deliveryHubFaqs,
  NEARBY_TOWNS,
  ORDER_WHATSAPP,
  townPath,
  towns,
} from "@/lib/commerce/towns";

export const revalidate = 3600;

const { title, description, hero } = deliveryHub;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: DELIVERY_PATH },
  openGraph: {
    title,
    description,
    url: absoluteUrl(DELIVERY_PATH),
    siteName: SITE_NAME,
    type: "website",
    images: buildOgImages(hero.src, hero.alt),
  },
};

const orderUrl = `https://wa.me/${ORDER_WHATSAPP}?text=${encodeURIComponent("Hello BWA, I'd like to order a bracelet. Where I am: ")}`;

export default function DeliveryPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: title,
      description,
      url: absoluteUrl(DELIVERY_PATH),
      publisher: { "@id": `${SITE_URL}/#organization` },
      hasPart: towns.map((town) => ({
        "@type": "WebPage",
        name: town.title,
        url: absoluteUrl(townPath(town)),
      })),
    },
    breadcrumbJsonLd([{ name: "Delivery", path: DELIVERY_PATH }]),
  ];

  return (
    <main className="seo-hub-page bracelet-hub-page stockists-page delivery-hub-page">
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
          <p>Delivery · All of Kenya</p>
          <h1>Stone bracelets, delivered across Kenya.</h1>
          <div>
            <span>
              Bolt or Uber in Nairobi and nearby towns. A parcel courier
              everywhere else, usually in about a day.
            </span>
            <a href={orderUrl} target="_blank" rel="noopener noreferrer">
              Order on WhatsApp <b aria-hidden="true">→</b>
            </a>
          </div>
        </div>
      </section>

      <nav className="container stockist-crumbs" aria-label="Breadcrumb">
        <span aria-current="page">Delivery</span>
      </nav>

      <section className="container seo-hub-section stockist-about">
        <div>
          <p>
            Every BWA bracelet is handmade in Kenya and made to your wrist.
            Wherever you are, you order the same way: online or on WhatsApp. We
            confirm the delivery cost with you, you pay by M-Pesa or bank
            transfer, and we send it.
          </p>
          <dl className="stockist-facts">
            <div>
              <dt>Nairobi and nearby towns</dt>
              <dd>
                Doorstep delivery for the price of a Bolt or Uber ride, whichever
                is cheaper. Includes {NEARBY_TOWNS.join(", ")}.
              </dd>
            </div>
            <div>
              <dt>The rest of Kenya</dt>
              <dd>
                A parcel courier such as Easy Coach. Small orders usually{" "}
                {COURIER_COST}, usually about a day.
              </dd>
            </div>
            <div>
              <dt>Updates</dt>
              <dd>The courier tells you when it leaves and when it arrives</dd>
            </div>
            <div>
              <dt>Collect</dt>
              <dd>Free, from BWA</dd>
            </div>
          </dl>
          <div className="stockist-actions">
            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <FaWhatsapp size={16} /> Ask about delivery to you
            </a>
            <Link href="/bracelets" className="btn btn-primary">
              Shop all bracelets
            </Link>
          </div>
        </div>
      </section>

      <section className="container seo-hub-section">
        <div className="seo-hub-heading">
          <div>
            <p className="eyebrow">Next to Nairobi</p>
            <h2>Delivered like Nairobi, by Bolt or Uber.</h2>
          </div>
          <p>
            The towns around Nairobi pay only the ride fare. Each page shows the
            bracelets named closest to you and where to try them on.
          </p>
        </div>
        <div className="seo-hub-links">
          {towns.filter((t) => t.delivery === "ride").map((town) => (
            <Link key={town.slug} href={townPath(town)}>
              <span>Bolt or Uber</span>
              <strong>Stone bracelets in {town.name}</strong>
              <p>{town.localHeading}</p>
              <i>See {town.name} →</i>
            </Link>
          ))}
        </div>
      </section>

      <section className="container seo-hub-section">
        <div className="seo-hub-heading">
          <div>
            <p className="eyebrow">Further out</p>
            <h2>Stone bracelets in your town.</h2>
          </div>
          <p>
            Many BWA bracelets are named after Kenyan places. Each town page
            shows the ones named closest to you.
          </p>
        </div>
        <div className="seo-hub-links">
          {towns.filter((t) => t.delivery === "courier").map((town) => (
            <Link key={town.slug} href={townPath(town)}>
              <span>Delivery</span>
              <strong>Stone bracelets in {town.name}</strong>
              <p>{town.localHeading}</p>
              <i>See {town.name} →</i>
            </Link>
          ))}
        </div>
      </section>

      <section className="container seo-hub-section">
        <div className="seo-hub-heading">
          <div>
            <p className="eyebrow">Try them on first</p>
            <h2>BWA displays near Nairobi.</h2>
          </div>
          <p>See the stones in person before you order.</p>
        </div>
        <div className="seo-hub-links">
          {stockists.map((stockist) => (
            <Link key={stockist.slug} href={stockistPath(stockist)}>
              <span>{stockist.partner}</span>
              <strong>Bracelets in {stockist.neighbourhood}: {stockist.branch}</strong>
              <p>{stockistAddress(stockist)}</p>
              <i>See this branch →</i>
            </Link>
          ))}
          <Link href="/worldwide-shipping">
            <span>Outside Kenya</span>
            <strong>Worldwide shipping</strong>
            <p>For orders of 3 bracelets or more, quoted per order.</p>
            <i>How it works →</i>
          </Link>
        </div>
      </section>

      <section className="container seo-hub-related">
        <p className="eyebrow">Before you order</p>
        <div>
          <Link href={STOCKISTS_PATH}>Where to buy</Link>
          <Link href="/stone-meanings">What each stone means</Link>
          <Link href="/stone-bracelet-prices-kenya">Stone bracelet prices in Kenya</Link>
          <Link href="/returns">Exchange policy</Link>
        </div>
      </section>

      <FaqSection items={deliveryHubFaqs} title="Delivery, answered." />
    </main>
  );
}
