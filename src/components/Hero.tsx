export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <div className="hero-meta">
          <span className="mono-badge mono-badge--accent">v2.4 · Local-First</span>
          <span className="mono-badge">macOS 14+ &amp; Windows 11</span>
        </div>

        <h1 className="hero-title">
          Speak engineering notes. Ship clean Markdown.
        </h1>

        <p className="hero-subtitle">
          PulseNote turns raw voice thoughts into structured Markdown on your
          machine—ready for Git repositories and Obsidian vaults with zero cloud
          lock-in.
        </p>

        <div className="hero-actions">
          <a href="#demo" className="btn btn-primary">
            Live Preview
          </a>
          <a href="#pricing" className="btn btn-secondary">
            Compare Indie &amp; Pro
          </a>
          <span className="hero-shortcut-hint">
            <kbd>⌘</kbd> + <kbd>Shift</kbd> + <kbd>Space</kbd> to capture
          </span>
        </div>
      </div>
    </section>
  );
}
