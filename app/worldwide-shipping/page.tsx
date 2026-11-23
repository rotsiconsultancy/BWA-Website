import type { Metadata } from "next";
import Link from "next/link";
import FaqSection from "@/components/commerce/FaqSection";
import { absoluteUrl, breadcrumbJsonLd, SITE_NAME } from "@/lib/commerce/seo";
import {
  WORLDWIDE_GUIDE,
  WORLDWIDE_MIN_BRACELETS,
  WORLDWIDE_SHIPPING_PATH,
  WORLDWIDE_WHATSAPP_URL,
  worldwideFaqs,
} from "@/lib/commerce/shipping";

const title = `Worldwide Shipping: Handmade Stone Bracelets from Kenya | ${SITE_NAME}`;
const description = `We ship our handmade natural stone bracelets from Nairobi, Kenya to the USA, UK, Europe and worldwide. Orders of ${WORLDWIDE_MIN_BRACELETS} bracelets or more, shipping quoted per order by Posta EMS or DHL Express.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: WORLDWIDE_SHIPPING_PATH },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: absoluteUrl(WORLDWIDE_SHIPPING_PATH),
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
};

const kes = (amount: number) => `KES ${amount.toLocaleString("en-KE")}`;

export default function WorldwideShippingPage() {
  return (
    <main className="legal-page worldwide-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Worldwide shipping", path: WORLDWIDE_SHIPPING_PATH },
            ]),
          ),
        }}
      />
      <div className="legal-container">
        <header className="legal-header">
          <p className="legal-eyebrow">Beads World Africa</p>
          <h1>Worldwide Shipping</h1>
          <p className="legal-updated">
            Handmade in Nairobi, sent to you anywhere in the world.
          </p>
        </header>

        <section className="legal-section">
          <p className="legal-lead">
            Our natural stone bracelets are made by hand in Kenya. If you live
            abroad, or you&apos;re sending a gift home from Nairobi to family
            overseas, we can ship them to you.
          </p>
          <p>
            <strong>
              Worldwide orders start at {WORLDWIDE_MIN_BRACELETS} bracelets.
            </strong>{" "}
            International couriers charge for at least half a kilo, so three
            to eight bracelets travel for about the same price as one. A
            matching set, a family gift or a stack for yourself.
          </p>
        </section>

        <section className="legal-section">
          <h2>How it works</h2>
          <ol className="worldwide-steps">
            <li>
              <strong>Choose your bracelets.</strong> Browse{" "}
              <Link href="/bracelets">all bracelets</Link> or{" "}
              <Link href="/stone-meanings">find your stone</Link>, and note the
              ones you&apos;d like ({WORLDWIDE_MIN_BRACELETS} or more), with
              wrist sizes.
            </li>
            <li>
              <strong>Message us on WhatsApp</strong> with your list and your
              country and city.
            </li>
            <li>
              <strong>Get your quote.</strong> We send the total, bracelets
              plus shipping, in USD or KES, with the courier options.
            </li>
            <li>
              <strong>Pay, and we ship.</strong> Your bracelets are made to
              your wrist, packed in a gift bag with a card, and sent with a
              tracking number.
            </li>
          </ol>
          <p>
            <a
              className="btn btn-primary"
              href={WORLDWIDE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask for a shipping quote on WhatsApp
            </a>
          </p>
        </section>

        <section className="legal-section">
          <h2>Couriers and costs</h2>
          <p>
            Shipping is quoted for each order, by country and courier. As a
            guide ({WORLDWIDE_GUIDE.checkedOn}), a parcel{" "}
            {WORLDWIDE_GUIDE.parcel} to the UK, Europe or the USA costs:
          </p>
          <ul>
            <li>
              <strong>Posta EMS</strong>, Kenya&apos;s international express
              post: from about {kes(WORLDWIDE_GUIDE.emsFromKes)}. The lower
              cost option.
            </li>
            <li>
              <strong>DHL Express</strong>: from about{" "}
              {kes(WORLDWIDE_GUIDE.dhlFromKes)}. Faster, with door-to-door
              tracking.
            </li>
          </ul>
          <p>
            Courier prices change, so your WhatsApp quote is the final price.
            Some countries charge import duty or tax on arrival. The courier
            collects it from you.
          </p>
        </section>

        <section className="legal-section">
          <h2>Exchanges from abroad</h2>
          <p>
            Our <Link href="/returns">exchange policy</Link> applies, and
            shipping both ways is paid by you, so please check your wrist size
            before you order. We&apos;re happy to help you measure on WhatsApp.
          </p>
        </section>
      </div>

      <FaqSection items={worldwideFaqs} title="Shipping abroad, answered." />
    </main>
  );
}
