import { ExternalLink } from 'lucide-react';
import { BrandMark } from './BrandMark';

const GITHUB_README_URL = 'https://github.com/KrishnaKant333/pulsenote#readme';

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="hero-eyebrow">Local-First Voice-to-Markdown</span>

          <h1 id="hero-heading" className="hero-title">
            Speak naturally.
            <br />
            Document intelligently.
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

        <aside
          className="hero-doc"
          aria-label="PulseNote editorial README overview"
        >
          <div className="hero-doc-header">
            <a
              href={GITHUB_README_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-doc-filename"
              aria-label="Open PulseNote README on GitHub in a new tab"
            >
              <span>README.md</span>
              <ExternalLink size={12} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-doc-body">
            <div className="hero-doc-brand">
              <BrandMark size="md" />
            </div>

            <blockquote className="hero-doc-quote">
              Your thoughts. Structured. Documented. Done.
            </blockquote>

            <p className="hero-doc-intro">
              Distraction-free voice-to-Markdown notes designed for local
              repositories and plain-text knowledge bases.
            </p>

            <div className="hero-doc-sections">
              <div className="hero-doc-section">
                <div className="hero-doc-h2">
                  <span className="hero-doc-syntax" aria-hidden="true">
                    ##
                  </span>{' '}
                  What makes it different
                </div>
                <ul className="hero-doc-list">
                  <li>Local-first processing</li>
                  <li>Structured Markdown output</li>
                  <li>Developer-native workflows</li>
                </ul>
              </div>

              <div className="hero-doc-section">
                <div className="hero-doc-h2">
                  <span className="hero-doc-syntax" aria-hidden="true">
                    ##
                  </span>{' '}
                  Designed for
                </div>
                <ul className="hero-doc-list">
                  <li>Software Engineers</li>
                  <li>Product Managers</li>
                  <li>Technical Writers</li>
                </ul>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
