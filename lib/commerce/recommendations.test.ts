import { describe, expect, it } from "vitest";
import type { CommerceProduct } from "@/lib/commerce/types";
import { recommendProducts, type QuizAnswer } from "./recommendations";

const product = (id: string, title: string, kes: number, colors: string[]) =>
  ({
    id,
    slug: id,
    title,
    prices: { KES: kes, USD: null },
    featured: false,
    active: true,
    colors,
    variants: [{ available: true, stock: 5 }],
  }) as unknown as CommerceProduct;

const dark: QuizAnswer[] = [
  { key: "palette", value: "dark", weights: { "colors:black": 5 } },
];

describe("recommendProducts", () => {
  it("puts KES 1,500 stone bracelets first, other stone next, non-stone last", () => {
    const ranked = recommendProducts(
      [
        product("forge", "Midnight Forge Bracelet", 300, ["black"]),
        product("lava", "Chyulu Black Lava Stone Bracelet", 1200, ["black"]),
        product("tiger", "Simba Gold Tiger's Eye Stone Bracelet", 1500, []),
        product("lapis", "Watamu Deep Lapis Lazuli Stone Bracelet", 1800, ["black"]),
      ],
      dark,
    ).map(({ product }) => product.id);
    expect(ranked).toEqual(["lapis", "tiger", "lava", "forge"]);
  });
});
