import type { Metadata } from "next";
import Link from "next/link";
import FaqSection from "@/components/commerce/FaqSection";
import { getStorefrontCatalogue } from "@/lib/commerce/catalogue-server";
import {
  buildPriceList,
  kes,
  PRICE_LIST_PATH,
  priceListFaqs,
  priceListMonth,
} from "@/lib/commerce/price-list";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  SITE_NAME,
} from "@/lib/commerce/seo";

export const revalidate = 3600;

const description =
  "Every BWA stone bracelet and its price in Kenya: tiger's eye, lava stone, bloodstone, lapis lazuli, rhodonite and more. Chip bracelets from KES 300, round natural stone from KES 1,500. Handmade in Kenya.";

export async function generateMetadata(): Promise<Metadata> {
  const title = `Stone Bracelet Prices in Kenya (${priceListMonth()}) | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: PRICE_LIST_PATH },
    openGraph: {
      title,
      description,
      url: absoluteUrl(PRICE_LIST_PATH),
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
    },
  };
}

export default async function StoneBraceletPricesPage() {
  const month = priceListMonth();
  const catalogue = await getStorefrontCatalogue();
  const { stones, moreStones, other } = buildPriceList(catalogue);
  const stoneProducts = [...stones.flatMap((row) => row.products), ...moreStones];
  const all = [...stoneProducts, ...other];
  const lowest = stoneProducts.length
    ? Math.min(...stoneProducts.map((p) => p.prices.KES))
    : 0;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `Stone bracelet prices in Kenya (${month})`,
      url: absoluteUrl(PRICE_LIST_PATH),
      itemListElement: all.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          name: product.title,
          url: absoluteUrl(`/product/${product.slug}`),
          offers: {
            "@type": "Offer",
            price: product.prices.KES,
            priceCurrency: "KES",
            availability: "https://schema.org/InStock",
          },
        },
      })),
    },
    breadcrumbJsonLd([
      { name: "Stone bracelet prices", path: PRICE_LIST_PATH },
    ]),
  ];

  return (
    <main className="legal-page price-list-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="legal-container price-list-container">
        <header className="legal-header">
          <p className="legal-eyebrow">Price list · Updated {month}</p>
          <h1>Stone Bracelet Prices in Kenya ({month})</h1>
          <p className="legal-updated">
            Every bracelet we make, with its stone and its price.
          </p>
        </header>

        <section className="legal-section">
          <p className="legal-lead">
            Our natural stone bracelets cost from {kes(lowest)} for a stone
            chip bracelet to {kes(1800)} for lapis lazuli. Most round natural stone
            bracelets are {kes(1500)}. Every one is handmade in Kenya, made to
            your wrist and delivered in a gift bag with a card.
          </p>
        </section>

        <section className="legal-section">
          <h2>Prices by stone</h2>
          <div className="gift-table-wrap">
            <table className="gift-table">
              <thead>
                <tr>
                  <th scope="col">Stone</th>
                  <th scope="col">Bracelets</th>
                  <th scope="col">Price</th>
                </tr>
              </thead>
              <tbody>
                {stones.map((row) => (
                  <tr key={row.stone}>
                    <th scope="row">
                      <Link href={row.stonePath}>{row.stone}</Link>
                    </th>
                    <td>
                      {row.products.map((product, index) => (
                        <span key={product.id}>
                          {index > 0 && ", "}
                          <Link href={`/product/${product.slug}`}>
                            {product.title.replace(/ Bracelet$/, "")}
                          </Link>{" "}
                          ({kes(product.prices.KES)})
                        </span>
                      ))}
                    </td>
                    <td>
                      {row.from === row.to
                        ? kes(row.from)
                        : `${kes(row.from)} to ${kes(row.to)}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {moreStones.length > 0 && (
          <section className="legal-section">
            <h2>More natural stones</h2>
            <div className="gift-table-wrap">
              <table className="gift-table">
                <thead>
                  <tr>
                    <th scope="col">Bracelet</th>
                    <th scope="col">What it is</th>
                    <th scope="col">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {moreStones.map((product) => (
                    <tr key={product.id}>
                      <th scope="row">
                        <Link href={`/product/${product.slug}`}>
                          {product.title}
                        </Link>
                      </th>
                      <td>{product.subtitle}</td>
                      <td>{kes(product.prices.KES)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {other.length > 0 && (
          <section className="legal-section">
            <h2>Other bracelets</h2>
            <p>
              Mixed designs and other materials (glass, shell, wood, marble), priced from{" "}
              {kes(Math.min(...other.map((p) => p.prices.KES)))}.
            </p>
            <div className="gift-table-wrap">
              <table className="gift-table">
                <thead>
                  <tr>
                    <th scope="col">Bracelet</th>
                    <th scope="col">What it is</th>
                    <th scope="col">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {other.map((product) => (
                    <tr key={product.id}>
                      <th scope="row">
                        <Link href={`/product/${product.slug}`}>
                          {product.title}
                        </Link>
                      </th>
                      <td>{product.subtitle}</td>
                      <td>{kes(product.prices.KES)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <section className="legal-section">
          <h2>What the price includes</h2>
          <ul>
            <li>The bracelet, strung by hand and made to your wrist.</li>
            <li>A complimentary gift bag with a card.</li>
            <li>
              An exchange within 7 days of delivery if the fit is wrong (see
              our <Link href="/returns">exchange policy</Link>).
            </li>
          </ul>
          <p>
            Delivery is confirmed on WhatsApp when you order. Want something
            of your own? <Link href="/design-your-own">Design your own</Link>{" "}
            for the listed price plus KES 100 to 500. Buying for a team?{" "}
            <Link href="/corporate-gifts">Corporate gifts</Link> are quoted
            per order.
          </p>
          <p>
            Prices on this page come straight from our shop, so they are always
            the current prices. Shopping for a gift? See our{" "}
            <Link href="/gifts/valentines">Valentine&apos;s gift guide</Link>.
          </p>
        </section>
      </div>

      <FaqSection items={priceListFaqs} title="Prices, answered." />
    </main>
  );
}
