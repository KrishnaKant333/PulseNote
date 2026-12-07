export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-centered">
          <span className="hero-eyebrow">Local-First Voice-to-Markdown</span>

          <h1 id="hero-heading" className="hero-title">
            Speak naturally.<br />Document intelligently.
          </h1>

          <p className="hero-subtitle">
            Capture spoken technical thoughts and turn them into structured
            Markdown — built for software engineers and product managers.
          </p>

          <div className="hero-actions">
            <a href="#demo" className="btn btn-primary">
              Try Live Demo
            </a>
            <a href="#pricing" className="btn btn-secondary">
              Compare Plans
            </a>
          </div>

          <div className="hero-platforms" aria-label="Platform availability">
            <span className="hero-platform-badge">
              macOS · Desktop (Coming Soon)
            </span>
            <span className="hero-platform-badge">
              Windows · Desktop (Coming Soon)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
