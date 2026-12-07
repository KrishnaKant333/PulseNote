const PRICING_TIERS = [
  {
    name: 'Indie Free',
    price: '$0',
    period: 'forever · local binary',
    highlighted: false,
    description:
      'Everything solo developers need for local voice-to-Markdown capture.',
    features: [
      'Unlimited local Whisper transcription',
      '3 built-in templates (Standup, Bug, ADR)',
      'Direct .md export & clipboard copy',
      'macOS & Windows desktop builds',
    ],
  },
  {
    name: 'Pro',
    price: '$12',
    period: 'per month · or $96/year',
    highlighted: true,
    description:
      'For engineers and PMs automating multi-repo docs and vault workflows.',
    features: [
      'Everything in Indie Free',
      'Unlimited custom YAML + Markdown templates',
      'Automatic Git branch & commit hooks',
      'Multi-vault Obsidian routing rules',
    ],
  },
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

        <div className="grid-2">
          {PRICING_TIERS.map((tier) => (
            <article
              key={tier.name}
              className={`surface-card${
                tier.highlighted ? ' surface-card--accent' : ''
              }`}
            >
              <span className="card-index">
                {tier.highlighted ? 'RECOMMENDED' : 'SOLO'}
              </span>
              <h3 className="card-title">{tier.name}</h3>
              <div>
                <div className="pricing-price">{tier.price}</div>
                <div className="pricing-period">{tier.period}</div>
              </div>
              <p className="card-body">{tier.description}</p>
              <ul className="pricing-list">
                {tier.features.map((feat) => (
                  <li key={feat}>• {feat}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
