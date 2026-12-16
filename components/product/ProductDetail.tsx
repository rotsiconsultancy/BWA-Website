"use client";
import Link from "next/link";
import {
  Gift,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useState } from "react";
import type { CommerceProduct } from "@/lib/commerce/types";
import { useCart } from "@/context/CartContext";
import { hubsForProduct } from "@/lib/commerce/seo-hubs";
import Money from "@/components/commerce/Money";
import { useCurrency } from "@/context/CurrencyContext";
import StoreImage from "@/components/commerce/StoreImage";
import FaqSection from "@/components/commerce/FaqSection";
import { shoppingFaqs } from "@/lib/commerce/faq";
import { trackMetaEvent } from "@/lib/marketing/meta-pixel";
import { productToGa4Item, trackGa4Event } from "@/lib/marketing/ga4";
import { useEffect, useRef } from "react";
import StockInterestForm from "@/components/product/StockInterestForm";
import { LOW_STOCK_LABEL, SOLD_OUT_LABEL } from "@/lib/commerce/stock-status";
import type { ProductStoneMeaning } from "@/lib/commerce/stone-meanings";
import { ORDER_WHATSAPP } from "@/lib/commerce/towns";

// Wrist sizes we make to order (owner, 2026-11-16: any size, about 30 minutes).
const WRIST_SIZES = [14, 15, 16, 17, 18, 19, 20, 21, 22];
// No stock numbers on the site (owner, 2026-12-04); a sensible cap per line.
const MAX_QUANTITY = 10;

