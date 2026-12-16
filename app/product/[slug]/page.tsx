import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import ProductDetail from "@/components/product/ProductDetail";
import ProductReviews from "@/components/product/ProductReviews";
import ProductOrderStories from "@/components/stories/ProductOrderStories";
import { storiesForProduct } from "@/lib/commerce/order-stories";
import {
  getStorefrontCatalogue,
  getStorefrontProduct,
} from "@/lib/commerce/catalogue-server";
import type { CommerceProduct } from "@/lib/commerce/types";
import { PRODUCT_REDIRECTS } from "@/lib/commerce/product-redirects";
import {
  feelingPicksForProduct,
  productStoneMeaning,
} from "@/lib/commerce/stone-meanings";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildOgImages,
  SITE_NAME,
  SITE_URL,
} from "@/lib/commerce/seo";

type Props = { params: Promise<{ slug: string }> };

/** Shared stones count most, then colours, then style. */
function similarity(a: CommerceProduct, b: CommerceProduct) {
  const shared = (x: string[], y: string[]) =>
    x.filter((value) => y.includes(value)).length;
  return (
    shared(a.stone_type, b.stone_type) * 4 +
    shared(a.color_palette, b.color_palette) * 2 +
    shared(a.style_tags, b.style_tags) +
    (b.prices.KES >= 1500 ? 0.5 : 0)
  );
}
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getStorefrontProduct((await params).slug);
  if (!product) return {};

  const title =
    product.seoTitle || `${product.title} — ${product.subtitle} | ${SITE_NAME}`;
  const description =
    product.seoDescription ||
    product.descriptor ||
    product.story ||
    `Shop ${product.title}, a ${product.subtitle.toLowerCase()} natural stone bracelet by Beads World Africa.`;
  const canonicalUrl = absoluteUrl(`/product/${product.slug}`);
  const ogImages = buildOgImages(
    product.images[0],
    `${product.title} natural stone bracelet by Beads World Africa`,
  );

  return {
    title,
    description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImages[0].url],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getStorefrontProduct(slug);
  if (!product) {
    // Renamed product: send old links on, permanently (308).
    const moved = PRODUCT_REDIRECTS[slug];
    if (moved) permanentRedirect(`/product/${moved}`);
    notFound();
  }
  const catalogue = await getStorefrontCatalogue();
  const others = catalogue.filter((item) => item.id !== product.id);
  const stories = storiesForProduct(product.slug);
  const stoneMeaning = productStoneMeaning(product.slug);
  const feelingPicks = feelingPicksForProduct(product.slug, others);
  const soldOut = !product.variants.some((v) => v.available);
  // Sold out: offer the closest available stones instead (owner, 2026-12-04).
  const related = soldOut
    ? others
        .filter((item) => item.variants.some((v) => v.available))
        .map((item) => ({ item, score: similarity(product, item) }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .map(({ item }) => item)
    : others.slice(0, 3);

  // Shared by both offers. No shippingDetails: delivery is the Uber/Bolt fare
  // in Nairobi and quoted on WhatsApp elsewhere, so there is no fixed rate to
  // state; shipping is set in Merchant Center instead.
  const offerExtras = {
    itemCondition: "https://schema.org/NewCondition",
    url: absoluteUrl(`/product/${product.slug}`),
    seller: { "@id": `${SITE_URL}/#organization` },
    hasMerchantReturnPolicy: {
      "@type": "MerchantReturnPolicy",
      applicableCountry: "KE",
      returnPolicyCategory:
        "https://schema.org/MerchantReturnFiniteReturnWindow",
      merchantReturnDays: 7,
      refundType: "https://schema.org/ExchangeRefund",
      returnFees: "https://schema.org/ReturnShippingFees",
      returnMethod: "https://schema.org/ReturnByMail",
      merchantReturnLink: absoluteUrl("/returns"),
    },
  };
  const schemaAvailability = product.variants.some((v) => v.available)
    ? product.stockStatus === "low"
      ? "https://schema.org/LimitedAvailability"
      : "https://schema.org/InStock"
    : "https://schema.org/OutOfStock";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.story || product.descriptor,
    image: product.images.map((img) => absoluteUrl(img)),
    sku: product.variants[0]?.sku || product.slug,
    brand: { "@type": "Brand", name: SITE_NAME },
    category: "Bracelets",
    material: product.stone_type.map((s) => s.replaceAll("_", " ")).join(", "),
    color: product.color_palette.map((c) => c.replaceAll("_", " ")).join(", "),
    offers: [
      {
        "@type": "Offer",
        priceCurrency: "KES",
        price: product.prices.KES,
        availability: schemaAvailability,
        ...offerExtras,
      },
      ...(product.prices.USD !== null
        ? [
            {
              "@type": "Offer",
              priceCurrency: "USD",
              price: product.prices.USD,
              availability: schemaAvailability,
              ...offerExtras,
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            jsonLd,
            breadcrumbJsonLd([
              { name: "Bracelets", path: "/bracelets" },
              { name: product.title, path: `/product/${product.slug}` },
            ]),
          ]),
        }}
      />
      <ProductDetail
        product={product}
        related={related}
        storyHref={stories.length ? "#order-stories" : undefined}
        stoneMeaning={stoneMeaning}
        feelingPicks={feelingPicks}
      />
      <ProductOrderStories stories={stories} catalogue={catalogue} />
      <ProductReviews productId={product.id} />
    </>
  );
}
