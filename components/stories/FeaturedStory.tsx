import TrackedLink from "@/components/marketing/TrackedLink";
import StoryMedia from "@/components/stories/StoryMedia";
import {
  formatStoryDate,
  storyBraceletProduct,
  type OrderStory,
} from "@/lib/commerce/order-stories";
import { stoneMeaningPath } from "@/lib/commerce/stone-meanings";
import type { CommerceProduct } from "@/lib/commerce/types";

// A client story: big quote, story, bracelet buttons, photo + screenshot.
export default function FeaturedStory({
  story,
  catalogue,
  placement,
  headingLevel = "h2",
  eager = false,
}: {
  story: OrderStory;
  catalogue: CommerceProduct[];
  placement: string;
  headingLevel?: "h2" | "h3";
  eager?: boolean;
}) {
  const Heading = headingLevel;
  const meta = [formatStoryDate(story.date), ...story.context];
  if (story.firstName || story.town)
    meta.push([story.firstName, story.town].filter(Boolean).join(", "));

  return (
    <article
      id={story.slug}
      className="featured-story"
      data-order-story={story.slug}
    >
      <div className="featured-story-copy">
        <Heading className="featured-story-quote">
          {story.kind === "client" ? (
            <>&ldquo;{story.headline}&rdquo;</>
          ) : (
            story.headline
          )}
        </Heading>
        {story.headlineTranslation && (
          <p className="featured-story-translation">
            {story.headlineTranslation}
          </p>
        )}
        <span className="featured-story-rule" aria-hidden="true" />
        <p className="featured-story-meta">{meta.join(" · ")}</p>
        {story.body.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="featured-story-body">
            {paragraph}
          </p>
        ))}
        {story.message && (
          <p className="sr-only">
            What they told us on {story.message.via}:{" "}
            {story.message.lines
              .map((line) =>
                line.translation
                  ? `${line.text} (${line.translation})`
                  : line.text,
              )
              .join(". ")}
          </p>
        )}
        <div className="featured-story-bracelets">
          {story.bracelets.map((bracelet, index) => {
            const product = storyBraceletProduct(bracelet, catalogue);
            const href = product
              ? `/product/${product.slug}`
              : bracelet.stoneId
                ? stoneMeaningPath(bracelet.stoneId)
                : undefined;
            if (!href) return null;
            return (
              <TrackedLink
                key={bracelet.label}
                href={href}
                event="order_story_bracelet_click"
                params={{
                  story: story.slug,
                  placement,
                  target: product ? product.slug : `stone:${bracelet.stoneId}`,
                }}
                className={`story-pill${index === 0 ? " story-pill--solid" : ""}`}
              >
                {product ? product.title : bracelet.label} →
              </TrackedLink>
            );
          })}
        </div>
      </div>
      <StoryMedia story={story} eager={eager} />
    </article>
  );
}
