import TrackedLink from "@/components/marketing/TrackedLink";
import {
  ORDER_STORIES_PATH,
  orderStoryHref,
  sortedOrderStories,
} from "@/lib/commerce/order-stories";

export default function SocialProof() {
  const latest = sortedOrderStories().find((story) => story.kind === "client");
  return (
    <section className="proof">
      <div className="container proof-grid">
        <div>
          <p className="eyebrow">Real people. Real stories.</p>
          <h2>Loved by many.</h2>
          <p className="quote">
            “The quality is incredible and the story behind it makes it even
            more special. I get compliments every time I wear it.”
          </p>
          <p className="reviewer">— James K.</p>
          <div className="stars">★★★★★</div>
          {latest && (
            <div className="proof-story">
              <span className="proof-story-label">
                Latest from our clients&rsquo; WhatsApp
              </span>
              <p className="proof-story-quote">
                &ldquo;{latest.headline.replace(/\.$/, "")}&rdquo;
                {latest.headlineTranslation && (
                  <small>{latest.headlineTranslation}</small>
                )}
              </p>
              <TrackedLink
                href={orderStoryHref(latest)}
                event="order_stories_link_click"
                params={{ placement: "home_proof" }}
                className="proof-stories-link"
              >
                Read the order stories →
              </TrackedLink>
            </div>
          )}
          {!latest && (
            <TrackedLink
              href={ORDER_STORIES_PATH}
              event="order_stories_link_click"
              params={{ placement: "home_proof" }}
              className="proof-stories-link"
            >
              Read the order stories →
            </TrackedLink>
          )}
        </div>
        <div>
          <div className="proof-gallery">
            {/* BWA's own photos: the 2026-10-27 shoot and real orders packed on 2026-11-27. */}
            <div>
              <img
                src="/images/proof/proof-two-wrists.webp"
                alt="Two wrists wearing BWA black lava and white speckled bracelets"
                width={800}
                height={800}
                loading="lazy"
              />
            </div>
            <div>
              <img
                src="/images/proof/proof-lapis-tigers-eye-order.webp"
                alt="A BWA order: lapis lazuli and tiger's eye bracelets with the BWA card and gift bag"
                width={800}
                height={800}
                loading="lazy"
              />
            </div>
            <div>
              <img
                src="/images/proof/proof-obsidian-wood-order.webp"
                alt="A BWA order: snowflake obsidian and wood bracelets with the BWA card"
                width={800}
                height={800}
                loading="lazy"
              />
            </div>
          </div>
          <p style={{ fontSize: "11px", margin: "12px 0 0", opacity: 0.72 }}>
            4.9/5 from verified customers
          </p>
        </div>
      </div>
    </section>
  );
}
