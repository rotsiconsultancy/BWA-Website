import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
  getPartner,
  partnerPath,
  partners,
  stockistAddress,
  stockistMapLink,
  stockistPath,
  stockistsFor,
  STOCKISTS_PATH,
} from "@/lib/commerce/stockists";

export const dynamicParams = false;

export function generateStaticParams() {
  return partners.map((partner) => ({ partner: partner.slug }));
}

type Props = { params: Promise<{ partner: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const partner = getPartner((await params).partner);
  if (!partner) return {};
  const path = partnerPath(partner.slug);
  const images = buildOgImages(partner.hero.src, partner.hero.alt);
  return {
    title: partner.title,
    description: partner.description,
    alternates: { canonical: path },
    openGraph: {
      title: partner.title,
      description: partner.description,
      url: absoluteUrl(path),
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images,
    },
  };
}

export default async function PartnerPage({ params }: Props) {
  const partner = getPartner((await params).partner);
  if (!partner) notFound();
  const path = partnerPath(partner.slug);
  const branches = stockistsFor(partner.slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: partner.title,
      description: partner.description,
      url: absoluteUrl(path),
      publisher: { "@id": `${SITE_URL}/#organization` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: branches.map((branch, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: absoluteUrl(stockistPath(branch)),
          name: `${branch.partner} ${branch.branch}`,
        })),
      },
    },
    breadcrumbJsonLd([
      { name: "Where to buy", path: STOCKISTS_PATH },
      { name: partner.name, path },
    ]),
  ];

  return (
    <main className="seo-hub-page bracelet-hub-page stockist-partner-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bracelet-hub-hero">
        <StoreImage
          src={partner.hero.src}
          alt={partner.hero.alt}
          sizes="100vw"
          width={1600}
          height={900}
          eager
        />
        <div className="bracelet-hub-hero-shade" aria-hidden="true" />
        <div className="bracelet-hub-hero-copy">
          <p>Stockist · {branches.length} branches</p>
          <h1>{partner.heading}</h1>
          <div>
            <span>
              {branches.map((b) => `${b.branch} (${b.neighbourhood})`).join(", ")}.
            </span>
            <Link href="#branches">
              Pick a branch <b aria-hidden="true">↓</b>
            </Link>
          </div>
        </div>
      </section>

      <nav className="container stockist-crumbs" aria-label="Breadcrumb">
        <Link href={STOCKISTS_PATH}>Where to buy</Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page">{partner.name}</span>
      </nav>

      <section className="container seo-hub-section stockist-about">
        <div>
          {partner.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section id="branches" className="container seo-hub-section">
        <div className="seo-hub-heading">
          <div>
            <p className="eyebrow">Branches</p>
            <h2>Where to find BWA at {partner.name}.</h2>
          </div>
          <p>Each branch has a BWA display you can try on.</p>
        </div>
        <div className="stockists-grid">
          {branches.map((branch) => (
            <article key={branch.slug} className="stockist-card">
              <p className="eyebrow">
                {branch.partner} · {branch.neighbourhood}
              </p>
              <h3>
                <Link href={stockistPath(branch)}>{branch.branch}</Link>
              </h3>
              <span className="stockist-badge is-display">
                BWA display · try them on
              </span>
              <p>{stockistAddress(branch)}</p>
              <div className="stockist-card-links">
                <Link href={stockistPath(branch)}>
                  Bracelets in {branch.neighbourhood} →
                </Link>
                <a
                  href={stockistMapLink(branch)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Directions →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FaqSection items={partner.faqs} title={`BWA at ${partner.name}, answered.`} />
    </main>
  );
}
