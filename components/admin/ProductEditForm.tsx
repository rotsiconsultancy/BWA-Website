"use client";

import {
  isStockStatusDb,
  STOCK_STATUS_OPTIONS,
} from "@/lib/commerce/stock-status";
import { useActionState, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import {
  GalleryFields,
  type GalleryImage,
  TagPicker,
} from "@/components/admin/ProductPublishForm";
import { groups } from "@/lib/commerce/taxonomy";
import {
  updateProduct,
  type ProductActionState,
} from "@/app/admin/products/actions";
import {
  generateSlug,
  generateProductSku,
  generateVariantSku,
} from "@/lib/admin/slug-sku-utils";

type EditableProduct = Record<string, any> & {
  id: string;
  product_images: {
    url: string;
    alt_text: string;
    kind: GalleryImage["kind"] | "spin";
    sort_order: number;
  }[];
  product_variants: {
    id: string;
    title: string;
    sku: string;
    price_adjustment_kes: number | string | null;
    price_adjustment_usd: number | string | null;
    stock_quantity: number;
  }[];
};

const initialState: ProductActionState = {};

export default function ProductEditForm({
  product,
  designReady = false,
}: {
  product: EditableProduct;
  /** Whether the Design Your Own columns exist in Supabase yet. */
  designReady?: boolean;
}) {
  const primaryVariant = product.product_variants[0];
  const formRef = useRef<HTMLFormElement>(null);
  const [tags, setTags] = useState<Record<string, string[]>>(
    Object.fromEntries(
      groups.map((group) => [group.name, product[group.name] || []]),
    ),
  );
  const [images, setImages] = useState<GalleryImage[]>(
    product.product_images.length
      ? [...product.product_images]
          .sort((a, b) => a.sort_order - b.sort_order)
          .map((image, index) => ({
            url: image.url,
            alt: image.alt_text,
            kind: index === 0 || image.kind === "spin" ? "hero" : image.kind,
          }))
      : [{ url: "", alt: "", kind: "hero" }],
  );
  const [publish, setPublish] = useState(product.active);
  const [state, formAction, pending] = useActionState(
    updateProduct,
    initialState,
  );

  const handleRegenerateSlug = () => {
    if (!formRef.current) return;
    const titleEl = formRef.current.elements.namedItem("title") as HTMLInputElement;
    const slugEl = formRef.current.elements.namedItem("slug") as HTMLInputElement;
    if (titleEl && slugEl) {
      slugEl.value = generateSlug(titleEl.value);
    }
  };

  const handleRegenerateSku = () => {
    if (!formRef.current) return;
    const titleEl = formRef.current.elements.namedItem("title") as HTMLInputElement;
    const skuEl = formRef.current.elements.namedItem("sku") as HTMLInputElement;
    if (titleEl && skuEl) {
      const newSku = generateProductSku(titleEl.value);
      skuEl.value = newSku;
      const varTitleEl = formRef.current.elements.namedItem("variant_title") as HTMLInputElement;
      const varSkuEl = formRef.current.elements.namedItem("variant_sku") as HTMLInputElement;
      if (varTitleEl && varSkuEl) {
        varSkuEl.value = generateVariantSku(newSku, varTitleEl.value);
      }
    }
  };

  const handleRegenerateVariantSku = () => {
    if (!formRef.current) return;
    const skuEl = formRef.current.elements.namedItem("sku") as HTMLInputElement;
    const varTitleEl = formRef.current.elements.namedItem("variant_title") as HTMLInputElement;
    const varSkuEl = formRef.current.elements.namedItem("variant_sku") as HTMLInputElement;
    if (skuEl && varTitleEl && varSkuEl) {
      varSkuEl.value = generateVariantSku(skuEl.value, varTitleEl.value);
    }
  };

  return (
    <form ref={formRef} action={formAction} className="admin-product-form">
      <input type="hidden" name="product_id" value={product.id} />
      <input type="hidden" name="variant_id" value={primaryVariant.id} />
      {state.error && (
        <div className="admin-form-error" role="alert">
          <strong>Your edits are still on screen.</strong>
          <span>{state.error}</span>
        </div>
      )}
      {state.success && (
        <p className="admin-form-notice is-success">{state.success}</p>
      )}
      <section className="admin-form-section">
        <div className="admin-form-heading">
          <div>
            <h2>Core product details</h2>
            <p>Update this bracelet and its primary sellable size.</p>
          </div>
          <span>1 / 3</span>
        </div>
        <div className="admin-form-grid">
          <label>
            Product name
            <input name="title" required defaultValue={product.title} />
          </label>
          <label>
            <div className="admin-field-header">
              <span>Public URL</span>
              <button
                type="button"
                className="admin-field-auto-btn"
                onClick={handleRegenerateSlug}
                title="Auto-generate URL slug from Product name"
              >
                <Sparkles size={11} aria-hidden="true" />
                Auto-generate
              </button>
            </div>
            <input
              name="slug"
              required
              pattern="[a-z0-9]+(-[a-z0-9]+)*"
              defaultValue={product.slug}
            />
          </label>
          <label>
            <div className="admin-field-header">
              <span>Product SKU</span>
              <button
                type="button"
                className="admin-field-auto-btn"
                onClick={handleRegenerateSku}
                title="Auto-generate BWA Product SKU code"
              >
                <Sparkles size={11} aria-hidden="true" />
                Auto-generate
              </button>
            </div>
            <input name="sku" required defaultValue={product.sku} />
          </label>
          <label>
            Base price (KES)
            <input
              name="price_kes"
              required
              type="number"
              min="0"
              step="1"
              defaultValue={product.price_kes ?? product.price}
            />
          </label>
          <label>
            Base price (USD)
            <input
              name="price_usd"
              required
              type="number"
              min="0"
              step="0.01"
              defaultValue={product.price_usd ?? ""}
            />
          </label>
          <label>
            Short descriptor
            <input name="descriptor" defaultValue={product.descriptor ?? ""} />
          </label>
          <label>
            Size / primary variant
            <input name="variant_title" defaultValue={primaryVariant.title} />
          </label>
          <label>
            <div className="admin-field-header">
              <span>Variant SKU</span>
              <button
                type="button"
                className="admin-field-auto-btn"
                onClick={handleRegenerateVariantSku}
                title="Auto-generate Variant SKU from Product SKU + Size"
              >
                <Sparkles size={11} aria-hidden="true" />
                Auto-generate
              </button>
            </div>
            <input name="variant_sku" defaultValue={primaryVariant.sku} />
          </label>
          <label>
            Variant adjustment (KES)
            <input
              name="variant_price_adjustment_kes"
              type="number"
              min="0"
              step="1"
              defaultValue={primaryVariant.price_adjustment_kes ?? 0}
            />
          </label>
          <label>
            Variant adjustment (USD)
            <input
              name="variant_price_adjustment_usd"
              type="number"
              min="0"
              step="0.01"
              defaultValue={primaryVariant.price_adjustment_usd ?? 0}
            />
          </label>
          <label>
            Status on the site
            <select
              name="availability"
              defaultValue={
                isStockStatusDb(product.availability)
                  ? product.availability
                  : "in_stock"
              }
            >
              {STOCK_STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Stock count (your records only, never shown)
            <input
              name="stock"
              required
              type="number"
              min="0"
              step="1"
              defaultValue={primaryVariant.stock_quantity}
            />
          </label>
        </div>
      </section>
      <section className="admin-form-section">
        <div className="admin-form-heading">
          <div>
            <h2>Story & gallery</h2>
            <p>The first image is the product cover.</p>
          </div>
          <span>2 / 3</span>
        </div>
        <div className="admin-form-grid">
          <label className="admin-form-wide">
            Product story
            <textarea
              name="story"
              required
              defaultValue={product.story ?? ""}
            />
          </label>
          <label className="admin-form-wide">
            Care & craft notes{" "}
            <span className="admin-field-help">One note per line</span>
            <textarea
              name="details"
              defaultValue={(product.details || []).join("\n")}
            />
          </label>
          <GalleryFields images={images} onChange={setImages} />
        </div>
      </section>
      <section className="admin-form-section">
        <div className="admin-form-heading">
          <div>
            <h2>Discovery & search</h2>
            <p>Traits power Find Your Bracelet and BWA discovery hubs.</p>
          </div>
          <span>3 / 3</span>
        </div>
        <div className="admin-tag-grid">
          {groups.map((group) => (
            <TagPicker
              key={group.name}
              group={group}
              selected={tags[group.name] || []}
              onChange={(next) =>
                setTags((current) => ({ ...current, [group.name]: next }))
              }
            />
          ))}
        </div>
        <div className="admin-form-grid admin-edit-seo-fields">
          <label>
            SEO title
            <input name="seo_title" defaultValue={product.seo_title ?? ""} />
          </label>
          <label>
            SEO description
            <input
              name="seo_description"
              defaultValue={product.seo_description ?? ""}
            />
          </label>
        </div>
      </section>
      {designReady && (
        <section className="admin-form-section">
          <input type="hidden" name="design_fields" value="1" />
          <div className="admin-form-heading">
            <div>
              <h2>Design Your Own</h2>
              <p>
                Offer this stone on the Design Your Own page. It stays there even
                if the bracelet itself is a draft. Changing the stone code keeps
                the old one working for links already sent.
              </p>
            </div>
            <span>Optional</span>
          </div>
          <div className="admin-form-grid">
            <label className="admin-form-wide">
              <span>
                <input
                  name="design_enabled"
                  type="checkbox"
                  defaultChecked={!!product.design_enabled}
                />{" "}
                Offer this stone in Design Your Own
              </span>
            </label>
            <label>
              Stone name{" "}
              <span className="admin-field-help">e.g. Simba Gold</span>
              <input name="design_name" defaultValue={product.design_name ?? ""} />
            </label>
            <label>
              Stone code{" "}
              <span className="admin-field-help">In design links, e.g. simba-gold</span>
              <input name="design_slug" defaultValue={product.design_slug ?? ""} />
            </label>
            <label>
              Bead shape
              <select
                name="design_bead_shape"
                defaultValue={product.design_bead_shape ?? "sphere"}
              >
                <option value="sphere">Round</option>
                <option value="rondelle">Rondelle (flat disc)</option>
                <option value="tube">Tube</option>
              </select>
            </label>
            <label>
              Bead colour{" "}
              <span className="admin-field-help">Used until bead photos exist, e.g. #8a5a1e</span>
              <input name="design_colour" defaultValue={product.design_colour ?? ""} />
            </label>
            <label className="admin-form-wide">
              Bead photos{" "}
              <span className="admin-field-help">
                One address per line, from cut-beads.py
              </span>
              <textarea
                name="design_bead_images"
                defaultValue={(product.design_bead_images || []).join("\n")}
              />
            </label>
            {!!product.design_aliases?.length && (
              <p className="admin-field-help admin-form-wide">
                Old codes that still open this stone:{" "}
                {product.design_aliases.join(", ")}
              </p>
            )}
          </div>
        </section>
      )}
      <div className="admin-form-actions">
        <div>
          <label>
            <input
              name="featured"
              type="checkbox"
              defaultChecked={product.featured}
            />{" "}
            Feature in shop
          </label>
          <label>
            <input
              name="trending"
              type="checkbox"
              defaultChecked={product.is_trending}
            />{" "}
            Mark as in focus
          </label>
        </div>
        <label className="admin-publish-switch">
          <input
            name="publish"
            type="checkbox"
            checked={publish}
            onChange={(event) => setPublish(event.target.checked)}
          />
          <span>{publish ? "Live on storefront" : "Keep as draft"}</span>
        </label>
        <button
          className="admin-primary-action"
          type="submit"
          disabled={pending}
        >
          {pending ? "Saving…" : "Save product changes"}
        </button>
      </div>
    </form>
  );
}
