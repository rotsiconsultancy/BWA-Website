import TrackedLink from "@/components/marketing/TrackedLink";
import FeaturedStory from "@/components/stories/FeaturedStory";
import PackedStory from "@/components/stories/PackedStory";
import StoryViewTracker from "@/components/stories/StoryViewTracker";
import {
  ORDER_STORIES_PATH,
  type OrderStory,
} from "@/lib/commerce/order-stories";
import type { CommerceProduct } from "@/lib/commerce/types";

// "In an order story" on a product page, above the reviews.
export default function ProductOrderStories({
  stories,
  catalogue,
}: {
  stories: OrderStory[];
  catalogue: CommerceProduct[];
}) {
  if (!stories.length) return null;
  return (
    <section
      id="order-stories"
      className="product-order-stories container"
      aria-labelledby="product-order-stories-title"
    >
      <StoryViewTracker placement="product_page" />
      <div className="product-order-stories-head">
        <div>
          <p className="eyebrow">In an order story</p>
          <h2 id="product-order-stories-title">
            This bracelet, in a real order.
          </h2>
        </div>
        <TrackedLink
          href={ORDER_STORIES_PATH}
          event="order_stories_link_click"
          params={{ placement: "product_page" }}
        >
          All order stories →
        </TrackedLink>
      </div>
      {stories.slice(0, 2).map((story) =>
        story.kind === "client" ? (
          <FeaturedStory
            key={story.slug}
            story={story}
            catalogue={catalogue}
            placement="product_page"
            headingLevel="h3"
          />
        ) : (
          <div key={story.slug} className="product-packed-story">
            <PackedStory story={story} catalogue={catalogue} />
          </div>
        ),
      )}
    </section>
  );
}
