import StoryImage from "@/components/stories/StoryImage";
import type { OrderStory } from "@/lib/commerce/order-stories";

// The order photo with the client's real WhatsApp screenshot in a phone
// frame over its corner. Packed stories show the photo alone.
export default function StoryMedia({
  story,
  eager = false,
}: {
  story: OrderStory;
  eager?: boolean;
}) {
  const photo = story.photos[0];
  return (
    <div
      className={`story-media${story.message ? " story-media--message" : ""}`}
    >
      {photo && (
        <div className="story-media-photo">
          <StoryImage
            photo={photo}
            sizes="(min-width: 900px) 460px, 80vw"
            eager={eager}
          />
        </div>
      )}
      {story.message && (
        <div className="story-media-phone">
          <StoryImage
            photo={story.message.screenshot}
            sizes="(min-width: 900px) 340px, 70vw"
            eager={eager}
          />
        </div>
      )}
    </div>
  );
}
