import type { CommerceProduct } from "@/lib/commerce/types";

export type QuizAnswer = {
  key: string;
  value: string;
  weights: Record<string, number>;
};

const matches = (product: CommerceProduct, token: string) => {
  const [field, value] = token.split(":");
  const values = product[field as keyof CommerceProduct];
  return Array.isArray(values) && (values as string[]).includes(value);
};

/** Round natural stone bracelets priced from this amount lead the results. */
export const PRIORITY_STONE_MIN_KES = 1500;

const isStoneBracelet = (product: CommerceProduct) =>
  / Stone( Chip)? Bracelet$/.test(product.title);

/**
 * 0: natural stone bracelets at KES 1,500 and up (the main range),
 * 1: other stone bracelets (lava, chips),
 * 2: everything else (glass, shell, mixed beads).
 */
export const recommendationTier = (product: CommerceProduct) => {
  if (!isStoneBracelet(product)) return 2;
  return product.prices.KES >= PRIORITY_STONE_MIN_KES ? 0 : 1;
};

export function recommendProducts(
  products: CommerceProduct[],
  answers: QuizAnswer[],
) {
  return products
    .filter(
      (product) =>
        product.active &&
        product.variants.some(
          (variant) => variant.available && variant.stock > 0,
        ),
    )
    .map((product) => {
      const score = answers.reduce(
        (total, answer) =>
          total +
          Object.entries(answer.weights).reduce(
            (subtotal, [token, weight]) =>
              subtotal + (matches(product, token) ? weight : 0),
            0,
          ),
        0,
      );
      return { product, score, tier: recommendationTier(product) };
    })
    .sort(
      (a, b) =>
        a.tier - b.tier ||
        b.score - a.score ||
        Number(b.product.featured) - Number(a.product.featured),
    );
}
