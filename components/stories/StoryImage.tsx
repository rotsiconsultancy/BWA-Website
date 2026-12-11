import type { StoryPhoto } from "@/lib/commerce/order-stories";

// Story photos are pre-sized WebP files: <name>.webp and <name>-w480.webp.
export default function StoryImage({
  photo,
  sizes,
  className,
  eager = false,
}: {
  photo: StoryPhoto;
  sizes: string;
  className?: string;
  eager?: boolean;
}) {
  const small = photo.src.replace(/\.webp$/, "-w480.webp");
  return (
    <img
      src={photo.src}
      srcSet={`${small} 480w, ${photo.src} ${photo.width}w`}
      sizes={sizes}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className}
    />
  );
}
