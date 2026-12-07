import { Check, Plus } from 'lucide-react';

const FREE_FEATURES = [
  'Local Whisper transcription',
  'Three built-in engineering templates',
  'Markdown export and clipboard copy',
  'Git and Obsidian compatibility',
];

const PRO_ADDITIONS = [
  'Unlimited custom YAML and Markdown templates',
  'Automatic Git branch and commit hooks',
  'Multi-vault Obsidian routing',
];

export function Pricing() {
  return (
    <section id="pricing" className="section" aria-labelledby="pricing-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Pricing</span>
          <h2 id="pricing-heading" className="section-title">
            Transparent two-tier licensing
          </h2>
          <p className="section-subtitle">
            Start locally for free. Upgrade only if you need automated Git hooks
            and custom template routing.
          </p>
        </div>

        <div className="pricing-grid">
          {/* Indie Free — understated, near-black surface */}
          <article className="pricing-card pricing-card--free">
            <div className="pricing-head">
              <h3 className="pricing-name">Indie Free</h3>
              <div className="pricing-price-row">
                <span className="pricing-amount">$0</span>
                <span className="pricing-billing">Forever</span>
              </div>
              <p className="pricing-desc">
                For individual developers capturing local engineering notes.
              </p>
            </div>

            <ul className="pricing-features" aria-label="Indie Free features">
              {FREE_FEATURES.map((item) => (
                <li key={item} className="pricing-feature-item">
                  <Check
                    size={15}
                    strokeWidth={2}
                    className="pricing-icon"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pricing-foot">
              <a href="#demo" className="btn btn-secondary pricing-cta">
                Explore Live Demo
              </a>
            </div>
          </article>

          {/* Pro — slate surface with restrained amber border */}
          <article className="pricing-card pricing-card--pro">
            <div className="pricing-head">
              <h3 className="pricing-name">Pro</h3>
              <div className="pricing-price-row">
                <span className="pricing-amount">$12</span>
                <span className="pricing-unit">/month</span>
                <span className="pricing-alt">or $96/year</span>
              </div>
              <p className="pricing-desc">
                For engineers automating documentation across repositories.
              </p>
            </div>

            <div className="pricing-pro-list">
              <div className="pricing-base-note">
                <Check
                  size={15}
                  strokeWidth={2}
                  className="pricing-icon"
                  aria-hidden="true"
                />
                <span>Everything in Indie Free</span>
              </div>

              <ul
                className="pricing-features"
                aria-label="Additional Pro features"
              >
                {PRO_ADDITIONS.map((item) => (
                  <li
                    key={item}
                    className="pricing-feature-item pricing-feature-item--pro"
                  >
                    <Plus
                      size={15}
                      strokeWidth={2}
                      className="pricing-icon pricing-icon--accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pricing-foot">
              <span className="pricing-status">Coming with Pro Release</span>
            </div>
          </article>
        </div>

        <div
          className="pricing-platforms"
          aria-label="Desktop platform availability"
        >
          <span className="pricing-platform-item">
            macOS Desktop — Coming Soon
          </span>
          <span className="pricing-platform-item">
            Windows Desktop — Coming Soon
          </span>
        </div>
      </div>
    </section>
  );
}
