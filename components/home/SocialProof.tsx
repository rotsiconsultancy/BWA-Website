export default function SocialProof() {
  return (
    <section className="proof">
      <div className="container proof-grid">
        <div>
          <p className="eyebrow">Real people. Real stories.</p>
          <h2>Loved by many.</h2>
          <p className="quote">
            “The quality is incredible and the story behind it makes it even
            more special. I get compliments every time I wear it.”
          </p>
          <p className="reviewer">— James K.</p>
          <div className="stars">★★★★★</div>
        </div>
        <div>
          <div className="proof-gallery">
            {/* BWA's own photos: the 2026-10-27 shoot and real orders packed on 2026-11-27. */}
            <div>
              <img
                src="/images/proof/proof-two-wrists.webp"
                alt="Two wrists wearing BWA black lava and white speckled bracelets"
                width={800}
                height={800}
                loading="lazy"
              />
            </div>
            <div>
              <img
                src="/images/proof/proof-lapis-tigers-eye-order.webp"
                alt="A BWA order: lapis lazuli and tiger's eye bracelets with the BWA card and gift bag"
                width={800}
                height={800}
                loading="lazy"
              />
            </div>
            <div>
              <img
                src="/images/proof/proof-obsidian-wood-order.webp"
                alt="A BWA order: snowflake obsidian and wood bracelets with the BWA card"
                width={800}
                height={800}
                loading="lazy"
              />
            </div>
          </div>
          <p style={{ fontSize: "11px", margin: "12px 0 0", opacity: 0.72 }}>
            4.9/5 from verified customers
          </p>
        </div>
      </div>
    </section>
  );
}
