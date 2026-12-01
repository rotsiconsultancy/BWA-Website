import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FaqSection from "@/components/commerce/FaqSection";
import Money from "@/components/commerce/Money";
import SeoProductGrid from "@/components/commerce/SeoProductGrid";
import StoreImage from "@/components/commerce/StoreImage";
import { getStorefrontCatalogue } from "@/lib/commerce/catalogue-server";
import {
  getGiftOccasion,
  giftOccasions,
  giftPath,
  giftLabel,
  giftPicks,
  giftTitle,
  howItArrives,
} from "@/lib/commerce/gifts";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildOgImages,
  SITE_NAME,
} from "@/lib/commerce/seo";
import { getAllPosts } from "@/lib/journal/posts";

export const revalidate = 3600;

export function generateStaticParams() {
  return giftOccasions.map((occasion) => ({ occasion: occasion.slug }));
}

type Props = { params: Promise<{ occasion: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const occasion = getGiftOccasion((await params).occasion);
  if (!occasion) return {};
  const path = giftPath(occasion.slug);
  const title = `${giftTitle(occasion)} | ${SITE_NAME}`;
  const images = buildOgImages(occasion.hero.src, occasion.hero.alt);
  return {
    title,
    description: occasion.description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: occasion.description,
      url: absoluteUrl(path),
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: occasion.description,
      images: [images[0].url],
    },
  };
}

export default async function GiftOccasionPage({ params }: Props) {
  const occasion = getGiftOccasion((await params).occasion);
  if (!occasion) notFound();

  const catalogue = await getStorefrontCatalogue();
  const picks = giftPicks(occasion, catalogue);
  const path = giftPath(occasion.slug);
  const postsBySlug = new Map(getAllPosts().map((post) => [post.slug, post]));
  const guides = occasion.guides.flatMap((slug) => {
    const post = postsBySlug.get(slug);
    return post ? [post] : [];
  });

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: giftTitle(occasion),
      description: occasion.description,
      url: absoluteUrl(path),
      mainEntity: {
        "@type": "ItemList",
        itemListElement: picks.map(({ product }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: absoluteUrl(`/product/${product.slug}`),
          name: product.title,
        })),
      },
    },
    breadcrumbJsonLd([{ name: giftLabel(occasion), path }]),
  ];

  return (
    <main className="seo-hub-page bracelet-hub-page gift-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bracelet-hub-hero">
        <StoreImage
          src={occasion.hero.src}
          alt={occasion.hero.alt}
          sizes="100vw"
          width={1600}
          height={900}
          eager
        />
        <div className="bracelet-hub-hero-shade" aria-hidden="true" />
        <div className="bracelet-hub-hero-copy">
          <p>
            {occasion.year ? `${occasion.name} ${occasion.year}` : giftLabel(occasion)}{" "}
            · Handmade in Kenya
          </p>
          <h1>{occasion.heading}</h1>
          <div>
            <span>{occasion.answer}</span>
            <Link href="#picks">
              See the gifts <b aria-hidden="true">↓</b>
            </Link>
          </div>
        </div>
      </section>

      <section className="container seo-hub-section gift-intro">
        {occasion.intro.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </section>

      {picks.length > 0 && (
        <section id="picks" className="container seo-hub-section gift-picks">
          <div className="seo-hub-heading">
            <div>
              <p className="eyebrow">Gift guide</p>
              <h2>Which bracelet, for whom.</h2>
            </div>
            <p>
              Prices are per bracelet. Each stone&rsquo;s meaning is a
              tradition, not a promise.
            </p>
          </div>
          <div className="gift-table-wrap">
            <table className="gift-table">
              <thead>
                <tr>
                  <th scope="col">Bracelet</th>
                  <th scope="col">Best for</th>
                  <th scope="col">The stone</th>
                  <th scope="col">Price</th>
                </tr>
              </thead>
              <tbody>
                {picks.map(({ pick, product }) => (
                  <tr key={product.id}>
                    <th scope="row">
                      <Link href={`/product/${product.slug}`}>
                        {product.title}
                      </Link>
                    </th>
                    <td>{pick.bestFor}</td>
                    <td>{pick.tradition}</td>
                    <td>
                      <Money prices={product.prices} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="container catalogue-grid-section seo-hub-products bracelet-hub-products">
        <SeoProductGrid products={picks.map(({ product }) => product)} />
      </section>

      <section className="container seo-hub-section">
        <div className="seo-hub-links gift-sections">
          {occasion.sections.map((section) =>
            section.link ? (
              <Link key={section.title} href={section.link.href}>
                <span>{section.eyebrow}</span>
                <strong>{section.title}</strong>
                <p>{section.body}</p>
                <i>{section.link.label} →</i>
              </Link>
            ) : (
              <div key={section.title}>
                <span>{section.eyebrow}</span>
                <strong>{section.title}</strong>
                <p>{section.body}</p>
              </div>
            ),
          )}
        </div>
      </section>

      <section className="container seo-hub-section gift-arrives">
        <div className="seo-hub-heading">
          <div>
            <p className="eyebrow">How it arrives</p>
            <h2>Ready to give.</h2>
          </div>
          <p>{howItArrives}</p>
        </div>
        <div className="gift-photos">
          {occasion.photos.map((photo) => (
            <figure key={photo.src}>
              <StoreImage
                src={photo.src}
                alt={photo.alt}
                sizes="(max-width: 760px) 100vw, 50vw"
                width={900}
                height={1200}
              />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {guides.length > 0 && (
        <section className="container seo-hub-related">
          <p className="eyebrow">Read more</p>
          <div>
            {guides.map((post) => (
              <Link key={post.slug} href={`/journal/${post.slug}`}>
                {post.title}
              </Link>
            ))}
          </div>
        </section>
      )}

      <FaqSection
        items={occasion.faqs}
        title={`${giftLabel(occasion)}, answered.`}
      />
    </main>
  );
}
