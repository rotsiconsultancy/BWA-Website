"use client";

import { useState } from "react";
import { trackGa4Event } from "@/lib/marketing/ga4";
import { INTEREST_CONSENT_TEXT } from "@/lib/commerce/stock-status";

/** "I want this one" on a sold-out bracelet (owner, 2026-12-04). */
export default function StockInterestForm({
  productId,
  productTitle,
}: {
  productId: string;
  productTitle: string;
}) {
  const [firstName, setFirstName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [company, setCompany] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<null | { name: string; already: boolean }>(
    null,
  );

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (sending) return;
    setError("");
    if (!firstName.trim()) return setError("Add your first name.");
    if (!phone.trim()) return setError("Add your WhatsApp number.");
    setSending(true);
    try {
      const response = await fetch("/api/stock-interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, firstName, phone, consent, company }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok)
        throw new Error(result.error || "We couldn't save that. Please try again.");
      trackGa4Event("stock_interest_submit", {
        item_id: productId,
        item_name: productTitle,
        repeat: Boolean(result.already),
        marketing_consent: consent,
      });
      setDone({ name: result.firstName || firstName.trim(), already: Boolean(result.already) });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "We couldn't save that.");
    } finally {
      setSending(false);
    }
  }

  if (done)
    return (
      <div className="stock-interest stock-interest--done" role="status">
        <p className="stock-interest-title">We&apos;ve got you, {done.name}.</p>
        <p>
          {done.already
            ? "You're already on the list for this one. "
            : ""}
          We&apos;ll message you on WhatsApp as soon as {productTitle} is back.
        </p>
      </div>
    );

  return (
    <form id="want-this" className="stock-interest" onSubmit={submit} noValidate>
      <p className="stock-interest-title">Want this one?</p>
      <p>Tell us and we&apos;ll message you when it&apos;s back.</p>
      <label className="review-field">
        First name
        <input
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          autoComplete="given-name"
          maxLength={60}
          required
        />
      </label>
      <label className="review-field">
        WhatsApp number
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="0712 345 678"
          required
        />
      </label>
      <label className="welcome-trap" aria-hidden="true">
        Company
        <input
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </label>
      <label className="review-consent">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
        />
        <span>{INTEREST_CONSENT_TEXT} (Optional.)</span>
      </label>
      {error && (
        <p className="review-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="btn btn-primary" disabled={sending}>
        {sending ? "Saving…" : "I want this one"}
      </button>
    </form>
  );
}
