const FEATURES = [
  {
    tag: 'LOCAL-FIRST',
    title: 'Zero-cloud transcription',
    description:
      'Audio never leaves your machine. Run offline on flights or inside air-gapped environments.',
  },
  {
    tag: 'GIT-NATIVE',
    title: 'Plain .md files on disk',
    description:
      'Every note is standard CommonMark with optional YAML frontmatter—diffable, greppable, and portable.',
  },
  {
    tag: 'CUSTOM TEMPLATES',
    title: 'Schema-driven formatting',
    description:
      'Define your own Markdown skeletons for standups, incident postmortems, PR summaries, and ADRs.',
  },
  {
    tag: 'KEYBOARD-FIRST',
    title: 'Global capture & paste',
    description:
      'Record, format, and copy directly to your clipboard or active editor without touching the mouse.',
  },
  {
    tag: 'OBSIDIAN SYNC',
    title: 'Direct vault routing',
    description:
      'Map note modes to specific vault folders and daily note filenames automatically.',
  },
  {
    tag: 'LOW OVERHEAD',
    title: 'Native binary footprint',
    description:
      'Idle memory under 45 MB with hardware-accelerated inference on Apple Silicon and Windows x64.',
  },
];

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
            No proprietary databases, no mandatory accounts, and no subscription
            walls around your own notes.
          </p>
        </div>

        <div className="grid-3">
          {FEATURES.map((feature) => (
            <article key={feature.title} className="surface-card">
              <span className="card-index">{feature.tag}</span>
              <h3 className="card-title">{feature.title}</h3>
              <p className="card-body">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
