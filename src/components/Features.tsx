const FRONTMATTER_EXCERPT = `## SQLite FTS5 Index
- Sub-15ms local queries`;

const DIRECTORY_TREE = `workspace/
├── daily/2026-12-07.md
├── issues/sync-lock.md
└── docs/adr/014-sqlite.md`;

export function Features() {
  return (
    <section
      id="features"
      className="section"
      aria-labelledby="features-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Capabilities</span>
          <h2 id="features-heading" className="section-title">
            Engineered for technical writing
          </h2>
          <p className="section-subtitle">
            Plain-text Markdown output, clear tier boundaries, and zero
            proprietary lock-in.
          </p>
        </div>

        <div className="features-list">
          {/* Row 1: Copy Left, Spec Table Right */}
          <article className="features-row">
            <div className="features-copy">
              <h3 className="features-title">01 · Local-first privacy</h3>
              <p className="features-body">
                Keep voice processing on your machine, without mandatory cloud
                accounts.
              </p>
            </div>
            <div className="features-detail">
              <dl className="features-spec-list">
                <div className="features-spec-item">
                  <dt>Web Live Demo</dt>
                  <dd>Simulated client-side presets</dd>
                </div>
                <div className="features-spec-item">
                  <dt>Desktop (Coming Soon)</dt>
                  <dd>Local macOS &amp; Windows</dd>
                </div>
              </dl>
            </div>
          </article>

          {/* Row 2: Markdown Excerpt Left, Copy Right */}
          <article className="features-row features-row--reversed">
            <div className="features-copy">
              <h3 className="features-title">02 · Markdown you control</h3>
              <p className="features-body">
                Get clean, readable Markdown files with structured formatting.
              </p>
            </div>
            <div className="features-detail">
              <pre
                className="features-excerpt"
                aria-label="Sample Markdown excerpt"
              >
                <code>{FRONTMATTER_EXCERPT}</code>
              </pre>
            </div>
          </article>

          {/* Row 3: Copy Left, Capability List Right */}
          <article className="features-row">
            <div className="features-copy">
              <h3 className="features-title">03 · Templates for engineers</h3>
              <p className="features-body">
                Organize standups, bug reports and architecture decisions.
              </p>
            </div>
            <div className="features-detail">
              <ul className="features-cap-list">
                <li>
                  <span>Standup Update</span>
                  <span className="features-cap-tier">Indie Free</span>
                </li>
                <li>
                  <span>Bug Report</span>
                  <span className="features-cap-tier">Indie Free</span>
                </li>
                <li>
                  <span>Architecture Decision</span>
                  <span className="features-cap-tier">Indie Free</span>
                </li>
                <li>
                  <span>Custom YAML + .md templates</span>
                  <span className="features-cap-tier features-cap-tier--pro">
                    Pro
                  </span>
                </li>
              </ul>
            </div>
          </article>

          {/* Row 4: Directory Tree Left, Copy Right */}
          <article className="features-row features-row--reversed">
            <div className="features-copy">
              <h3 className="features-title">04 · Fits your workflow</h3>
              <p className="features-body">
                Keep notes compatible with Git repositories and Obsidian.
              </p>
            </div>
            <div className="features-detail">
              <pre
                className="features-tree"
                aria-label="Illustrative local workspace file tree"
              >
                <code>{DIRECTORY_TREE}</code>
              </pre>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

