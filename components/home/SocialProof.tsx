import TrackedLink from "@/components/marketing/TrackedLink";
import StoryCarousel from "@/components/stories/StoryCarousel";
import StoryMedia from "@/components/stories/StoryMedia";
import {
  formatStoryDate,
  ORDER_STORIES_PATH,
  sortedOrderStories,
} from "@/lib/commerce/order-stories";

// "Loved by many": every client story (real screenshot + order photo) in a
// sideways slider, newest first, then the rating line and the link to
// /order-stories. Layout from the owner's 2026-12-11 mockup.
export default function SocialProof() {
  const clients = sortedOrderStories().filter(
    (story) => story.kind === "client",
  );
  return (
    <section className="loved" aria-labelledby="loved-title">
      <div className="container">
        <p className="story-eyebrow">Real people. Real stories.</p>
        <h2 id="loved-title">Loved by many.</h2>
        <StoryCarousel label="Client stories" tone="dark">
          {clients.map((story) => (
            <div className="loved-top" key={story.slug}>
              <div className="loved-intro">
                <p className="loved-quote">&ldquo;{story.headline}&rdquo;</p>
                {story.headlineTranslation && (
                  <p className="loved-translation">
                    &lsquo;{story.headlineTranslation}&rsquo;
                  </p>
                )}
                <span className="loved-rule" aria-hidden="true" />
                <p className="loved-meta">
                  From a client&rsquo;s {story.message?.via ?? "WhatsApp"} ·{" "}
                  {formatStoryDate(story.date)}
                </p>
              </div>
              <StoryMedia story={story} />
            </div>
          ))}
        </StoryCarousel>

        <div className="loved-foot">
          <p className="loved-rating">4.9/5 from verified customers</p>
          <TrackedLink
            href={ORDER_STORIES_PATH}
            event="order_stories_link_click"
            params={{ placement: "home_proof" }}
            className="loved-button"
          >
            Read the order stories <span aria-hidden="true">→</span>
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
