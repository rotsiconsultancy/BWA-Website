import Link from "next/link";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/admin/auth";
import { SITE_URL } from "@/lib/commerce/seo";
import {
  backInStockMessage,
  LOW_STOCK_LABEL,
  SOLD_OUT_LABEL,
  toStockStatus,
} from "@/lib/commerce/stock-status";
import { markInterestMessaged } from "./actions";

// Who asked for a sold-out bracelet (owner, 2026-12-04). Ranked by how many
// people are waiting, so it doubles as a list of stones to source.

const askedOn = new Intl.DateTimeFormat("en-KE", {
  day: "numeric",
  month: "short",
  timeZone: "Africa/Nairobi",
});

type Row = {
  id: string;
  product_id: string;
  first_name: string;
  phone: string;
  marketing_consent: boolean;
  created_at: string;
  products: { title: string; slug: string; availability: string } | null;
};

const prettyPhone = (phone: string) =>
  `+${phone.slice(0, 3)} ${phone.slice(3, 6)} ${phone.slice(6, 9)} ${phone.slice(9)}`;

export default async function AdminWaiting() {
  const { admin } = await requireAdmin();
  const { data, error } = await admin
    .from("stock_interest")
    .select(
      "id,product_id,first_name,phone,marketing_consent,created_at,products(title,slug,availability)",
    )
    .eq("status", "waiting")
    .order("created_at", { ascending: true })
    .limit(1000);
  const missing = error?.code === "42P01";
  const { count: messaged } = missing
    ? { count: 0 }
    : await admin
        .from("stock_interest")
        .select("*", { count: "exact", head: true })
        .eq("status", "messaged");

  const groups = new Map<string, Row[]>();
  for (const row of (data || []) as unknown as Row[]) {
    const list = groups.get(row.product_id) || [];
    list.push(row);
    groups.set(row.product_id, list);
  }
  const ranked = [...groups.values()].sort((a, b) => b.length - a.length);
  const people = ranked.reduce((total, rows) => total + rows.length, 0);

  return (
    <div className="admin-page">
      <PageHeader
        eyebrow="Demand"
        title="Waiting lists"
        description="People who asked for a sold-out bracelet, most wanted first. When a bracelet is back, set it to Available in Catalogue, then message each person here."
      />
      <div className="admin-list-toolbar">
        <p>
          {missing
            ? "Not set up yet"
            : `${people} ${people === 1 ? "person" : "people"} waiting across ${ranked.length} bracelet${ranked.length === 1 ? "" : "s"}`}
        </p>
        {!missing && (
          <span className="admin-toolbar-note">
            {messaged || 0} already messaged
          </span>
        )}
      </div>
      {missing ? (
        <p className="admin-table-empty">
          Run Website-data/stock-status-2026-12-04/1-add-stock-status.sql in the
          Supabase SQL editor to start collecting requests.
        </p>
      ) : ranked.length === 0 ? (
        <p className="admin-table-empty">
          Nobody is waiting. Set a bracelet to “Sold out for now” in Catalogue
          and its page will start collecting requests.
        </p>
      ) : (
        ranked.map((rows) => {
          const product = rows[0].products;
          const status = toStockStatus(product?.availability);
          const back = status !== "sold_out";
          const url = product ? `${SITE_URL}/product/${product.slug}` : SITE_URL;
          return (
            <section key={rows[0].product_id} className="admin-panel admin-waiting">
              <div className="admin-panel-heading">
                <div>
                  <p className="admin-kicker">
                    {rows.length} waiting ·{" "}
                    {status === "sold_out"
                      ? SOLD_OUT_LABEL
                      : status === "low"
                        ? `Back on the site (${LOW_STOCK_LABEL})`
                        : "Back on the site"}
                  </p>
                  <h2>{product?.title || "A removed bracelet"}</h2>
                </div>
                {product && (
                  <Link href={`/product/${product.slug}`} target="_blank">
                    View page →
                  </Link>
                )}
              </div>
              {back ? (
                <p className="admin-form-notice is-success">
                  It&apos;s back. Message each person below, then mark them messaged.
                </p>
              ) : (
                <p className="admin-toolbar-note">
                  Once you have it again, set it to Available in Catalogue and the
                  WhatsApp buttons below send the good news.
                </p>
              )}
              <ul className="admin-waiting-list">
                {rows.map((row) => (
                  <li key={row.id}>
                    <span>
                      <strong>{row.first_name}</strong>
                      <small>
                        {prettyPhone(row.phone)} · asked {askedOn.format(new Date(row.created_at))}
                        {row.marketing_consent ? " · wants news" : ""}
                      </small>
                    </span>
                    <a
                      className="admin-table-action"
                      href={`https://wa.me/${row.phone}?text=${encodeURIComponent(
                        back
                          ? backInStockMessage(row.first_name, product?.title || "your bracelet", url)
                          : `Hi ${row.first_name}, this is BWA. Thanks for asking about ${product?.title || "the bracelet"}. `,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {back ? "WhatsApp: it's back" : "WhatsApp"}
                    </a>
                    <form action={markInterestMessaged}>
                      <input type="hidden" name="id" value={row.id} />
                      <button type="submit">Mark messaged</button>
                    </form>
                  </li>
                ))}
              </ul>
              {back && rows.length > 1 && (
                <form action={markInterestMessaged} className="admin-waiting-all">
                  <input type="hidden" name="product_id" value={rows[0].product_id} />
                  <button type="submit">Mark all {rows.length} messaged</button>
                </form>
              )}
            </section>
          );
        })
      )}
    </div>
  );
}
