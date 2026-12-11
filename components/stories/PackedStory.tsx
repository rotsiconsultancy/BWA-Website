import TrackedLink from "@/components/marketing/TrackedLink";
import StoryImage from "@/components/stories/StoryImage";
import {
  formatStoryDate,
  storyBraceletProduct,
  type OrderStory,
} from "@/lib/commerce/order-stories";
import { stoneMeaningPath } from "@/lib/commerce/stone-meanings";
import type { CommerceProduct } from "@/lib/commerce/types";

// A "from the packing table" tile: our own photo, date, one line, stone links.
export default function PackedStory({
  story,
  catalogue,
}: {
  story: OrderStory;
  catalogue: CommerceProduct[];
}) {
  const photo = story.photos[0];
  return (
    <article
      id={story.slug}
      className="packed-story"
      data-order-story={story.slug}
    >
      {photo && (
        <StoryImage photo={photo} sizes="(min-width: 900px) 400px, 90vw" />
      )}
      <h3>
        <span>{formatStoryDate(story.date)} · </span>
        {story.headline}
      </h3>
      <p>{story.body[0]}</p>
      <ul>
        {story.bracelets.map((bracelet) => {
          const product = storyBraceletProduct(bracelet, catalogue);
          const href = product
            ? `/product/${product.slug}`
            : bracelet.stoneId
              ? stoneMeaningPath(bracelet.stoneId)
              : undefined;
          if (!href) return null;
          return (
            <li key={bracelet.label}>
              <TrackedLink
                href={href}
                event="order_story_bracelet_click"
                params={{
                  story: story.slug,
                  placement: "order_stories_page",
                  target: product ? product.slug : `stone:${bracelet.stoneId}`,
                }}
              >
                {product ? product.title : bracelet.label} →
              </TrackedLink>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
