import TrackedLink from "@/components/marketing/TrackedLink";
import StoryImage from "@/components/stories/StoryImage";
import {
  formatStoryDate,
  storyBraceletProduct,
  type OrderStory,
} from "@/lib/commerce/order-stories";
import { stoneMeaningPath } from "@/lib/commerce/stone-meanings";
import type { CommerceProduct } from "@/lib/commerce/types";

// One order story. Used on /order-stories and, compact, on product pages.
export default function OrderStoryCard({
  story,
  catalogue,
  placement,
  compact = false,
  headingLevel = "h2",
}: {
  story: OrderStory;
  catalogue: CommerceProduct[];
  placement: string;
  compact?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const [lead, ...rest] = story.photos;
  const who = [story.firstName, story.town].filter(Boolean).join(", ");
  const meta = [formatStoryDate(story.date), ...story.context];

  return (
    <article
      id={compact ? undefined : story.slug}
      className={`order-story order-story--${story.kind}${compact ? " order-story--compact" : ""}`}
      data-order-story={story.slug}
    >
      <div className="order-story-photos">
        {lead && (
          <StoryImage
            photo={lead}
            sizes={
              compact
                ? "(min-width: 900px) 280px, 90vw"
                : "(min-width: 900px) 420px, 92vw"
            }
            className="order-story-lead"
          />
        )}
        {!compact && rest.length > 0 && (
          <div className="order-story-thumbs">
            {rest.map((photo) => (
              <StoryImage key={photo.src} photo={photo} sizes="160px" />
            ))}
          </div>
        )}
      </div>

      <div className="order-story-copy">
        <p className="order-story-meta">
          {story.kind === "packed" && (
            <span className="order-story-tag">From the packing table</span>
          )}
          {meta.join(" · ")}
        </p>
        <Heading className="order-story-headline">
          {story.kind === "client" ? (
            <q>{story.headline.replace(/\.$/, "")}</q>
          ) : (
            story.headline
          )}
        </Heading>
        {story.headlineTranslation && (
          <p className="order-story-translation">{story.headlineTranslation}</p>
        )}
        {story.body.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="order-story-body">
            {paragraph}
          </p>
        ))}

        {story.message && (
          <figure className="order-story-message">
            <div className="order-story-phone">
              <StoryImage
                photo={story.message.screenshot}
                sizes="(min-width: 900px) 300px, 80vw"
              />
            </div>
            <figcaption>
              <span className="order-story-message-label">
                What they told us on {story.message.via}
              </span>
              <blockquote>
                {story.message.lines.map((line) => (
                  <p key={line.text}>
                    {line.text}
                    {line.translation && <small> ({line.translation})</small>}
                  </p>
                ))}
              </blockquote>
              <span className="order-story-who">
                {who ? `${who} · ` : ""}Verified BWA order
                {story.thankYouCode ? " · received a thank-you code" : ""}
              </span>
            </figcaption>
          </figure>
        )}

        <ul className="order-story-bracelets" aria-label="In this order">
          {story.bracelets.map((bracelet) => {
            const product = storyBraceletProduct(bracelet, catalogue);
            const href = product
              ? `/product/${product.slug}`
              : bracelet.stoneId
                ? stoneMeaningPath(bracelet.stoneId)
                : undefined;
            return (
              <li key={bracelet.label}>
                {href ? (
                  <TrackedLink
                    href={href}
                    event="order_story_bracelet_click"
                    params={{
                      story: story.slug,
                      placement,
                      target: product
                        ? product.slug
                        : `stone:${bracelet.stoneId}`,
                    }}
                  >
                    {product ? product.title : bracelet.label}
                    <span aria-hidden="true"> →</span>
                  </TrackedLink>
                ) : (
                  <span>{bracelet.label}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </article>
  );
}
