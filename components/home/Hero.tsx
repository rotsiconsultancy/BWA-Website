"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

const HERO_IMAGES = [
  // {
  //   url: "/images/hero-image.png",
  //   eyebrow: "Bracelets with a story.",
  //   title: <>Natural stones.<br />Handmade in Africa.</>,
  //   copy: "Contemporary bracelets designed around natural materials, personal style and the stories we choose to wear."
  // },
  {
    url: "/images/hero-image-mountain-woman-wearing-beads-world-africa-bracelet.webp",
    eyebrow: "Crafted for adventure.",
    title: (
      <>
        Authentic materials.
        <br />
        Timeless design.
      </>
    ),
    copy: "Handcrafted with genuine semi-precious stones sourced across the African continent.",
  },
  {
    url: "/images/hero-image-mountain-man-wearing-beads-world-africa-bracelet.webp",
    eyebrow: "Personal statement.",
    title: (
      <>
        Find your energy.
        <br />
        Wear your vision.
      </>
    ),
    copy: "Every bracelet carries unique energy, history, and craftsmanship.",
  },
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_IMAGES[currentIndex];

  return (
    <section className="hero">
      {HERO_IMAGES.map((slide, idx) => (
        // The first slide is the homepage's largest paint: preload it, sized for the screen.
        <Image
          key={slide.url}
          src={slide.url}
          alt={
            slide.url.includes("woman")
              ? "Woman wearing a Beads World Africa natural stone bracelet outdoors"
              : "Man wearing a Beads World Africa natural stone bracelet outdoors"
          }
          fill
          sizes="100vw"
          preload={idx === 0}
          fetchPriority={idx === 0 ? "high" : "low"}
          className={`hero-bg-layer ${idx === currentIndex ? "active" : ""}`}
          aria-hidden="true"
        />
      ))}
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container hero-content">
        <p className="eyebrow">{currentSlide.eyebrow}</p>
        <h1>{currentSlide.title}</h1>
        <p className="hero-copy">{currentSlide.copy}</p>

        <div className="hero-actions">
          <Link className="btn btn-light" href="/find-your-bracelet">
            Find My Bracelet <span>→</span>
          </Link>
          <Link className="btn btn-outline" href="/bracelets">
            Shop All Bracelets <span>→</span>
          </Link>
        </div>

        {/* Carousel Indicators */}
        <div
          className="hero-indicators"
          role="tablist"
          aria-label="Hero slides"
        >
          {HERO_IMAGES.map((_, idx) => (
            <button
              key={idx}
              className={`hero-dot ${idx === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              aria-selected={idx === currentIndex}
              role="tab"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
