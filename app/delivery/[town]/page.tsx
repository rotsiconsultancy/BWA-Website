import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import FaqSection from "@/components/commerce/FaqSection";
import SeoProductGrid from "@/components/commerce/SeoProductGrid";
import StoreImage from "@/components/commerce/StoreImage";
import { getStorefrontCatalogue } from "@/lib/commerce/catalogue-server";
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
  COURIER_COST,
  DELIVERY_PATH,
  getTown,
  POPULAR_PICKS,
  townOrderUrl,
  townPath,
  towns,
} from "@/lib/commerce/towns";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return towns.map((town) => ({ town: town.slug }));
}

type Props = { params: Promise<{ town: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const town = getTown((await params).town);
  if (!town) return {};
  const path = townPath(town);
  const images = buildOgImages(town.hero.src, town.hero.alt);
  return {
    title: town.title,
    description: town.description,
    alternates: { canonical: path },
    openGraph: {
      title: town.title,
      description: town.description,
      url: absoluteUrl(path),
      siteName: SITE_NAME,
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: town.title,
      description: town.description,
      images: [images[0].url],
    },
  };
}

export default async function TownDeliveryPage({ params }: Props) {
  const town = getTown((await params).town);
  if (!town) notFound();
  const path = townPath(town);
  const catalogue = await getStorefrontCatalogue();
  const find = (slug: string) =>
    catalogue.find((item) => isProductSlug(item.slug, slug));

  const local = town.localStones.flatMap((stone) => {
    const product = find(stone.slug);
    return product ? [{ stone, product }] : [];
  });
  const localProducts = local.map((entry) => entry.product);
  const popular = POPULAR_PICKS.filter(
    (slug) => !town.localStones.some((stone) => stone.slug === slug),
  ).flatMap((slug) => {
    const product = find(slug);
    return product ? [product] : [];
  });
  const from = fromPriceKes(popular);
  // Same kind of town first (commuter towns next to commuter towns).
  const others = [
    ...towns.filter((t) => t !== town && t.delivery === town.delivery),
    ...towns.filter((t) => t.delivery !== town.delivery),
  ];


  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: town.title,
      description: town.description,
      url: absoluteUrl(path),
      publisher: { "@id": `${SITE_URL}/#organization` },
      about: {
        "@type": "City",
        name: town.name,
        containedInPlace: { "@type": "Country", name: "Kenya" },
      },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: [...localProducts, ...popular].map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: absoluteUrl(`/product/${product.slug}`),
          name: product.title,
        })),
      },
    },
    breadcrumbJsonLd([
      { name: "Delivery", path: DELIVERY_PATH },
      { name: town.name, path },
    ]),
  ];

  return (
    <main className="seo-hub-page bracelet-hub-page stockist-branch-page delivery-town-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bracelet-hub-hero">
        <StoreImage
          src={town.hero.src}
          alt={town.hero.alt}
          sizes="100vw"
          width={1600}
          height={900}
          eager
        />
        <div className="bracelet-hub-hero-shade" aria-hidden="true" />
        <div className="bracelet-hub-hero-copy">
          <p>{town.eyebrow}</p>
          <h1>{town.heading}</h1>
          <div>
            <span>{town.answer}</span>
            <a href="#bracelets">
              Shop the bracelets <b aria-hidden="true">→</b>
            </a>
          </div>
        </div>
      </section>

      <nav className="container stockist-crumbs" aria-label="Breadcrumb">
        <Link href={DELIVERY_PATH}>Delivery</Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page">{town.name}</span>
      </nav>

      <section className="container seo-hub-section stockist-about">
        <div>
          {town.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
          <dl className="stockist-facts">
            {town.delivery === "ride" ? (
              <>
                <div>
                  <dt>How it travels</dt>
                  <dd>By Bolt or Uber, straight to your door, like Nairobi</dd>
                </div>
                <div>
                  <dt>Cost</dt>
                  <dd>The ride fare, whichever is cheaper, confirmed on WhatsApp</dd>
                </div>
                <div>
                  <dt>Gift ready</dt>
                  <dd>Every order comes in a gift bag with a card</dd>
                </div>
              </>
            ) : (
              <>
                <div>
                  <dt>How it travels</dt>
                  <dd>By parcel courier from Nairobi, such as Easy Coach</dd>
                </div>
                <div>
                  <dt>Cost</dt>
                  <dd>Small orders usually {COURIER_COST}, confirmed on WhatsApp</dd>
                </div>
                <div>
                  <dt>Time</dt>
                  <dd>Usually about a day</dd>
                </div>
                <div>
                  <dt>Updates</dt>
                  <dd>The courier tells you when it leaves and when it arrives</dd>
                </div>
              </>
            )}
            <div>
              <dt>Pay</dt>
              <dd>M-Pesa or bank transfer, before it is sent</dd>
            </div>
          </dl>
          <div className="stockist-actions">
            <Link href="/bracelets" className="btn btn-primary">
              Shop stone bracelets
            </Link>
            <a
              href={townOrderUrl(town)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <FaWhatsapp size={16} /> Questions? WhatsApp us
            </a>
          </div>
        </div>
      </section>

      {local.length > 0 && (
        <>
          <section id="bracelets" className="container seo-hub-section">
            <div className="seo-hub-heading">
              <div>
                <p className="eyebrow">Close to home</p>
                <h2>{town.localHeading}</h2>
              </div>
              <p>{town.localIntro}</p>
            </div>
            <dl className="stockist-facts delivery-town-places">
              {local.map(({ stone, product }) => (
                <div key={stone.slug}>
                  <dt>
                    <Link href={`/product/${product.slug}`}>{stone.place}</Link>
                  </dt>
                  <dd>{stone.line}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="container catalogue-grid-section seo-hub-products bracelet-hub-products">
            <SeoProductGrid products={localProducts} />
          </section>
        </>
      )}

      <section
        id={local.length > 0 ? undefined : "bracelets"}
        className="container seo-hub-section delivery-town-gift"
      >
        <div className="seo-hub-heading">
          <div>
            <p className="eyebrow">A gift with a place in it</p>
            <h2>{town.gift.heading}</h2>
          </div>
          <p>{town.gift.line}</p>
        </div>
        <p>
          Buying for two, or the whole family? Design matching bracelets in
          the stones you choose, one for each wrist. Every order comes in a
          gift bag with a card, and your own words on the card are a small
          extra, confirmed on WhatsApp.
        </p>
      </section>
      <section className="container seo-hub-related">
        <p className="eyebrow">Gift ideas</p>
        <div>
          <Link href="/journal/christmas-gift-guide-a-stone-for-everyone">
            Christmas gift guide
          </Link>
          <Link href="/design-your-own">Design a matching set</Link>
          <Link href="/journal/matching-couple-bracelets-kenya">Matching couple bracelets</Link>
          <Link href="/journal/matching-dad-and-son-bracelets-kenya">Matching dad and son</Link>
          <Link href="/journal/send-gift-to-kenya">Sending a gift to Kenya</Link>
          <Link href="/journal/thinking-of-you-gift-kenya">A thinking-of-you gift</Link>
          <Link href="/gifts/valentines">Valentine&apos;s gifts</Link>
        </div>
      </section>

      {popular.length > 0 && (
        <>
          <section className="container seo-hub-section">
            <div className="seo-hub-heading">
              <div>
                <p className="eyebrow">Stone bracelets</p>
                <h2>Popular stone bracelets{from ? `, from ${from}` : ""}.</h2>
              </div>
              <p>
                Every bracelet is handmade in Kenya, made to your wrist and sent
                to {town.name}.
              </p>
            </div>
          </section>
          <section className="container catalogue-grid-section seo-hub-products bracelet-hub-products">
            <SeoProductGrid products={popular} />
          </section>
        </>
      )}

      <section className="container seo-hub-section">
        <div className="seo-hub-heading">
          <div>
            <p className="eyebrow">Elsewhere in Kenya</p>
            <h2>Not in {town.name}?</h2>
          </div>
          <p>We deliver anywhere in Kenya. Order on the website and we send it to you, or to someone you love.</p>
        </div>
        <div className="seo-hub-links">
          {others.map((other) => (
            <Link key={other.slug} href={townPath(other)}>
              <span>Delivery</span>
              <strong>Stone bracelets in {other.name}</strong>
              <p>{other.localHeading}</p>
              <i>See {other.name} →</i>
            </Link>
          ))}
          <Link href={DELIVERY_PATH}>
            <span>All of Kenya</span>
            <strong>How delivery works</strong>
            <p>Nairobi, nearby towns and the rest of Kenya.</p>
            <i>Delivery →</i>
          </Link>
        </div>
      </section>

      <section className="container seo-hub-related">
        <p className="eyebrow">Before you order</p>
        <div>
          <Link href="/stone-meanings">What each stone means</Link>
          <Link href="/stone-bracelet-prices-kenya">Stone bracelet prices in Kenya</Link>
          <Link href="/find-your-bracelet">Find your bracelet (quiz)</Link>
          <Link href="/journal/lava-stone-the-volcano-on-your-wrist">
            Our lava bracelets and their volcanoes
          </Link>
          <Link href="/order-stories">Real BWA orders</Link>
        </div>
      </section>

      <FaqSection items={town.faqs} title={`Delivery to ${town.name}, answered.`} />
    </main>
  );
}
