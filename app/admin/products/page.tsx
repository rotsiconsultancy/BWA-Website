import PageHeader from "@/components/admin/PageHeader";
import AdminPagination from "@/components/admin/AdminPagination";
import {
  updateProductAvailability,
  updateProductPrices,
} from "@/app/admin/products/actions";
import { STOCK_STATUS_OPTIONS } from "@/lib/commerce/stock-status";
import { requireAdmin } from "@/lib/admin/auth";
import Link from "next/link";

const PAGE_SIZE = 10;

export default async function AdminProducts({
  searchParams,
}: {
  searchParams: Promise<{
    created?: string;
    error?: string;
    page?: string;
    q?: string;
  }>;
}) {
  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page || "1", 10));
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  // Search by name or SKU; characters that would break the filter are dropped.
  const q = (params.q || "")
    .replace(/[^\p{L}\p{N}\s'-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 60);

  const { admin } = await requireAdmin();
  let query = admin
    .from("products")
    .select(
      "id,title,sku,active,availability,price,price_kes,price_usd",
      { count: "exact" },
    )
    .order("created_at", { ascending: false })
    .range(from, to);
  if (q) query = query.or(`title.ilike.%${q}%,sku.ilike.%${q}%`);
  const { data: products, count: totalCount } = await query;

  const totalPages = Math.ceil((totalCount || 0) / PAGE_SIZE);

  return (
    <div className="admin-page">
      <PageHeader
        eyebrow="Catalogue"
        title="Products & status"
        description="Manage live BWA storefront products, prices and stock status. The site never shows stock numbers."
        action={{ href: "/admin/products/new", label: "Create product" }}
      />
      {params.created && (
        <p className="admin-form-notice is-success">
          {params.created} is live on the storefront and queued for CRM sync.
        </p>
      )}
      {params.error && (
        <p className="admin-form-notice is-error">
          The product could not be saved. Check required fields, tag values, and
          unique SKU/slug.
        </p>
      )}
      <form
        className="admin-list-toolbar admin-designs-search"
        action="/admin/products"
      >
        <p>
          {totalCount || 0} product{totalCount === 1 ? "" : "s"}
          {q ? ` matching “${q}”` : ""}
          {q && (
            <>
              {" · "}
              <Link href="/admin/products">Clear</Link>
            </>
          )}
        </p>
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Search by name or SKU, e.g. Simba"
          aria-label="Search products by name or SKU"
        />
      </form>
      <div className="admin-table admin-products-table">
        <div className="admin-table-head">
          <span>Product</span>
          <span>State</span>
          <span>Store prices</span>
          <span>Status on site</span>
          <span>Manage</span>
        </div>
        {products?.map((product: any) => (
          <div key={product.sku}>
            <strong>
              {product.title}
              <small>{product.sku}</small>
            </strong>
            <span
              className={`admin-status ${product.active ? "admin-status-live" : "admin-status-draft"}`}
            >
              {product.active ? "Live" : "Draft"}
            </span>
            <form action={updateProductPrices} className="admin-price-editor">
              <input type="hidden" name="product_id" value={product.id} />
              <label>
                <span>KES</span>
                <input
                  name="price_kes"
                  type="number"
                  min="0"
                  step="1"
                  defaultValue={product.price_kes ?? product.price}
                />
              </label>
              <label>
                <span>USD</span>
                <input
                  name="price_usd"
                  type="number"
                  min="0"
                  step="0.01"
                  defaultValue={product.price_usd ?? ""}
                  required
                />
              </label>
              <button type="submit">Save</button>
            </form>
            <form
              action={updateProductAvailability}
              className="admin-price-editor"
            >
              <input type="hidden" name="product_id" value={product.id} />
              <label>
                <span>Status</span>
                <select name="availability" defaultValue={product.availability}>
                  {STOCK_STATUS_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label.split(" (")[0]}
                    </option>
                  ))}
                </select>
              </label>
              <button type="submit">Set</button>
            </form>
            <Link
              className="admin-table-action"
              href={`/admin/products/${product.id}`}
            >
              Edit product →
            </Link>
          </div>
        ))}
        {!products?.length && (
          <p className="admin-table-empty">
            {q ? `No product matches “${q}”.` : "No products yet."}
          </p>
        )}
      </div>
      <AdminPagination
        currentPage={page}
        totalPages={totalPages}
        totalCount={totalCount || 0}
        pageSize={PAGE_SIZE}
      />
    </div>
  );
}
