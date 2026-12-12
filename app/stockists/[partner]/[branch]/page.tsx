import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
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
  getPartner,
  getStockist,
  getStockistPage,
  partnerPath,
  stockistAddress,
  stockistCheckUrl,
  stockistMapLink,
  stockistPath,
  stockists,
  STOCKISTS_PATH,
} from "@/lib/commerce/stockists";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return stockists.map((s) => ({ partner: s.partnerSlug, branch: s.slug }));
}

type Props = { params: Promise<{ partner: string; branch: string }> };

async function load(params: Props["params"]) {
  const { partner, branch } = await params;
  const stockist = getStockist(partner, branch);
  const page = stockist && getStockistPage(stockist);
  return stockist && page ? { stockist, page } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await load(params);
  if (!found) return {};
  const { stockist, page } = found;
  const path = stockistPath(stockist);
  const images = buildOgImages(
    page.displayPhoto?.src ?? page.hero.src,
    page.displayPhoto?.alt ?? page.hero.alt,
  );
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: path },
    openGraph: {
      title: page.title,
      description: page.description,
      url: absoluteUrl(path),
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [images[0].url],
    },
  };
}

export default async function StockistBranchPage({ params }: Props) {
  const found = await load(params);
  if (!found) notFound();
  const { stockist, page } = found;
  const partner = getPartner(stockist.partnerSlug);
  const path = stockistPath(stockist);
  const catalogue = await getStorefrontCatalogue();
  const picks = page.picks.flatMap((slug) => {
    const product = catalogue.find((item) => isProductSlug(item.slug, slug));
    return product ? [product] : [];
  });
  const from = fromPriceKes(picks);
  const others = stockists.filter((s) => s !== stockist);

  const store = {
    "@type": "Store",
    "@id": `${absoluteUrl(path)}#store`,
    name: `${stockist.partner} ${stockist.branch}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: [stockist.location, stockist.road].filter(Boolean).join(", "),
      addressLocality: stockist.neighbourhood,
      addressRegion: stockist.area,
      addressCountry: "KE",
    },
    hasMap: stockistMapLink(stockist),
  };
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: page.title,
      description: page.description,
      url: absoluteUrl(path),
      about: store,
      publisher: { "@id": `${SITE_URL}/#organization` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: picks.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: absoluteUrl(`/product/${product.slug}`),
          name: product.title,
        })),
      },
    },
    breadcrumbJsonLd([
      { name: "Where to buy", path: STOCKISTS_PATH },
      { name: stockist.partner, path: partnerPath(stockist.partnerSlug) },
      { name: stockist.branch, path },
    ]),
  ];

  return (
    <main className="seo-hub-page bracelet-hub-page stockist-branch-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bracelet-hub-hero">
        <StoreImage
          src={page.hero.src}
          alt={page.hero.alt}
          sizes="100vw"
          width={1600}
          height={900}
          eager
        />
        <div className="bracelet-hub-hero-shade" aria-hidden="true" />
        <div className="bracelet-hub-hero-copy">
          <p>{page.eyebrow}</p>
          <h1>{page.heading}</h1>
          <div>
            <span>{page.answer}</span>
            <a
              href={stockistMapLink(stockist)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions <b aria-hidden="true">→</b>
            </a>
          </div>
        </div>
      </section>

      <nav className="container stockist-crumbs" aria-label="Breadcrumb">
        <Link href={STOCKISTS_PATH}>Where to buy</Link>
        <span aria-hidden="true">›</span>
        <Link href={partnerPath(stockist.partnerSlug)}>{stockist.partner}</Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page">{stockist.branch}</span>
      </nav>

      <section
        className={`container seo-hub-section stockist-about${page.displayPhoto ? " has-photo" : ""}`}
      >
        <div>
          {page.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
          <dl className="stockist-facts">
            {page.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="stockist-actions">
            <a
              href={stockistMapLink(stockist)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <MapPin size={16} aria-hidden="true" /> Directions to{" "}
              {stockist.partner} {stockist.branch}
            </a>
            <a
              href={stockistCheckUrl(stockist)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <FaWhatsapp size={16} /> Check a bracelet is on the display
            </a>
          </div>
        </div>
        {page.displayPhoto && (
          <figure className="stockist-display-photo">
            <StoreImage
              src={page.displayPhoto.src}
              alt={page.displayPhoto.alt}
              sizes="(max-width: 760px) 100vw, 40vw"
              width={900}
              height={1200}
            />
            {page.displayPhoto.caption && (
              <figcaption>{page.displayPhoto.caption}</figcaption>
            )}
          </figure>
        )}
      </section>

      {picks.length > 0 && (
        <>
          <section className="container seo-hub-section">
            <div className="seo-hub-heading">
              <div>
                <p className="eyebrow">Stone bracelets</p>
                <h2>Popular stone bracelets{from ? `, from ${from}` : ""}.</h2>
              </div>
              <p>
                Displays change as pieces sell. Every bracelet here can also be
                ordered online, made to your wrist and delivered to{" "}
                {stockist.neighbourhood}.
              </p>
            </div>
          </section>
          <section className="container catalogue-grid-section seo-hub-products bracelet-hub-products">
            <SeoProductGrid products={picks} />
          </section>
        </>
      )}

      <section className="container seo-hub-section">
        <div className="seo-hub-heading">
          <div>
            <p className="eyebrow">More places to try BWA</p>
            <h2>Not near {stockist.neighbourhood}?</h2>
          </div>
          <p>
            {partner
              ? `Every ${partner.name} branch has a BWA display.`
              : "Other BWA displays."}
          </p>
        </div>
        <div className="seo-hub-links">
          {others.map((other) => (
            <Link key={other.slug} href={stockistPath(other)}>
              <span>{other.partner}</span>
              <strong>
                Bracelets in {other.neighbourhood}: {other.branch}
              </strong>
              <p>{stockistAddress(other)}</p>
              <i>See this branch →</i>
            </Link>
          ))}
          <Link href="/bracelets">
            <span>Online</span>
            <strong>Order anywhere in Kenya</strong>
            <p>Made to your wrist and delivered. Pay by M-Pesa or bank transfer.</p>
            <i>Shop all bracelets →</i>
          </Link>
        </div>
      </section>

      <section className="container seo-hub-related">
        <p className="eyebrow">Before you go</p>
        <div>
          <Link href="/stone-meanings">What each stone means</Link>
          <Link href="/stone-bracelet-prices-kenya">Stone bracelet prices in Kenya</Link>
          <Link href="/bracelets/mens-stone-bracelets">Men&apos;s stone bracelets</Link>
          <Link href="/find-your-bracelet">Find your bracelet (quiz)</Link>
          <Link href="/order-stories">Real BWA orders</Link>
        </div>
      </section>

      <FaqSection
        items={page.faqs}
        title={`BWA in ${stockist.neighbourhood}, answered.`}
      />
    </main>
  );
}
