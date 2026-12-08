import type { SupabaseClient } from "@supabase/supabase-js";

// Product photos are stored pre-sized (the site serves them as they are):
// products/sized/<name>.webp (1200 px) and <name>-w480.webp (480 px).
// StoreImage builds its srcSet from that naming, so keep the two in step.

async function toWebp(file: File, maxSide: number, quality: number): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This browser can't resize images.");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/webp", quality),
  );
  if (!blob || blob.type !== "image/webp")
    throw new Error("This browser can't save WebP images. Try Chrome.");
  return blob;
}

/** Resizes a photo to both sizes, uploads them and returns the 1200 px URL. */
export async function uploadSizedProductImage(
  supabase: SupabaseClient,
  file: File,
  baseName: string,
): Promise<string> {
  const bucket = supabase.storage.from("product-images");
  const full = `products/sized/${baseName}.webp`;
  const small = `products/sized/${baseName}-w480.webp`;
  const [fullBlob, smallBlob] = await Promise.all([
    toWebp(file, 1200, 0.8),
    toWebp(file, 480, 0.78),
  ]);
  for (const [path, blob] of [
    [full, fullBlob],
    [small, smallBlob],
  ] as const) {
    const { error } = await bucket.upload(path, blob, {
      cacheControl: "31536000",
      upsert: true,
      contentType: "image/webp",
    });
    if (error) throw error;
  }
  return bucket.getPublicUrl(full).data.publicUrl;
}
