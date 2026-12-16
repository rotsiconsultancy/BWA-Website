"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  flushPendingMetaEvents,
  trackMetaEvent,
} from "@/lib/marketing/meta-pixel";
import { updateGa4Consent } from "@/lib/marketing/ga4";
import {
  CONSENT_KEY,
  marketingAllowed,
  readMarketingConsent,
  type MarketingConsent,
} from "@/lib/marketing/consent";

// BWA's pixel (public by design, it is in every page's code). Vercel had no
// NEXT_PUBLIC_META_PIXEL_ID, so the live site never loaded it (found 2026-11-17).
const pixelId =
  process.env.NEXT_PUBLIC_META_PIXEL_ID || "2315602975933818";

const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID || "zmeupykvkv";

export default function MetaPixel() {
  const pathname = usePathname();
  const trackedPath = useRef<string | null>(null);
  const isAdmin = pathname.startsWith("/admin");
  const [consent, setConsent] = useState<MarketingConsent | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setConsent(readMarketingConsent());
    setChecked(true);
  }, []);
  // Opt-out: the Pixel loads unless the visitor has declined. Wait until the
  // saved choice is read, so a visitor who declined never loads it.
  const allowed = checked && marketingAllowed(consent);
  useEffect(() => {
    if (
      isAdmin ||
      !allowed ||
      !pixelId ||
      window.fbq ||
      window._fbq ||
      document.getElementById("bwa-meta-pixel")
    )
      return;
    // Same shape as Meta's own snippet: queue calls until fbevents.js loads,
    // then hand every call to its callMethod. Without the callMethod hand-off
    // (before 2026-11-19) only the first PageView reached Meta; ViewContent,
    // AddToCart and later PageViews sat in the queue and were never sent.
    type Fbq = ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue: unknown[][];
      push: Fbq;
      loaded?: boolean;
      version?: string;
    };
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    } as Fbq;
    fbq.queue = [];
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    window.fbq = fbq;
    window._fbq = fbq;
    const script = document.createElement("script");
    script.id = "bwa-meta-pixel";
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
    fbq("init", pixelId);
    trackedPath.current = pathname;
    trackMetaEvent("PageView");
    flushPendingMetaEvents();
  }, [allowed, isAdmin, pathname]);
  // Microsoft Clarity (heatmaps, session replays): same opt-out as the Pixel,
  // never on admin pages. Clarity masks form inputs by default.
  useEffect(() => {
    if (isAdmin || !allowed || document.getElementById("bwa-clarity")) return;
    type Clarity = ((...args: unknown[]) => void) & { q?: unknown[][] };
    const w = window as unknown as { clarity?: Clarity };
    w.clarity =
      w.clarity ||
      (function (...args: unknown[]) {
        (w.clarity!.q = w.clarity!.q || []).push(args);
      } as Clarity);
    const script = document.createElement("script");
    script.id = "bwa-clarity";
    script.async = true;
    script.src = `https://www.clarity.ms/tag/${CLARITY_ID}?ref=bwt`;
    document.head.appendChild(script);
  }, [allowed, isAdmin]);
  useEffect(() => {
    if (!isAdmin && allowed && window.fbq && trackedPath.current !== pathname) {
      trackedPath.current = pathname;
      trackMetaEvent("PageView");
    }
  }, [pathname, allowed, isAdmin]);

  // The notice shows until the visitor chooses; GA4 needs it too, so it shows
  // even when no Meta Pixel is configured.
  // 2026-12-16: the notice waits until the visitor scrolls (or 8 seconds), so
  // an ad visitor's first screen is the bracelet, not a cookie strip.
  // Tracking is opt-out and unchanged; only when the notice appears moves.
  const needsChoice = !isAdmin && checked && !consent;
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    if (!needsChoice || revealed) return;
    const show = () => setRevealed(true);
    const timer = window.setTimeout(show, 8000);
    const onScroll = () => {
      if (window.scrollY > 200) show();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [needsChoice, revealed]);
  const noticeOpen = needsChoice && revealed;
  // Lets the page leave room for the notice on phones, so it never sits on a
  // button (the stone pages' Shop bar moves up above it).
  const noticeRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const root = document.documentElement;
    if (!noticeOpen) {
      delete root.dataset.consentOpen;
      return;
    }
    root.dataset.consentOpen = "true";
    const notice = noticeRef.current;
    const measure = () =>
      notice &&
      root.style.setProperty("--consent-h", `${Math.ceil(notice.offsetHeight)}px`);
    measure();
    const watch =
      notice && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(measure)
        : null;
    if (notice) watch?.observe(notice);
    return () => {
      watch?.disconnect();
      delete root.dataset.consentOpen;
      root.style.removeProperty("--consent-h");
    };
  }, [noticeOpen]);
  if (!noticeOpen) return null;
  const choose = (value: MarketingConsent) => {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {}
    setConsent(value);
    updateGa4Consent(value);
    // Already loaded this visit: tell Meta to stop (or resume) sending.
    window.fbq?.("consent", value === "declined" ? "revoke" : "grant");
    const state = value === "declined" ? "denied" : "granted";
    (window as unknown as { clarity?: (...args: unknown[]) => void }).clarity?.(
      "consentv2",
      { ad_Storage: state, analytics_Storage: state },
    );
  };
  return (
    <aside
      ref={noticeRef}
      className="marketing-consent"
      role="dialog"
      aria-label="Marketing cookies"
    >
      <p>
        <span className="marketing-consent-long">
          We use Google and Meta cookies to see which BWA stories lead to visits
          and orders, and to show BWA on Instagram and Facebook. You can turn
          them off.
        </span>
        <span className="marketing-consent-short">
          We use Google and Meta cookies to see which stories lead to visits.{" "}
          <a href="/terms">More</a>
        </span>
      </p>
      <div>
        <button type="button" onClick={() => choose("declined")}>
          Turn off
        </button>
        <button type="button" onClick={() => choose("accepted")}>
          OK
        </button>
      </div>
    </aside>
  );
}
