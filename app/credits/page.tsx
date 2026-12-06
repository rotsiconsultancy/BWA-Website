import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Credits | Beads World Africa",
  description:
    "Who designed and built the Beads World Africa website and runs its email, WhatsApp ordering and ads: Malaika Studios.",
  alternates: { canonical: "/credits" },
  robots: { index: true, follow: true },
};

export default function CreditsPage() {
  return (
    <main className="legal-page">
      <div className="legal-container">
        <header className="legal-header">
          <p className="legal-eyebrow">Beads World Africa</p>
          <h1>Credits</h1>
        </header>

        <section className="legal-section">
          <p>
            This website was designed and built in 2026 by{" "}
            <a href="https://malaikastudios.co.ke" target="_blank" rel="noopener">
              Malaika Studios
            </a>
            .
          </p>
          <p>
            Malaika Studios handles the design, development and search
            optimisation of the site, along with email marketing, WhatsApp
            ordering, analytics and ads management for Beads World Africa.{" "}
            <a
              href="https://malaikastudios.co.ke/our-work/work/beads-world-africa"
              target="_blank"
              rel="noopener"
            >
              Read the case study
            </a>
            .
          </p>
          <p>
            The bracelets and the stories behind them are Beads World
            Africa&apos;s own.{" "}
            <Link href="/bracelets">See the bracelets</Link>.
          </p>
        </section>
      </div>
    </main>
  );
}
