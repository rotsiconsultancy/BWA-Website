import TrackedLink from "@/components/marketing/TrackedLink";
import OrderStoryCard from "@/components/stories/OrderStoryCard";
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
      {stories.slice(0, 2).map((story) => (
        <OrderStoryCard
          key={story.slug}
          story={story}
          catalogue={catalogue}
          placement="product_page"
          compact
          headingLevel="h3"
        />
      ))}
    </section>
  );
}
