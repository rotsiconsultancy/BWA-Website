import TrackedLink from "@/components/marketing/TrackedLink";
import StoryMedia from "@/components/stories/StoryMedia";
import {
  formatStoryDate,
  ORDER_STORIES_PATH,
  sortedOrderStories,
} from "@/lib/commerce/order-stories";

// "Loved by many": the latest client story (real screenshot + order photo),
// the rating line and the link to /order-stories. Layout from the owner's 2026-12-11 mockup.
export default function SocialProof() {
  const latest = sortedOrderStories().find((story) => story.kind === "client");
  return (
    <section className="loved" aria-labelledby="loved-title">
      <div className="container">
        <div className="loved-top">
          <div className="loved-intro">
            <p className="story-eyebrow">Real people. Real stories.</p>
            <h2 id="loved-title">Loved by many.</h2>
            {latest && (
              <>
                <p className="loved-quote">&ldquo;{latest.headline}&rdquo;</p>
                {latest.headlineTranslation && (
                  <p className="loved-translation">
                    &lsquo;{latest.headlineTranslation}&rsquo;
                  </p>
                )}
                <span className="loved-rule" aria-hidden="true" />
                <p className="loved-meta">
                  From a client&rsquo;s {latest.message?.via ?? "WhatsApp"} ·{" "}
                  {formatStoryDate(latest.date)}
                </p>
              </>
            )}
          </div>
          {latest && <StoryMedia story={latest} />}
        </div>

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
