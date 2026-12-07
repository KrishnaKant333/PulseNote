const CHANGELOG_ENTRIES = [
  {
    version: 'v2.4.1',
    date: '2026-12-02',
    summary:
      'Added SQLite FTS5 trigram indexing for instant search across 10k+ note vaults and fixed macOS Sequoia folder-rename debouncing.',
  },
  {
    version: 'v2.4.0',
    date: '2026-11-18',
    summary:
      'Introduced Architecture Decision Record (ADR) preset mode, Metal-accelerated Whisper-small quantization, and configurable Git auto-commit templates.',
  },
  {
    version: 'v2.3.2',
    date: '2026-10-29',
    summary:
      'Reduced idle memory footprint to 42 MB on Apple Silicon and added Windows 11 global hotkey conflict detection.',
  },
];

export function Changelog() {
  return (
    <section
      id="changelog"
      className="section"
      aria-labelledby="changelog-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Release Notes</span>
          <h2 id="changelog-heading" className="section-title">
            Recent changelog
          </h2>
        </div>

        <div className="changelog-list">
          {CHANGELOG_ENTRIES.map((entry) => (
            <article key={entry.version} className="changelog-item">
              <div className="changelog-meta">
                <div className="changelog-version">{entry.version}</div>
                <time className="changelog-date" dateTime={entry.date}>
                  {entry.date}
                </time>
              </div>
              <p className="changelog-summary">{entry.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
