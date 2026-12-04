// Server-side validation for "I want this one" (see stock-status.ts).
import { normaliseKenyanPhone } from "./checkout-pricing";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type StockInterest = {
  productId: string;
  firstName: string;
  phone: string;
  consent: boolean;
};

/** Validate the "I want this one" form. Errors are written for the customer. */
export function parseStockInterest(
  body: any,
): { ok: true; value: StockInterest } | { ok: false; error: string } {
  const productId = String(body?.productId ?? "");
  if (!UUID.test(productId))
    return { ok: false, error: "This bracelet couldn't be found." };
  const firstName = String(body?.firstName ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 60);
  if (!firstName) return { ok: false, error: "Add your first name." };
  const phone = normaliseKenyanPhone(body?.phone);
  if (!/^254[17]\d{8}$/.test(phone))
    return {
      ok: false,
      error: "Enter a Kenyan WhatsApp number, e.g. 0712 345 678.",
    };
  return {
    ok: true,
    value: { productId, firstName, phone, consent: body?.consent === true },
  };
}
