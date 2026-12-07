import { BrandMark } from './BrandMark';

const GITHUB_REPO_URL = 'https://github.com/KrishnaKant333/pulsenote';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <a
              href="#top"
              className="brand-link"
              aria-label="PulseNote back to top"
            >
              <BrandMark size="sm" />
            </a>
            <p className="footer-tagline">
              Speak naturally. Document intelligently.
            </p>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            <a href="#demo">Live Demo</a>
            <a href="#pricing">Pricing</a>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>© 2026 PulseNote. All rights reserved.</span>
          <span className="footer-closing">Built for focused work.</span>
        </div>
      </div>
    </footer>
  );
}