export default function ProductDetail({
  product,
  related,
  storyHref,
  stoneMeaning,
  feelingPicks,
}: {
  product: CommerceProduct;
  related: CommerceProduct[];
  /** "#order-stories" when a story names this bracelet. */
  storyHref?: string;
  /** The stone's meaning, for stone bracelets (lib/commerce/stone-meanings.ts). */
  stoneMeaning?: ProductStoneMeaning | null;
  /** Other stones for the same feeling, e.g. "Courage & confidence". */
  feelingPicks?: { title: string; products: CommerceProduct[] } | null;
}) {
  const { addToCart, drawerOpen } = useCart();
  const { currency } = useCurrency();
  const [imageIndex, setImageIndex] = useState(0);
  const [variantId, setVariantId] = useState(
    product.variants.find((v) => v.available)?.id ?? "",
  );
  const [quantity, setQuantity] = useState(1);
  const [wristCm, setWristCm] = useState(0);
  const variant =
    product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const prices = {
    KES: product.prices.KES + (variant.priceAdjustments.KES ?? 0),
    USD:
      product.prices.USD === null || variant.priceAdjustments.USD === null
        ? null
        : product.prices.USD + variant.priceAdjustments.USD,
  };
  const discoveryHubs = hubsForProduct(product).slice(0, 3);
  const addCurrentToBag = () =>
    addToCart({
      productId: product.id,
      variantId: variant.id,
      slug: product.slug,
      title: product.title,
      subtitle: product.subtitle,
      image: product.images[0],
      unitPrices: prices,
      variantName: wristCm ? `Made to fit a ${wristCm} cm wrist` : variant.name,
      ...(wristCm ? { wristCm } : {}),
      quantity,
    });
  // Phones: a bottom bar keeps price, Add to bag and WhatsApp one tap away
  // whenever the main Add to bag row is off screen (2026-12-16: ad visitors
  // landed on the photo and left before reaching the button).
  const orderRowRef = useRef<HTMLDivElement | null>(null);
  const [orderRowInView, setOrderRowInView] = useState(false);
  useEffect(() => {
    const row = orderRowRef.current;
    if (!row || typeof IntersectionObserver === "undefined") return;
    const watch = new IntersectionObserver(
      ([entry]) => setOrderRowInView(entry.isIntersecting),
      { rootMargin: "0px 0px -80px 0px" },
    );
    watch.observe(row);
    return () => watch.disconnect();
  }, []);
  const askUrl = `https://wa.me/${ORDER_WHATSAPP}?text=${encodeURIComponent(
    `Hello BWA, I'm looking at the ${product.title}: https://beadsworldafrica.co.ke/product/${product.slug}`,
  )}`;
  const soldOut =
    product.stockStatus === "sold_out" ||
    !product.variants.some((v) => v.available);
  useEffect(() => {
    const price = prices[currency];
    if (price !== null)
      trackMetaEvent("ViewContent", {
        value: price,
        currency,
        content_ids: [product.id],
        content_type: "product_group",
        contents: [{ id: product.id, item_price: price }],
      });
  }, [currency, product.id, prices.KES, prices.USD]);
  const viewedProduct = useRef<string | null>(null);
  useEffect(() => {
    // Once per product; a currency auto-switch or size change is not a new view.
    if (viewedProduct.current === product.id) return;
    viewedProduct.current = product.id;
    const price = prices[currency];
    trackGa4Event("view_item", {
      currency,
      value: price ?? undefined,
      items: [
        productToGa4Item(product, currency, {
          item_id: variant?.id ?? product.id,
          item_variant: variant?.name,
          price: price ?? undefined,
        }),
      ],
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);
  return (
    <main className="product-page">
      {!soldOut && (
        <div
          className="product-buy-bar"
          data-shown={orderRowInView || drawerOpen ? "false" : "true"}
          aria-hidden={orderRowInView || drawerOpen}
        >
          <span className="product-buy-bar-price">
            <Money prices={prices} />
            {wristCm ? <small>{wristCm} cm wrist</small> : null}
          </span>
          <a
            className="product-buy-bar-ask"
            href={askUrl}
            target="_blank"
            rel="noopener"
            aria-label="Ask about this bracelet on WhatsApp"
            onClick={() =>
              trackGa4Event("product_bar_whatsapp", { product: product.slug })
            }
          >
            <FaWhatsapp size={18} /> Ask
          </a>
          <button
            type="button"
            className="btn btn-primary"
            disabled={!variant.available || prices[currency] === null}
            onClick={() => {
              trackGa4Event("product_bar_add", { product: product.slug });
              addCurrentToBag();
            }}
          >
            Add to bag
          </button>
        </div>
      )}
      <div className="container product-breadcrumb">
        <Link href="/bracelets">Collection</Link>
        <span>/</span>
        <span>{product.title}</span>
      </div>
      <section className="container product-layout">
        <div className="product-gallery">
          <div className="product-thumbnails">
            {product.images.map((image, index) => (
              <button
                key={image}
                onClick={() => setImageIndex(index)}
                className={imageIndex === index ? "is-active" : ""}
              >
                <StoreImage
                  src={image}
                  alt={`View ${index + 1} of ${product.title}`}
                  sizes="96px"
                  width={192}
                  height={192}
                />
              </button>
            ))}
          </div>
          <div className="product-main-image">
            <StoreImage
              src={product.images[imageIndex]}
              alt={`${product.title} natural stone bracelet`}
              sizes="(max-width: 900px) 100vw, 50vw"
              width={1200}
              height={1440}
              eager
            />
            <span>Zoom to inspect the stone</span>
          </div>
        </div>
        <aside className="product-buy-panel">
          <p className="eyebrow">{product.collection}</p>
          <h1>{product.title}</h1>
          <p className="product-descriptor">{product.descriptor}</p>
          <p className="product-price">
            <Money prices={prices} />
          </p>
          {soldOut ? (
            <p className="product-stock-note product-stock-note--out">
              {SOLD_OUT_LABEL}
            </p>
          ) : (
            product.stockStatus === "low" && (
              <p className="product-stock-note">{LOW_STOCK_LABEL}</p>
            )
          )}
          <p className="product-story">{product.story}</p>
          {stoneMeaning && (
            <a className="product-meaning-jump" href="#stone-meaning">
              What {stoneMeaning.name.toLowerCase()} means{" "}
              <span aria-hidden="true">↓</span>
            </a>
          )}
          {feelingPicks && (
            <nav className="product-feeling-picks" aria-label="Other stones">
              <p>Other stones for {feelingPicks.title.toLowerCase()}</p>
              <div>
                {feelingPicks.products.map((pick) => (
                  <Link
                    key={pick.id}
                    href={`/product/${pick.slug}`}
                    onClick={() =>
                      trackGa4Event("feeling_pick_click", {
                        from: product.slug,
                        to: pick.slug,
                      })
                    }
                  >
                    <StoreImage
                      src={pick.images[0]}
                      alt={pick.title}
                      sizes="72px"
                      width={144}
                      height={144}
                    />
                    <span>
                      <strong>{pick.title.split(" ").slice(0, 2).join(" ")}</strong>
                      <small>
                        <Money prices={pick.prices} />
                      </small>
                    </span>
                  </Link>
                ))}
              </div>
            </nav>
          )}
          <div className="product-rule" />
          {soldOut ? (
            <StockInterestForm
              productId={product.id}
              productTitle={product.title}
            />
          ) : (
          <>
          <fieldset>
            <legend>Choose your fit</legend>
            <div className="variant-list">
              {product.variants.map((item) => (
                <button
                  key={item.id}
                  disabled={!item.available}
                  onClick={() => setVariantId(item.id)}
                  className={variantId === item.id ? "is-selected" : ""}
                >
                  {item.name}
                  <small>{item.available ? "Available" : SOLD_OUT_LABEL}</small>
                </button>
              ))}
            </div>
            <label className="product-wrist">
              <span>
                <b>Made to your wrist.</b> Tell us your wrist size and we make
                this bracelet to fit before it leaves us.
              </span>
              <select
                value={wristCm}
                onChange={(event) => setWristCm(Number(event.target.value))}
                aria-label="Your wrist size"
              >
                <option value={0}>Standard size ({variant.name})</option>
                {WRIST_SIZES.map((cm) => (
                  <option key={cm} value={cm}>
                    My wrist is {cm} cm
                  </option>
                ))}
              </select>
              <small>
                Measure snugly around your wrist with a tape or a piece of
                string. Not sure? Choose the standard size, or ask us on
                WhatsApp.
              </small>
            </label>
          </fieldset>
          <div className="product-order-row" ref={orderRowRef}>
            <div className="product-quantity">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Reduce quantity"
              >
                <Minus size={16} />
              </button>
              <span>{quantity}</span>
              <button
                onClick={() =>
                  setQuantity(Math.min(MAX_QUANTITY, quantity + 1))
                }
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>
            <button
              className="btn btn-primary"
              disabled={!variant.available || prices[currency] === null}
              onClick={addCurrentToBag}
            >
              Add to bag
            </button>
          </div>
          </>
          )}
          <div className="product-assurances">
            <span>
              <ShieldCheck size={17} /> Handmade in Africa
            </span>
            <span>
              <Truck size={17} /> Delivery confirmed with you
            </span>
            <span>
              <Gift size={17} /> Comes in a gift bag with a card
            </span>
            <span>
              <Wrench size={17} /> Free restring within 7 days
            </span>
            <span>
              <FaWhatsapp size={17} />{" "}
              <a
                href={storyHref ?? "/order-stories"}
                onClick={() =>
                  trackGa4Event("order_stories_link_click", {
                    placement: storyHref ? "product_story_line" : "product_line",
                    product: product.slug,
                  })
                }
              >
                {storyHref
                  ? "See this bracelet in a real order"
                  : "See real BWA orders"}
              </a>
            </span>
            <span>
              <MapPin size={17} />{" "}
              <Link href="/stockists">Try it on at ManCave</Link>:{" "}
              <Link href="/stockists/mancave/mwanzi-market">Mwanzi</Link>,{" "}
              <Link href="/stockists/mancave/nairobi-street-kitchen">NSK</Link> or{" "}
              <Link href="/stockists/mancave/kitengela">Kitengela</Link>
            </span>
          </div>
        </aside>
      </section>
      <section
        className="product-editorial"
        id={stoneMeaning ? "stone-meaning" : undefined}
      >
        <div className="container product-editorial-grid">
          <div>
            <p className="eyebrow">
              {stoneMeaning
                ? `What ${stoneMeaning.name.toLowerCase()} means`
                : "The material story"}
            </p>
            <h2>
              {stoneMeaning
                ? stoneMeaning.headline
                : "Made to become part of your rhythm."}
            </h2>
          </div>
          <div>
            {stoneMeaning ? (
              <div className="product-meaning">
                {stoneMeaning.belief && (
                  <p>
                    <b>{stoneMeaning.belief.where},</b>{" "}
                    {stoneMeaning.belief.what}
                  </p>
                )}
                <p>Today, {stoneMeaning.today}</p>
                <p>
                  <b>How to wear it:</b> {stoneMeaning.wear}
                </p>
                <Link
                  href={stoneMeaning.path}
                  className="product-meaning-link"
                  onClick={() =>
                    trackGa4Event("stone_story_click", {
                      placement: "product_meaning",
                      stone: stoneMeaning.id,
                      product: product.slug,
                    })
                  }
                >
                  Read the full {stoneMeaning.name.toLowerCase()} story{" "}
                  <span aria-hidden="true">→</span>
                </Link>
                <small>{stoneMeaning.disclaimer}</small>
              </div>
            ) : (
              <p>{product.story}</p>
            )}
            <ul>
              {product.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      {discoveryHubs.length > 0 && (
        <section className="container product-discovery-links">
          <p className="eyebrow">Explore this bracelet further</p>
          <div>
            {discoveryHubs.map((hub) => (
              <Link key={hub.slug} href={`/bracelets/${hub.slug}`}>
                {hub.title.replace(" in Kenya", "")}
              </Link>
            ))}
          </div>
        </section>
      )}
      <FaqSection items={shoppingFaqs} />
      <section className="container product-related">
        <div className="product-related-head">
          <div>
            <p className="eyebrow">
              {soldOut ? "While you wait" : "Wear & stack"}
            </p>
            <h2>
              {soldOut
                ? "Wear one of these while you wait."
                : "Other ways to wear your story."}
            </h2>
          </div>
          <Link href="/bracelets">View the collection →</Link>
        </div>
        <div className="catalogue-grid catalogue-grid--three">
          {related.map((item) => (
            <Link
              key={item.id}
              href={`/product/${item.slug}`}
              className="catalogue-product-card"
            >
              <div className="catalogue-product-media">
                <StoreImage
                  src={item.images[0]}
                  alt={item.title}
                  sizes="(max-width: 760px) 50vw, 33vw"
                />
              </div>
              <div className="catalogue-product-copy">
                <p>{item.collection}</p>
                <h2>{item.title}</h2>
                <strong>
                  <Money prices={item.prices} />
                </strong>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
