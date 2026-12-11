import type { Metadata } from "next";
import Link from "next/link";
import TrackedLink from "@/components/marketing/TrackedLink";
import OrderStoryCard from "@/components/stories/OrderStoryCard";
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
  const clientCount = stories.filter((story) => story.kind === "client").length;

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

  return (
    <main className="order-stories-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StoryViewTracker placement="order_stories_page" />

      <header className="order-stories-hero">
        <div className="container">
          <p className="eyebrow">Order stories · Beads World Africa reviews</p>
          <h1>Just a few of the kind words we remembered to save.</h1>
          <p className="order-stories-lede">
            Real orders, real messages. Every bracelet here was strung by hand
            and packed in Nairobi with a card in the bag.
          </p>
          <p className="order-stories-count">
            {clientCount} client {clientCount === 1 ? "message" : "messages"} ·{" "}
            {stories.length - clientCount} from the packing table · newest first
          </p>
        </div>
      </header>

      <section
        className="container order-stories-list"
        aria-label="Order stories"
      >
        {stories.map((story) => (
          <OrderStoryCard
            key={story.slug}
            story={story}
            catalogue={catalogue}
            placement="order_stories_page"
          />
        ))}
      </section>

      <section className="order-stories-close">
        <div className="container">
          <p className="eyebrow">Yours could be next</p>
          <h2>Finish your look.</h2>
          <p>
            Pick a bracelet online, or tell us on WhatsApp what you have in
            mind. Every order goes out in a gift bag with a card.
          </p>
          <div className="order-stories-actions">
            <Link className="btn btn-light" href="/bracelets">
              See the bracelets <span>→</span>
            </Link>
            <TrackedLink
              href={WHATSAPP_URL}
              event="whatsapp_click"
              params={{ placement: "order_stories_page" }}
              className="btn btn-outline-light"
            >
              Order on WhatsApp
            </TrackedLink>
          </div>
          <p className="order-stories-note">
            We share a client&rsquo;s words only with their OK, with their first
            name at most. Stone meanings on this site are traditions, not
            promises.
          </p>
        </div>
      </section>
    </main>
  );
}
