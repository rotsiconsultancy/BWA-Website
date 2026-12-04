import type { CommerceProduct } from "@/lib/commerce/types";
import { LOW_STOCK_LABEL, SOLD_OUT_LABEL } from "@/lib/commerce/stock-status";

/** The small label on a catalogue photo: stock status first, then "In focus". */
export default function ProductBadge({ product }: { product: CommerceProduct }) {
  if (product.stockStatus === "sold_out")
    return <span className="catalogue-badge--out">{SOLD_OUT_LABEL}</span>;
  if (product.stockStatus === "low") return <span>{LOW_STOCK_LABEL}</span>;
  return product.trending ? <span>In focus</span> : null;
}
