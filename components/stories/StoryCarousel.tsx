"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

// Sideways slider for order stories, so the page stays short as stories
// grow. Native scroll-snap (swipe on phones), arrows and dots on top.
// A link to /order-stories#<slug> scrolls the slider to that story.
export default function StoryCarousel({
  children,
  label,
  tone = "light",
  variant = "single",
}: {
  children: ReactNode;
  label: string;
  tone?: "light" | "dark";
  /** single: one story per view, with dots. row: several tiles per view. */
  variant?: "single" | "row";
}) {
  const slides = Children.toArray(children);
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(slides.length <= 1);

  const slideEls = () =>
    Array.from(trackRef.current?.children ?? []) as HTMLElement[];

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const items = Array.from(track.children) as HTMLElement[];
    const left = track.scrollLeft;
    let nearest = 0;
    items.forEach((el, i) => {
      if (
        Math.abs(el.offsetLeft - left) <
        Math.abs(items[nearest].offsetLeft - left)
      )
        nearest = i;
    });
    setIndex(nearest);
    setAtStart(left < 8);
    setAtEnd(left + track.clientWidth >= track.scrollWidth - 8);
  }, []);

  const goTo = useCallback((i: number, smooth = true) => {
    const track = trackRef.current;
    const items = slideEls();
    if (!track || !items[i]) return;
    track.scrollTo({
      left: items[i].offsetLeft,
      behavior: smooth ? "smooth" : "auto",
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    const fromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const target = document.getElementById(id);
      const items = slideEls();
      const i = items.findIndex((el) => target && el.contains(target));
      if (i < 0) return;
      goTo(i, false);
      track.closest("section")?.scrollIntoView({ block: "start" });
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", fromHash);
    };
  }, [update, goTo]);

  const step = (dir: 1 | -1) => {
    if (variant === "single")
      return goTo(Math.min(Math.max(index + dir, 0), slides.length - 1));
    const track = trackRef.current;
    if (track)
      track.scrollBy({
        left: dir * track.clientWidth * 0.9,
        behavior: "smooth",
      });
  };

  const showControls = slides.length > 1;

  return (
    <div
      className={`story-carousel story-carousel--${tone} story-carousel--${variant}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div className="story-carousel-track" ref={trackRef} tabIndex={0}>
        {slides.map((slide, i) => (
          <div
            key={i}
            className="story-carousel-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
          >
            {slide}
          </div>
        ))}
      </div>
      {showControls && (
        <div className="story-carousel-controls">
          <button
            type="button"
            className="story-carousel-arrow"
            onClick={() => step(-1)}
            disabled={atStart}
            aria-label="Previous story"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          {variant === "single" ? (
            <div className="story-carousel-dots">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`story-carousel-dot${i === index ? " is-active" : ""}`}
                  onClick={() => goTo(i)}
                  aria-label={`Story ${i + 1} of ${slides.length}`}
                  aria-current={i === index ? "true" : undefined}
                />
              ))}
            </div>
          ) : (
            <p className="story-carousel-count">
              {slides.length} stories · swipe for more
            </p>
          )}
          <button
            type="button"
            className="story-carousel-arrow"
            onClick={() => step(1)}
            disabled={atEnd}
            aria-label="Next story"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
