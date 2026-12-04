"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** One person, or everyone waiting for a bracelet, marked as messaged. */
export async function markInterestMessaged(formData: FormData) {
  const { admin, profile } = await requireAdmin();
  if (!["owner", "commerce_manager"].includes(profile.role)) return;
  const id = String(formData.get("id") || "");
  const productId = String(formData.get("product_id") || "");
  const update = { status: "messaged", messaged_at: new Date().toISOString() };
  if (UUID.test(id))
    await admin.from("stock_interest").update(update).eq("id", id).eq("status", "waiting");
  else if (UUID.test(productId))
    await admin
      .from("stock_interest")
      .update(update)
      .eq("product_id", productId)
      .eq("status", "waiting");
  else return;
  revalidatePath("/admin/waiting");
  revalidatePath("/admin");
}
