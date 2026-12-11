"use client";

import { useEffect } from "react";
import { trackGa4Event } from "@/lib/marketing/ga4";

// Sends `order_story_view` once per story when half of it is on screen.
export default function StoryViewTracker({ placement }: { placement: string }) {
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>("[data-order-story]");
    if (!cards.length || !("IntersectionObserver" in window)) return;
    const seen = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const slug = (entry.target as HTMLElement).dataset.orderStory;
          if (!entry.isIntersecting || !slug || seen.has(slug)) continue;
          seen.add(slug);
          trackGa4Event("order_story_view", { story: slug, placement });
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 },
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [placement]);
  return null;
}
