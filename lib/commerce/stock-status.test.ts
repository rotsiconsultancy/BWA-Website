import { describe, expect, it } from "vitest";
import { toStockStatus, backInStockMessage } from "./stock-status";
import { parseStockInterest } from "./stock-interest";

const id = "3f2b6a1e-1c2d-4e5f-8a9b-0c1d2e3f4a5b";

describe("stock status", () => {
  it("maps database values to what the site shows", () => {
    expect(toStockStatus("in_stock")).toBe("available");
    expect(toStockStatus("low_stock")).toBe("low");
    expect(toStockStatus("unavailable")).toBe("sold_out");
    expect(toStockStatus(null)).toBe("available");
    expect(toStockStatus("made_to_order")).toBe("available");
  });

  it("accepts a Kenyan WhatsApp number in any common form", () => {
    const r = parseStockInterest({ productId: id, firstName: "  Wanjiku ", phone: "0712 345 678" });
    expect(r).toEqual({ ok: true, value: { productId: id, firstName: "Wanjiku", phone: "254712345678", consent: false } });
  });

  it("rejects a missing name, bad number or bad id", () => {
    expect(parseStockInterest({ productId: id, firstName: "", phone: "0712345678" }).ok).toBe(false);
    expect(parseStockInterest({ productId: id, firstName: "A", phone: "12345" }).ok).toBe(false);
    expect(parseStockInterest({ productId: "x", firstName: "A", phone: "0712345678" }).ok).toBe(false);
  });

  it("writes the back-in-stock message", () => {
    expect(backInStockMessage("Otieno", "Simba Gold", "https://x/p")).toContain("Hi Otieno");
  });
});
