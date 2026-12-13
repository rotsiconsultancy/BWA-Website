import type { Metadata } from "next";
import Link from "next/link";
import TrackedLink from "@/components/marketing/TrackedLink";
import FeaturedStory from "@/components/stories/FeaturedStory";
import PackedStory from "@/components/stories/PackedStory";
import StoryCarousel from "@/components/stories/StoryCarousel";
import StoryViewTracker from "@/components/stories/StoryViewTracker";
import { getStorefrontCatalogue } from "@/lib/commerce/catalogue-server";
import {
  ORDER_STORIES_PATH,
  sortedOrderStories,
} from "@/lib/commerce/order-stories";
import { BWA_WHATSAPP } from "@/lib/commerce/qr-welcome";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildOgImages,
  SITE_NAME,
} from "@/lib/commerce/seo";

export const revalidate = 3600;

// The title carries "Reviews" for people searching "Beads World Africa
// reviews"; the page itself speaks as order stories. No Review or
// AggregateRating markup here: these are stories we chose, not ratings.
const TITLE = "Beads World Africa Reviews: Real Orders and Client Messages";
const DESCRIPTION =
  "Real BWA orders, packed in Nairobi and sent across Kenya, with what clients told us on WhatsApp. Stone bracelets, gift bags and all.";

const WHATSAPP_URL = `https://wa.me/${BWA_WHATSAPP}?text=${encodeURIComponent(
  "Hello BWA, I saw the order stories and would like to order a bracelet.",
)}`;

export function generateMetadata(): Metadata {
  const stories = sortedOrderStories();
  const cover = stories[0]?.photos[0];
  const images = buildOgImages(cover?.src, cover?.alt);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: ORDER_STORIES_PATH },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: absoluteUrl(ORDER_STORIES_PATH),
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
      images: [images[0].url],
    },
  };
}

export default async function OrderStoriesPage() {
  const stories = sortedOrderStories();
  const catalogue = await getStorefrontCatalogue();

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: TITLE,
      description: DESCRIPTION,
      url: absoluteUrl(ORDER_STORIES_PATH),
      dateModified: stories[0]?.date,
      primaryImageOfPage: stories[0]?.photos[0]
        ? absoluteUrl(stories[0].photos[0].src)
        : undefined,
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: absoluteUrl("/") },
    },
    breadcrumbJsonLd([{ name: "Order stories", path: ORDER_STORIES_PATH }]),
  ];

  const featured = stories.filter((story) => story.kind === "client");
  const packed = stories.filter((story) => story.kind === "packed");

  return (
    <main className="order-stories-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StoryViewTracker placement="order_stories_page" />

      <header className="stories-hero">
        <div className="container">
          <p className="story-eyebrow">Order stories</p>
          <h1>Just a few of the kind words we remembered to save.</h1>
          <p>
            Real orders, real messages. Every bracelet here was strung by hand
            and packed in Nairobi with a card in the bag.
          </p>
        </div>
      </header>

      <section
        className="container stories-featured"
        aria-label="Client stories"
      >
        <StoryCarousel label="Client stories">
          {featured.map((story, index) => (
            <FeaturedStory
              key={story.slug}
              story={story}
              catalogue={catalogue}
              placement="order_stories_page"
              eager={index === 0}
            />
          ))}
        </StoryCarousel>
      </section>

      {packed.length > 0 && (
        <section
          className="container stories-packed"
          aria-labelledby="packed-title"
        >
          <h2 id="packed-title" className="story-eyebrow story-eyebrow--dark">
            From the packing table
          </h2>
          <StoryCarousel label="From the packing table" variant="row">
            {packed.map((story) => (
              <PackedStory
                key={story.slug}
                story={story}
                catalogue={catalogue}
              />
            ))}
          </StoryCarousel>
        </section>
      )}

      <section className="stories-close">
        <div className="container">
          <p className="story-eyebrow">Yours could be next</p>
          <h2>Finish your look.</h2>
          <p>
            Pick a bracelet online, or tell us on WhatsApp what you have in
            mind. Every order goes out in a gift bag with a card.
          </p>
          <div className="stories-close-row">
            <Link className="loved-button" href="/bracelets">
              See the bracelets <span aria-hidden="true">→</span>
            </Link>
            <TrackedLink
              href={WHATSAPP_URL}
              event="whatsapp_click"
              params={{ placement: "order_stories_page" }}
              className="loved-button loved-button--outline"
            >
              Order on WhatsApp
            </TrackedLink>
            <p className="stories-close-note">
              We share a client&rsquo;s words only with their OK, with their
              first name at most.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
