// Product photos are resized before upload (admin, and the 2026-12-08 batch):
// products/sized/<name>.webp is 1200 px and <name>-w480.webp is 480 px.
// Vercel's image optimiser is off (free plan quota), so the browser picks the
// right size from srcSet. Any other URL is shown as it is.
const SIZED = /\/storage\/v1\/object\/public\/product-images\/products\/sized\/(.+)\.webp$/;

export function smallVariant(src: string): string | null {
  const match = SIZED.exec(src);
  if (!match || match[1].endsWith("-w480")) return null;
  return src.replace(/\.webp$/, "-w480.webp");
}

export default function StoreImage({
  src,
  alt,
  sizes,
  width = 800,
  height = 960,
  eager = false,
  className,
}: {
  src: string;
  alt: string;
  /** How wide the image renders, e.g. "(max-width: 760px) 50vw, 25vw". */
  sizes: string;
  /** Intrinsic ratio hint only; the global img CSS sets the rendered size. */
  width?: number;
  height?: number;
  /** For the main image above the fold (largest contentful paint). */
  eager?: boolean;
  className?: string;
}) {
  const small = smallVariant(src);
  return (
    <img
      src={src}
      srcSet={small ? `${small} 480w, ${src} 1200w` : undefined}
      sizes={small ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className={className}
    />
  );
}
