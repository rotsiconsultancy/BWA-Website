import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  orderStories,
  sortedOrderStories,
  storiesForProduct,
} from "./order-stories";

// stone-meanings.ts has runtime "@/" imports vitest can't resolve, so read its ids as text.
const stoneIds = new Set(
  [
    ...readFileSync(
      join(process.cwd(), "lib/commerce/stone-meanings.ts"),
      "utf8",
    ).matchAll(/^    id: "([a-z-]+)",$/gm),
  ].map((m) => m[1]),
);

const publicFile = (src: string) => join(process.cwd(), "public", src);

describe("order stories", () => {
  it("has unique slugs and valid dates", () => {
    const slugs = orderStories.map((story) => story.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const story of orderStories) {
      expect(story.slug).toMatch(/^[a-z0-9-]+$/);
      expect(story.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("never shows client words without consent and typed text", () => {
    for (const story of orderStories) {
      if (story.kind === "client" || story.message) {
        expect(story.message, story.slug).toBeDefined();
        expect(story.consentDate, story.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(story.message!.lines.length, story.slug).toBeGreaterThan(0);
        expect(
          story.message!.screenshot.alt.length,
          story.slug,
        ).toBeGreaterThan(20);
      }
    }
  });

  it("shows first names only", () => {
    for (const story of orderStories) {
      if (story.firstName)
        expect(story.firstName.trim(), story.slug).not.toMatch(/\s/);
    }
  });

  it("has every photo in both sizes, with alt text", () => {
    for (const story of orderStories) {
      const photos = [
        ...story.photos,
        ...(story.message ? [story.message.screenshot] : []),
      ];
      expect(story.photos.length, story.slug).toBeGreaterThan(0);
      for (const photo of photos) {
        expect(photo.src).toMatch(/\.webp$/);
        expect(existsSync(publicFile(photo.src)), photo.src).toBe(true);
        expect(
          existsSync(publicFile(photo.src.replace(/\.webp$/, "-w480.webp"))),
          photo.src,
        ).toBe(true);
        expect(photo.alt.length, photo.src).toBeGreaterThan(20);
      }
    }
  });

  it("links stones that have a page", () => {
    const ids = stoneIds;
    expect(ids.size).toBeGreaterThan(10);
    for (const story of orderStories)
      for (const bracelet of story.bracelets)
        if (bracelet.stoneId)
          expect(ids.has(bracelet.stoneId), bracelet.stoneId).toBe(true);
  });

  it("sorts newest first and finds stories by product, old slugs too", () => {
    const dates = sortedOrderStories().map((story) => story.date);
    expect(dates).toEqual([...dates].sort().reverse());
    expect(
      storiesForProduct("longonot-black-lava-stone-bracelet").length,
    ).toBeGreaterThan(0);
    expect(
      storiesForProduct("black-lava-stone-bracelet").length,
    ).toBeGreaterThan(0);
    expect(storiesForProduct("not-a-bracelet")).toEqual([]);
  });
});
