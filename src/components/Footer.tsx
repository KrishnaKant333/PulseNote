export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <span className="brand-link">
            <span className="brand-mark" aria-hidden="true">
              PN
            </span>
            <span>PulseNote</span>
          </span>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#demo">Live Demo</a>
          <a href="#workflow">Workflow</a>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#changelog">Changelog</a>
        </nav>

        <span className="pricing-period">
          Local-first voice-to-Markdown · v2.4.1
        </span>
      </div>
    </footer>
  );
}
