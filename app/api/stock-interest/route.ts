import { NextResponse } from "next/server";
import { INTEREST_CONSENT_TEXT } from "@/lib/commerce/stock-status";
import { parseStockInterest } from "@/lib/commerce/stock-interest";
import { getSupabaseAdmin } from "@/lib/supabase/server";

// "I want this one" on a sold-out bracelet (owner, 2026-12-04).
export async function POST(request: Request) {
  const supabase = getSupabaseAdmin();
  if (!supabase)
    return NextResponse.json(
      { error: "This is being set up. Please message us on WhatsApp." },
      { status: 503 },
    );
  try {
    const body = await request.json();
    // Hidden field only bots fill in: answer as if it worked, save nothing.
    if (String(body?.company ?? "").trim())
      return NextResponse.json({ saved: true });
    const parsed = parseStockInterest(body);
    if (!parsed.ok)
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    const r = parsed.value;
    const { data, error } = await (supabase as any).rpc(
      "register_stock_interest",
      {
        p_product_id: r.productId,
        p_first_name: r.firstName,
        p_phone: r.phone,
        p_consent: r.consent,
        p_consent_text: INTEREST_CONSENT_TEXT,
      },
    );
    if (error) {
      const message = String(error.message);
      if (message.includes("INTEREST_NOT_FOUND"))
        return NextResponse.json(
          { error: "This bracelet couldn't be found." },
          { status: 404 },
        );
      if (message.includes("INTEREST_TOO_MANY"))
        return NextResponse.json(
          {
            error:
              "That's a lot of requests from one number today. Message us on WhatsApp and we'll help.",
          },
          { status: 429 },
        );
      throw error;
    }
    return NextResponse.json({
      saved: true,
      already: data === "already",
      firstName: r.firstName,
    });
  } catch (error) {
    console.error("BWA stock interest failed", error);
    return NextResponse.json(
      { error: "We couldn't save that. Please try again, or message us on WhatsApp." },
      { status: 500 },
    );
  }
}
